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
    const DIGEST_TYPE_ID = 'dsh-gloss/digest'
    const DIGEST_KIND = 'gloss-digest'
    const CLIENT_BUILD = '2026-12-19-digest-stream-reports'
    const CHANNEL = '/api/gloss'
    const SETTINGS_NAMESPACE = 'gloss'
    const MAX_CONTEXT = 1200
    const CONTEXT_BEFORE = 400
    const CONTEXT_AFTER = 700
    const INBOX_KEY = 'dsh-gloss:inbox:v1'
    const INBOX_LIMIT = 300
    const MAX_ACTIVE_LOOKUPS = 3
    const DIGEST_KEY = 'dsh-gloss:digests:v1'
    const DIGEST_KINDS = ['daily', 'weekly', 'monthly']
    const DIGEST_START_DELAY = 1500
    const DIGEST_CHANGE_DELAY = 600
    const DIGEST_TIMEOUT = 120000
    const MAX_DIGEST_WORDS = 160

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
      'card.wordbook': 'Gloss · Favorites',
      'card.nothing': 'Nothing selected.',
      'wordbook.title': 'Gloss · Favorites',
      'wordbook.description': 'Glosses you saved while reading.',
      'wordbook.empty': 'No saved glosses yet. Select text in a chat, press Explain, then Keep a card here.',
      'wordbook.saved': 'saved',
      'wordbook.selectedMeta': '{count} of {total} favorites selected',
      'wordbook.deleteConfirm': 'Delete {count} selected favorites? This removes them from the Favorites file; their Inbox cards stay and can be kept again.',
      'wordbook.deleted': 'Deleted {count} favorites.',
      'wordbook.deleteFailed': 'Could not delete favorites.',
      'inbox.title': 'Gloss Inbox',
      'inbox.description': 'Words you looked up while reading, kept out of the way.',
      'inbox.today': 'Today',
      'inbox.unique': 'unique',
      'inbox.pending': 'pending',
      'inbox.summary': 'Summary',
      'inbox.back': 'Back',
      'inbox.select': 'Select',
      'inbox.cancelSelect': 'Cancel',
      'inbox.selectAll': 'Select all',
      'inbox.clearSelection': 'Clear selection',
      'inbox.selectCard': 'Select {word}',
      'inbox.selectedMeta': '{count} of {total} selected',
      'inbox.deleteSelected': 'Delete selected ({count})',
      'inbox.deleteConfirm': 'Delete {count} selected inbox cards? Saved favorites stay.',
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
      'inbox.glossary': 'Favorites',
      'inbox.summaryEmpty': 'Nothing finished today yet.',
      'inbox.summaryNote': 'The same word can mean different things in different contexts. Occurrences are listed separately.',
      'inbox.earlier': 'Earlier',
      'inbox.yesterday': 'Yesterday',
      'inbox.justNow': 'just now',
      'inbox.details': 'Details',
      'inbox.hide': 'Hide',
      'digest.title': 'Gloss · Digest',
      'digest.short': 'Digest',
      'digest.description': 'Aggregate completed lookup cards into review digests and filter out low-value noise.',
      'digest.daily': 'Daily',
      'digest.weekly': 'Weekly',
      'digest.monthly': 'Monthly',
      'digest.autoNote': 'Daily, weekly, and monthly digests are generated automatically for the last complete local period.',
      'digest.loading': 'Aggregating {range}…',
      'digest.loadingHint': 'The digest will appear here when the model replies and will be saved locally.',
      'digest.failed': 'Could not generate this digest.',
      'digest.retry': 'Retry',
      'digest.regenerate': 'Regenerate',
      'digest.regenerateConfirm': 'Regenerate this digest? This sends the same cards to the model again.',
      'digest.empty': 'No completed lookup cards for {range}.',
      'digest.emptyHint': 'Only completed lookups count. Queued, failed, and deleted cards are left out.',
      'digest.meta': '{cards} lookups · {words} unique words',
      'digest.partial': '{words} of {total} unique words included; saved and repeated words come first.',
      'digest.generated': 'Generated {time}',
      'digest.generatedMeta': '{cards} cards · {reviewed} to review · {ignored} ignored',
      'digest.suggestionTitle': 'Review suggestions',
      'digest.ignoredTitle': 'Ignored {count} low-value words',
      'digest.noReviewed': 'Nothing in this period stood out as worth reviewing.',
      'digest.modelNote': 'Digests reuse the Gloss lookup model setting; when it follows the session, they use the DSH default model. Gloss always picks the lowest reasoning effort that model supports.',
      'digest.model': 'Digest model: {provider} / {model}',
      'digest.localOnly': 'Digests use completed cards from this browser only and are saved in local storage.',
      'settings.summary': 'Open the Gloss Inbox automatically and choose how lookups pick their model.',
      'settings.autoOpen.label': 'Open the sidebar after each lookup',
      'settings.autoOpen.hint': 'When on, Explain opens the Gloss Inbox right away. When off, lookups only show a notification with an Open button.',
      'settings.model.label': 'Lookup model',
      'settings.model.hint': 'Follows the model selected in the current session by default. Choose a fixed model to keep gloss lookups on it even when the main session switches models. Gloss still picks the lowest reasoning effort the model supports.',
      'settings.model.follow': 'Follow current session',
      'settings.model.loading': 'Loading available models…',
      'settings.model.loadFailed': 'Could not load the available models.',
      'settings.model.retry': 'Retry',
      'settings.model.empty': 'No models are available in the current profile.',
      'settings.model.partial': 'Some providers could not be listed.',
      'settings.model.unavailable': 'not in the available list',
      'settings.model.incomplete': 'This saved model is incomplete. Choose a model or switch back to following the session.',
      'settings.model.saveFailed': 'Could not save the lookup model. Try again.',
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
      'card.wordbook': '划词注解 · 收藏',
      'card.nothing': '没有选中文字。',
      'wordbook.title': '划词注解 · 收藏',
      'wordbook.description': '阅读时收藏的上下文注解。',
      'wordbook.empty': '还没有收藏。在划词注解里点卡片上的“收藏”保存。',
      'wordbook.saved': '条收藏',
      'wordbook.selectedMeta': '已选择 {count} / {total} 条收藏',
      'wordbook.deleteConfirm': '删除选中的 {count} 条收藏？会从收藏库文件中移除这些词；划词注解里的卡片仍保留，之后可重新收藏。',
      'wordbook.deleted': '已删除 {count} 条收藏。',
      'wordbook.deleteFailed': '删除收藏失败。',
      'inbox.title': '划词注解',
      'inbox.description': '选中的词和短语的上下文注解，按时间排列。',
      'inbox.today': '今天',
      'inbox.unique': '个不同词条',
      'inbox.pending': '个查询中',
      'inbox.summary': '汇总',
      'inbox.back': '返回',
      'inbox.select': '批量选择',
      'inbox.cancelSelect': '取消',
      'inbox.selectAll': '全选',
      'inbox.clearSelection': '取消全选',
      'inbox.selectCard': '选择 {word}',
      'inbox.selectedMeta': '已选择 {count} / {total} 张',
      'inbox.deleteSelected': '删除所选 ({count})',
      'inbox.deleteConfirm': '删除选中的 {count} 张划词注解卡片？收藏里的内容不会删除。',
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
      'inbox.glossary': '收藏',
      'inbox.summaryEmpty': '今天还没有完成的查询。',
      'inbox.summaryNote': '同一个词在不同上下文里可能是不同意思，这里按每次出现分别列出，暂不合并。',
      'inbox.earlier': '更早',
      'inbox.yesterday': '昨天',
      'inbox.justNow': '刚刚',
      'inbox.details': '详情',
      'inbox.hide': '收起',
      'digest.title': '划词注解 · 聚合',
      'digest.short': '聚合',
      'digest.description': '按本机日期自动聚合已完成的划词注解，提炼值得复习的词，并过滤低价值词。',
      'digest.daily': '日报',
      'digest.weekly': '周报',
      'digest.monthly': '月报',
      'digest.autoNote': '启动 DSH 后自动为上一个完整的本机自然日、自然周和自然月生成聚合报告。',
      'digest.loading': '正在聚合 {range}…',
      'digest.loadingHint': '模型返回后会显示在这里，并自动保存在本机。',
      'digest.failed': '这次聚合没有生成成功。',
      'digest.retry': '重试',
      'digest.regenerate': '重新聚合',
      'digest.regenerateConfirm': '重新聚合这份报告？会再次把这些词卡发送给模型。',
      'digest.empty': '{range}没有已完成的划词注解卡片。',
      'digest.emptyHint': '只统计已完成的查词；排队中、查询失败或已删除的卡片不参与。',
      'digest.meta': '{cards} 条查词 · {words} 个不同词',
      'digest.partial': '共 {total} 个不同词，本次纳入 {words} 个（优先保留已收藏和重复出现的词）。',
      'digest.generated': '{time} 生成',
      'digest.generatedMeta': '{cards} 张卡片 · {reviewed} 个值得复习 · {ignored} 个已忽略',
      'digest.suggestionTitle': '复习建议',
      'digest.ignoredTitle': '已忽略 {count} 个低价值词',
      'digest.noReviewed': '这一时段没有筛出值得复习的词。',
      'digest.modelNote': '聚合沿用查词模型设置；查词模型设为“跟随当前会话”时，报告使用 DSH 默认模型。查词和聚合都会采用所选模型支持的最低推理强度。',
      'digest.model': '聚合模型：接入 {provider} / {model}',
      'digest.localOnly': '聚合只读取本浏览器里已完成的词卡，报告也保存在本地。',
      'settings.summary': '查词后自动打开划词注解，并可选择查词使用的模型。',
      'settings.autoOpen.label': '查词后自动打开侧边栏',
      'settings.autoOpen.hint': '开启后，点“解释”会立即打开右侧的划词注解；关闭后只显示带“打开”按钮的通知。',
      'settings.model.label': '查词模型',
      'settings.model.hint': '默认跟随当前会话选择的模型；也可以给查词单独固定一个模型，主会话切换模型后，划词解释仍使用这里指定的模型。查词仍自动采用该模型支持的最低推理强度。',
      'settings.model.follow': '跟随当前会话',
      'settings.model.loading': '正在读取可用模型…',
      'settings.model.loadFailed': '读取可用模型失败。',
      'settings.model.retry': '重试',
      'settings.model.empty': '当前配置下没有可用模型。',
      'settings.model.partial': '部分提供方的模型列表读取失败。',
      'settings.model.unavailable': '不在可用模型列表中',
      'settings.model.incomplete': '已保存的固定模型不完整，请重新选择模型，或切回跟随当前会话。',
      'settings.model.saveFailed': '保存查词模型失败，请重试。',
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
.dshv-wb-head{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:0 2px}
.dshv-wb-title{font:var(--dsw-font-base-strong-16)}
.dshv-wb-count{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary)}
.dshv-wcard{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 12px;background:var(--dsw-alias-bg-layer-1);cursor:pointer;user-select:text;-webkit-user-select:text}
.dshv-wcard:hover{border-color:var(--dsw-alias-border-l2)}
.dshv-wcard[data-selecting="true"]{cursor:pointer}
.dshv-wcard[data-selected="true"]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary)}
.dshv-wcard[data-selected="true"] .dshv-word{text-decoration:underline;text-decoration-color:var(--dsw-alias-brand-primary);text-underline-offset:3px}
.dshv-wrow{display:flex;align-items:baseline;gap:8px}
.dshv-wmeaning{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:6px;overflow-wrap:anywhere}
.dshv-wexample{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:6px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dshv-empty{font:var(--dsw-font-xs-13);color:var(--dsw-alias-label-secondary);padding:16px 12px;line-height:1.5}
.dshv-inbox{display:flex;flex-direction:column;gap:10px;padding:12px;overflow:auto;height:100%;box-sizing:border-box}
.dshv-inbox-head{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:0 2px}
.dshv-inbox-title{font:var(--dsw-font-base-strong-16)}
.dshv-tab-label{display:inline-block;padding-right:30px;white-space:nowrap}
.dshv-inbox-meta{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);margin-top:2px;line-height:1.4}
.dshv-inbox-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.dshv-inbox-btn{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);background:transparent;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:3px 8px;cursor:pointer;white-space:nowrap}
.dshv-inbox-btn:hover{background:var(--dsw-alias-button-floating-hover);color:var(--dsw-alias-label-primary)}
.dshv-inbox-btn[disabled]{opacity:.45;cursor:default}
.dshv-inbox-btn[aria-pressed="true"]{background:var(--dsw-alias-button-floating-hover);color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l3)}
.dshv-inbox-btn-icon{display:inline-flex;align-items:center;justify-content:center;padding:4px 6px}
.dshv-inbox-btn-icon svg{display:block}
.dshv-inbox-btn-danger:not(:disabled){color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}
.dshv-inbox-day{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);margin:6px 2px 0;letter-spacing:.03em;text-transform:uppercase}
.dshv-icard{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 11px;background:var(--dsw-alias-bg-layer-1);user-select:text;-webkit-user-select:text}
.dshv-icard:hover{border-color:var(--dsw-alias-border-l2)}
.dshv-icard[data-status="error"]{border-color:var(--dsw-alias-state-error-primary)}
.dshv-icard[data-selecting="true"]{cursor:pointer}
.dshv-icard[data-selected="true"]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary)}
.dshv-icard[data-selected="true"] .dshv-iword{text-decoration:underline;text-decoration-color:var(--dsw-alias-brand-primary);text-underline-offset:3px}
.dshv-icheck{width:16px;height:16px;margin:0;flex:0 0 auto;align-self:center;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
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
.dshv-digest{display:flex;flex-direction:column;gap:10px;padding:12px;overflow:auto;height:100%;box-sizing:border-box}
.dshv-digest-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:0 2px}
.dshv-digest-title{font:var(--dsw-font-base-strong-16)}
.dshv-digest-note{font:var(--dsw-font-xxs-12);line-height:1.5;color:var(--dsw-alias-label-secondary);padding:0 2px;overflow-wrap:anywhere}
.dshv-digest-tabs{display:flex;gap:4px;padding:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);flex:0 0 auto}
.dshv-digest-tab{flex:1;border:0;border-radius:7px;padding:6px 8px;background:transparent;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xs-13);cursor:pointer;white-space:nowrap}
.dshv-digest-tab:hover{color:var(--dsw-alias-label-primary)}
.dshv-digest-tab[aria-selected="true"]{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-soft)}
.dshv-digest-tab:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary));outline-offset:1px}
.dshv-digest-period{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary);padding:0 2px}
.dshv-digest-card{display:flex;flex-direction:column;gap:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:12px}
.dshv-digest-headline{font:var(--dsw-font-base-strong-16);line-height:1.4;overflow-wrap:anywhere}
.dshv-digest-overview{font:var(--dsw-font-xs-13);line-height:1.55;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dshv-digest-badges{display:flex;gap:6px;flex-wrap:wrap}
.dshv-digest-badge{font:var(--dsw-font-xxs-12);line-height:1.4;color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:2px 8px}
.dshv-digest-section{display:flex;flex-direction:column;gap:7px;border-top:1px solid var(--dsw-alias-border-l1);padding-top:10px}
.dshv-digest-section-title{font:var(--dsw-font-xs-13);font-weight:600;line-height:1.4;margin:0;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dshv-digest-section-summary{font:var(--dsw-font-xxs-12);line-height:1.5;color:var(--dsw-alias-label-secondary);margin:0;overflow-wrap:anywhere}
.dshv-digest-word{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;background:var(--dsw-alias-bg-base);user-select:text;-webkit-user-select:text}
.dshv-digest-word-name{font:var(--dsw-font-xs-13);font-weight:600;line-height:1.4;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dshv-digest-meaning{font:var(--dsw-font-xs-13);line-height:1.5;margin-top:3px;overflow-wrap:anywhere}
.dshv-digest-why{font:var(--dsw-font-xxs-12);line-height:1.5;margin-top:4px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dshv-digest-suggestions{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;font:var(--dsw-font-xs-13);line-height:1.55;color:var(--dsw-alias-label-primary)}
.dshv-digest-ignored{border-top:1px solid var(--dsw-alias-border-l1);padding-top:9px}
.dshv-digest-ignored summary{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-label-secondary);cursor:pointer;outline-offset:2px}
.dshv-digest-ignored summary:hover{color:var(--dsw-alias-label-primary)}
.dshv-digest-ignored-note{font:var(--dsw-font-xxs-12);line-height:1.5;color:var(--dsw-alias-label-secondary);margin:6px 0 0;overflow-wrap:anywhere}
.dshv-digest-chips{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}
.dshv-digest-chip{font:var(--dsw-font-xxs-12);line-height:1.4;color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:2px 7px;background:var(--dsw-alias-bg-base);overflow-wrap:anywhere}
.dshv-digest-loading{font:var(--dsw-font-xs-13);line-height:1.5;color:var(--dsw-alias-label-primary)}
.dshv-digest-error{font:var(--dsw-font-xs-13);line-height:1.5;color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere}
.dshv-digest-alert{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border:1px solid var(--dsw-alias-state-error-primary);border-radius:8px;background:var(--dsw-alias-bg-layer-1);font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere}
.dshv-digest-footer{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:2px 0 0}
.dshv-digest-footer-text{font:var(--dsw-font-xxs-12);line-height:1.5;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.dshv-digest-empty-title{font:var(--dsw-font-xs-13);color:var(--dsw-alias-label-primary)}
.dshv-digest-empty-hint{font:var(--dsw-font-xxs-12);line-height:1.5;color:var(--dsw-alias-label-secondary);margin-top:4px}
.dshv-settings{display:flex;flex-direction:column;gap:8px}
.dshv-setting{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px 14px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshv-setting-model{flex-wrap:wrap;align-items:center}
.dshv-setting-model .dshv-setting-copy{flex:1 1 360px}
.dshv-setting-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
.dshv-setting-label{font:var(--dsw-font-xs-13)}
.dshv-setting-hint{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-label-secondary)}
.dshv-setting-note{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-label-secondary)}
.dshv-setting-error{font:var(--dsw-font-xxs-12);line-height:1.45;color:var(--dsw-alias-state-error-primary)}
.dshv-setting-retry{margin-left:6px;padding:0;border:0;background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.dshv-setting-retry:hover{text-decoration-thickness:2px}
.dshv-setting-retry:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary));outline-offset:2px;border-radius:2px}
.dshv-setting-retry:disabled{cursor:default;opacity:.5}
.dshv-model-control{display:flex;align-items:center;flex:0 1 360px;min-width:0;max-width:100%}
.dshv-select{box-sizing:border-box;width:100%;min-width:0;max-width:100%;padding:7px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);line-height:1.35;cursor:pointer}
.dshv-select:hover{border-color:var(--dsw-alias-border-l3)}
.dshv-select:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary));outline-offset:2px}
.dshv-select:disabled{cursor:default;opacity:.5}
.dshv-select option,.dshv-select optgroup{background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary)}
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
    let openDigest = () => {}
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
        this.removeMany([id])
      },
      removeMany(ids) {
        const targets = ids instanceof Set ? ids : new Set(ids)
        const before = this.items.length
        this.items = this.items.filter(item => !targets.has(item.id))
        if (this.items.length === before) return
        this.persist()
        this.emit()
      },
      unsaveWords(words) {
        const targets = new Set((Array.isArray(words) ? words : []).map(word => String(word).toLowerCase()))
        if (targets.size === 0) return
        let changed = false
        this.items = this.items.map(item => {
          if (!targets.has(String(item.word).toLowerCase())) return item
          if (item.saved !== true && item.result?.saved !== true) return item
          changed = true
          return {
            ...item,
            saved: false,
            ...(item.result !== null && typeof item.result === 'object' ? { result: { ...item.result, saved: false } } : {}),
          }
        })
        if (!changed) return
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

    /** Local calendar date key (YYYY-MM-DD), independent of UTC offsets. */
    function localDateId(value) {
      const date = new Date(value)
      const pad = number => String(number).padStart(2, '0')
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
    }

    /** Local midnight for a date. */
    function localMidnight(date) {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
    }

    /** Shift a local calendar date by whole days without fixed-millisecond math. */
    function shiftLocalDays(date, days) {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
    }

    /** Monday as the first day of a local calendar week. */
    function localWeekStart(date) {
      return shiftLocalDays(date, -((date.getDay() + 6) % 7))
    }

    /** Latest completed local day, week, and month at one instant. */
    function digestPeriods(now = Date.now()) {
      const today = new Date(now)
      const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
      const yesterdayStart = shiftLocalDays(todayStart, -1)
      const thisWeekStart = localWeekStart(todayStart)
      const lastWeekStart = shiftLocalDays(thisWeekStart, -7)
      const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1)
      const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1)
      return {
        daily: {
          kind: 'daily',
          id: `day:${localDateId(yesterdayStart)}`,
          start: localMidnight(yesterdayStart),
          end: localMidnight(todayStart),
        },
        weekly: {
          kind: 'weekly',
          id: `week:${localDateId(lastWeekStart)}`,
          start: localMidnight(lastWeekStart),
          end: localMidnight(thisWeekStart),
        },
        monthly: {
          kind: 'monthly',
          id: `month:${lastMonthStart.getFullYear()}-${String(lastMonthStart.getMonth() + 1).padStart(2, '0')}`,
          start: lastMonthStart.getTime(),
          end: thisMonthStart.getTime(),
        },
      }
    }

    /** Human-readable local range for one digest period. */
    function digestRangeLabel(period, language = 'zh') {
      try {
        const locale = /^zh/iu.test(String(language)) ? 'zh-CN' : 'en-US'
        const start = new Date(period.start)
        const end = new Date(period.end - 1)
        if (period.kind === 'weekly') {
          const days = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' })
          return `${days.format(start)} – ${days.format(end)}`
        }
        return new Intl.DateTimeFormat(locale, period.kind === 'monthly'
          ? { year: 'numeric', month: 'long' }
          : { year: 'numeric', month: 'long', day: 'numeric' }).format(start)
      } catch {
        return period.id
      }
    }

    /** Local generation timestamp for one saved digest. */
    function digestTimestamp(value, language = 'zh') {
      try {
        const locale = /^zh/iu.test(String(language)) ? 'zh-CN' : 'en-US'
        return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(value))
      } catch {
        return ''
      }
    }

    /** Current UI language id for local formatting and model output. */
    function browserLocaleId() {
      try {
        return typeof document === 'undefined' ? 'zh' : (document.documentElement?.lang || 'zh')
      } catch {
        return 'zh'
      }
    }

    /** Bound and collapse one report text fragment. */
    function digestClip(value, max) {
      const source = String(value ?? '').replace(/\s+/gu, ' ').trim()
      return source.length > max ? `${source.slice(0, Math.max(0, max - 1))}…` : source
    }

    /**
     * Build the compact model input from completed inbox cards in one local period.
     * Repeated spellings collapse into one group; saved and repeated words survive truncation first.
     */
    function buildDigestSource(items, period) {
      const completed = items
        .filter(item => item !== null && typeof item === 'object'
          && item.status === 'done' && item.result !== null && item.result !== undefined
          && typeof item.result.meaning === 'string' && item.result.meaning.trim() !== ''
          && Number(item.createdAt) >= period.start && Number(item.createdAt) < period.end)
        .sort((left, right) => Number(left.createdAt) - Number(right.createdAt))
      const byWord = new Map()
      for (const item of completed) {
        const word = digestClip(item.word, 160)
        if (word === '') continue
        const key = word.toLowerCase()
        let group = byWord.get(key)
        if (group === undefined) {
          group = { word, count: 0, saved: false, senses: [], lastAt: 0 }
          byWord.set(key, group)
        }
        const meaning = digestClip(item.result.meaning, 260)
        if (meaning === '') continue
        group.count += 1
        group.lastAt = Math.max(group.lastAt, Number(item.createdAt) || 0)
        if (item.saved === true) group.saved = true
        if (group.senses.length < 3 && !group.senses.some(sense => sense.meaning.toLowerCase() === meaning.toLowerCase())) {
          const zh = digestClip(item.result.zh, 160)
          const context = digestClip(item.context, 220)
          group.senses.push({ meaning, ...(zh === '' ? {} : { zh }), ...(context === '' ? {} : { context }) })
        }
      }
      const ordered = [...byWord.values()].sort((left, right) =>
        Number(right.saved) - Number(left.saved)
        || right.count - left.count
        || right.lastAt - left.lastAt
        || left.word.localeCompare(right.word))
      const included = ordered.slice(0, MAX_DIGEST_WORDS).map(group => ({
        word: group.word,
        count: group.count,
        saved: group.saved,
        senses: group.senses,
      }))
      return {
        cards: included.reduce((total, group) => total + group.count, 0),
        totalCards: completed.length,
        totalWords: ordered.length,
        words: included.length,
        groups: included,
      }
    }

    /** Stable short fingerprint for one digest input and model preference. */
    function digestFingerprint(source, modelKey, language) {
      const text = JSON.stringify([modelKey, language, source.totalCards, source.totalWords, source.groups])
      let hash = 2166136261
      for (let index = 0; index < text.length; index += 1) {
        hash ^= text.charCodeAt(index)
        hash = Math.imul(hash, 16777619)
      }
      return `${(hash >>> 0).toString(36)}-${text.length.toString(36)}`
    }

    /** Persisted review digests and ephemeral generation state. */
    const digests = {
      records: {},
      runtime: {},
      revision: 0,
      listeners: new Set(),
      loaded: false,
      init() {
        if (this.loaded) return
        this.loaded = true
        try {
          const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(DIGEST_KEY)
          if (raw === null) return
          const parsed = JSON.parse(raw)
          const records = parsed !== null && typeof parsed === 'object' ? parsed.records : null
          if (records === null || typeof records !== 'object') return
          for (const [id, record] of Object.entries(records)) {
            if (record !== null && typeof record === 'object' && record.id === id
              && typeof record.fingerprint === 'string'
              && record.report !== null && typeof record.report === 'object'
              && Array.isArray(record.report.sections)) {
              this.records[id] = record
            }
          }
        } catch {}
      },
      persist() {
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(DIGEST_KEY, JSON.stringify({ version: 1, records: this.records }))
          }
        } catch {}
      },
      subscribe(listener) {
        this.listeners.add(listener)
        return () => this.listeners.delete(listener)
      },
      emit() {
        this.revision += 1
        for (const listener of [...this.listeners]) listener()
      },
      snapshot() {
        return { records: { ...this.records }, runtime: { ...this.runtime }, revision: this.revision }
      },
    }

    digests.init()

    let digestControl = { ensure() {}, retry() {} }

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

    function useDigests() {
      const [snapshot, setSnapshot] = React.useState(() => digests.snapshot())
      React.useEffect(() => {
        const sync = () => setSnapshot(digests.snapshot())
        sync()
        return digests.subscribe(sync)
      }, [])
      return snapshot
    }

    /**
     * Owns the background digest queue for one plugin activation.
     * Completed reports are cached by input fingerprint; failures wait for a manual retry.
     */
    function createDigestController(ctx, config) {
      let disposed = false
      let timer = null
      let working = false
      let currentId = null
      let queue = []
      let unsubscribeInbox = null

      const digestContext = () => {
        let language = 'zh'
        try {
          const snapshot = typeof ctx.locale?.getSnapshot === 'function' ? ctx.locale.getSnapshot() : ctx.locale?.getLocale?.()
          if (snapshot !== null && snapshot !== undefined && typeof snapshot.active === 'string' && snapshot.active !== '') language = snapshot.active
        } catch {}
        const provider = typeof config?.lookupProvider?.get?.() === 'string' ? config.lookupProvider.get().trim() : ''
        const model = typeof config?.lookupModel?.get?.() === 'string' ? config.lookupModel.get().trim() : ''
        const modelKey = provider !== '' || model !== '' ? `fixed:${provider}/${model}` : 'follow-default'
        return { language, modelKey }
      }

      const run = (onlyKind, force) => {
        if (disposed) return
        const periods = digestPeriods()
        const context = digestContext()
        const kinds = onlyKind === undefined || onlyKind === null ? DIGEST_KINDS : [onlyKind]
        for (const kind of kinds) {
          const period = periods[kind]
          if (period === undefined) continue
          const source = buildDigestSource(inbox.snapshot(), period)
          const existing = digests.records[period.id]
          if (source.cards === 0) {
            let changed = false
            if (existing !== undefined) { delete digests.records[period.id]; changed = true }
            if (digests.runtime[period.id] !== undefined) { delete digests.runtime[period.id]; changed = true }
            if (changed) { digests.persist(); digests.emit() }
            continue
          }
          if ((working && currentId === period.id) || queue.some(job => job.id === period.id)) continue
          const fingerprint = digestFingerprint(source, context.modelKey, context.language)
          if (!force && existing?.fingerprint === fingerprint) {
            if (digests.runtime[period.id] !== undefined) {
              delete digests.runtime[period.id]
              digests.emit()
            }
            continue
          }
          if (!force && digests.runtime[period.id]?.state === 'error') continue
          queue.push({ period, source, fingerprint, ...context })
          digests.runtime[period.id] = { state: 'queued', startedAt: Date.now() }
          digests.emit()
        }
        pump()
      }

      const pump = () => {
        if (disposed || working || queue.length === 0) return
        const job = queue.shift()
        working = true
        job.id = job.period.id
        currentId = job.id
        digests.runtime[job.id] = { state: 'loading', startedAt: Date.now() }
        digests.emit()
        rpc('report', {
          kind: job.period.kind,
          label: digestRangeLabel(job.period, job.language),
          language: job.language,
          cards: job.source.cards,
          words: job.source.words,
          groups: job.source.groups,
        }, DIGEST_TIMEOUT).then(value => {
          if (disposed) return
          const report = value?.report
          if (report === null || report === undefined || typeof report !== 'object' || !Array.isArray(report.sections)) {
            throw new Error('The aggregation reply could not be read.')
          }
          const model = value?.model !== null && typeof value?.model === 'object'
            ? { provider: String(value.model.provider ?? ''), model: String(value.model.model ?? '') }
            : null
          digests.records[job.id] = {
            id: job.id,
            kind: job.period.kind,
            start: job.period.start,
            end: job.period.end,
            fingerprint: job.fingerprint,
            modelKey: job.modelKey,
            model,
            generatedAt: Date.now(),
            totals: {
              cards: job.source.cards,
              totalCards: job.source.totalCards,
              words: job.source.words,
              totalWords: job.source.totalWords,
            },
            report,
          }
          digests.persist()
          delete digests.runtime[job.id]
          digests.emit()
        }).catch(error => {
          if (disposed) return
          digests.runtime[job.id] = {
            state: 'error',
            message: error instanceof Error ? error.message : String(error),
            attemptAt: Date.now(),
          }
          digests.emit()
        }).finally(() => {
          if (disposed) return
          working = false
          currentId = null
          pump()
          schedule(DIGEST_CHANGE_DELAY, undefined, false)
        })
      }

      const schedule = (delay, onlyKind, force) => {
        if (disposed) return
        if (timer !== null) clearTimeout(timer)
        timer = setTimeout(() => {
          timer = null
          run(onlyKind, force)
        }, delay)
      }

      return {
        start() {
          if (disposed || unsubscribeInbox !== null) return
          for (const [id, status] of Object.entries(digests.runtime)) {
            if (status?.state === 'queued' || status?.state === 'loading') delete digests.runtime[id]
          }
          unsubscribeInbox = inbox.subscribe(() => schedule(DIGEST_CHANGE_DELAY, undefined, false))
          schedule(DIGEST_START_DELAY, undefined, false)
        },
        ensure() { run(undefined, false) },
        retry(kind) { run(kind, true) },
        dispose() {
          disposed = true
          if (timer !== null) { clearTimeout(timer); timer = null }
          if (unsubscribeInbox !== null) { unsubscribeInbox(); unsubscribeInbox = null }
          queue = []
          working = false
          currentId = null
        },
      }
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
    const IconSelectAll = h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('rect', { x: 2.2, y: 2.2, width: 11.6, height: 11.6, rx: 2.4 }),
      h('path', { d: 'M4.9 8.2l2 2 4.2-4.6' }),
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
      return h('span', { className: 'dshv-tab-label' }, `${lookupText(props.t, 'inbox.title')}${pending > 0 ? ` (${pending})` : ''}`)
    }

    /** Dynamic tab label so restored tabs pick up the Favorites rename. */
    function WordbookTitle(props) {
      return h('span', { className: 'dshv-tab-label' }, lookupText(props.t, 'wordbook.title'))
    }

    /** Dynamic tab label so restored Digest tabs follow the active locale. */
    function DigestTitle(props) {
      return h('span', { className: 'dshv-tab-label' }, lookupText(props.t, 'digest.title'))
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
    function InboxCard({ item, t, speaking, copied, selecting = false, selected = false, onToggleSelect, onSpeak, onCopy, onKeep, onRefresh, onRemove, onRetry, onOpenSource }) {
      const tr = key => lookupText(t, key)
      const [open, setOpen] = React.useState(false)
      const result = item.result
      const partial = result ?? {}
      const status = item.status ?? 'queued'
      const done = status === 'done' && result !== undefined && result !== null
      const hasMeaning = typeof partial.meaning === 'string' && partial.meaning !== ''
      const hasDetails = Boolean(partial.example) || Boolean(partial.note)
      const sourceText = sourceLine(item, tr)
      const source = sourceText === '' ? null : !selecting && h('button', {
        type: 'button', className: 'dshv-isrc dshv-isrc-link',
        title: tr('inbox.openSession'), 'aria-label': tr('inbox.openSession'),
        onClick: () => { console.info('[gloss] source click', { id: item.id, source: item.source }); onOpenSource() },
        onPointerDown: event => event.preventDefault(),
      }, sourceText)
      const sourceRow = sourceText === '' ? null : (source || h('div', { className: 'dshv-isrc' }, sourceText))
      const selectionProps = selecting
        ? { 'data-selecting': 'true', 'data-selected': selected ? 'true' : 'false', onClick: onToggleSelect }
        : {}

      const head = h('div', { className: 'dshv-ihead' },
        selecting ? h('input', {
          type: 'checkbox', className: 'dshv-icheck', checked: selected,
          'aria-label': tr('inbox.selectCard').replace('{word}', item.word),
          onChange: onToggleSelect, onClick: event => event.stopPropagation(),
        }) : null,
        h('span', { className: 'dshv-istatus', 'data-s': status, 'aria-hidden': true }),
        h('span', { className: 'dshv-iword' }, item.word),
        partial.ipa ? h('span', { className: 'dshv-ipa' }, partial.ipa) : null,
        partial.pos ? h('span', { className: 'dshv-ipos' }, partial.pos) : null,
        h('span', { className: 'dshv-ispacer' }),
      )

      if (status === 'queued' || status === 'loading') {
        return h('div', { className: 'dshv-icard', 'data-status': status, ...selectionProps },
          head,
          hasMeaning ? h('div', { className: 'dshv-meaning' }, partial.meaning) : h('div', { className: 'dshv-iskel' }),
          hasMeaning
            ? (partial.zh ? h('div', { className: 'dshv-zh' }, partial.zh) : null)
            : h('div', { className: 'dshv-iskel short' }),
          open && partial.example ? h('div', { className: 'dshv-example' }, `“${partial.example}”`) : null,
          open && partial.note ? h('div', { className: 'dshv-note' }, partial.note) : null,
          item.context ? h('div', { className: 'dshv-ictx', title: item.context }, item.context) : null,
          h('div', { className: 'dshv-isrc' }, status === 'queued' ? tr('inbox.queued') : tr('inbox.loading')),
          sourceRow,
          selecting ? null : h('div', { className: 'dshv-iactions' },
            hasDetails ? h('button', { type: 'button', className: 'dshv-link', onClick: () => setOpen(value => !value), onPointerDown: event => event.preventDefault() }, open ? tr('inbox.hide') : tr('inbox.details')) : null,
            h('button', { type: 'button', className: 'dshv-link', onClick: onRemove, onPointerDown: event => event.preventDefault() }, tr('inbox.remove')),
          ),
        )
      }

      if (status === 'error' || !done) {
        return h('div', { className: 'dshv-icard', 'data-status': 'error', ...selectionProps },
          head,
          hasMeaning ? h('div', { className: 'dshv-meaning' }, partial.meaning) : null,
          hasMeaning && partial.zh ? h('div', { className: 'dshv-zh' }, partial.zh) : null,
          open && partial.example ? h('div', { className: 'dshv-example' }, `“${partial.example}”`) : null,
          open && partial.note ? h('div', { className: 'dshv-note' }, partial.note) : null,
          h('div', { className: 'dshv-error' }, item.interrupted ? tr('inbox.interrupted') : (item.error || tr('inbox.failed'))),
          item.context ? h('div', { className: 'dshv-ictx', title: item.context }, item.context) : null,
          sourceRow,
          selecting ? null : h('div', { className: 'dshv-iactions' },
            hasDetails ? h('button', { type: 'button', className: 'dshv-link', onClick: () => setOpen(value => !value), onPointerDown: event => event.preventDefault() }, open ? tr('inbox.hide') : tr('inbox.details')) : null,
            h('button', { type: 'button', className: 'dshv-action', onClick: onRetry, onPointerDown: event => event.preventDefault() }, tr('inbox.retry')),
            h('button', { type: 'button', className: 'dshv-link', onClick: onRemove, onPointerDown: event => event.preventDefault() }, tr('inbox.remove')),
          ),
        )
      }

      const earlier = Boolean(result.saved) && result.contextMatch === false
      return h('div', { className: 'dshv-icard', 'data-status': 'done', ...selectionProps },
        head,
        h('div', { className: 'dshv-meaning' }, result.meaning),
        result.zh ? h('div', { className: 'dshv-zh' }, result.zh) : null,
        open && result.example ? h('div', { className: 'dshv-example' }, `“${result.example}”`) : null,
        open && result.note ? h('div', { className: 'dshv-note' }, result.note) : null,
        item.context ? h('div', { className: 'dshv-ictx', title: item.context }, item.context) : null,
        earlier && !selecting ? h('div', { className: 'dshv-saved' },
          h('span', null, tr('inbox.savedEarlier')),
          h('button', { type: 'button', className: 'dshv-link', onClick: onRefresh, onPointerDown: event => event.preventDefault() }, tr('card.checkHere')),
        ) : null,
        sourceRow,
        selecting ? null : h('div', { className: 'dshv-iactions' },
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
      const [selecting, setSelecting] = React.useState(false)
      const [selected, setSelected] = React.useState(() => new Set())
      const [speakingId, setSpeakingId] = React.useState('')
      const [copiedId, setCopiedId] = React.useState('')
      const [summaryCopied, setSummaryCopied] = React.useState(false)
      const stop = React.useRef(null)
      const timer = React.useRef(null)

      React.useEffect(() => () => {
        if (stop.current) stop.current()
        if (timer.current) clearTimeout(timer.current)
      }, [])

      React.useEffect(() => {
        setSelected(current => {
          if (current.size === 0) return current
          const existing = new Set(items.map(item => item.id))
          const next = new Set([...current].filter(id => existing.has(id)))
          return next.size === current.size ? current : next
        })
      }, [items])

      React.useEffect(() => {
        if (selecting && items.length === 0) setSelecting(false)
      }, [selecting, items.length])

      const today = items.filter(item => dayKey(item.createdAt) === dayKey(Date.now()))
      const pending = items.filter(item => item.status === 'queued' || item.status === 'loading').length
      const unique = new Set(today.map(item => item.word.toLowerCase())).size
      const doneToday = today.filter(item => item.status === 'done' && item.result !== undefined)
      const selectedCount = items.reduce((count, item) => count + (selected.has(item.id) ? 1 : 0), 0)
      const allSelected = items.length > 0 && selectedCount === items.length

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

      const toggleSelected = id => setSelected(current => {
        const next = new Set(current)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      })

      const startSelecting = () => {
        setView('list')
        setSelected(new Set())
        setSelecting(true)
      }

      const stopSelecting = () => {
        setSelecting(false)
        setSelected(new Set())
      }

      const toggleAllSelected = () => {
        if (allSelected) { setSelected(new Set()); return }
        setSelected(new Set(items.map(item => item.id)))
      }

      const deleteSelected = () => {
        const ids = items.filter(item => selected.has(item.id)).map(item => item.id)
        if (ids.length === 0) return
        if (!window.confirm(tr('inbox.deleteConfirm').replace('{count}', String(ids.length)))) return
        inbox.removeMany(ids)
        stopSelecting()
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
          selecting,
          selected: selected.has(item.id),
          onToggleSelect: () => toggleSelected(item.id),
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
            h('div', { className: 'dshv-inbox-meta' }, selecting
              ? tr('inbox.selectedMeta').replace('{count}', String(selectedCount)).replace('{total}', String(items.length))
              : `${tr('inbox.today')} ${today.length} · ${unique} ${tr('inbox.unique')}${pending > 0 ? ` · ${pending} ${tr('inbox.pending')}` : ''}`),
          ),
          h('div', { className: 'dshv-inbox-tools' },
            ...(selecting
              ? [
                  h('button', {
                    key: 'select-all', type: 'button', className: 'dshv-inbox-btn dshv-inbox-btn-icon',
                    title: allSelected ? tr('inbox.clearSelection') : tr('inbox.selectAll'),
                    'aria-label': allSelected ? tr('inbox.clearSelection') : tr('inbox.selectAll'),
                    'aria-pressed': allSelected, disabled: items.length === 0, onClick: toggleAllSelected,
                  }, IconSelectAll),
                  h('button', {
                    key: 'delete-selected', type: 'button', className: 'dshv-inbox-btn dshv-inbox-btn-danger',
                    disabled: selectedCount === 0, onClick: deleteSelected,
                  }, tr('inbox.deleteSelected').replace('{count}', String(selectedCount))),
                  h('button', { key: 'cancel-select', type: 'button', className: 'dshv-inbox-btn', onClick: stopSelecting }, tr('inbox.cancelSelect')),
                ]
              : [
                  h('button', { key: 'summary', type: 'button', className: 'dshv-inbox-btn', onClick: () => setView(value => value === 'list' ? 'summary' : 'list') }, view === 'list' ? tr('inbox.summary') : tr('inbox.back')),
                  h('button', { key: 'digest', type: 'button', className: 'dshv-inbox-btn', onClick: () => openDigest() }, tr('digest.short')),
                  h('button', { key: 'select', type: 'button', className: 'dshv-inbox-btn', disabled: items.length === 0, onClick: startSelecting }, tr('inbox.select')),
                  h('button', { key: 'favorites', type: 'button', className: 'dshv-inbox-btn', onClick: () => openWordbook() }, tr('inbox.glossary')),
                ]),
          ),
        ),
        view === 'summary'
          ? h(InboxSummary, { items: doneToday, t: tr, copied: summaryCopied, onCopy: copySummary, onOpenSource: openSource })
          : (items.length === 0 ? h('div', { className: 'dshv-empty' }, tr('inbox.empty')) : rows),
      )
    }

    /** One saved card in Favorites. */
    function WordCard({ entry, t, selecting = false, selected = false, onToggleSelect }) {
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
      const selectionProps = selecting
        ? { 'data-selecting': 'true', 'data-selected': selected ? 'true' : 'false', onClick: onToggleSelect }
        : {}
      return h('div', {
        className: 'dshv-wcard', ...selectionProps,
        ...(selecting ? {} : { onClick: () => setOpen(value => !value) }),
      },
        h('div', { className: 'dshv-wrow' },
          selecting ? h('input', {
            type: 'checkbox', className: 'dshv-icheck', checked: selected,
            'aria-label': tr('inbox.selectCard').replace('{word}', entry.word),
            onChange: onToggleSelect, onClick: event => event.stopPropagation(),
          }) : null,
          h('span', { className: 'dshv-word' }, entry.word),
          entry.ipa ? h('span', { className: 'dshv-ipa' }, entry.ipa) : null,
          h('span', { className: 'dshv-spacer' }),
          typeof window.speechSynthesis === 'undefined' || selecting ? null : h('button', {
            type: 'button', className: 'dshv-icon',
            title: speaking ? tr('card.stop') : tr('card.speak'),
            'aria-label': speaking ? tr('card.stop') : tr('card.speak'),
            onClick: toggleSpeech, onPointerDown: event => event.preventDefault(),
          }, speaking ? IconStop : IconSpeaker),
        ),
        h('div', { className: 'dshv-wmeaning' }, entry.meaning),
        entry.zh ? h('div', { className: 'dshv-zh' }, entry.zh) : null,
        !selecting && open && entry.example ? h('div', { className: 'dshv-wexample' }, `“${entry.example}”`) : null,
      )
    }

    /** Favorites: recently seen first, with batch selection and confirmed deletion. */
    function Wordbook(props) {
      const tr = key => lookupText(props.t, key)
      const [state, setState] = React.useState({ loading: true, entries: [], count: 0, failed: '' })
      const [selecting, setSelecting] = React.useState(false)
      const [selected, setSelected] = React.useState(() => new Set())
      const [deleting, setDeleting] = React.useState(false)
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

      const keys = state.entries.map(entry => String(entry.word).toLowerCase())
      React.useEffect(() => {
        setSelected(current => {
          if (current.size === 0) return current
          const existing = new Set(keys)
          const next = new Set([...current].filter(key => existing.has(key)))
          return next.size === current.size ? current : next
        })
      }, [keys.join('\u0000')])

      React.useEffect(() => {
        if (selecting && keys.length === 0) setSelecting(false)
      }, [selecting, keys.length])

      const selectedCount = keys.reduce((count, key) => count + (selected.has(key) ? 1 : 0), 0)
      const allSelected = keys.length > 0 && selectedCount === keys.length
      const toggleSelected = key => setSelected(current => {
        const next = new Set(current)
        if (next.has(key)) next.delete(key)
        else next.add(key)
        return next
      })
      const startSelecting = () => {
        if (deleting) return
        setSelected(new Set())
        setSelecting(true)
      }
      const stopSelecting = () => {
        if (deleting) return
        setSelecting(false)
        setSelected(new Set())
      }
      const toggleAllSelected = () => {
        if (deleting) return
        if (allSelected) { setSelected(new Set()); return }
        setSelected(new Set(keys))
      }
      const deleteSelected = async () => {
        if (deleting || selectedCount === 0) return
        const words = state.entries.filter(entry => selected.has(String(entry.word).toLowerCase())).map(entry => entry.word)
        if (words.length === 0) return
        if (!window.confirm(tr('wordbook.deleteConfirm').replace('{count}', String(words.length)))) return
        setDeleting(true)
        try {
          const value = await rpc('remove', { words }, 15000)
          const removed = Array.isArray(value?.removed) ? value.removed : []
          version.current += 1
          setState({
            loading: false,
            entries: Array.isArray(value?.entries) ? value.entries : [],
            count: Number.isFinite(value?.count) ? value.count : 0,
            failed: '',
          })
          inbox.unsaveWords(removed.length > 0 ? removed : words)
          setSelected(new Set())
          setSelecting(false)
          if (removed.length > 0) showToast(tr('wordbook.deleted').replace('{count}', String(removed.length)))
        } catch (error) {
          showToast(`${tr('wordbook.deleteFailed')} ${error instanceof Error ? error.message : String(error)}`)
        } finally {
          setDeleting(false)
        }
      }

      return h('div', { className: 'dshv-wb' },
        h('div', { className: 'dshv-wb-head' },
          h('span', { className: 'dshv-wb-title' }, tr('wordbook.title')),
          h('div', { className: 'dshv-inbox-tools' },
            selecting
              ? h('span', { className: 'dshv-wb-count' }, tr('wordbook.selectedMeta').replace('{count}', String(selectedCount)).replace('{total}', String(keys.length)))
              : (state.count > 0 ? h('span', { className: 'dshv-wb-count' }, `${state.count} ${tr('wordbook.saved')}`) : null),
            ...(selecting
              ? [
                  h('button', {
                    key: 'select-all', type: 'button', className: 'dshv-inbox-btn dshv-inbox-btn-icon',
                    title: allSelected ? tr('inbox.clearSelection') : tr('inbox.selectAll'),
                    'aria-label': allSelected ? tr('inbox.clearSelection') : tr('inbox.selectAll'),
                    'aria-pressed': allSelected, disabled: keys.length === 0 || deleting, onClick: toggleAllSelected,
                  }, IconSelectAll),
                  h('button', {
                    key: 'delete-selected', type: 'button', className: 'dshv-inbox-btn dshv-inbox-btn-danger',
                    disabled: selectedCount === 0 || deleting, onClick: () => { void deleteSelected() },
                  }, tr('inbox.deleteSelected').replace('{count}', String(selectedCount))),
                  h('button', { key: 'cancel-select', type: 'button', className: 'dshv-inbox-btn', disabled: deleting, onClick: stopSelecting }, tr('inbox.cancelSelect')),
                ]
              : [
                  h('button', { key: 'digest', type: 'button', className: 'dshv-inbox-btn', onClick: () => openDigest() }, tr('digest.short')),
                  h('button', { key: 'select', type: 'button', className: 'dshv-inbox-btn', disabled: state.entries.length === 0 || deleting, onClick: startSelecting }, tr('inbox.select')),
                  h('button', { key: 'inbox', type: 'button', className: 'dshv-inbox-btn', onClick: () => openInbox() }, tr('inbox.title')),
                ]),
          ),
        ),
        state.loading ? h('div', { className: 'dshv-empty' }, tr('card.loading')) : null,
        !state.loading && state.failed ? h('div', { className: 'dshv-empty' }, state.failed) : null,
        !state.loading && !state.failed && state.entries.length === 0 ? h('div', { className: 'dshv-empty' }, tr('wordbook.empty')) : null,
        state.entries.map(entry => {
          const key = String(entry.word).toLowerCase()
          return h(WordCard, {
            key: entry.word, entry, t: tr, selecting,
            selected: selected.has(key), onToggleSelect: () => toggleSelected(key),
          })
        }),
      )
    }

    /** Automatic review digests for the latest completed local day, week, and month. */
    function DigestPanel(props) {
      const tr = key => lookupText(props.t, key)
      const items = useInbox()
      const data = useDigests()
      const [kind, setKind] = React.useState('daily')
      const period = digestPeriods()[kind]
      const language = browserLocaleId()
      const range = digestRangeLabel(period, language)
      const source = buildDigestSource(items, period)
      const record = data.records[period.id]
      const runtime = data.runtime[period.id]
      const loading = runtime?.state === 'loading' || runtime?.state === 'queued'
      const failed = runtime?.state === 'error'

      React.useEffect(() => {
        digestControl.ensure()
      }, [])

      const tabs = h('div', { className: 'dshv-digest-tabs', role: 'tablist', 'aria-label': tr('digest.title') },
        DIGEST_KINDS.map(name => h('button', {
          key: name, type: 'button', role: 'tab', className: 'dshv-digest-tab',
          'aria-selected': kind === name, onClick: () => setKind(name),
        }, tr(`digest.${name}`))),
      )

      let content
      if (source.cards === 0) {
        content = h('div', { className: 'dshv-digest-card' },
          h('div', { className: 'dshv-digest-period' }, `${tr(`digest.${kind}`)} · ${range}`),
          h('div', { className: 'dshv-digest-empty-title' }, tr('digest.empty').replace('{range}', range)),
          h('div', { className: 'dshv-digest-empty-hint' }, tr('digest.emptyHint')),
        )
      } else if (record === undefined && failed) {
        content = h('div', { className: 'dshv-digest-card', role: 'alert' },
          h('div', { className: 'dshv-digest-period' }, `${tr(`digest.${kind}`)} · ${range}`),
          h('div', { className: 'dshv-digest-error' }, tr('digest.failed')),
          runtime.message ? h('div', { className: 'dshv-digest-note' }, runtime.message) : null,
          h('div', { className: 'dshv-inbox-tools' },
            h('button', { type: 'button', className: 'dshv-inbox-btn', onClick: () => digestControl.retry(kind) }, tr('digest.retry')),
          ),
        )
      } else if (record === undefined) {
        content = h('div', { className: 'dshv-digest-card', 'aria-live': 'polite' },
          h('div', { className: 'dshv-digest-period' }, `${tr(`digest.${kind}`)} · ${range}`),
          h('div', { className: 'dshv-digest-loading' }, tr('digest.loading').replace('{range}', range)),
          h('div', { className: 'dshv-digest-note' }, tr('digest.loadingHint')),
          h('div', { className: 'dshv-iskel' }),
          h('div', { className: 'dshv-iskel short' }),
          h('div', { className: 'dshv-iskel' }),
        )
      } else {
        const result = record.report
        const sections = Array.isArray(result.sections) ? result.sections : []
        const ignored = result.ignored !== null && typeof result.ignored === 'object' ? result.ignored : {}
        const ignoredWords = Array.isArray(ignored.words) ? ignored.words : []
        const suggestions = Array.isArray(result.suggestions) ? result.suggestions : []
        const reviewed = sections.reduce((total, section) => total + (Array.isArray(section.words) ? section.words.length : 0), 0)
        const totals = record.totals !== null && typeof record.totals === 'object' ? record.totals : {}
        const cards = Number.isFinite(totals.cards) ? totals.cards : 0
        const words = Number.isFinite(totals.words) ? totals.words : 0
        const totalWords = Number.isFinite(totals.totalWords) ? totals.totalWords : words
        const model = record.model !== null && typeof record.model === 'object' ? record.model : null
        const modelLabel = model !== null && model.model
          ? tr('digest.model').replace('{provider}', model.provider || '—').replace('{model}', model.model)
          : ''
        const regenerate = () => {
          if (window.confirm(tr('digest.regenerateConfirm'))) digestControl.retry(kind)
        }
        const sectionNodes = []
        sections.forEach((section, sectionIndex) => {
          if (section === null || typeof section !== 'object') return
          const wordsInSection = Array.isArray(section.words) ? section.words : []
          if (wordsInSection.length === 0) return
          sectionNodes.push(h('section', { className: 'dshv-digest-section', key: `section-${sectionIndex}` },
            section.title ? h('h3', { className: 'dshv-digest-section-title' }, section.title) : null,
            section.summary ? h('p', { className: 'dshv-digest-section-summary' }, section.summary) : null,
            wordsInSection.map((word, wordIndex) => h('div', { className: 'dshv-digest-word', key: `${sectionIndex}-${wordIndex}-${word.word}` },
              h('div', { className: 'dshv-digest-word-name' }, word.word),
              h('div', { className: 'dshv-digest-meaning' }, word.meaning),
              word.why ? h('div', { className: 'dshv-digest-why' }, word.why) : null,
            )),
          ))
        })
        content = h('div', { className: 'dshv-digest-card', role: 'tabpanel' },
          h('div', { className: 'dshv-digest-period' }, `${tr(`digest.${kind}`)} · ${range}`),
          failed ? h('div', { className: 'dshv-digest-alert', role: 'alert' },
            h('span', null, `${tr('digest.failed')}${runtime.message ? ` ${runtime.message}` : ''}`),
            h('button', { type: 'button', className: 'dshv-inbox-btn', onClick: () => digestControl.retry(kind) }, tr('digest.retry')),
          ) : null,
          loading ? h('div', { className: 'dshv-digest-note', 'aria-live': 'polite' }, tr('digest.loading').replace('{range}', range)) : null,
          result.headline ? h('div', { className: 'dshv-digest-headline' }, result.headline) : null,
          result.overview ? h('div', { className: 'dshv-digest-overview' }, result.overview) : null,
          h('div', { className: 'dshv-digest-badges' },
            h('span', { className: 'dshv-digest-badge' }, tr('digest.meta').replace('{cards}', String(cards)).replace('{words}', String(words))),
            h('span', { className: 'dshv-digest-badge' }, tr('digest.generatedMeta').replace('{cards}', String(cards)).replace('{reviewed}', String(reviewed)).replace('{ignored}', String(ignoredWords.length))),
          ),
          totalWords > words ? h('div', { className: 'dshv-digest-note' }, tr('digest.partial').replace('{words}', String(words)).replace('{total}', String(totalWords))) : null,
          sectionNodes.length === 0 ? h('div', { className: 'dshv-digest-note' }, tr('digest.noReviewed')) : sectionNodes,
          ignoredWords.length > 0 ? h('details', { className: 'dshv-digest-ignored', open: true },
            h('summary', null, tr('digest.ignoredTitle').replace('{count}', String(ignoredWords.length))),
            ignored.summary ? h('p', { className: 'dshv-digest-ignored-note' }, ignored.summary) : null,
            h('div', { className: 'dshv-digest-chips' }, ignoredWords.map((word, index) => h('span', { className: 'dshv-digest-chip', key: `${word}-${index}` }, word))),
          ) : null,
          suggestions.length > 0 ? h('section', { className: 'dshv-digest-section' },
            h('h3', { className: 'dshv-digest-section-title' }, tr('digest.suggestionTitle')),
            h('ul', { className: 'dshv-digest-suggestions' }, suggestions.map((suggestion, index) => h('li', { key: index }, suggestion))),
          ) : null,
          h('div', { className: 'dshv-digest-footer' },
            h('div', { className: 'dshv-digest-footer-text' },
              h('div', null, tr('digest.generated').replace('{time}', digestTimestamp(record.generatedAt, language))),
              modelLabel ? h('div', null, modelLabel) : null,
            ),
            h('button', {
              type: 'button', className: 'dshv-inbox-btn', disabled: loading, onClick: regenerate,
            }, tr('digest.regenerate')),
          ),
        )
      }

      return h('div', { className: 'dshv-digest' },
        h('div', { className: 'dshv-digest-head' },
          h('div', null,
            h('div', { className: 'dshv-digest-title' }, tr('digest.title')),
            h('div', { className: 'dshv-inbox-meta' }, tr('digest.autoNote')),
          ),
        ),
        tabs,
        content,
        h('div', { className: 'dshv-digest-note' }, tr('digest.modelNote')),
        h('div', { className: 'dshv-digest-note' }, tr('digest.localOnly')),
      )
    }

    /** Encode one provider/model pair as a select value. */
    function encodeModelChoice(provider, model) {
      return JSON.stringify([provider, model])
    }

    /** Decode one select value; null for an invalid value. */
    function decodeModelChoice(value) {
      try {
        const parsed = JSON.parse(value)
        if (Array.isArray(parsed) && parsed.length === 2 && typeof parsed[0] === 'string' && typeof parsed[1] === 'string') {
          return { provider: parsed[0], model: parsed[1] }
        }
      } catch {}
      return null
    }

    /** Bundle detail page: configure auto-open and the lookup model. */
    function GlossSettings(props) {
      const tr = key => lookupText(props.t, key)
      const settings = props.settingsForm
      const [state, setState] = React.useState(() => settings?.getSnapshot())
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const [catalog, setCatalog] = React.useState({ status: 'loading', groups: [], failures: [] })
      const [catalogAttempt, setCatalogAttempt] = React.useState(0)
      const [modelSaving, setModelSaving] = React.useState(false)
      const [modelPending, setModelPending] = React.useState(null)
      const [modelFailed, setModelFailed] = React.useState(false)
      const savedProvider = typeof state?.value?.lookupProvider === 'string' ? state.value.lookupProvider.trim() : ''
      const savedModel = typeof state?.value?.lookupModel === 'string' ? state.value.lookupModel.trim() : ''
      const savedChoice = savedProvider !== '' || savedModel !== '' ? encodeModelChoice(savedProvider, savedModel) : ''

      React.useEffect(() => {
        if (settings === undefined) return
        const sync = () => setState(settings.getSnapshot())
        sync()
        return settings.subscribe(sync)
      }, [settings])

      React.useEffect(() => {
        let active = true
        setCatalog({ status: 'loading', groups: [], failures: [] })
        rpc('models', {}, 15000).then(value => {
          if (!active) return
          setCatalog({
            status: 'ready',
            groups: Array.isArray(value?.groups) ? value.groups : [],
            failures: Array.isArray(value?.failures) ? value.failures : [],
          })
        }).catch(error => {
          if (!active) return
          console.error('gloss: load model list failed', error)
          setCatalog({ status: 'error', groups: [], failures: [] })
        })
        return () => { active = false }
      }, [catalogAttempt])

      React.useEffect(() => {
        if (modelPending !== null && savedChoice === modelPending) setModelPending(null)
      }, [modelPending, savedChoice])

      if (props.view === 'summary') return tr('settings.summary')

      const ready = state?.status === 'ready' && state.writable === true && state.revision !== undefined
      const checked = state?.value?.autoOpenInbox !== false
      const busy = saving || modelSaving
      const autoHintId = 'gloss-setting-auto-open-hint'
      const modelHintId = 'gloss-setting-model-hint'
      const modelSelectId = 'gloss-setting-model'
      const note = failed
        ? tr('settings.saveFailed')
        : (saving ? tr('settings.saving') : (state?.status === 'loading' ? tr('settings.loading') : (ready ? '' : tr('settings.unavailable'))))

      const save = async next => {
        if (!ready || busy || settings === undefined) return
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

      const chooseModel = async nextChoice => {
        if (!ready || busy || settings === undefined || nextChoice === savedChoice) return
        const choice = nextChoice === '' ? { provider: '', model: '' } : decodeModelChoice(nextChoice)
        if (choice === null) return
        setModelPending(nextChoice)
        setModelSaving(true)
        setModelFailed(false)
        try {
          const accepted = await settings.mutate([
            { op: 'set', path: ['lookupProvider'], value: choice.provider },
            { op: 'set', path: ['lookupModel'], value: choice.model },
          ], state.revision)
          if (!accepted) {
            setModelPending(null)
            setModelFailed(true)
          }
        } catch (error) {
          console.error('gloss: save lookup model failed', error)
          setModelPending(null)
          setModelFailed(true)
        } finally {
          setModelSaving(false)
        }
      }

      const incomplete = (savedProvider === '') !== (savedModel === '')
      const modelValue = modelPending !== null ? modelPending : savedChoice
      const configuredKnown = savedChoice !== '' && catalog.groups.some(group =>
        group !== null && typeof group === 'object' && group.id === savedProvider
        && Array.isArray(group.models) && group.models.some(item => item?.id === savedModel))
      const options = [h('option', { key: 'follow', value: '' }, tr('settings.model.follow'))]
      for (const group of catalog.groups) {
        if (group === null || typeof group !== 'object' || typeof group.id !== 'string' || !Array.isArray(group.models)) continue
        const modelOptions = []
        for (const item of group.models) {
          if (item === null || typeof item !== 'object' || typeof item.id !== 'string' || item.id === '') continue
          const name = typeof item.name === 'string' && item.name !== '' ? item.name : item.id
          modelOptions.push(h('option', { key: `${group.id}:${item.id}`, value: encodeModelChoice(group.id, item.id) },
            name === item.id ? item.id : `${name} (${item.id})`))
        }
        if (modelOptions.length > 0) {
          const label = typeof group.name === 'string' && group.name !== '' ? group.name : group.id
          options.push(h('optgroup', { key: `group:${group.id}`, label }, modelOptions))
        }
      }
      if (savedChoice !== '' && !configuredKnown) {
        const suffix = catalog.status === 'ready' ? ` · ${tr('settings.model.unavailable')}` : ''
        options.push(h('option', { key: 'saved-model', value: savedChoice }, `${savedProvider || '—'} / ${savedModel || '—'}${suffix}`))
      }

      const modelLoadFailed = catalog.status === 'error'
        || (catalog.status === 'ready' && catalog.groups.length === 0 && catalog.failures.length > 0)
      let modelNote = ''
      if (modelFailed) modelNote = tr('settings.model.saveFailed')
      else if (incomplete) modelNote = tr('settings.model.incomplete')
      else if (catalog.status === 'loading') modelNote = tr('settings.model.loading')
      else if (catalog.status === 'error') modelNote = tr('settings.model.loadFailed')
      else if (catalog.groups.length === 0) modelNote = modelLoadFailed ? tr('settings.model.loadFailed') : tr('settings.model.empty')
      else if (catalog.failures.length > 0) modelNote = tr('settings.model.partial')
      else if (modelSaving) modelNote = tr('settings.saving')
      const modelError = modelFailed || incomplete || modelLoadFailed
      const showRetry = catalog.status === 'error'
        || (catalog.status === 'ready' && catalog.groups.length === 0 && catalog.failures.length > 0)

      return h('div', { className: 'dshv-settings' },
        h('div', { className: 'dshv-setting' },
          h('div', { className: 'dshv-setting-copy' },
            h('span', { className: 'dshv-setting-label' }, tr('settings.autoOpen.label')),
            h('div', { className: 'dshv-setting-hint', id: autoHintId }, tr('settings.autoOpen.hint')),
            note ? h('div', { className: failed ? 'dshv-setting-error' : 'dshv-setting-note', role: failed ? 'alert' : undefined }, note) : null,
          ),
          h('button', {
            type: 'button', role: 'switch', className: 'dshv-switch',
            'aria-checked': checked, 'aria-label': tr('settings.autoOpen.label'), 'aria-describedby': autoHintId,
            disabled: !ready || busy, onClick: () => save(!checked),
          }, h('span', { className: 'dshv-switch-thumb' })),
        ),
        h('div', { className: 'dshv-setting dshv-setting-model' },
          h('div', { className: 'dshv-setting-copy' },
            h('label', { className: 'dshv-setting-label', htmlFor: modelSelectId }, tr('settings.model.label')),
            h('div', { className: 'dshv-setting-hint', id: modelHintId }, tr('settings.model.hint')),
            modelNote ? h('div', { className: modelError ? 'dshv-setting-error' : 'dshv-setting-note', role: modelError ? 'alert' : undefined },
              modelNote,
              showRetry ? h('button', {
                type: 'button', className: 'dshv-setting-retry', disabled: modelSaving,
                onClick: () => setCatalogAttempt(value => value + 1),
              }, tr('settings.model.retry')) : null,
            ) : null,
          ),
          h('div', { className: 'dshv-model-control' },
            h('select', {
              id: modelSelectId, className: 'dshv-select', value: modelValue,
              'aria-describedby': modelHintId, disabled: !ready || busy,
              onChange: event => chooseModel(event.target.value),
            }, options),
          ),
        ),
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
        openDigest = () => { try { ctx.sidebarRight.openTab(DIGEST_KIND) } catch (error) { console.error('gloss: open digest failed', error) } }
        const reportController = createDigestController(ctx, config)
        digestControl = reportController
        ctx.effect(() => {
          reportController.start()
          return () => {
            reportController.dispose()
            if (digestControl === reportController) digestControl = { ensure() {}, retry() {} }
          }
        }, 'gloss: digest automation')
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
          ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab.title', key: TYPE_ID, locale: NS,
          }, WordbookTitle))
        } catch (error) {
          console.error('gloss: wordbook tab registration failed', error)
        }

        try {
          ctx.effect(() => ctx.sidebarRightTabs.register({
            id: DIGEST_TYPE_ID,
            kind: DIGEST_KIND,
            title: () => lookupText(t, 'digest.title'),
            guide: [{ id: 'digest', order: 40, title: () => lookupText(t, 'digest.title'), description: () => lookupText(t, 'digest.description') }],
          }), 'gloss: digest tab type')

          ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab', key: DIGEST_TYPE_ID, locale: NS,
          }, DigestPanel))
          ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
            name: 'sidebar.right.pane.tab.title', key: DIGEST_TYPE_ID, locale: NS,
          }, DigestTitle))
        } catch (error) {
          console.error('gloss: digest tab registration failed', error)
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
