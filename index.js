/**
 * Host half of the gloss bundle.
 *
 * Owns two things: a short LLM-backed explanation of a selected word or phrase,
 * and a local wordbook file the learner can read and reuse outside DSH.
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

export const name = 'gloss'
export const inject = ['llm', 'agentDefaultModel', 'connection']

const HOME = process.env.DSH_HOME ?? join(homedir(), '.dsh')
const DATA_DIR = join(HOME, 'gloss')
const LEGACY_FILES = [
  join(HOME, 'word-lookup', 'wordbook.json'),
  join(HOME, 'english-lookup', 'wordbook.json'),
]
const DATA_FILE = join(DATA_DIR, 'glossary.json')
const ROUTE = '/api/gloss'
const MAX_LIST = 300
const MAX_WORD = 160
const MAX_SENTENCE = 600

const SYSTEM = 'You are a concise English dictionary for a Chinese learner who reads simple English. Reply with JSON only.'
const INSTRUCTIONS = [
  'Explain the word or phrase as it is used in the sentence.',
  'Use simple English a B1 learner can read. Do not translate into Chinese.',
  'Reply with JSON only:',
  '{"ipa":"international phonetic spelling","pos":"part of speech","meaning":"one short sentence","example":"one short example sentence","note":"optional, max 8 words"}',
].join('\n')

let store
let writeChain = Promise.resolve()
let lock = Promise.resolve()

/** Collapse whitespace and trim a request string. */
function clean(value) {
  return typeof value === 'string' ? value.replace(/\s+/gu, ' ').trim() : ''
}

/** Bound one optional string field. */
function text(value, max = 300) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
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

/** Load the wordbook once, importing the development build's file when needed. */
async function load() {
  if (store !== undefined) return store
  let raw = await readStoreFile(DATA_FILE)
  let migrated = false
  if (raw === null) {
    for (const legacy of LEGACY_FILES) {
      raw = await readStoreFile(legacy)
      if (raw !== null) {
        migrated = true
        break
      }
    }
  }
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
  if (migrated) await persist()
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

/** Pick the least reasoning effort the current model offers. */
async function leastEffort(ctx, provider, model) {
  try {
    const info = await Promise.race([
      ctx.llm.resolveModelInfo(provider, model),
      new Promise((_, reject) => setTimeout(() => reject(new Error('model info timeout')), 1200)),
    ])
    const efforts = info?.reasoning?.efforts
    return Array.isArray(efforts) && efforts.length > 0 ? efforts[0].id : undefined
  } catch {
    return undefined
  }
}

/** Take the first JSON object out of a model reply. */
function parseReply(raw) {
  const trimmed = raw.trim()
  const match = trimmed.match(/\{[\s\S]*\}/u)
  if (match !== null) {
    try {
      const parsed = JSON.parse(match[0])
      if (parsed !== null && typeof parsed === 'object') return parsed
    } catch {}
  }
  return {}
}

/** Ask the default model for one contextual explanation. */
async function explain(ctx, word, sentence, sessionId, signal) {
  const selection = ctx.agentDefaultModel.currentSelection()
  const provider = selection.provider
  const model = selection.model
  const reasoningEffort = await leastEffort(ctx, provider, model)
  const prompt = [
    `Word or phrase: ${JSON.stringify(word)}`,
    `Sentence: ${JSON.stringify(sentence)}`,
    INSTRUCTIONS,
  ].join('\n')

  let reply = ''
  const chunks = ctx.llm.stream({
    provider,
    model,
    sessionId: sessionId || `gloss-${Date.now()}`,
    ...reasoningEffort === undefined ? {} : { reasoningEffort },
    system: SYSTEM,
    messages: [{ role: 'user', content: [{ type: 'text', text: prompt }] }],
    maxTokens: 320,
    signal,
  })
  for await (const chunk of chunks) {
    if (chunk.type === 'text-delta') {
      reply += chunk.text
      continue
    }
    if (chunk.type === 'finish') {
      if (chunk.reason.kind === 'error') {
        throw new Error(chunk.reason.failure?.message ?? 'The model failed to answer.')
      }
      if (chunk.reason.kind === 'aborted') throw new Error('The lookup was cancelled.')
    }
  }

  const parsed = parseReply(reply)
  const meaning = text(parsed.meaning, 300) || text(reply, 300)
  if (meaning === '') throw new Error('The model returned an empty answer.')
  return {
    ipa: text(parsed.ipa, 80),
    pos: text(parsed.pos, 40),
    meaning,
    example: text(parsed.example, 300),
    note: text(parsed.note, 120),
  }
}

/** Explain a selection, reusing a saved entry or a recent answer when possible. */
async function lookup(ctx, payload, signal, cache) {
  const word = clean(payload?.text).slice(0, MAX_WORD)
  const sentence = clean(payload?.sentence).slice(0, MAX_SENTENCE)
  const sessionId = clean(payload?.sessionId)
  if (word === '') throw new Error('Nothing is selected.')

  const existing = await withLock(async () => {
    const state = await load()
    const found = state.entries[keyOf(word)]
    if (found === undefined) return null
    found.lastSeenAt = Date.now()
    found.seenCount = (found.seenCount ?? 1) + 1
    await persist()
    return found
  })
  if (existing !== null) return { ...existing, saved: true }

  const cacheKey = `${word}\u0000${sentence}`
  const hit = cache.get(cacheKey)
  if (hit !== undefined) return { ...hit, saved: false }

  const explained = await explain(ctx, word, sentence, sessionId, signal)
  const fresh = { word, ...explained, sentence }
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
      ipa: text(payload.ipa, 80),
      pos: text(payload.pos, 40),
      meaning: text(payload.meaning, 300),
      example: text(payload.example, 300),
      note: text(payload.note, 120),
      sentence: text(payload.sentence, MAX_SENTENCE),
      createdAt: previous?.createdAt ?? now,
      lastSeenAt: now,
      seenCount: previous?.seenCount ?? 1,
    }
    state.entries[key] = entry
    await persist()
    return { saved: true, entry, count: Object.keys(state.entries).length }
  })
}

/** Most recently seen saved entries first. */
async function list() {
  const state = await load()
  const entries = Object.values(state.entries)
    .sort((left, right) => (right.lastSeenAt ?? 0) - (left.lastSeenAt ?? 0))
    .slice(0, MAX_LIST)
  return { entries, count: Object.keys(state.entries).length }
}

/** One JSON response for the browser route. */
function json(value) {
  return new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } })
}

/** Register the authenticated browser route. */
export function apply(ctx) {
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
        if (endpoint === 'lookup') return json({ ok: true, value: await lookup(ctx, payload, request.signal, cache) })
        if (endpoint === 'save') return json({ ok: true, value: await save(payload) })
        if (endpoint === 'list') return json({ ok: true, value: await list() })
        return json({ ok: false, error: { message: `Unknown endpoint: ${endpoint}` } })
      } catch (error) {
        return json({ ok: false, error: { message: error instanceof Error ? error.message : String(error) } })
      }
    },
  }), 'gloss: browser route')
}
