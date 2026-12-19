import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const home = await mkdtemp(join(tmpdir(), 'dsh-gloss-test-'))
process.env.DSH_HOME = home
const plugin = await import(pathToFileURL(join(root, 'index.js')).href)

after(() => rm(home, { recursive: true, force: true }))

function createRoute(parts) {
  const routes = []
  const ctx = {
    effect(run) { run() },
    connection: {
      fetch: {
        register(route) {
          routes.push(route)
          return async () => {}
        },
      },
    },
    agentDefaultModel: { currentSelection: () => ({ provider: 'test-provider', model: 'test-model' }) },
    llm: {
      prepareCall: async () => ({
        config: {},
        stream: () => (async function* () {
          for await (const part of parts) yield part
        })(),
      }),
    },
  }
  plugin.apply(ctx)
  assert.equal(routes.length, 1)
  return routes[0]
}

function lookupRequest(endpoint, payload) {
  return new Request('http://127.0.0.1/api/gloss', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ endpoint, payload }),
  })
}

async function readEvents(response) {
  const text = await response.text()
  return text.split('\n').filter(line => line.trim() !== '').map(line => JSON.parse(line))
}

test('a lookup streams completed fields before the final card', async () => {
  const route = createRoute([
    { type: 'text-delta', text: '{"meaning":"a connected sequence",' },
    { type: 'text-delta', text: '"ipa":"keɪn","pos":"noun","example":"a chain of events","note":""' },
    { type: 'text-delta', text: ',"zh":"链条"}' },
    { type: 'finish', reason: { kind: 'stop' } },
  ])
  const response = await route.fetch(lookupRequest('lookup-stream', {
    text: ' chain ',
    context: 'A chain of events.',
  }))
  assert.equal(response.headers.get('content-type'), 'application/x-ndjson; charset=utf-8')
  assert.equal(response.headers.get('cache-control'), 'no-store, no-transform')
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  const events = await readEvents(response)
  const partials = events.filter(event => event.type === 'partial')
  assert.equal(partials.length, 3)
  assert.deepEqual(partials[0].value, {
    word: 'chain',
    context: 'A chain of events.',
    meaning: 'a connected sequence',
  })
  assert.equal(partials[1].value.ipa, 'keɪn')
  assert.equal(partials[1].value.pos, 'noun')
  assert.equal(partials[1].value.example, 'a chain of events')
  assert.equal(partials[1].value.zh, undefined)
  assert.equal(partials[2].value.zh, '链条')
  const done = events.at(-1)
  assert.equal(done.type, 'done')
  assert.deepEqual(done.value, {
    word: 'chain',
    ipa: 'keɪn',
    pos: 'noun',
    meaning: 'a connected sequence',
    example: 'a chain of events',
    note: '',
    zh: '链条',
    context: 'A chain of events.',
    saved: false,
  })
})

test('a model failure ends the stream with an error event after partial fields', async () => {
  const route = createRoute([
    { type: 'text-delta', text: '{"meaning":"partial"' },
    { type: 'finish', reason: { kind: 'error', failure: { message: 'provider down' } } },
  ])
  const response = await route.fetch(lookupRequest('lookup-stream', {
    text: 'orbit',
    context: 'The orbit is elliptical.',
  }))
  const events = await readEvents(response)
  assert.equal(events[0].type, 'partial')
  assert.equal(events[0].value.meaning, 'partial')
  assert.equal(events.at(-1).type, 'error')
  assert.equal(events.at(-1).error.message, 'provider down')
})

test('the first completed field reaches the client before the model finishes', async () => {
  let release
  const gate = new Promise(resolve => { release = resolve })
  async function* reply() {
    yield { type: 'text-delta', text: '{"meaning":"first part",' }
    await gate
    yield { type: 'text-delta', text: '"ipa":"aɪ","pos":"noun","example":"","note":"","zh":""}' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  }
  const route = createRoute(reply())
  const response = await route.fetch(lookupRequest('lookup-stream', {
    text: 'early',
    context: 'An early read.',
  }))
  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let text = ''
  while (!text.includes('\n')) {
    const chunk = await reader.read()
    assert.equal(chunk.done, false)
    text += decoder.decode(chunk.value, { stream: true })
  }
  const firstLine = text.slice(0, text.indexOf('\n'))
  const first = JSON.parse(firstLine)
  assert.equal(first.type, 'partial')
  assert.equal(first.value.meaning, 'first part')
  release()
  let rest = text.slice(text.indexOf('\n') + 1)
  for (;;) {
    const chunk = await reader.read()
    if (chunk.done) break
    rest += decoder.decode(chunk.value, { stream: true })
  }
  rest += decoder.decode()
  const events = rest.split('\n').filter(line => line.trim() !== '').map(line => JSON.parse(line))
  assert.equal(events.at(-1).type, 'done')
  assert.equal(events.at(-1).value.meaning, 'first part')
})

test('the plain lookup endpoint still returns one JSON result', async () => {
  const route = createRoute([
    { type: 'text-delta', text: '{"meaning":"a small amount","ipa":"","pos":"noun","example":"","note":"","zh":""}' },
    { type: 'finish', reason: { kind: 'stop' } },
  ])
  const response = await route.fetch(lookupRequest('lookup', {
    text: 'bit',
    context: 'A bit of luck.',
  }))
  assert.equal(response.headers.get('content-type'), 'application/json')
  const data = await response.json()
  assert.equal(data.ok, true)
  assert.equal(data.value.meaning, 'a small amount')
  assert.equal(data.value.saved, false)
})
