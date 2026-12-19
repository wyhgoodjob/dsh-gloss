window.__ModuleLoader__.load({
  id: 'dsh-gloss',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'gloss'
    const TYPE_ID = 'dsh-gloss/glossary'
    const KIND = 'gloss-glossary'
    const INBOX_TYPE_ID = 'dsh-gloss/inbox'
    const INBOX_KIND = 'gloss-inbox'
    const CLIENT_BUILD = '2026-12-19-streamed-gloss-auto-open'
    const CHANNEL = '/api/gloss'
    const SETTINGS_NAMESPACE = 'gloss'
    const MAX_CONTEXT = 1200
    const CONTEXT_BEFORE = 400
    const CONTEXT_AFTER = 700
    const INBOX_KEY = 'dsh-gloss:inbox:v1'
    const INBOX_LIMIT = 300
    const MAX_ACTIVE_LOOKUPS = 3

    const en = {
      'menu.explain': 'Explain',
      'menu.quote': 'Quote',
      'card.loading': 'Looking it up…',
      'card.failed': 'Could not look it up.',
      'card.retry': 'Try again',
      'card.save': 'Save',
      'card.saved': 'Saved',
      'card.savedEarlier': 'Saved earlier',
      'card.checkHere': 'Look up here',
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
      'inbox.title': 'Gloss Inbox',
      'inbox.description': 'Words you looked up while reading, kept out of the way.',
      'inbox.today': 'Today',
      'inbox.unique': 'unique',
      'inbox.pending': 'pending',
      'inbox.summary': 'Summary',
      'inbox.back': 'Back',
      'inbox.clear': 'Clear completed',
      'inbox.clearConfirm': 'Clear {count} completed inbox cards? This only empties the inbox; saved glossary entries stay.',
      'inbox.empty': 'No lookups yet. Select a word and press Explain.',
      'inbox.queued': 'Queued',
      'inbox.loading': 'Looking up…',
      'inbox.failed': 'Could not look it up.',
      'inbox.interrupted': 'Interrupted by a reload. Try again.',
      'inbox.retry': 'Try again',
      'inbox.keep': 'Keep',
      'inbox.kept': 'Kept',
      'inbox.remove': 'Dismiss',
      'inbox.open': 'Open',
      'inbox.openSession': 'Open session',
      'inbox.noSession': 'No session recorded for this card.',
      'inbox.archived': 'This session is archived. Unarchive it to open.',
      'inbox.missing': 'This session is unavailable. It may have been deleted.',
      'inbox.openFailed': 'Could not open this session.',
      'inbox.sourceNotLoaded': 'Opened the session, but the source message is not loaded.',
      'inbox.noSourceTurn': 'Opened the session, but this card has no source turn recorded.',
      'inbox.added': 'Added to Gloss Inbox',
      'inbox.already': 'Already in the inbox',
      'inbox.occurrences': 'occurrences',
      'inbox.copySummary': 'Copy summary',
      'inbox.copied': 'Copied',
      'inbox.context': 'Context',
      'inbox.session': 'Session',
      'inbox.savedEarlier': 'Saved earlier',
      'inbox.glossary': 'Glossary',
      'inbox.summaryEmpty': 'Nothing finished today yet.',
      'inbox.summaryNote': 'The same word can mean different things in different contexts. Occurrences are listed separately.',
      'inbox.earlier': 'Earlier',
      'inbox.yesterday': 'Yesterday',
      'inbox.justNow': 'just now',
      'inbox.details': 'Details',
      'inbox.hide': 'Hide',
      'settings.summary': 'Open the Gloss Inbox automatically after each lookup.',
      'settings.autoOpen.label': 'Open the sidebar after each lookup',
      'settings.autoOpen.hint': 'When on, Explain opens the Gloss Inbox right away. When off, lookups only show a notification with an Open button.',
      'settings.loading': 'Loading setting…',
      'settings.saving': 'Saving…',
      'settings.unavailable': 'This setting cannot be changed in the current profile.',
      'settings.saveFailed': 'Could not save this setting. Try again.',
    }
    const zh = {
      'menu.explain': '解释',
      'menu.quote': '引用',
      'card.loading': '查询中…',
      'card.failed': '查询失败。',
      'card.retry': '重试',
      'card.save': '保存',
      'card.saved': '已保存',
      'card.savedEarlier': '此前保存',
      'card.checkHere': '按本句重查',
      'card.speak': '朗读',
      'card.copy': '复制释义',
      'card.copied': '已复制',
      'card.stop': '停止',
      'card.close': '关闭',
      'card.wordbook': '生词本',
      'card.nothing': '没有选中文字。',
      'wordbook.title': '注解库',
      'wordbook.description': '阅读时收藏的上下文注解。',
      'wordbook.empty': '还没有注解。在对话里选中文字，点“收藏”保存。',
      'wordbook.saved': '个注解',
      'inbox.title': '划词注解',
      'inbox.description': '选中的词和短语的上下文注解，按时间排列。',
      'inbox.today': '今天',
      'inbox.unique': '个不同词条',
      'inbox.pending': '个查询中',
      'inbox.summary': '汇总',
      'inbox.back': '返回',
      'inbox.clear': '清空已完成卡片',
      'inbox.clearConfirm': '清空 {count} 张已完成的划词注解卡片？只清划词注解，注解库里的词不会删除。',
      'inbox.empty': '还没有划词注解。选中文字，点“解释”。',
      'inbox.queued': '排队中',
      'inbox.loading': '查询中…',
      'inbox.failed': '查询失败。',
      'inbox.interrupted': '页面刷新，查询中断了。重试即可。',
      'inbox.retry': '重试',
      'inbox.keep': '收藏',
      'inbox.kept': '已收藏',
      'inbox.remove': '忽略',
      'inbox.open': '打开',
      'inbox.openSession': '打开会话',
      'inbox.noSession': '这张卡没有记录会话。',
      'inbox.archived': '这个会话已归档，请先取消归档再打开。',
      'inbox.missing': '会话不可用，可能已被删除。',
      'inbox.openFailed': '无法打开这个会话。',
      'inbox.sourceNotLoaded': '已打开会话，但来源消息还没有加载。',
      'inbox.noSourceTurn': '已打开会话，但这张卡没有记录来源轮次。',
      'inbox.added': '已加入划词注解',
      'inbox.already': '划词注解里已有',
      'inbox.occurrences': '次出现',
      'inbox.copySummary': '复制汇总',
      'inbox.copied': '已复制',
      'inbox.context': '上下文',
      'inbox.session': '会话',
      'inbox.savedEarlier': '此前保存',
      'inbox.glossary': '注解库',
      'inbox.summaryEmpty': '今天还没有完成的查询。',
      'inbox.summaryNote': '同一个词在不同上下文里可能是不同意思，这里按每次出现分别列出，暂不合并。',
      'inbox.earlier': '更早',
      'inbox.yesterday': '昨天',
      'inbox.justNow': '刚刚',
      'inbox.details': '详情',
      'inbox.hide': '收起',
      'settings.summary': '查词后自动在右侧打开划词注解。',
      'settings.autoOpen.label': '查词后自动打开侧边栏',
      'settings.autoOpen.hint': '开启后，点“解释”会立即打开右侧的划词注解；关闭后只显示带“打开”按钮的通知。',
      'settings.loading': '正在读取设置…',
      'settings.saving': '正在保存…',
      'settings.unavailable': '当前配置下无法修改这个选项。',
      'settings.saveFailed': '保存设置失败，请重试。',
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
.dshv-zh{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:4px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dshv-saved{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font:var(--dsw-font-xxs-12);line-height:1.4;margin-top:6px;color:var(--dsw-alias-label-secondary)}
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
.dshv-inbox{display:flex;flex-direction:column;gap:10px;padding:12px;overflow:auto;height:100%;box-sizing:border-box}
.dshv-inbox-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:0 2px}
.dshv-inbox-title{font:var(--dsw-font-base-strong-16)}
.dshv-inbox-meta{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);margin-top:2px;line-height:1.4}
.dshv-inbox-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.dshv-inbox-btn{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);background:transparent;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:3px 8px;cursor:pointer;white-space:nowrap}
.dshv-inbox-btn:hover{background:var(--dsw-alias-button-floating-hover);color:var(--dsw-alias-label-primary)}
.dshv-inbox-btn[disabled]{opacity:.45;cursor:default}
.dshv-inbox-day{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);margin:6px 2px 0;letter-spacing:.03em;text-transform:uppercase}
.dshv-icard{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 11px;background:var(--dsw-alias-bg-layer-1);user-select:text;-webkit-user-select:text}
.dshv-icard:hover{border-color:var(--dsw-alias-border-l2)}
.dshv-icard[data-status="error"]{border-color:var(--dsw-alias-state-error-primary)}
.dshv-ihead{display:flex;align-items:baseline;gap:8px}
.dshv-iword{font:var(--dsw-font-base-strong-16);overflow-wrap:anywhere}
.dshv-ipos{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);font-style:italic}
.dshv-ispacer{flex:1 1 auto}
.dshv-istatus{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-label-secondary);display:inline-block;flex:0 0 auto}
.dshv-istatus[data-s="queued"],.dshv-istatus[data-s="loading"]{background:var(--dsw-alias-brand-primary);animation:dshv-pulse 1.2s ease-in-out infinite}
.dshv-istatus[data-s="done"]{background:var(--dsw-alias-state-success-primary,#3fb950)}
.dshv-istatus[data-s="error"]{background:var(--dsw-alias-state-error-primary)}
@keyframes dshv-pulse{0%,100%{opacity:.35}50%{opacity:1}}
.dshv-iskel{height:9px;border-radius:4px;background:var(--dsw-alias-border-l1);margin-top:7px;animation:dshv-pulse 1.2s ease-in-out infinite}
.dshv-iskel.short{width:55%}
.dshv-ictx{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-label-secondary);margin-top:7px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.dshv-isrc{font:var(--dsw-font-xxs-12);line-height:1.4;color:var(--dsw-alias-label-secondary);margin-top:5px;opacity:.8;overflow-wrap:anywhere}
.dshv-isrc-link{display:block;padding:0;border:none;background:transparent;text-align:left;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.dshv-isrc-link:hover{color:var(--dsw-alias-label-primary);opacity:1}
.dshv-source-flash{animation:dshv-source-flash 3s ease-out;outline:2px solid transparent;outline-offset:3px;border-radius:8px}
@keyframes dshv-source-flash{0%{background-color:rgba(107,158,255,.24);outline-color:rgba(107,158,255,.95);box-shadow:0 0 0 2px rgba(107,158,255,.45),0 0 30px rgba(107,158,255,.28)}55%{background-color:rgba(107,158,255,.13);outline-color:rgba(107,158,255,.55);box-shadow:0 0 0 2px rgba(107,158,255,.22),0 0 22px rgba(107,158,255,.16)}100%{background-color:transparent;outline-color:transparent;box-shadow:none}}
.dshv-source-overlay{position:fixed;box-sizing:border-box;pointer-events:none;z-index:2147483000;border-radius:10px;border:2px solid rgba(107,158,255,.95);background:rgba(107,158,255,.10);box-shadow:0 0 0 4px rgba(107,158,255,.18),0 0 28px rgba(107,158,255,.35);animation:dshv-source-overlay 2.8s ease-out forwards}
.dshv-source-line{position:fixed;box-sizing:border-box;pointer-events:none;z-index:2147483000;border-radius:0;background:rgba(107,158,255,.10);animation:dshv-source-overlay 2.8s ease-out forwards}
.dshv-source-word{position:absolute;box-sizing:border-box;border-radius:6px;border:2px solid rgba(107,158,255,.95);background:rgba(107,158,255,.16);box-shadow:0 0 0 4px rgba(107,158,255,.16),0 0 24px rgba(107,158,255,.30)}
@keyframes dshv-source-overlay{0%,58%{opacity:1}100%{opacity:0}}
.dshv-iactions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px}
.dshv-iactions .dshv-icon{width:22px;height:22px}
.dshv-summary{display:flex;flex-direction:column;gap:10px}
.dshv-summary-note{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-label-secondary);padding:0 2px}
.dshv-summary-group{border-top:1px solid var(--dsw-alias-border-l1);padding-top:8px}
.dshv-summary-word{display:flex;align-items:baseline;gap:8px;font:var(--dsw-font-base-strong-16);overflow-wrap:anywhere}
.dshv-summary-count{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);font-weight:400}
.dshv-summary-occ{border-left:2px solid var(--dsw-alias-border-l2);padding:2px 0 2px 8px;margin-top:7px}
.dshv-summary-occ .dshv-meaning{margin-top:0}
.dshv-summary-occ .dshv-ictx{margin-top:4px}
.dshv-setting{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px 14px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshv-setting-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
.dshv-setting-label{font:var(--dsw-font-xs-13)}
.dshv-setting-hint{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-label-secondary)}
.dshv-setting-note{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-label-secondary)}
.dshv-setting-error{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-state-error-primary)}
.dshv-switch{box-sizing:border-box;position:relative;flex:0 0 auto;width:36px;height:20px;margin-top:2px;padding:2px;border:0;border-radius:999px;corner-shape:round;background:var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));cursor:pointer}
.dshv-switch[aria-checked="true"]{background:var(--dsw-alias-brand-primary)}
.dshv-switch:disabled{cursor:default;opacity:.5}
.dshv-switch:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary));outline-offset:2px}
.dshv-switch-thumb{display:block;width:16px;height:16px;border-radius:50%;corner-shape:round;background:var(--dsw-alias-label-primary-foreground,var(--dsw-alias-bg-base));transition:transform 120ms ease}
.dshv-switch[aria-checked="false"] .dshv-switch-thumb{background:var(--dsw-alias-switch-thumb,var(--dsw-alias-label-primary-foreground,var(--dsw-alias-bg-base)))}
.dshv-switch[aria-checked="true"] .dshv-switch-thumb{transform:translateX(16px)}
.dshv-toast{position:fixed;right:20px;bottom:20px;z-index:2147483000;display:flex;align-items:center;gap:10px;max-width:min(360px,calc(100vw - 32px));background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l2);box-shadow:var(--dsw-elevation-panel);border-radius:10px;padding:9px 12px;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13)}
.dshv-toast button{font:inherit;color:var(--dsw-alias-brand-primary);background:transparent;border:none;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:2px;white-space:nowrap}
`

    if (typeof document !== 'undefined') {
      let tag = document.querySelector('style[data-plugin-css="dsh-gloss"]')
      if (tag === null) {
        tag = document.createElement('style')
        tag.dataset.plugin = 'dsh-gloss'
        tag.dataset.pluginCss = 'dsh-gloss'
        document.head.appendChild(tag)
      }
      tag.textContent = CSS
    }

    let rpc = async () => { throw new Error('The lookup service is not ready.') }

    /**
     * Read one streaming lookup. The host writes completed field sets as JSON
     * lines; an older host answers the plain lookup endpoint instead, so fall
     * back once when it reports that this endpoint is unknown.
     */
    async function streamLookup(payload, onPartial, timeout = 30000) {
      const controller = new AbortController()
      let timer
      const arm = () => {
        if (timer !== undefined) clearTimeout(timer)
        timer = setTimeout(() => controller.abort(), timeout)
      }
      arm()
      try {
        const response = await fetch(CHANNEL, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ endpoint: 'lookup-stream', payload }),
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const contentType = response.headers.get('content-type') ?? ''
        if (!contentType.includes('application/x-ndjson')) {
          const data = await response.json()
          if (data && data.ok === true) return data.value
          const message = data && data.error && data.error.message ? data.error.message : 'Lookup failed.'
          if (/unknown endpoint/iu.test(String(message))) return await rpc('lookup', payload, timeout)
          throw new Error(message)
        }
        if (response.body === null) throw new Error('The lookup reply could not be read.')
        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''
        let final
        const consume = line => {
          const trimmed = line.trim()
          if (trimmed === '') return
          let message
          try { message = JSON.parse(trimmed) } catch { throw new Error('The lookup reply could not be read.') }
          if (message?.type === 'partial') {
            if (onPartial !== undefined) onPartial(message.value)
            return
          }
          if (message?.type === 'error') throw new Error(message.error?.message || 'Lookup failed.')
          if (message?.type === 'done') { final = message.value; return }
          throw new Error('The lookup reply could not be read.')
        }
        for (;;) {
          const chunk = await reader.read()
          if (chunk.done) break
          arm()
          buffer += decoder.decode(chunk.value, { stream: true })
          let newline = buffer.indexOf('\n')
          while (newline !== -1) {
            consume(buffer.slice(0, newline))
            buffer = buffer.slice(newline + 1)
            newline = buffer.indexOf('\n')
          }
        }
        buffer += decoder.decode()
        for (const line of buffer.split('\n')) consume(line)
        if (final === undefined) throw new Error('The lookup ended without a result.')
        return final
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.name === 'AbortError') {
          throw new Error('The lookup took too long. Try again.')
        }
        throw error
      } finally {
        if (timer !== undefined) clearTimeout(timer)
      }
    }

    const bus = {
      listeners: new Set(),
      bump() { for (const listener of [...bus.listeners]) listener() },
      subscribe(listener) { bus.listeners.add(listener); return () => bus.listeners.delete(listener) },
    }

    let openInbox = () => {}
    let openWordbook = () => {}
    let openSource = () => {}
    let autoOpenInbox = () => true
    let sourceFlashTimer = null
    let sourceFlashElement = null
    let sourceFlashAnimation = null
    let sourceOverlayElement = null
    let sourceFlashToken = 0
    let inboxToast = null
    let inboxToastTimer = null

    /** Stable identity for one inbox entry. */
    function newId() {
      try {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
      } catch {}
      return `gloss-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    }

    /** Local calendar day key. */
    function dayKey(value) {
      return new Date(value).toDateString()
    }

    /** Display a local clock time. */
    function clock(value) {
      try { return new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } catch { return '' }
    }

    /** Auto-captured lookups, newest first. */
    const inbox = {
      items: [],
      listeners: new Set(),
      loaded: false,
      init() {
        if (this.loaded) return
        this.loaded = true
        try {
          const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(INBOX_KEY)
          if (raw !== null) {
            const parsed = JSON.parse(raw)
            if (Array.isArray(parsed)) {
              this.items = parsed
                .filter(item => item !== null && typeof item === 'object' && typeof item.id === 'string' && typeof item.word === 'string')
                .map(item => item.status === 'queued' || item.status === 'loading'
                  ? { ...item, status: 'error', error: '', interrupted: true }
                  : item)
            }
          }
        } catch {}
        this.prune()
        this.persist()
      },
      keyOf(word, context) {
        return `${String(word).toLowerCase()}\u0000${String(context)}`
      },
      snapshot() { return [...this.items] },
      has(id) { return this.items.some(item => item.id === id) },
      get(id) { return this.items.find(item => item.id === id) },
      add(entry) {
        const key = this.keyOf(entry.word, entry.context)
        const today = dayKey(Date.now())
        const existing = this.items.find(item => item.key === key && dayKey(item.createdAt) === today)
        if (existing !== undefined) return { item: existing, existing: true }
        const item = {
          id: newId(),
          key,
          word: entry.word,
          context: entry.context,
          sessionId: String(entry.sessionId ?? ''),
          source: entry.source ?? {},
          createdAt: Date.now(),
          status: 'queued',
          result: undefined,
          error: '',
          saved: false,
        }
        this.items.unshift(item)
        this.prune()
        this.persist()
        this.emit()
        return { item, existing: false }
      },
      update(id, patch, save = true) {
        const index = this.items.findIndex(item => item.id === id)
        if (index === -1) return undefined
        this.items[index] = { ...this.items[index], ...patch }
        if (save) this.persist()
        this.emit()
        return this.items[index]
      },
      remove(id) {
        const before = this.items.length
        this.items = this.items.filter(item => item.id !== id)
        if (this.items.length === before) return
        this.persist()
        this.emit()
      },
      clearDone() {
        this.items = this.items.filter(item => item.status !== 'done')
        this.persist()
        this.emit()
      },
      pendingCount() {
        return this.items.filter(item => item.status === 'queued' || item.status === 'loading').length
      },
      today() {
        const key = dayKey(Date.now())
        return this.items.filter(item => dayKey(item.createdAt) === key)
      },
      prune() {
        this.items.sort((left, right) => (right.createdAt ?? 0) - (left.createdAt ?? 0))
        if (this.items.length > INBOX_LIMIT) this.items = this.items.slice(0, INBOX_LIMIT)
      },
      persist() {
        try {
          if (typeof localStorage !== 'undefined') localStorage.setItem(INBOX_KEY, JSON.stringify(this.items))
        } catch {}
      },
      subscribe(listener) {
        this.listeners.add(listener)
        return () => this.listeners.delete(listener)
      },
      emit() { for (const listener of [...this.listeners]) listener() },
    }

    inbox.init()

    /** One small, non-blocking toast for inbox feedback. */
    function hideToast() {
      if (inboxToastTimer !== null) { clearTimeout(inboxToastTimer); inboxToastTimer = null }
      if (inboxToast !== null) { inboxToast.remove(); inboxToast = null }
    }

    function showToast(message, actionLabel, action) {
      if (typeof document === 'undefined') return
      hideToast()
      const element = document.createElement('div')
      element.className = 'dshv-toast'
      const label = document.createElement('span')
      label.textContent = message
      element.appendChild(label)
      if (actionLabel !== undefined && action !== undefined) {
        const button = document.createElement('button')
        button.type = 'button'
        button.textContent = actionLabel
        button.addEventListener('click', () => { action(); hideToast() })
        element.appendChild(button)
      }
      document.body.appendChild(element)
      inboxToast = element
      inboxToastTimer = setTimeout(hideToast, 4500)
    }

    /** Queue lookups so one reading session can request several words at once. */
    const lookupQueue = []
    const activeLookups = new Set()

    function enqueueLookup(item) {
      if (item === undefined || item === null) return
      if (activeLookups.has(item.id) || lookupQueue.some(entry => entry.id === item.id)) return
      lookupQueue.push(item)
      pumpLookups()
    }

    function pumpLookups() {
      while (activeLookups.size < MAX_ACTIVE_LOOKUPS && lookupQueue.length > 0) {
        const item = lookupQueue.shift()
        if (!inbox.has(item.id)) continue
        const current = inbox.get(item.id)
        if (current === undefined || current.status === 'done') continue
        activeLookups.add(item.id)
        inbox.update(item.id, { status: 'loading', error: '', interrupted: false })
        streamLookup(
          { text: item.word, context: item.context, sessionId: item.sessionId, fresh: item.fresh === true },
          value => {
            if (value === undefined || value === null) return
            const current = inbox.get(item.id)
            if (current === undefined || current.status !== 'loading') return
            inbox.update(item.id, { result: { ...(current.result ?? {}), ...value } }, false)
          },
          30000,
        )
          .then(value => {
            inbox.update(item.id, {
              status: 'done',
              result: value,
              saved: Boolean(value.saved),
              error: '',
              interrupted: false,
              fresh: false,
            })
          })
          .catch(error => {
            inbox.update(item.id, {
              status: 'error',
              error: error instanceof Error ? error.message : String(error),
              interrupted: false,
            })
          })
          .finally(() => {
            activeLookups.delete(item.id)
            pumpLookups()
          })
      }
    }

    function useInbox() {
      const [items, setItems] = React.useState(() => inbox.snapshot())
      React.useEffect(() => {
        setItems(inbox.snapshot())
        return inbox.subscribe(() => setItems(inbox.snapshot()))
      }, [])
      return items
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

    let lastSelection = null

    /** Remember the last real message selection before a click can collapse it. */
    function rememberSelection() {
      try {
        const selection = window.getSelection()
        if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return
        const range = selection.getRangeAt(0)
        const node = range.startContainer
        const element = node && node.nodeType === 3 ? node.parentElement : node
        if (!element || !element.closest || element.closest('[data-text-interaction-source]') === null) return
        lastSelection = { range: range.cloneRange(), text: selection.toString() }
      } catch {}
    }

    /** A text window around the live selection, or the last real message selection. */
    function contextAround(expectedText) {
      try {
        let range
        const live = window.getSelection()
        const matchesLive = expectedText === undefined || (live !== null && live.toString() === expectedText)
        if (live && live.rangeCount > 0 && !live.isCollapsed && matchesLive) range = live.getRangeAt(0)
        else if (lastSelection !== null) range = lastSelection.range
        else if (live && live.rangeCount > 0 && !live.isCollapsed) range = live.getRangeAt(0)
        if (range === undefined) return ''
        const selected = (range.toString() || expectedText || lastSelection?.text || '').trim()
        const node = range.startContainer
        const element = node && node.nodeType === 3 ? node.parentElement : node
        const source = element && element.closest ? element.closest('[data-text-interaction-source]') : null
        const block = element && element.closest ? element.closest('p,li,blockquote,td,th,pre,h1,h2,h3,h4,h5,h6') : null
        const root = block ?? source
        if (!root) return selected.replace(/\s+/gu, ' ').slice(0, MAX_CONTEXT)
        const raw = root.textContent ?? ''
        let offset = 0
        try {
          const before = range.cloneRange()
          before.selectNodeContents(root)
          before.setEnd(range.startContainer, range.startOffset)
          offset = before.toString().length
        } catch {}
        if (offset === 0 && selected !== '') {
          const found = raw.indexOf(selected)
          if (found > 0) offset = found
        }
        const from = Math.max(0, offset - CONTEXT_BEFORE)
        const to = Math.min(raw.length, offset + selected.length + CONTEXT_AFTER)
        const context = raw.slice(from, to).replace(/\s+/gu, ' ').trim().slice(0, MAX_CONTEXT)
        return context !== '' ? context : selected.replace(/\s+/gu, ' ').slice(0, MAX_CONTEXT)
      } catch {
        return lastSelection?.text?.replace(/\s+/gu, ' ').slice(0, MAX_CONTEXT) ?? ''
      }
    }

    /** Lightweight provenance for an inbox entry; the context is the real evidence. */
    function sourceAround() {
      try {
        const selection = window.getSelection()
        const node = selection?.anchorNode
        const element = node && node.nodeType === 3 ? node.parentElement : node
        return {
          nodeKey: element?.closest?.('[data-chat-node-key]')?.getAttribute('data-chat-node-key') ?? '',
          turn: element?.closest?.('[data-chat-turn]')?.getAttribute('data-chat-turn') ?? '',
        }
      } catch {
        return {}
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

    /** The selection pill: Explain drops a card into the inbox and closes. */
    function Surface(props) {
      const { readText, dismiss, clearSelection, inputActions, sessionId } = props
      const tr = key => lookupText(props.t, key)

      const explain = () => {
        const selected = readText()
        if (!selected) { dismiss(); return }
        const context = contextAround(selected)
        const added = inbox.add({ word: selected, context, sessionId, source: sourceAround() })
        dismiss()
        if (added.existing) {
          if (added.item.status === 'error') {
            inbox.update(added.item.id, { status: 'queued', error: '', interrupted: false, fresh: false })
            enqueueLookup({ ...added.item, status: 'queued', fresh: false })
          }
        } else {
          enqueueLookup(added.item)
        }
        if (autoOpenInbox() && openInbox()) return
        const message = added.existing
          ? tr('inbox.already')
          : `${tr('inbox.added')} · ${inbox.pendingCount()} ${tr('inbox.pending')}`
        showToast(message, tr('inbox.open'), openInbox)
      }

      const quote = () => {
        const selected = readText()
        if (selected && inputActions && inputActions.insertQuote(selected)) {
          clearSelection()
          dismiss()
        }
      }

      return h('div', { className: 'dshv-menu', role: 'group' },
        h('button', { type: 'button', className: 'dshv-menu-btn', onClick: explain, onPointerDown: event => event.preventDefault() }, tr('menu.explain')),
        h('button', { type: 'button', className: 'dshv-menu-btn', onClick: quote, onPointerDown: event => event.preventDefault() }, tr('menu.quote')),
      )
    }

    /** The tab label, with a live count of pending lookups. */
    function InboxTitle(props) {
      const items = useInbox()
      const pending = items.filter(item => item.status === 'queued' || item.status === 'loading').length
      return h('span', null, `${lookupText(props.t, 'inbox.title')}${pending > 0 ? ` (${pending})` : ''}`)
    }

    function shortSession(value) {
      const id = String(value ?? '')
      if (id === '') return ''
      return id.length > 10 ? `${id.slice(0, 6)}…` : id
    }

    function sourceLine(item, tr) {
      const parts = []
      if (item.sessionId) parts.push(`${tr('inbox.session')} ${shortSession(item.sessionId)}`)
      if (item.source !== undefined && item.source !== null && item.source.turn) parts.push(`#${item.source.turn}`)
      if (item.createdAt) parts.push(clock(item.createdAt))
      return parts.join(' · ')
    }

    /** Escape a value used inside an attribute selector. */
    function selectorValue(value) {
      if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(String(value))
      return String(value).replace(/["\\]/gu, '\\$&')
    }

    /** Find the selected word inside the source node, preferring the context match. */
    function findWordRange(root, word, context) {
      const needle = String(word ?? '').trim()
      if (needle === '' || typeof document === 'undefined') return null
      const walker = document.createTreeWalker(root, typeof NodeFilter === 'undefined' ? 4 : NodeFilter.SHOW_TEXT)
      const parts = []
      let text = ''
      let node = walker.nextNode()
      while (node !== null) {
        const value = node.nodeValue ?? ''
        if (value !== '') {
          parts.push({ node, start: text.length, end: text.length + value.length })
          text += value
        }
        node = walker.nextNode()
      }
      const lower = text.toLowerCase()
      const target = needle.toLowerCase()
      const indices = []
      let at = lower.indexOf(target)
      while (at !== -1) {
        indices.push(at)
        at = lower.indexOf(target, at + Math.max(1, target.length))
      }
      if (indices.length === 0) return null
      const haystack = String(context ?? '').toLowerCase()
      const score = index => {
        if (haystack === '') return 0
        let hits = 0
        for (let offset = Math.max(0, index - 320); offset < Math.min(lower.length, index + 320); offset += 24) {
          const chunk = lower.slice(offset, offset + 24)
          if (chunk.length >= 12 && haystack.includes(chunk)) hits += 1
        }
        return hits
      }
      const picked = indices.map(index => ({ index, hits: score(index) })).sort((left, right) => right.hits - left.hits)[0].index
      const start = picked
      const end = picked + needle.length
      const startPart = parts.find(part => start >= part.start && start < part.end)
      const endPart = [...parts].reverse().find(part => end > part.start && end <= part.end)
      if (startPart === undefined || endPart === undefined) return null
      try {
        const range = document.createRange()
        range.setStart(startPart.node, start - startPart.start)
        range.setEnd(endPart.node, end - endPart.start)
        return range
      } catch {
        return null
      }
    }

    /**
     * Reveal the source after opening its session. Prefer the selected word
     * inside the source node; fall back to the source node or its turn.
     * The chat can re-render and snap back to the tail, so locate the target
     * again on every correction instead of holding a detached node.
     */
    function flashSource(item, sessionId, onMissing) {
      if (typeof document === 'undefined' || item === undefined || item === null) return
      const source = item.source === undefined || item.source === null ? {} : item.source
      const nodeKey = source.nodeKey === undefined || source.nodeKey === null ? '' : String(source.nodeKey)
      const turn = source.turn === undefined || source.turn === null || source.turn === '' ? '' : String(source.turn)
      if (nodeKey === '' && turn === '') return
      const session = sessionId === undefined || sessionId === null ? '' : String(sessionId)
      const scopeSelector = session === '' ? '' : `[data-conversation-session="${selectorValue(session)}"]`
      console.info('[gloss] flash source', { session, nodeKey, turn, word: item.word })
      const token = ++sourceFlashToken
      const started = Date.now()
      if (sourceFlashTimer !== null) { clearTimeout(sourceFlashTimer); sourceFlashTimer = null }
      if (sourceFlashAnimation !== null) { sourceFlashAnimation.cancel(); sourceFlashAnimation = null }
      if (sourceOverlayElement !== null) { sourceOverlayElement.remove(); sourceOverlayElement = null }
      if (sourceFlashElement !== null) { sourceFlashElement.classList.remove('dshv-source-flash'); sourceFlashElement = null }
      const nodeSelector = nodeKey === '' ? '' : `[data-chat-node-key="${selectorValue(nodeKey)}"]`
      const turnSelector = turn === '' ? '' : `[data-chat-turn="${selectorValue(turn)}"]`
      let useTurn = nodeSelector === ''
      let target
      let wordRange = null
      let overlayElement = null
      let wordElement = null
      let overlayKind = ''
      let overlaySkippedLogged = false
      const collect = selector => selector === ''
        ? []
        : [...document.querySelectorAll(selector)]
          .map(element => ({ element, rect: element.getBoundingClientRect() }))
          .filter(entry => entry.rect.width > 4 && entry.rect.height > 4)
          .sort((left, right) => (right.rect.width * right.rect.height) - (left.rect.width * left.rect.height))
      const locate = () => {
        if (target !== undefined && target.isConnected) return true
        const scope = scopeSelector === '' ? document : document.querySelector(scopeSelector)
        const selector = useTurn ? turnSelector : nodeSelector
        const candidate = scope === null || selector === '' ? undefined : collect(selector)[0]?.element
        if (candidate === undefined) return false
        target = candidate
        wordRange = findWordRange(target, item.word, item.context)
        console.info('[gloss] source relocate', { session, nodeKey, turn, word: wordRange !== null, connected: target.isConnected })
        return true
      }
      const box = () => {
        if (wordRange !== null) {
          const rangeBox = wordRange.getBoundingClientRect()
          if (rangeBox.width > 4 && rangeBox.height > 4) return rangeBox
          if (target !== undefined) wordRange = findWordRange(target, item.word, item.context)
          const retry = wordRange === null ? null : wordRange.getBoundingClientRect()
          if (retry !== null && retry.width > 4 && retry.height > 4) return retry
        }
        return target === undefined ? null : target.getBoundingClientRect()
      }
      const intent = scroller => {
        if (scroller === null || typeof WheelEvent !== 'function') return
        try {
          scroller.dispatchEvent(new WheelEvent('wheel', { deltaY: -120, bubbles: true, cancelable: true }))
        } catch {}
      }
      const lineBox = wordBox => {
        const start = wordRange === null ? null : wordRange.startContainer
        let element = start !== null && start.nodeType === 3 ? start.parentElement : start
        let block = element
        while (block !== null && block !== target && !(block instanceof HTMLElement && /^(P|LI|H1|H2|H3|H4|H5|H6|BLOCKQUOTE|PRE|TD|TH|DD|DT)$/u.test(block.tagName))) block = block.parentElement
        const base = block instanceof HTMLElement ? block.getBoundingClientRect() : target.getBoundingClientRect()
        const left = Math.max(8, Math.min(base.left, wordBox.left) - 10)
        const right = Math.min(window.innerWidth - 8, Math.max(base.right, wordBox.right) + 10)
        const top = Math.max(8, wordBox.top - 7)
        const bottom = Math.min(window.innerHeight - 8, wordBox.bottom + 7)
        if (right - left < 4 || bottom - top < 4) return null
        return { left, top, width: right - left, height: bottom - top }
      }
      const resetOverlay = () => {
        if (overlayElement !== null) overlayElement.remove()
        overlayElement = null
        wordElement = null
        overlayKind = ''
        sourceOverlayElement = null
      }
      const paint = () => {
        if (token !== sourceFlashToken || !locate()) return
        const current = box()
        if (current === null) return
        if (wordRange !== null) {
          const line = lineBox(current)
          if (line === null) {
            resetOverlay()
            if (!overlaySkippedLogged) {
              overlaySkippedLogged = true
              console.info('[gloss] source overlay skipped', { top: current.top, bottom: current.bottom, left: current.left, right: current.right, word: true })
            }
            return
          }
          const padX = 6
          const padY = 4
          const word = {
            left: current.left - padX - line.left,
            top: current.top - padY - line.top,
            width: current.width + padX * 2,
            height: current.height + padY * 2,
          }
          if (overlayElement !== null && overlayKind !== 'line') resetOverlay()
          if (overlayElement === null) {
            const container = document.createElement('div')
            container.className = 'dshv-source-line'
            const inner = document.createElement('div')
            inner.className = 'dshv-source-word'
            container.appendChild(inner)
            document.body.appendChild(container)
            overlayElement = container
            wordElement = inner
            overlayKind = 'line'
            sourceOverlayElement = container
            console.info('[gloss] source line overlay', { line, word })
            setTimeout(() => {
              container.remove()
              if (sourceOverlayElement === container) sourceOverlayElement = null
            }, 2900)
          }
          Object.assign(overlayElement.style, {
            left: `${line.left}px`, top: `${line.top}px`, width: `${line.width}px`, height: `${line.height}px`,
          })
          Object.assign(wordElement.style, {
            left: `${word.left}px`, top: `${word.top}px`, width: `${word.width}px`, height: `${word.height}px`,
          })
          return
        }
        const left = Math.max(8, current.left)
        const top = Math.max(8, current.top)
        const right = Math.min(window.innerWidth - 8, current.right)
        const bottom = Math.min(window.innerHeight - 8, current.bottom)
        if (right - left < 4 || bottom - top < 4) {
          resetOverlay()
          if (!overlaySkippedLogged) {
            overlaySkippedLogged = true
            console.info('[gloss] source overlay skipped', { top: current.top, bottom: current.bottom, left: current.left, right: current.right, word: false })
          }
          return
        }
        if (overlayElement !== null && overlayKind !== 'target') resetOverlay()
        if (overlayElement === null) {
          const element = document.createElement('div')
          element.className = 'dshv-source-overlay'
          Object.assign(element.style, {
            position: 'fixed', pointerEvents: 'none', zIndex: '2147483000', boxSizing: 'border-box', borderRadius: '8px',
            border: '2px solid rgba(107,158,255,.95)', background: 'rgba(107,158,255,.10)',
            boxShadow: '0 0 0 4px rgba(107,158,255,.18), 0 0 28px rgba(107,158,255,.35)',
            left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px`,
          })
          document.body.appendChild(element)
          overlayElement = element
          overlayKind = 'target'
          sourceOverlayElement = element
          console.info('[gloss] source overlay', { left, top, width: right - left, height: bottom - top, word: false })
          setTimeout(() => {
            element.remove()
            if (sourceOverlayElement === element) sourceOverlayElement = null
          }, 2900)
        } else {
          Object.assign(overlayElement.style, {
            left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px`,
          })
        }
      }
      const reveal = force => {
        if (token !== sourceFlashToken || !locate()) return
        const current = box()
        if (current === null) return
        const scroller = target.closest('[data-conversation-scroll]')
        if (scroller !== null) {
          const frame = scroller.getBoundingClientRect()
          const visibleTop = frame.top + 40
          const visibleBottom = frame.top + scroller.clientHeight - 40
          if (force || current.top < visibleTop || current.bottom > visibleBottom) {
            intent(scroller)
            const top = current.top - frame.top + scroller.scrollTop - scroller.clientHeight / 2
            scroller.scrollTop = Math.max(0, top)
          }
        } else {
          target.scrollIntoView({ block: 'center', behavior: 'auto' })
        }
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(paint)
        else paint()
      }
      const attempt = () => {
        if (token !== sourceFlashToken) return
        if (locate()) {
          const rect = box()
          if (rect !== null) {
            console.info('[gloss] source target', { session, nodeKey, turn, tag: target.tagName, word: wordRange !== null, connected: target.isConnected })
            console.info('[gloss] source rect', { top: rect.top, left: rect.left, width: rect.width, height: rect.height, viewport: window.innerHeight })
          }
          if (wordRange === null && target !== undefined) {
            target.classList.remove('dshv-source-flash')
            void target.offsetWidth
            target.classList.add('dshv-source-flash')
            sourceFlashElement = target
            if (typeof target.animate === 'function') {
              try {
                sourceFlashAnimation = target.animate([
                  { backgroundColor: 'rgba(107,158,255,.24)', boxShadow: '0 0 0 2px rgba(107,158,255,.95), 0 0 30px rgba(107,158,255,.28)' },
                  { backgroundColor: 'rgba(107,158,255,.13)', boxShadow: '0 0 0 2px rgba(107,158,255,.55), 0 0 22px rgba(107,158,255,.16)' },
                  { backgroundColor: 'transparent', boxShadow: '0 0 0 0 rgba(107,158,255,0)' },
                ], { duration: 3000, easing: 'ease-out' })
              } catch {
                sourceFlashAnimation = null
              }
            }
            sourceFlashTimer = setTimeout(() => {
              if (sourceFlashAnimation !== null) { sourceFlashAnimation.cancel(); sourceFlashAnimation = null }
              target?.classList.remove('dshv-source-flash')
              if (sourceFlashElement === target) sourceFlashElement = null
              sourceFlashTimer = null
            }, 3200)
          }
          reveal(true)
          const deadline = performance.now() + 2800
          const tick = () => {
            if (token !== sourceFlashToken) return
            reveal(false)
            if (typeof requestAnimationFrame === 'function' && performance.now() < deadline) requestAnimationFrame(tick)
          }
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(tick)
          return
        }
        if (!useTurn && turnSelector !== '' && Date.now() - started > 1200) {
          useTurn = true
          setTimeout(attempt, 50)
          return
        }
        if (Date.now() - started < 4000) { setTimeout(attempt, 100); return }
        console.info('[gloss] source node not found', { session, nodeKey, turn, scope: scopeSelector !== '' })
        if (onMissing) onMissing()
      }
      attempt()
    }

    /** One card in the inbox: queued, loading, done, or failed. */
    function InboxCard({ item, t, speaking, copied, onSpeak, onCopy, onKeep, onRefresh, onRemove, onRetry, onOpenSource }) {
      const tr = key => lookupText(t, key)
      const [open, setOpen] = React.useState(false)
      const result = item.result
      const partial = result ?? {}
      const status = item.status ?? 'queued'
      const done = status === 'done' && result !== undefined && result !== null
      const hasMeaning = typeof partial.meaning === 'string' && partial.meaning !== ''
      const hasDetails = Boolean(partial.example) || Boolean(partial.note)
      const sourceText = sourceLine(item, tr)
      const source = sourceText === '' ? null : h('button', {
        type: 'button', className: 'dshv-isrc dshv-isrc-link',
        title: tr('inbox.openSession'), 'aria-label': tr('inbox.openSession'),
        onClick: () => { console.info('[gloss] source click', { id: item.id, source: item.source }); onOpenSource() },
        onPointerDown: event => event.preventDefault(),
      }, sourceText)

      const head = h('div', { className: 'dshv-ihead' },
        h('span', { className: 'dshv-istatus', 'data-s': status, 'aria-hidden': true }),
        h('span', { className: 'dshv-iword' }, item.word),
        partial.ipa ? h('span', { className: 'dshv-ipa' }, partial.ipa) : null,
        partial.pos ? h('span', { className: 'dshv-ipos' }, partial.pos) : null,
        h('span', { className: 'dshv-ispacer' }),
      )

      if (status === 'queued' || status === 'loading') {
        return h('div', { className: 'dshv-icard', 'data-status': status },
          head,
          hasMeaning ? h('div', { className: 'dshv-meaning' }, partial.meaning) : h('div', { className: 'dshv-iskel' }),
          hasMeaning
            ? (partial.zh ? h('div', { className: 'dshv-zh' }, partial.zh) : null)
            : h('div', { className: 'dshv-iskel short' }),
          open && partial.example ? h('div', { className: 'dshv-example' }, `“${partial.example}”`) : null,
          open && partial.note ? h('div', { className: 'dshv-note' }, partial.note) : null,
          item.context ? h('div', { className: 'dshv-ictx', title: item.context }, item.context) : null,
          h('div', { className: 'dshv-isrc' }, status === 'queued' ? tr('inbox.queued') : tr('inbox.loading')),
          source,
          h('div', { className: 'dshv-iactions' },
            hasDetails ? h('button', { type: 'button', className: 'dshv-link', onClick: () => setOpen(value => !value), onPointerDown: event => event.preventDefault() }, open ? tr('inbox.hide') : tr('inbox.details')) : null,
            h('button', { type: 'button', className: 'dshv-link', onClick: onRemove, onPointerDown: event => event.preventDefault() }, tr('inbox.remove')),
          ),
        )
      }

      if (status === 'error' || !done) {
        return h('div', { className: 'dshv-icard', 'data-status': 'error' },
          head,
          hasMeaning ? h('div', { className: 'dshv-meaning' }, partial.meaning) : null,
          hasMeaning && partial.zh ? h('div', { className: 'dshv-zh' }, partial.zh) : null,
          open && partial.example ? h('div', { className: 'dshv-example' }, `“${partial.example}”`) : null,
          open && partial.note ? h('div', { className: 'dshv-note' }, partial.note) : null,
          h('div', { className: 'dshv-error' }, item.interrupted ? tr('inbox.interrupted') : (item.error || tr('inbox.failed'))),
          item.context ? h('div', { className: 'dshv-ictx', title: item.context }, item.context) : null,
          source,
          h('div', { className: 'dshv-iactions' },
            hasDetails ? h('button', { type: 'button', className: 'dshv-link', onClick: () => setOpen(value => !value), onPointerDown: event => event.preventDefault() }, open ? tr('inbox.hide') : tr('inbox.details')) : null,
            h('button', { type: 'button', className: 'dshv-action', onClick: onRetry, onPointerDown: event => event.preventDefault() }, tr('inbox.retry')),
            h('button', { type: 'button', className: 'dshv-link', onClick: onRemove, onPointerDown: event => event.preventDefault() }, tr('inbox.remove')),
          ),
        )
      }

      const earlier = Boolean(result.saved) && result.contextMatch === false
      return h('div', { className: 'dshv-icard', 'data-status': 'done' },
        head,
        h('div', { className: 'dshv-meaning' }, result.meaning),
        result.zh ? h('div', { className: 'dshv-zh' }, result.zh) : null,
        open && result.example ? h('div', { className: 'dshv-example' }, `“${result.example}”`) : null,
        open && result.note ? h('div', { className: 'dshv-note' }, result.note) : null,
        item.context ? h('div', { className: 'dshv-ictx', title: item.context }, item.context) : null,
        earlier ? h('div', { className: 'dshv-saved' },
          h('span', null, tr('inbox.savedEarlier')),
          h('button', { type: 'button', className: 'dshv-link', onClick: onRefresh, onPointerDown: event => event.preventDefault() }, tr('card.checkHere')),
        ) : null,
        source,
        h('div', { className: 'dshv-iactions' },
          h('button', { type: 'button', className: 'dshv-action', disabled: item.saved, onClick: onKeep, onPointerDown: event => event.preventDefault() }, item.saved ? tr('inbox.kept') : tr('inbox.keep')),
          h('button', { type: 'button', className: 'dshv-icon', title: copied ? tr('inbox.copied') : tr('card.copy'), 'aria-label': copied ? tr('inbox.copied') : tr('card.copy'), onClick: onCopy, onPointerDown: event => event.preventDefault() }, copied ? IconCheck : IconCopy),
          typeof window.speechSynthesis === 'undefined' ? null : h('button', { type: 'button', className: 'dshv-icon', title: speaking ? tr('card.stop') : tr('card.speak'), 'aria-label': speaking ? tr('card.stop') : tr('card.speak'), onClick: onSpeak, onPointerDown: event => event.preventDefault() }, speaking ? IconStop : IconSpeaker),
          h('button', { type: 'button', className: 'dshv-link', onClick: () => setOpen(value => !value), onPointerDown: event => event.preventDefault() }, open ? tr('inbox.hide') : tr('inbox.details')),
          h('button', { type: 'button', className: 'dshv-link', onClick: onRemove, onPointerDown: event => event.preventDefault() }, tr('inbox.remove')),
        ),
      )
    }

    /** Daily summary: every occurrence, grouped by spelling, not merged by sense. */
    function InboxSummary({ items, t, copied, onCopy, onOpenSource }) {
      const tr = key => lookupText(t, key)
      const groups = new Map()
      for (const item of items) {
        if (item.status !== 'done' || item.result === undefined) continue
        const key = item.word.toLowerCase()
        const list = groups.get(key)
        if (list === undefined) groups.set(key, [item])
        else list.push(item)
      }
      const ordered = [...groups.entries()].sort((left, right) => right[1].length - left[1].length)
      if (ordered.length === 0) return h('div', { className: 'dshv-empty' }, tr('inbox.summaryEmpty'))
      return h('div', { className: 'dshv-summary' },
        h('div', { className: 'dshv-summary-note' }, tr('inbox.summaryNote')),
        h('div', { className: 'dshv-inbox-tools' },
          h('button', { type: 'button', className: 'dshv-inbox-btn', onClick: onCopy }, copied ? tr('inbox.copied') : tr('inbox.copySummary')),
        ),
        ordered.map(([key, list]) => h('div', { className: 'dshv-summary-group', key },
          h('div', { className: 'dshv-summary-word' },
            h('span', null, list[0].word),
            h('span', { className: 'dshv-summary-count' }, `${list.length} ${tr('inbox.occurrences')}`),
          ),
          list.map(item => h('div', { className: 'dshv-summary-occ', key: item.id },
            h('div', { className: 'dshv-meaning' }, item.result.meaning),
            item.result.zh ? h('div', { className: 'dshv-zh' }, item.result.zh) : null,
            item.context ? h('div', { className: 'dshv-ictx', title: item.context }, item.context) : null,
            (() => {
              const sourceText = sourceLine(item, tr)
              return sourceText === '' ? null : h('button', {
                type: 'button', className: 'dshv-isrc dshv-isrc-link',
                title: tr('inbox.openSession'), 'aria-label': tr('inbox.openSession'),
                onClick: () => { console.info('[gloss] source click', { id: item.id, source: item.source }); onOpenSource(item) },
                onPointerDown: event => event.preventDefault(),
              }, sourceText)
            })(),
          )),
        )),
      )
    }

    function summaryText(items, tr) {
      const groups = new Map()
      for (const item of items) {
        if (item.status !== 'done' || item.result === undefined) continue
        const key = item.word.toLowerCase()
        const list = groups.get(key)
        if (list === undefined) groups.set(key, [item])
        else list.push(item)
      }
      const ordered = [...groups.entries()].sort((left, right) => right[1].length - left[1].length)
      const lines = [`# Gloss summary — ${new Date().toLocaleDateString()}`, '']
      for (const [, list] of ordered) {
        lines.push(`## ${list[0].word} (${list.length} ${tr('inbox.occurrences')})`, '')
        for (const item of list) {
          lines.push(`- ${item.result.meaning}`)
          if (item.result.zh) lines.push(`  ${item.result.zh}`)
          if (item.context) lines.push(`  ${tr('inbox.context')}: ${item.context}`)
          const source = sourceLine(item, tr)
          if (source !== '') lines.push(`  ${source}`)
        }
        lines.push('')
      }
      return lines.join('\n')
    }

    function itemCopyText(item) {
      const result = item.result ?? {}
      return [
        [item.word, result.ipa].filter(Boolean).join(' '),
        result.pos,
        result.meaning,
        result.zh,
        result.example ? `“${result.example}”` : '',
        result.note,
        item.context ? `— ${item.context}` : '',
      ].filter(Boolean).join('\n')
    }

    /** The right-sidebar inbox: one card per lookup, filled asynchronously. */
    function Inbox(props) {
      const tr = key => lookupText(props.t, key)
      const items = useInbox()
      const [view, setView] = React.useState('list')
      const [speakingId, setSpeakingId] = React.useState('')
      const [copiedId, setCopiedId] = React.useState('')
      const [summaryCopied, setSummaryCopied] = React.useState(false)
      const stop = React.useRef(null)
      const timer = React.useRef(null)

      React.useEffect(() => () => {
        if (stop.current) stop.current()
        if (timer.current) clearTimeout(timer.current)
      }, [])

      const today = items.filter(item => dayKey(item.createdAt) === dayKey(Date.now()))
      const pending = items.filter(item => item.status === 'queued' || item.status === 'loading').length
      const unique = new Set(today.map(item => item.word.toLowerCase())).size
      const doneToday = today.filter(item => item.status === 'done' && item.result !== undefined)
      const anyDone = items.some(item => item.status === 'done')

      const clearTimer = () => { if (timer.current !== null) { clearTimeout(timer.current); timer.current = null } }
      const markCopied = id => {
        setCopiedId(id)
        clearTimer()
        timer.current = setTimeout(() => { timer.current = null; setCopiedId('') }, 1500)
      }

      const speakItem = item => {
        if (speakingId === item.id) { if (stop.current) stop.current(); return }
        if (stop.current) stop.current()
        const result = item.result ?? {}
        stop.current = speak([item.word, result.meaning, result.example].filter(Boolean).join('. '), () => {
          setSpeakingId('')
          stop.current = null
        })
        setSpeakingId(item.id)
      }

      const copyItem = async item => {
        const ok = await copyText(itemCopyText(item))
        if (ok) markCopied(item.id)
      }

      const keep = async item => {
        if (item.result === undefined || item.saved) return
        try {
          await rpc('save', { ...item.result, word: item.word, context: item.context }, 15000)
          inbox.update(item.id, { saved: true })
          bus.bump()
        } catch (error) {
          showToast(error instanceof Error ? error.message : String(error))
        }
      }

      const refresh = item => {
        inbox.update(item.id, { status: 'queued', result: undefined, saved: false, error: '', interrupted: false, fresh: true })
        enqueueLookup({ ...item, fresh: true })
      }

      const retry = item => {
        inbox.update(item.id, { status: 'queued', result: undefined, error: '', interrupted: false, fresh: false })
        enqueueLookup({ ...item, fresh: false })
      }

      const copySummary = async () => {
        const ok = await copyText(summaryText(doneToday, tr))
        if (!ok) return
        setSummaryCopied(true)
        clearTimer()
        timer.current = setTimeout(() => { timer.current = null; setSummaryCopied(false) }, 1500)
      }

      const rows = []
      let lastDay = ''
      const todayKey = dayKey(Date.now())
      const yesterdayKey = dayKey(Date.now() - 86400000)
      for (const item of items) {
        const key = dayKey(item.createdAt)
        if (key !== lastDay) {
          const label = key === todayKey ? tr('inbox.today') : (key === yesterdayKey ? tr('inbox.yesterday') : new Date(item.createdAt).toLocaleDateString())
          rows.push(h('div', { className: 'dshv-inbox-day', key: `day-${key}` }, label))
          lastDay = key
        }
        rows.push(h(InboxCard, {
          key: item.id,
          item,
          t: tr,
          speaking: speakingId === item.id,
          copied: copiedId === item.id,
          onSpeak: () => speakItem(item),
          onCopy: () => copyItem(item),
          onKeep: () => keep(item),
          onRefresh: () => refresh(item),
          onRemove: () => inbox.remove(item.id),
          onRetry: () => retry(item),
          onOpenSource: () => openSource(item),
        }))
      }

      return h('div', { className: 'dshv-inbox' },
        h('div', { className: 'dshv-inbox-head' },
          h('div', null,
            h('div', { className: 'dshv-inbox-title' }, tr('inbox.title')),
            h('div', { className: 'dshv-inbox-meta' }, `${tr('inbox.today')} ${today.length} · ${unique} ${tr('inbox.unique')}${pending > 0 ? ` · ${pending} ${tr('inbox.pending')}` : ''}`),
          ),
          h('div', { className: 'dshv-inbox-tools' },
            h('button', { type: 'button', className: 'dshv-inbox-btn', onClick: () => setView(value => value === 'list' ? 'summary' : 'list') }, view === 'list' ? tr('inbox.summary') : tr('inbox.back')),
            h('button', {
              type: 'button', className: 'dshv-inbox-btn', disabled: !anyDone,
              onClick: () => {
                const count = items.filter(item => item.status === 'done').length
                if (count === 0) return
                if (window.confirm(tr('inbox.clearConfirm').replace('{count}', String(count)))) inbox.clearDone()
              },
            }, tr('inbox.clear')),
            h('button', { type: 'button', className: 'dshv-inbox-btn', onClick: () => openWordbook() }, tr('inbox.glossary')),
          ),
        ),
        view === 'summary'
          ? h(InboxSummary, { items: doneToday, t: tr, copied: summaryCopied, onCopy: copySummary, onOpenSource: openSource })
          : (items.length === 0 ? h('div', { className: 'dshv-empty' }, tr('inbox.empty')) : rows),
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
        entry.zh ? h('div', { className: 'dshv-zh' }, entry.zh) : null,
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
          h('div', { className: 'dshv-inbox-tools' },
            state.count > 0 ? h('span', { className: 'dshv-wb-count' }, `${state.count} ${tr('wordbook.saved')}`) : null,
            h('button', { type: 'button', className: 'dshv-inbox-btn', onClick: () => openInbox() }, tr('inbox.title')),
          ),
        ),
        state.loading ? h('div', { className: 'dshv-empty' }, tr('card.loading')) : null,
        !state.loading && state.failed ? h('div', { className: 'dshv-empty' }, state.failed) : null,
        !state.loading && !state.failed && state.entries.length === 0 ? h('div', { className: 'dshv-empty' }, tr('wordbook.empty')) : null,
        state.entries.map(entry => h(WordCard, { key: entry.word, entry, t: tr })),
      )
    }

    /** Bundle detail page: choose whether Explain reveals the inbox. */
    function GlossSettings(props) {
      const tr = key => lookupText(props.t, key)
      const settings = props.settingsForm
      const [state, setState] = React.useState(() => settings?.getSnapshot())
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      React.useEffect(() => {
        if (settings === undefined) return
        const sync = () => setState(settings.getSnapshot())
        sync()
        return settings.subscribe(sync)
      }, [settings])
      if (props.view === 'summary') return tr('settings.summary')
      const ready = state?.status === 'ready' && state.writable === true && state.revision !== undefined
      const checked = state?.value?.autoOpenInbox !== false
      const hintId = 'gloss-setting-auto-open-hint'
      const note = failed
        ? tr('settings.saveFailed')
        : (saving ? tr('settings.saving') : (state?.status === 'loading' ? tr('settings.loading') : (ready ? '' : tr('settings.unavailable'))))
      const save = async next => {
        if (!ready || saving || settings === undefined) return
        setSaving(true)
        setFailed(false)
        try {
          const accepted = await settings.mutate([{ op: 'set', path: ['autoOpenInbox'], value: next }], state.revision)
          if (!accepted) setFailed(true)
        } catch (error) {
          console.error('gloss: save setting failed', error)
          setFailed(true)
        } finally {
          setSaving(false)
        }
      }
      return h('div', { className: 'dshv-setting' },
        h('div', { className: 'dshv-setting-copy' },
          h('span', { className: 'dshv-setting-label' }, tr('settings.autoOpen.label')),
          h('div', { className: 'dshv-setting-hint', id: hintId }, tr('settings.autoOpen.hint')),
          note ? h('div', { className: failed ? 'dshv-setting-error' : 'dshv-setting-note', role: failed ? 'alert' : undefined }, note) : null,
        ),
        h('button', {
          type: 'button', role: 'switch', className: 'dshv-switch',
          'aria-checked': checked, 'aria-label': tr('settings.autoOpen.label'), 'aria-describedby': hintId,
          disabled: !ready || saving, onClick: () => save(!checked),
        }, h('span', { className: 'dshv-switch-thumb' })),
      )
    }

    return {
      name: 'gloss',
      inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs', 'uiWorkspace', 'workspaces', 'sessions', 'configForms'],
      apply(ctx, config) {
        console.info('[gloss] client', CLIENT_BUILD)
        autoOpenInbox = () => config?.autoOpenInbox?.get?.() !== false
        const settingsForm = ctx.configForms.get(SETTINGS_NAMESPACE)
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config', key: 'dsh-gloss', locale: NS,
          inject: () => ({ settingsForm }),
        }, GlossSettings))
        ctx.effect(() => ctx.locale.register(NS, dicts), 'gloss: locale')
        ctx.effect(() => {
          if (typeof document === 'undefined') return
          document.addEventListener('selectionchange', rememberSelection)
          return () => document.removeEventListener('selectionchange', rememberSelection)
        }, 'gloss: selection memory')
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
          } catch (error) {
            if (error !== null && typeof error === 'object' && error.name === 'AbortError') {
              throw new Error('The lookup took too long. Try again.')
            }
            throw error
          } finally {
            clearTimeout(timer)
          }
        }
        openInbox = () => {
          try {
            ctx.sidebarRight.openTab(INBOX_KIND)
            return true
          } catch (error) {
            console.error('gloss: open inbox failed', error)
            return false
          }
        }
        openWordbook = () => { try { ctx.sidebarRight.openTab(KIND) } catch (error) { console.error('gloss: open glossary failed', error) } }
        openSource = item => {
          const sessionId = String(item?.sessionId ?? '')
          console.info('[gloss] open source', { sessionId, source: item?.source })
          if (sessionId === '') { showToast(t('inbox.noSession')); return }
          try {
            const archived = ctx.workspaces?.list?.getSnapshot?.().archivedSessionIds ?? []
            if (archived.includes(sessionId)) { showToast(t('inbox.archived')); return }
            const byId = ctx.sessions?.list?.getSnapshot?.().byId ?? {}
            if (byId[sessionId] === undefined) { showToast(t('inbox.missing')); return }
            if (ctx.uiWorkspace === undefined || typeof ctx.uiWorkspace.openSession !== 'function') {
              showToast(t('inbox.openFailed'))
              return
            }
            ctx.uiWorkspace.openSession(sessionId)
          } catch (error) {
            console.error('gloss: open source failed', error)
            showToast(t('inbox.openFailed'))
            return
          }
          const source = item?.source
          const hasSource = source !== undefined && source !== null && ((source.nodeKey !== undefined && source.nodeKey !== '') || (source.turn !== undefined && source.turn !== null && source.turn !== ''))
          if (!hasSource) {
            showToast(t('inbox.noSourceTurn'))
            return
          }
          try { flashSource(item, sessionId, () => showToast(t('inbox.sourceNotLoaded'))) } catch (error) { console.debug('gloss: source flash failed', error) }
        }

        ctx.slots.inject('conversation.chat.text-interaction', () => ctx.slots.register({
          name: 'conversation.chat.text-interaction', key: 'quote', priority: -1, locale: NS,
        }, Surface))

        try {
          ctx.effect(() => ctx.sidebarRightTabs.register({
            id: INBOX_TYPE_ID,
            kind: INBOX_KIND,
            title: () => lookupText(t, 'inbox.title'),
            guide: [{ id: 'inbox', order: 39, title: () => lookupText(t, 'inbox.title'), description: () => lookupText(t, 'inbox.description') }],
          }), 'gloss: inbox tab type')

          ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab', key: INBOX_TYPE_ID, locale: NS,
          }, Inbox))

          ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab.title', key: INBOX_TYPE_ID, locale: NS,
          }, InboxTitle))
        } catch (error) {
          console.error('gloss: inbox tab registration failed', error)
        }

        try {
          ctx.effect(() => ctx.sidebarRightTabs.register({
            id: TYPE_ID,
            kind: KIND,
            title: () => lookupText(t, 'wordbook.title'),
          }), 'gloss: wordbook tab type')

          ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab', key: TYPE_ID, locale: NS,
          }, Wordbook))
        } catch (error) {
          console.error('gloss: wordbook tab registration failed', error)
        }

        // One-time cleanup: an empty glossary tab restored from an old layout
        // is just an empty block. Close it once; the tab stays available from
        // the Inbox header after that.
        setTimeout(() => {
          try {
            const key = 'dsh-gloss:empty-glossary-closed:v1'
            if (localStorage.getItem(key) === '1') return
            const active = ctx.sidebarRight.active()
            if (active === undefined || active.kind !== KIND) return
            rpc('list', {}, 5000).then(value => {
              if ((value.count ?? 0) !== 0) return
              localStorage.setItem(key, '1')
              ctx.sidebarRight.close(active.id)
            }).catch(() => {})
          } catch (error) {
            console.debug('gloss: close empty glossary failed', error)
          }
        }, 900)
      },
    }
  },
})
