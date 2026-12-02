window.__ModuleLoader__.load({
  id: 'dsh-gloss',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'gloss'
    const TYPE_ID = 'dsh-gloss/glossary'
    const KIND = 'gloss-glossary'
    const CHANNEL = '/api/gloss'

    const en = {
      'menu.explain': 'Explain',
      'menu.quote': 'Quote',
      'card.loading': 'Looking it up…',
      'card.failed': 'Could not look it up.',
      'card.retry': 'Try again',
      'card.save': 'Save',
      'card.saved': 'Saved',
      'card.speak': 'Read aloud',
      'card.copy': 'Copy gloss',
      'card.copied': 'Copied',
      'card.stop': 'Stop',
      'card.close': 'Close',
      'card.wordbook': 'Glossary',
      'card.nothing': 'Nothing selected.',
      'wordbook.title': 'Glossary',
      'wordbook.description': 'The words you saved while reading.',
      'wordbook.empty': 'No glosses yet. Select text in a chat and save one.',
      'wordbook.saved': 'saved',
    }
    const zh = {
      'menu.explain': '解释',
      'menu.quote': '引用',
      'card.loading': '查询中…',
      'card.failed': '查询失败。',
      'card.retry': '重试',
      'card.save': '保存',
      'card.saved': '已保存',
      'card.speak': '朗读',
      'card.copy': '复制释义',
      'card.copied': '已复制',
      'card.stop': '停止',
      'card.close': '关闭',
      'card.wordbook': '生词本',
      'card.nothing': '没有选中文字。',
      'wordbook.title': '生词本',
      'wordbook.description': '阅读时保存的词。',
      'wordbook.empty': '还没有词。在对话里选中文字并保存。',
      'wordbook.saved': '已保存',
    }
    const dicts = { en, zh, ja: en, es: en, fr: en, de: en, ru: en, pt: en }

    /** Translate without letting a missing namespace crash a render. */
    function lookupText(t, key) {
      try {
        const value = typeof t === 'function' ? t(key) : undefined
        if (typeof value === 'string' && value !== '') return value
      } catch {}
      return en[key] ?? key
    }

    const CSS = `
.dshv-menu{display:inline-flex;align-items:center;gap:2px;background:var(--dsw-alias-button-floating-fill);border:1px solid var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel);border-radius:999px;padding:2px}
.dshv-menu-btn{font:var(--dsw-font-xs-13);color:var(--dsw-alias-label-primary);background:transparent;border:none;border-radius:999px;padding:5px 11px;cursor:pointer;white-space:nowrap}
.dshv-menu-btn:hover{background:var(--dsw-alias-button-floating-hover)}
.dshv-menu-btn:focus-visible{background:var(--dsw-alias-button-floating-hover);outline:none}
.dshv-card{width:min(340px,calc(100vw - 32px));box-sizing:border-box;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l2);box-shadow:var(--dsw-elevation-panel);border-radius:12px;padding:12px 14px;color:var(--dsw-alias-label-primary);text-align:left;user-select:text;-webkit-user-select:text}
.dshv-head{display:flex;align-items:baseline;gap:8px}
.dshv-word{font:var(--dsw-font-base-strong-16);overflow-wrap:anywhere}
.dshv-ipa{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dshv-spacer{flex:1 1 auto}
.dshv-icon{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:0 0 auto}
.dshv-icon:hover{background:var(--dsw-alias-button-floating-hover);color:var(--dsw-alias-label-primary)}
.dshv-pos{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);margin-top:2px;font-style:italic}
.dshv-meaning{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:8px;overflow-wrap:anywhere}
.dshv-example{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:6px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dshv-note{font:var(--dsw-font-xxs-12);line-height:1.4;margin-top:6px;color:var(--dsw-alias-label-secondary)}
.dshv-foot{display:flex;align-items:center;gap:10px;margin-top:10px}
.dshv-action{font:var(--dsw-font-xs-13);color:var(--dsw-alias-brand-primary);background:transparent;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;padding:3px 10px;cursor:pointer}
.dshv-action:hover{background:var(--dsw-alias-button-floating-hover)}
.dshv-action[disabled]{color:var(--dsw-alias-label-secondary);cursor:default;border-style:dashed}
.dshv-link{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);background:transparent;border:none;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.dshv-link:hover{color:var(--dsw-alias-label-primary)}
.dshv-loading{font:var(--dsw-font-xs-13);color:var(--dsw-alias-label-secondary);margin-top:10px}
.dshv-error{font:var(--dsw-font-xs-13);color:var(--dsw-alias-state-error-primary);margin-top:8px;overflow-wrap:anywhere}
.dshv-wb{display:flex;flex-direction:column;gap:8px;padding:12px;overflow:auto;height:100%;box-sizing:border-box}
.dshv-wb-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 2px}
.dshv-wb-title{font:var(--dsw-font-base-strong-16)}
.dshv-wb-count{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary)}
.dshv-wcard{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 12px;background:var(--dsw-alias-bg-layer-1);cursor:pointer;user-select:text;-webkit-user-select:text}
.dshv-wcard:hover{border-color:var(--dsw-alias-border-l2)}
.dshv-wrow{display:flex;align-items:baseline;gap:8px}
.dshv-wmeaning{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:6px;overflow-wrap:anywhere}
.dshv-wexample{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:6px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dshv-empty{font:var(--dsw-font-xs-13);color:var(--dsw-alias-label-secondary);padding:16px 12px;line-height:1.5}
`

    if (typeof document !== 'undefined' && document.querySelector('style[data-plugin-css="dsh-gloss"]') === null) {
      const tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-gloss'
      tag.dataset.pluginCss = 'dsh-gloss'
      tag.textContent = CSS
      document.head.appendChild(tag)
    }

    let rpc = async () => { throw new Error('The lookup service is not ready.') }
    let openWordbook = () => {}
    const bus = {
      listeners: new Set(),
      bump() { for (const listener of [...bus.listeners]) listener() },
      subscribe(listener) { bus.listeners.add(listener); return () => bus.listeners.delete(listener) },
    }

    /** Speak text with an English system voice when the page has one. */
    function speak(text, onDone) {
      const synth = window.speechSynthesis
      if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
        if (onDone) onDone()
        return () => {}
      }
      let done = false
      const finish = () => { if (done) return; done = true; if (onDone) onDone() }
      synth.cancel()
      const utterance = new window.SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.95
      const voices = synth.getVoices().filter(voice => String(voice.lang).toLowerCase().startsWith('en'))
      const voice = voices.find(item => /natural|google|samantha|daniel|alex|karen/i.test(item.name)) ?? voices[0]
      if (voice !== undefined) utterance.voice = voice
      utterance.onend = finish
      utterance.onerror = finish
      synth.speak(utterance)
      return () => { synth.cancel(); finish() }
    }

    /** Copy text to the clipboard, with a fallback for restricted pages. */
    async function copyText(text) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text)
          return true
        }
      } catch {}
      try {
        const area = document.createElement('textarea')
        area.value = text
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(area)
        return ok
      } catch {
        return false
      }
    }

    /** The block of text around the live browser selection. */
    function sentenceAround() {
      try {
        const selection = window.getSelection()
        if (!selection || selection.rangeCount === 0) return ''
        const node = selection.anchorNode
        const element = node && node.nodeType === 3 ? node.parentElement : node
        const block = element && element.closest ? element.closest('p,li,blockquote,td,h1,h2,h3,h4,h5,h6') : null
        const source = element && element.closest ? element.closest('[data-text-interaction-source]') : null
        const raw = (block && block.textContent) || (source && source.textContent) || selection.toString()
        return String(raw).replace(/\s+/gu, ' ').trim().slice(0, 600)
      } catch {
        return ''
      }
    }

    const IconSpeaker = h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('path', { d: 'M3 6.2h2.1L8 3.6v8.8L5.1 9.8H3z' }),
      h('path', { d: 'M10.4 5.6a3.2 3.2 0 0 1 0 4.8' }),
      h('path', { d: 'M12.2 4.2a5.4 5.4 0 0 1 0 7.6' }),
    )
    const IconStop = h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': true, fill: 'currentColor' },
      h('rect', { x: 4, y: 4, width: 8, height: 8, rx: 1.5 }),
    )
    const IconClose = h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' },
      h('path', { d: 'M4.5 4.5l7 7M11.5 4.5l-7 7' }),
    )
    const IconCopy = h('svg', { viewBox: '0 0 16 16', width: 13, height: 13, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('rect', { x: 5.5, y: 5.5, width: 7, height: 7, rx: 1.5 }),
      h('path', { d: 'M10.5 5.5V4.5a1.5 1.5 0 0 0-1.5-1.5H4.5A1.5 1.5 0 0 0 3 4.5v4.5A1.5 1.5 0 0 0 4.5 10.5h1' }),
    )
    const IconCheck = h('svg', { viewBox: '0 0 16 16', width: 13, height: 13, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('path', { d: 'M3.5 8.5l3 3 6-7' }),
    )

    /** The selection pill, and the card it turns into. */
    function Surface(props) {
      const { readText, dismiss, clearSelection, inputActions, sessionId } = props
      const tr = key => lookupText(props.t, key)
      const [mode, setMode] = React.useState('menu')
      const [data, setData] = React.useState(null)
      const [sentence, setSentence] = React.useState('')
      const [failed, setFailed] = React.useState('')
      const [saved, setSaved] = React.useState(false)
      const [speaking, setSpeaking] = React.useState(false)
      const [copied, setCopied] = React.useState(false)
      const run = React.useRef(0)
      const stop = React.useRef(null)
      const copiedTimer = React.useRef(null)

      const close = React.useCallback(() => {
        run.current += 1
        if (stop.current) stop.current()
        dismiss()
      }, [dismiss])

      React.useEffect(() => () => {
        run.current += 1
        if (stop.current) stop.current()
        if (copiedTimer.current) clearTimeout(copiedTimer.current)
      }, [])

      const explain = async () => {
        const selected = readText()
        if (!selected) { close(); return }
        const context = sentenceAround()
        const token = run.current + 1
        run.current = token
        setSentence(context)
        setFailed('')
        setData(null)
        setSaved(false)
        setMode('loading')
        try {
          const value = await rpc('lookup', { text: selected, sentence: context, sessionId }, 25000)
          if (run.current !== token) return
          setData(value)
          setSaved(Boolean(value.saved))
          setMode('card')
        } catch (error) {
          if (run.current !== token) return
          setFailed(error instanceof Error ? error.message : String(error))
          setMode('error')
        }
      }

      const quote = () => {
        const selected = readText()
        if (selected && inputActions && inputActions.insertQuote(selected)) {
          clearSelection()
          dismiss()
        }
      }

      const toggleSpeech = () => {
        if (!data) return
        if (speaking) { if (stop.current) stop.current(); return }
        const text = [data.word, data.meaning, data.example].filter(Boolean).join('. ')
        stop.current = speak(text, () => { setSpeaking(false); stop.current = null })
        setSpeaking(true)
      }

      const save = async () => {
        if (!data || saved) return
        try {
          await rpc('save', { ...data, sentence }, 15000)
          setSaved(true)
          bus.bump()
        } catch (error) {
          setFailed(error instanceof Error ? error.message : String(error))
          setMode('error')
        }
      }

      const copy = async () => {
        if (!data) return
        const text = [
          [data.word, data.ipa].filter(Boolean).join(' '),
          data.pos,
          data.meaning,
          data.example ? `“${data.example}”` : '',
          data.note,
        ].filter(Boolean).join('\n')
        const ok = await copyText(text)
        if (!ok) return
        setCopied(true)
        if (copiedTimer.current) clearTimeout(copiedTimer.current)
        copiedTimer.current = setTimeout(() => {
          copiedTimer.current = null
          setCopied(false)
        }, 1500)
      }

      const head = (word, ipa, extra) => h('div', { className: 'dshv-head' },
        h('span', { className: 'dshv-word' }, word),
        ipa ? h('span', { className: 'dshv-ipa' }, ipa) : null,
        h('span', { className: 'dshv-spacer' }),
        extra ?? null,
        h('button', { type: 'button', className: 'dshv-icon', title: tr('card.close'), 'aria-label': tr('card.close'), onClick: close, onPointerDown: event => event.preventDefault() }, IconClose),
      )

      if (mode === 'menu') {
        return h('div', { className: 'dshv-menu', role: 'group' },
          h('button', { type: 'button', className: 'dshv-menu-btn', onClick: explain, onPointerDown: event => event.preventDefault() }, tr('menu.explain')),
          h('button', { type: 'button', className: 'dshv-menu-btn', onClick: quote, onPointerDown: event => event.preventDefault() }, tr('menu.quote')),
        )
      }

      if (mode === 'loading') {
        const selected = readText()
        return h('div', { className: 'dshv-card' },
          head(selected ? selected.slice(0, 60) : tr('card.loading'), ''),
          h('div', { className: 'dshv-loading' }, tr('card.loading')),
        )
      }

      if (mode === 'error') {
        return h('div', { className: 'dshv-card' },
          head(readText() ? readText().slice(0, 60) : tr('card.failed'), ''),
          h('div', { className: 'dshv-error' }, failed || tr('card.failed')),
          h('div', { className: 'dshv-foot' },
            h('button', { type: 'button', className: 'dshv-action', onClick: explain, onPointerDown: event => event.preventDefault() }, tr('card.retry')),
          ),
        )
      }

      if (!data) return h('div', { className: 'dshv-card' }, h('div', { className: 'dshv-error' }, tr('card.failed')))

      return h('div', { className: 'dshv-card' },
        head(data.word, data.ipa, h(React.Fragment, null,
          h('button', {
            type: 'button', className: 'dshv-icon',
            title: copied ? tr('card.copied') : tr('card.copy'),
            'aria-label': copied ? tr('card.copied') : tr('card.copy'),
            onClick: copy, onPointerDown: event => event.preventDefault(),
          }, copied ? IconCheck : IconCopy),
          typeof window.speechSynthesis === 'undefined' ? null : h('button', {
            type: 'button', className: 'dshv-icon', title: speaking ? tr('card.stop') : tr('card.speak'),
            'aria-label': speaking ? tr('card.stop') : tr('card.speak'),
            onClick: toggleSpeech, onPointerDown: event => event.preventDefault(),
          }, speaking ? IconStop : IconSpeaker),
        )),
        data.pos ? h('div', { className: 'dshv-pos' }, data.pos) : null,
        h('div', { className: 'dshv-meaning' }, data.meaning),
        data.example ? h('div', { className: 'dshv-example' }, `“${data.example}”`) : null,
        data.note ? h('div', { className: 'dshv-note' }, data.note) : null,
        h('div', { className: 'dshv-foot' },
          h('button', {
            type: 'button', className: 'dshv-action', disabled: saved,
            onClick: save, onPointerDown: event => event.preventDefault(),
          }, saved ? tr('card.saved') : tr('card.save')),
          h('button', {
            type: 'button', className: 'dshv-link',
            onClick: () => { openWordbook(); close() },
            onPointerDown: event => event.preventDefault(),
          }, tr('card.wordbook')),
        ),
      )
    }

    /** One saved card in the wordbook. */
    function WordCard({ entry, t }) {
      const tr = key => lookupText(t, key)
      const [open, setOpen] = React.useState(false)
      const [speaking, setSpeaking] = React.useState(false)
      const stop = React.useRef(null)
      React.useEffect(() => () => { if (stop.current) stop.current() }, [])
      const toggleSpeech = event => {
        event.stopPropagation()
        if (speaking) { if (stop.current) stop.current(); return }
        const text = [entry.word, entry.meaning, entry.example].filter(Boolean).join('. ')
        stop.current = speak(text, () => { setSpeaking(false); stop.current = null })
        setSpeaking(true)
      }
      return h('div', { className: 'dshv-wcard', onClick: () => setOpen(value => !value) },
        h('div', { className: 'dshv-wrow' },
          h('span', { className: 'dshv-word' }, entry.word),
          entry.ipa ? h('span', { className: 'dshv-ipa' }, entry.ipa) : null,
          h('span', { className: 'dshv-spacer' }),
          typeof window.speechSynthesis === 'undefined' ? null : h('button', {
            type: 'button', className: 'dshv-icon',
            title: speaking ? tr('card.stop') : tr('card.speak'),
            'aria-label': speaking ? tr('card.stop') : tr('card.speak'),
            onClick: toggleSpeech, onPointerDown: event => event.preventDefault(),
          }, speaking ? IconStop : IconSpeaker),
        ),
        h('div', { className: 'dshv-wmeaning' }, entry.meaning),
        open && entry.example ? h('div', { className: 'dshv-wexample' }, `“${entry.example}”`) : null,
      )
    }

    /** The right-sidebar wordbook: recently seen first, no management UI. */
    function Wordbook(props) {
      const tr = key => lookupText(props.t, key)
      const [state, setState] = React.useState({ loading: true, entries: [], count: 0, failed: '' })
      const version = React.useRef(0)
      const load = React.useCallback(() => {
        const mine = version.current + 1
        version.current = mine
        rpc('list', {}, 15000)
          .then(value => {
            if (version.current !== mine) return
            setState({ loading: false, entries: Array.isArray(value.entries) ? value.entries : [], count: value.count ?? 0, failed: '' })
          })
          .catch(error => {
            if (version.current !== mine) return
            setState({ loading: false, entries: [], count: 0, failed: error instanceof Error ? error.message : String(error) })
          })
      }, [])
      React.useEffect(() => {
        load()
        return bus.subscribe(load)
      }, [load])

      return h('div', { className: 'dshv-wb' },
        h('div', { className: 'dshv-wb-head' },
          h('span', { className: 'dshv-wb-title' }, tr('wordbook.title')),
          state.count > 0 ? h('span', { className: 'dshv-wb-count' }, `${state.count} ${tr('wordbook.saved')}`) : null,
        ),
        state.loading ? h('div', { className: 'dshv-empty' }, tr('card.loading')) : null,
        !state.loading && state.failed ? h('div', { className: 'dshv-empty' }, state.failed) : null,
        !state.loading && !state.failed && state.entries.length === 0 ? h('div', { className: 'dshv-empty' }, tr('wordbook.empty')) : null,
        state.entries.map(entry => h(WordCard, { key: entry.word, entry, t: tr })),
      )
    }

    return {
      name: 'gloss',
      inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, dicts), 'gloss: locale')
        const t = ctx.locale.bind(NS)
        rpc = async (endpoint, payload, timeout = 20000) => {
          const controller = new AbortController()
          const timer = setTimeout(() => controller.abort(), timeout)
          try {
            const response = await fetch(CHANNEL, {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ endpoint, payload: payload ?? {} }),
              signal: controller.signal,
            })
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            const data = await response.json()
            if (!data || data.ok !== true) throw new Error(data && data.error && data.error.message ? data.error.message : 'Lookup failed.')
            return data.value
          } finally {
            clearTimeout(timer)
          }
        }
        openWordbook = () => { ctx.sidebarRight.openTab(KIND) }

        ctx.slots.inject('conversation.chat.text-interaction', () => ctx.slots.register({
          name: 'conversation.chat.text-interaction', key: 'quote', priority: -1, locale: NS,
        }, Surface))

        try {
          ctx.effect(() => ctx.sidebarRightTabs.register({
            id: TYPE_ID,
            kind: KIND,
            title: () => lookupText(t, 'wordbook.title'),
            guide: [{ id: 'wordbook', order: 40, title: () => lookupText(t, 'wordbook.title'), description: () => lookupText(t, 'wordbook.description') }],
          }), 'gloss: wordbook tab type')

          ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab', key: TYPE_ID, locale: NS,
          }, Wordbook))
        } catch (error) {
          console.error('gloss: wordbook tab registration failed', error)
        }
      },
    }
  },
})
