/**
 * Host half of the gloss bundle.
 *
 * Owns two things: a short LLM-backed explanation of a selected word or phrase,
 * and a local wordbook file the learner can read and reuse outside DSH.
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import Schema from '@deepseek-ai/schemastery'

export const name = 'gloss'
export const inject = ['llm', 'agentDefaultModel', 'connection', 'agents']
export const Config = Schema.object({
  autoOpenInbox: Schema.boolean()
    .default(true)
    .description('Open the Gloss Inbox in the right sidebar whenever Explain starts a lookup.')
    .volatile(),
  lookupProvider: Schema.string()
    .default('')
    .description('Provider route for Gloss lookups. Leave empty together with lookupModel to follow the current session model.')
    .volatile(),
  lookupModel: Schema.string()
    .default('')
    .description('Model id for Gloss lookups. Leave empty together with lookupProvider to follow the current session model.')
    .volatile(),
})

const HOME = process.env.DSH_HOME ?? join(homedir(), '.dsh')
const DATA_DIR = join(HOME, 'gloss')
const DATA_FILE = join(DATA_DIR, 'glossary.json')
const ROUTE = '/api/gloss'
const MAX_LIST = 300
const MAX_WORD = 160
const MAX_PROVIDER = 160
const MAX_MODEL = 300
const MAX_CONTEXT = 1200
const MAX_DIGEST_GROUPS = 300
const MAX_DIGEST_SELECTED = 200
const MAX_DIGEST_SENSES = 3
const DIGEST_MAX_TOKENS = 3200
const EFFORT_ORDER = ['off', 'none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']

const SYSTEM = 'You explain the exact meaning of a word or phrase as it is used in a passage. The reader is a Chinese learner of English. Reply with JSON only.'
const INSTRUCTIONS = [
  'Explain the word or phrase as it is used in the passage. Choose that sense even if it is technical or uncommon.',
  'Give one sense, not a list of dictionary senses. Write "meaning" as one sentence.',
  'Keep "example" to one short sentence; leave it empty when an example would not help.',
  'If the selection is an acronym, name, or technical term, expand it and say what it refers to in this passage.',
  'Use plain English, but keep technical terms exact. Do not simplify away the meaning.',
  'If the selection is an acronym or has no standard pronunciation, use an empty string for "ipa".',
  'The passage is a window around the selection; it may start or end mid-sentence. Treat it as context, not as a broken document.',
  'Add a short Chinese explanation in "zh" only when English alone may not make the sense clear to a Chinese learner: technical terms, abstract ideas, idioms, or an unusual sense. Write one Chinese sentence that explains the sense, not a word-for-word translation. Omit "zh" for simple concrete words. Keep "zh" under 60 Chinese characters.',
  'If the passage does not determine the sense, give the most likely sense and say in "note" that the passage does not settle it. Never refuse to define the word. Keep "note" under 20 words.',
  'Return exactly one JSON object with exactly these keys, in this order: meaning, ipa, pos, example, note, zh. Do not wrap it in another object or a Markdown fence. Use one string for "meaning"; do not return an array.',
  'Reply with JSON only:',
  '{"meaning":"...","ipa":"...","pos":"...","example":"...","note":"...","zh":"..."}',
].join('\n')
const DIGEST_SYSTEM = 'You build compact vocabulary review digests from a reader\'s contextual gloss cards. Reply with JSON only.'
const DIGEST_INSTRUCTIONS = [
  'Create a review digest from the cards below. Each card is a word or phrase looked up in a passage; count is how many times it was looked up, saved means the reader kept it in Favorites, and senses contains contextual meanings from those lookups.',
  'Write every headline, overview, section, meaning, reason, ignored summary, and suggestion in the target language. Keep each word itself exactly as provided.',
  'Select only words genuinely worth reviewing later: technical or domain terms, idioms, abstract concepts, and words used in a non-obvious or context-specific sense. When otherwise comparable, prefer saved words and words looked up repeatedly.',
  'Ignore noise aggressively: function words, very common basic vocabulary, trivial literal words, accidental or unreadable selections, and anything unlikely to repay review. Do not pad the list and do not include a token word just to appear thorough.',
  'Group the selected words into 1 to 6 meaningful themes or reading contexts. Do not group alphabetically or into generic buckets such as "useful words".',
  'Every selected word must be an exact "word" from the input card list and may appear only once across all sections.',
  'Put every input word you did not select into ignored.words using its exact spelling. Selected plus ignored must account for every input word exactly once. Never invent words.',
  'For each selected word, write "meaning" as a brief contextual gloss and "why" as a short reason to review it, both in the target language.',
  'Return exactly one JSON object with this shape and no markdown fences or extra prose:',
  '{"headline":"short title","overview":"one or two sentences about the reading context these lookups came from","sections":[{"title":"theme","summary":"what this group has in common","words":[{"word":"exact input word","meaning":"brief contextual gloss","why":"short reason to review"}]}],"ignored":{"summary":"one sentence about what was ignored","words":["exact input word"]},"suggestions":["one to three concrete review actions"]}',
  'If nothing merits review, return an empty sections array and put every input word in ignored.words.',
].join('\n')

let store
let writeChain = Promise.resolve()
let lock = Promise.resolve()

/** Collapse whitespace and trim a request string. */
function clean(value) {
  return typeof value === 'string' ? value.replace(/\s+/gu, ' ').trim() : ''
}

/** Pick the lowest reasoning effort advertised by the model. */
function lowestEffort(controls, info) {
  const efforts = Array.isArray(info.reasoning?.efforts) ? info.reasoning.efforts : []
  if (efforts.length === 0) return controls
  const ranked = [...efforts].sort((left, right) => {
    const leftIndex = EFFORT_ORDER.indexOf(String(left.id).toLowerCase())
    const rightIndex = EFFORT_ORDER.indexOf(String(right.id).toLowerCase())
    return (leftIndex < 0 ? 99 : leftIndex) - (rightIndex < 0 ? 99 : rightIndex)
  })
  return { ...controls, reasoningEffort: ranked[0].id }
}

/** Bound one optional string field. */
function text(value, max = 300) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/** Bound one optional field, treating a model placeholder as absent. */
function optional(value, max = 300) {
  const result = text(value, max)
  return /^(?:n\/?a|none|null|not needed|no|无|不需要)[.!。]?$/iu.test(result) ? '' : result
}

/** Stable wordbook key: the surface form, case-folded. */
function keyOf(word) {
  return word.toLowerCase().slice(0, MAX_WORD)
}

/** Serialize mutations of the in-memory store. */
function withLock(operation) {
  const run = lock.then(operation, operation)
  lock = run.catch(() => {})
  return run
}

/** Read one store file, setting a broken one aside; null when it is absent. */
async function readStoreFile(file) {
  try {
    return await readFile(file, 'utf8')
  } catch (error) {
    if (error?.code === 'ENOENT') return null
    try {
      await rename(file, `${file}.broken-${Date.now()}`)
    } catch {}
    return null
  }
}

/** Load the wordbook once. A fresh install starts empty. */
async function load() {
  if (store !== undefined) return store
  const raw = await readStoreFile(DATA_FILE)
  if (raw === null) {
    store = { version: 1, entries: {} }
    return store
  }
  try {
    const parsed = JSON.parse(raw)
    store = {
      version: 1,
      entries: parsed !== null && typeof parsed === 'object' && parsed.entries !== null && typeof parsed.entries === 'object'
        ? parsed.entries
        : {},
    }
  } catch {
    store = { version: 1, entries: {} }
  }
  return store
}

/** Write the wordbook atomically, one write at a time. */
function persist() {
  writeChain = writeChain.then(async () => {
    await mkdir(DATA_DIR, { recursive: true })
    const temporary = `${DATA_FILE}.tmp`
    await writeFile(temporary, `${JSON.stringify(store, null, 2)}\n`, 'utf8')
    await rename(temporary, DATA_FILE)
  })
  return writeChain
}

/** Slice one balanced JSON object, respecting strings and escapes. */
function objectAt(source, start) {
  let depth = 0
  let quoted = false
  let escaped = false
  for (let index = start; index < source.length; index += 1) {
    const char = source[index]
    if (quoted) {
      if (escaped) escaped = false
      else if (char === '\\') escaped = true
      else if (char === '"') quoted = false
      continue
    }
    if (char === '"') quoted = true
    else if (char === '{') depth += 1
    else if (char === '}') {
      depth -= 1
      if (depth === 0) return source.slice(start, index + 1)
    }
  }
  return null
}

/** Read a human-readable string from a model field. */
function fieldText(value) {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(item => fieldText(item)).filter(item => item !== '').join('; ')
  if (value !== null && typeof value === 'object') {
    for (const key of ['en', 'english', 'text', 'value', 'zh', 'cn', 'chinese', 'translation']) {
      if (typeof value[key] === 'string' && value[key].trim() !== '') return value[key]
    }
  }
  return ''
}

/** The meaning field, under any of the names a model may use. */
function cardMeaning(card) {
  for (const key of ['meaning', 'definition', 'gloss', 'explanation', 'translation', 'sense', 'text']) {
    const value = text(fieldText(card[key]), 300)
    if (value !== '') return value
  }
  return ''
}

/** Find the object that actually carries a meaning, even inside a wrapper. */
function findCard(value, depth = 0) {
  if (depth > 6 || value === null || typeof value !== 'object') return null
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findCard(item, depth + 1)
      if (found !== null) return found
    }
    return null
  }
  if (cardMeaning(value) !== '') return value
  for (const key of Object.keys(value)) {
    const found = findCard(value[key], depth + 1)
    if (found !== null) return found
  }
  return null
}

/** Take the first complete JSON object out of a model reply. */
function parseReply(raw) {
  const source = String(raw).replace(/```(?:json)?/giu, '')
  let fallback = null
  for (let start = source.indexOf('{'); start !== -1; start = source.indexOf('{', start + 1)) {
    const candidate = objectAt(source, start)
    if (candidate === null) continue
    try {
      const parsed = JSON.parse(candidate)
      if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
        const card = findCard(parsed)
        if (card !== null) return card
        if (fallback === null) fallback = parsed
      }
    } catch {}
  }
  return fallback ?? {}
}

/** Recover one quoted field from JSON that is almost, but not quite, valid. */
function quotedField(raw, key) {
  const pattern = new RegExp(`"${key}"\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`, 'u')
  const match = String(raw).match(pattern)
  if (match === null) return ''
  try { return JSON.parse(`"${match[1]}"`) } catch { return match[1] }
}

/** Last-resort readable text from a broken reply. */
function readableFallback(raw) {
  const source = String(raw).replace(/```(?:json)?/giu, '').trim()
  if (source === '') return ''
  if (!/^[[{]/u.test(source)) return text(source, 300)
  for (const key of ['meaning', 'definition', 'gloss', 'explanation']) {
    const value = quotedField(source, key)
    if (value !== '') return text(value, 300)
  }
  const values = [...source.matchAll(/"((?:\\.|[^"\\])*)"/gu)]
    .map(match => {
      try { return JSON.parse(`"${match[1]}"`) } catch { return match[1] }
    })
    .filter(value => typeof value === 'string' && value.trim() !== '')
    .sort((left, right) => right.length - left.length)
  return text(values[0] ?? '', 300)
}

/** Normalized fields a streaming reply has completed so far. */
function partialCard(raw) {
  const source = String(raw).replace(/```(?:json)?/giu, '')
  const card = {}
  const meaning = ['meaning', 'definition', 'gloss', 'explanation', 'translation', 'sense', 'text']
    .map(key => text(quotedField(source, key), 300))
    .find(value => value !== '')
  if (meaning !== undefined) card.meaning = meaning
  for (const [key, max] of [['ipa', 80], ['pos', 40], ['example', 300], ['note', 160], ['zh', 160]]) {
    const value = optional(quotedField(source, key), max)
    if (value !== '') card[key] = value
  }
  return card
}

/** Resolve the model route for one lookup: fixed override, then the session, then the deployment default. */
function resolveLookupSelection(ctx, config, sessionId) {
  const fixedProvider = clean(config?.lookupProvider?.get?.()).slice(0, MAX_PROVIDER)
  const fixedModel = clean(config?.lookupModel?.get?.()).slice(0, MAX_MODEL)
  if (fixedProvider !== '' || fixedModel !== '') {
    if (fixedProvider === '' || fixedModel === '') {
      throw new Error('The fixed lookup model is incomplete. Choose a model again or switch to following the session.')
    }
    return { provider: fixedProvider, model: fixedModel, source: 'fixed' }
  }

  const id = clean(sessionId)
  if (id !== '') {
    try {
      const selected = ctx.agents?.get?.(id)?.model?.current?.()
      if (selected !== undefined && clean(selected.provider) !== '' && clean(selected.model) !== '') {
        return { provider: clean(selected.provider), model: clean(selected.model), source: 'session' }
      }
    } catch (error) {
      console.debug(`[gloss] could not read the session model: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  const fallback = ctx.agentDefaultModel.currentSelection()
  return { provider: fallback.provider, model: fallback.model, source: 'default' }
}

/** List registered providers and their advertised models without exposing provider credentials. */
async function listLookupModels(ctx) {
  const providers = await ctx.llm.listProviders()
  const results = await Promise.all((Array.isArray(providers) ? providers : []).map(async (provider) => {
    const id = clean(provider?.id)
    const name = clean(provider?.name) || id
    if (id === '') return null
    try {
      const listed = await ctx.llm.listModels(id)
      const seen = new Set()
      const models = []
      for (const item of Array.isArray(listed) ? listed : []) {
        const modelId = clean(item?.id)
        if (modelId === '' || seen.has(modelId)) continue
        seen.add(modelId)
        models.push({ id: modelId, name: clean(item?.name) || modelId })
      }
      return { group: { id, name, models }, failure: null }
    } catch (error) {
      return {
        group: null,
        failure: { id, name, message: error instanceof Error ? error.message : String(error) },
      }
    }
  }))
  return {
    groups: results.filter(result => result?.group?.models.length > 0).map(result => result.group),
    failures: results.filter(result => result?.failure !== null && result?.failure !== undefined).map(result => result.failure),
  }
}

/** Ask one resolved model for a contextual explanation, reporting completed fields as they arrive. */
async function explain(ctx, word, context, sessionId, signal, selection, onPartial) {
  const { provider, model, source } = selection
  if (typeof provider !== 'string' || provider === '' || typeof model !== 'string' || model === '') {
    throw new Error('No lookup model is available. Choose one in Gloss settings or configure a model in DSH.')
  }
  const started = Date.now()
  const prompt = [
    `Word or phrase: ${JSON.stringify(word)}`,
    `Passage around the selection: ${JSON.stringify(context)}`,
    INSTRUCTIONS,
  ].join('\n')

  let prepared
  try {
    prepared = await ctx.llm.prepareCall({
      provider,
      model,
      maxTokens: 1200,
    }, signal, lowestEffort)
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    console.debug(`[gloss] ${JSON.stringify(word)} provider=${provider} model=${model} source=${source} prepare failed=${detail} after=${Date.now() - started}ms`)
    if (source === 'fixed') throw new Error(`The fixed lookup model ${provider}/${model} could not be used: ${detail}`)
    throw error
  }
  const preparedAt = Date.now()
  const config = prepared.config
  const reasoningEffort = config.reasoningEffort

  let reply = ''
  let usage
  let firstTextAt = 0
  let lastPartial = ''
  const emitPartial = () => {
    if (onPartial === undefined) return
    const card = partialCard(reply)
    if (Object.keys(card).length === 0) return
    const serialized = JSON.stringify(card)
    if (serialized === lastPartial) return
    lastPartial = serialized
    onPartial(card)
  }
  try {
    const chunks = prepared.stream({
      ...config,
      system: SYSTEM,
      messages: [{ role: 'user', content: [{ type: 'text', text: prompt }] }],
      sessionId: sessionId || `gloss-${Date.now()}`,
      signal,
    })
    for await (const chunk of chunks) {
      if (chunk.type === 'text-delta') {
        if (firstTextAt === 0) firstTextAt = Date.now()
        reply += chunk.text
        emitPartial()
        continue
      }
      if (chunk.type === 'usage') {
        usage = chunk.usage
        continue
      }
      if (chunk.type === 'block-end') {
        const block = chunk.block
        if (block !== undefined && block !== null && block.type === 'text' && typeof block.text === 'string' && block.text !== '') {
          if (reply === '') reply = block.text
          else if (!reply.includes(block.text)) reply += block.text
        }
        emitPartial()
        continue
      }
      if (chunk.type === 'finish') {
        if (chunk.reason.kind === 'error') {
          throw new Error(chunk.reason.failure?.message ?? 'The model failed to answer.')
        }
        if (chunk.reason.kind === 'aborted') throw new Error('The lookup was cancelled.')
      }
    }
  } catch (error) {
    console.debug(`[gloss] ${JSON.stringify(word)} provider=${provider} model=${model} source=${source} effort=${reasoningEffort ?? 'default'} passage=${context.length} failed=${error instanceof Error ? error.message : String(error)} after=${Date.now() - started}ms`)
    throw error
  }

  const parsed = parseReply(reply)
  const meaning = cardMeaning(parsed) || readableFallback(reply)
  if (meaning === '') {
    console.debug(`[gloss] ${JSON.stringify(word)} provider=${provider} model=${model} source=${source} effort=${reasoningEffort ?? 'default'} passage=${context.length} failed=unreadable reply=${reply.length}chars keys=${Object.keys(parsed).join(',')} preview=${JSON.stringify(reply.slice(0, 160))}`)
    throw new Error(`The model's answer could not be read. Try again. [${model} · ${reasoningEffort ?? 'default'} · ${reply.length}]`)
  }
  console.debug(`[gloss] ${JSON.stringify(word)} provider=${provider} model=${model} source=${source} resolve=${preparedAt - started}ms effort=${reasoningEffort ?? 'default'} passage=${context.length} ttft=${firstTextAt === 0 ? '-' : `${firstTextAt - preparedAt}ms`} total=${Date.now() - started}ms tokens=${usage === undefined ? '?' : `${usage.inputTokens}/${usage.outputTokens}`}`)
  return {
    ipa: optional(fieldText(parsed.ipa), 80),
    pos: optional(fieldText(parsed.pos), 40),
    meaning,
    example: optional(fieldText(parsed.example), 300),
    note: optional(fieldText(parsed.note), 160),
    zh: optional(fieldText(parsed.zh), 160),
  }
}

/** Read the first valid top-level JSON object, tolerating fences and surrounding prose. */
function parseJsonObject(raw) {
  const source = String(raw).replace(/```(?:json)?/giu, '').trim()
  for (let start = source.indexOf('{'); start !== -1; start = source.indexOf('{', start + 1)) {
    const candidate = objectAt(source, start)
    if (candidate === null) continue
    try {
      const parsed = JSON.parse(candidate)
      if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
    } catch {}
  }
  return null
}

/** Normalize the browser's grouped cards before they enter a report prompt. */
function normalizeReportSource(payload) {
  const groups = []
  const seenWords = new Set()
  for (const raw of (Array.isArray(payload?.groups) ? payload.groups : [])) {
    if (groups.length >= MAX_DIGEST_GROUPS) break
    if (raw === null || typeof raw !== 'object') continue
    const word = text(clean(raw.word), MAX_WORD)
    if (word === '') continue
    const key = word.toLowerCase()
    if (seenWords.has(key)) continue
    const senses = []
    const seenSenses = new Set()
    for (const rawSense of (Array.isArray(raw.senses) ? raw.senses : []).slice(0, MAX_DIGEST_SENSES)) {
      if (rawSense === null || typeof rawSense !== 'object') continue
      const meaning = text(clean(rawSense.meaning), 280)
      if (meaning === '') continue
      const senseKey = meaning.toLowerCase()
      if (seenSenses.has(senseKey)) continue
      seenSenses.add(senseKey)
      const zh = text(clean(rawSense.zh), 160)
      const context = text(clean(rawSense.context), 220)
      senses.push({ meaning, ...(zh === '' ? {} : { zh }), ...(context === '' ? {} : { context }) })
    }
    if (senses.length === 0) continue
    seenWords.add(key)
    const count = Number.isFinite(raw.count) ? Math.min(100000, Math.max(1, Math.floor(raw.count))) : 1
    groups.push({ word, count, saved: raw.saved === true, senses })
  }
  const kind = ['daily', 'weekly', 'monthly'].includes(payload?.kind) ? payload.kind : 'daily'
  const language = /^zh(?:-|$)/iu.test(String(payload?.language ?? '')) ? 'zh' : 'en'
  return { groups, kind, language, label: text(clean(payload?.label), 80) || kind }
}

/** Keep only input words, remove duplicates/contradictions, and account for every input word. */
function normalizeDigest(parsed, groups, language) {
  const chinese = language === 'zh'
  const byKey = new Map(groups.map(group => [group.word.toLowerCase(), group]))
  const selected = new Set()
  const sections = []
  for (const rawSection of (Array.isArray(parsed.sections) ? parsed.sections : []).slice(0, 8)) {
    if (rawSection === null || typeof rawSection !== 'object') continue
    const words = []
    for (const rawWord of (Array.isArray(rawSection.words) ? rawSection.words : []).slice(0, MAX_DIGEST_GROUPS)) {
      if (selected.size >= MAX_DIGEST_SELECTED) break
      const rawName = typeof rawWord === 'string' ? rawWord : rawWord?.word
      const group = byKey.get(clean(rawName).toLowerCase())
      if (group === undefined) continue
      const key = group.word.toLowerCase()
      if (selected.has(key)) continue
      const meaning = text(clean(typeof rawWord === 'object' ? rawWord.meaning : ''), 280) || group.senses[0].meaning
      const why = text(clean(typeof rawWord === 'object' ? rawWord.why : ''), 220)
      selected.add(key)
      words.push({ word: group.word, meaning, why })
    }
    if (words.length === 0) continue
    sections.push({
      title: text(clean(rawSection.title), 100) || (chinese ? '重点词' : 'Key terms'),
      summary: text(clean(rawSection.summary), 300),
      words,
    })
  }

  const rawIgnored = parsed.ignored
  const ignoredObject = rawIgnored !== null && typeof rawIgnored === 'object' && !Array.isArray(rawIgnored) ? rawIgnored : {}
  const rawIgnoredWords = Array.isArray(ignoredObject.words) ? ignoredObject.words : (Array.isArray(rawIgnored) ? rawIgnored : [])
  const ignoredWords = []
  const ignoredSeen = new Set()
  const addIgnored = word => {
    const key = word.toLowerCase()
    if (selected.has(key) || ignoredSeen.has(key)) return
    ignoredSeen.add(key)
    ignoredWords.push(word)
  }
  for (const rawWord of rawIgnoredWords.slice(0, MAX_DIGEST_GROUPS * 2)) {
    const rawName = typeof rawWord === 'string' ? rawWord : rawWord?.word
    const group = byKey.get(clean(rawName).toLowerCase())
    if (group !== undefined) addIgnored(group.word)
  }
  // Model omissions still stay accounted for instead of disappearing from both lists.
  for (const group of groups) addIgnored(group.word)

  let ignoredSummary = text(clean(ignoredObject.summary), 320)
  if (ignoredWords.length > 0 && ignoredSummary === '') {
    ignoredSummary = chinese ? '其余词条多为常见基础词或无需专门复习的选词。' : 'The remaining cards were common or not worth dedicated review.'
  }
  const suggestions = (Array.isArray(parsed.suggestions) ? parsed.suggestions : [])
    .slice(0, 4)
    .map(item => text(clean(typeof item === 'string' ? item : ''), 280))
    .filter(item => item !== '')
  return {
    headline: text(clean(parsed.headline), 140) || (chinese ? '词卡聚合' : 'Glossary digest'),
    overview: text(clean(parsed.overview), 700),
    sections,
    ignored: { summary: ignoredSummary, words: ignoredWords },
    suggestions,
  }
}

/** Aggregate completed lookup cards into a structured review digest with the configured lookup model. */
async function aggregateDigest(ctx, config, payload, signal) {
  const source = normalizeReportSource(payload)
  if (source.groups.length === 0) throw new Error('There are no completed lookup cards to aggregate.')
  const selection = resolveLookupSelection(ctx, config, '')
  const started = Date.now()
  let prepared
  try {
    prepared = await ctx.llm.prepareCall({
      provider: selection.provider,
      model: selection.model,
      maxTokens: DIGEST_MAX_TOKENS,
    }, signal, lowestEffort)
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    console.debug(`[gloss] digest kind=${source.kind} provider=${selection.provider} model=${selection.model} source=${selection.source} prepare failed=${detail} after=${Date.now() - started}ms`)
    if (selection.source === 'fixed') throw new Error(`The fixed lookup model ${selection.provider}/${selection.model} could not be used: ${detail}`)
    throw error
  }
  const preparedAt = Date.now()
  const resolved = prepared.config
  const targetLanguage = source.language === 'zh' ? 'Simplified Chinese' : 'English'
  const prompt = [
    `Target language: ${targetLanguage}`,
    `Period: ${source.kind} (${source.label})`,
    DIGEST_INSTRUCTIONS,
    JSON.stringify({ groups: source.groups }),
  ].join('\n')
  let reply = ''
  let usage
  let firstTextAt = 0
  try {
    const chunks = prepared.stream({
      ...resolved,
      system: DIGEST_SYSTEM,
      messages: [{ role: 'user', content: [{ type: 'text', text: prompt }] }],
      sessionId: `gloss-digest-${Date.now()}`,
      signal,
    })
    for await (const chunk of chunks) {
      if (chunk.type === 'text-delta') {
        if (firstTextAt === 0) firstTextAt = Date.now()
        reply += chunk.text
        continue
      }
      if (chunk.type === 'usage') {
        usage = chunk.usage
        continue
      }
      if (chunk.type === 'block-end') {
        const block = chunk.block
        if (block !== undefined && block !== null && block.type === 'text' && typeof block.text === 'string' && block.text !== '') {
          if (reply === '') reply = block.text
          else if (!reply.includes(block.text)) reply += block.text
        }
        continue
      }
      if (chunk.type === 'finish') {
        if (chunk.reason.kind === 'error') throw new Error(chunk.reason.failure?.message ?? 'The model failed to answer.')
        if (chunk.reason.kind === 'aborted') throw new Error('The aggregation was cancelled.')
      }
    }
  } catch (error) {
    console.debug(`[gloss] digest kind=${source.kind} provider=${selection.provider} model=${selection.model} effort=${resolved.reasoningEffort ?? 'default'} failed=${error instanceof Error ? error.message : String(error)} after=${Date.now() - started}ms`)
    throw error
  }
  const parsed = parseJsonObject(reply)
  if (parsed === null || (!Array.isArray(parsed.sections) && (parsed.ignored === null || typeof parsed.ignored !== 'object'))) {
    throw new Error(`The aggregation reply could not be read as a review digest. Try again. [${selection.model} · ${resolved.reasoningEffort ?? 'default'} · ${reply.length}]`)
  }
  const report = normalizeDigest(parsed, source.groups, source.language)
  const reviewed = report.sections.reduce((total, section) => total + section.words.length, 0)
  console.debug(`[gloss] digest kind=${source.kind} provider=${selection.provider} model=${selection.model} source=${selection.source} resolve=${preparedAt - started}ms effort=${resolved.reasoningEffort ?? 'default'} groups=${source.groups.length} reviewed=${reviewed} ignored=${report.ignored.words.length} ttft=${firstTextAt === 0 ? '-' : `${firstTextAt - preparedAt}ms`} total=${Date.now() - started}ms tokens=${usage === undefined ? '?' : `${usage.inputTokens}/${usage.outputTokens}`}`)
  return { report, model: { provider: selection.provider, model: selection.model } }
}

/** Explain a selection, reusing a saved entry or a recent answer when possible. */
async function lookup(ctx, config, payload, signal, cache, onPartial) {
  const word = clean(payload?.text).slice(0, MAX_WORD)
  const context = clean(payload?.context ?? payload?.sentence).slice(0, MAX_CONTEXT)
  const sessionId = clean(payload?.sessionId)
  const forceFresh = payload?.fresh === true
  if (word === '') throw new Error('Nothing is selected.')

  let existing = null
  if (!forceFresh) {
    existing = await withLock(async () => {
      const state = await load()
      const found = state.entries[keyOf(word)]
      if (found === undefined) return null
      found.lastSeenAt = Date.now()
      found.seenCount = (found.seenCount ?? 1) + 1
      await persist()
      return found
    })
  }
  if (existing !== null) {
    const savedContext = clean(existing.context ?? existing.sentence)
    return { ...existing, saved: true, contextMatch: savedContext === context }
  }

  const selection = resolveLookupSelection(ctx, config, sessionId)
  const cacheKey = `${selection.provider}\u0000${selection.model}\u0000${word}\u0000${context}`
  const hit = cache.get(cacheKey)
  if (hit !== undefined) return { ...hit, saved: false }

  const explained = await explain(ctx, word, context, sessionId, signal, selection, onPartial === undefined
    ? undefined
    : card => onPartial({ word, context, ...card }))
  const fresh = { word, ...explained, context }
  if (cache.size >= 200) cache.delete(cache.keys().next().value)
  cache.set(cacheKey, fresh)
  return { ...fresh, saved: false }
}

/** Store one confirmed entry. */
async function save(payload) {
  const word = clean(payload?.word).slice(0, MAX_WORD)
  if (word === '') throw new Error('Nothing to save.')
  return withLock(async () => {
    const state = await load()
    const now = Date.now()
    const key = keyOf(word)
    const previous = state.entries[key]
    const entry = {
      word,
      ipa: optional(payload.ipa, 80),
      pos: optional(payload.pos, 40),
      meaning: text(payload.meaning, 300),
      example: optional(payload.example, 300),
      note: optional(payload.note, 160),
      zh: optional(payload.zh, 160),
      context: text(payload.context ?? payload.sentence, MAX_CONTEXT),
      createdAt: previous?.createdAt ?? now,
      lastSeenAt: now,
      seenCount: previous?.seenCount ?? 1,
    }
    state.entries[key] = entry
    await persist()
    return { saved: true, entry, count: Object.keys(state.entries).length }
  })
}

/** Order the bounded saved-entry list, most recently seen first. */
function orderedEntries(state) {
  return Object.values(state.entries)
    .sort((left, right) => (right.lastSeenAt ?? 0) - (left.lastSeenAt ?? 0))
    .slice(0, MAX_LIST)
}

/** Most recently seen saved entries first. */
async function list() {
  const state = await load()
  return { entries: orderedEntries(state), count: Object.keys(state.entries).length }
}

/** Remove selected long-term favorites atomically and return the refreshed list. */
async function removeSaved(payload) {
  const keys = [...new Set((Array.isArray(payload?.words) ? payload.words : [])
    .filter(word => typeof word === 'string')
    .map(word => keyOf(clean(word)))
    .filter(Boolean))]
  return withLock(async () => {
    const state = await load()
    const removed = []
    for (const key of keys) {
      if (!Object.hasOwn(state.entries, key)) continue
      delete state.entries[key]
      removed.push(key)
    }
    if (removed.length > 0) await persist()
    return { removed, entries: orderedEntries(state), count: Object.keys(state.entries).length }
  })
}

/** One JSON response for the browser route. */
function json(value) {
  return new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } })
}

/** One incremental JSON-lines response for the browser route. */
function streamJson(signal, run) {
  const encoder = new TextEncoder()
  let closed = false
  return new Response(new ReadableStream({
    async start(controller) {
      const send = (value) => {
        if (closed || signal.aborted) return
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(value)}\n`))
        } catch {
          closed = true
        }
      }
      try {
        await run(send)
      } catch (error) {
        if (!signal.aborted) send({ type: 'error', error: { message: error instanceof Error ? error.message : String(error) } })
      } finally {
        if (!closed) {
          closed = true
          try { controller.close() } catch {}
        }
      }
    },
    cancel() { closed = true },
  }), {
    headers: {
      'content-type': 'application/x-ndjson; charset=utf-8',
      // Compression middleware honors no-transform, so completed fields are not held back.
      'cache-control': 'no-store, no-transform',
      'x-content-type-options': 'nosniff',
    },
  })
}

/** Register the authenticated browser route. */
export function apply(ctx, config) {
  const cache = new Map()

  ctx.effect(() => ctx.connection.fetch.register({
    path: ROUTE,
    methods: ['POST'],
    requestBody: 'buffered',
    fetch: async (request) => {
      try {
        const body = await request.json()
        const endpoint = typeof body?.endpoint === 'string' ? body.endpoint : ''
        const payload = body?.payload ?? {}
        if (endpoint === 'lookup-stream') {
          return streamJson(request.signal, async (send) => {
            const value = await lookup(ctx, config, payload, request.signal, cache, partial => send({ type: 'partial', value: partial }))
            send({ type: 'done', value })
          })
        }
        if (endpoint === 'models') return json({ ok: true, value: await listLookupModels(ctx) })
        if (endpoint === 'report') return json({ ok: true, value: await aggregateDigest(ctx, config, payload, request.signal) })
        if (endpoint === 'lookup') return json({ ok: true, value: await lookup(ctx, config, payload, request.signal, cache) })
        if (endpoint === 'save') return json({ ok: true, value: await save(payload) })
        if (endpoint === 'remove') return json({ ok: true, value: await removeSaved(payload) })
        if (endpoint === 'list') return json({ ok: true, value: await list() })
        return json({ ok: false, error: { message: `Unknown endpoint: ${endpoint}` } })
      } catch (error) {
        return json({ ok: false, error: { message: error instanceof Error ? error.message : String(error) } })
      }
    },
  }), 'gloss: browser route')
}
