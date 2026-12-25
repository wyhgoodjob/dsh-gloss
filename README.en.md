# dsh-gloss

[中文](README.md) | English

[![npm](https://img.shields.io/npm/v/dsh-gloss)](https://www.npmjs.com/package/dsh-gloss)

Select a word or phrase in a DSH chat. The gloss arrives in the **Gloss Inbox**
and opens the right sidebar automatically; keep the useful ones in Favorites,
and let the Digest tab turn recent lookups into daily, weekly, and monthly review reports.

[![10.5-second motion preview: explain in context → keep useful words → automatic daily, weekly, and monthly review reports](https://raw.githubusercontent.com/wyhgoodjob/dsh-gloss/main/docs/demo-10s.gif)](https://github.com/wyhgoodjob/dsh-gloss/blob/main/docs/demo-10s.mp4)

▶ [10.5-second cut (MP4, 60 fps)](https://github.com/wyhgoodjob/dsh-gloss/blob/main/docs/demo-10s.mp4) · [GIF (720×450, about 4.1 MB)](https://raw.githubusercontent.com/wyhgoodjob/dsh-gloss/main/docs/demo-10s.gif) · [full 30-second demo](https://github.com/wyhgoodjob/dsh-gloss/blob/main/docs/demo.mp4)  
Synthetic demo data; camera moves and text motion are code-driven, over screenshots of the real plugin.

**Explain** sends a card to the **Gloss Inbox** while you keep reading. Up to
three lookups run at once; the card fills in while the model writes, with the
meaning requested first. **Summary** groups the day's occurrences by spelling
and keeps each context separate, so the same word can be compared across
sentences.

**Status:** early prototype, usable. Tested with DeepSeek V4.1 Flash on DSH
`0.2.2-rc.5` and `0.3.0-rc.1`; streaming, the lookup model setting, batch
selection, and automatic digest reports were verified on `0.3.0-rc.4`. The UI
and the lookup prompt may change. See
[KNOWN-ISSUES.md](KNOWN-ISSUES.md) for limitations and [ROADMAP.md](ROADMAP.md)
for the direction.

A *gloss* is a short explanation of a word as it is used in a sentence — not a
full dictionary entry. That is what this plugin adds to the conversation.

## What it does

- **Select text** in any assistant or user message. A small **Explain / Quote**
  pill appears where the built-in quote button used to be.
- **Explain** drops a card into the **Gloss Inbox** in the right sidebar and
  opens the sidebar immediately, then closes the popover. The new card updates
  in place as the background lookup runs, up to three at a time, so you can
  look up several words without waiting for each one. The model receives a
  short passage around the selection, so it sees the sentence the word belongs
  to. It gets the route's lowest reasoning effort to keep the wait short. For a
  technical or abstract sense it may add a short Chinese explanation; for a
  simple word it stays English only.
- **Auto-open** is on by default: every **Explain** opens the right sidebar.
  To show only a notification instead, open **Plugins → Gloss** and turn off
  **Open the sidebar after each lookup**. The lookup still goes into the Gloss
  Inbox and the notification keeps its **Open** button.
- **Lookup model** follows the model used by the current session by default.
  On **Plugins → Gloss**, you can instead pin gloss lookups to a model from the
  available list under one of the provider routes configured in DSH. A provider
  route is an access path (such as your subscription or API configuration), not
  the model's owner; the list reflects your current configuration and model
  availability. The main session can then switch models without changing
  lookup behaviour. Gloss still picks the lowest reasoning effort the selected
  model supports and never changes the session's own model selection.
- **Inbox** collects every lookup, newest first. A card fills in as the model
  writes; queued, loading, and failed states stay visible. Completed fields
  appear while later fields are still generating, and a failed card keeps any
  partial fields for retry. The source line opens its session, briefly lights
  its source line, and highlights the selected word in it; archived or deleted
  sessions show a notice. **Summary** groups the day's finished lookups by
  spelling and lists every occurrence with its context and source. It does not
  merge senses yet.
- **Select** enters batch mode: checkboxes appear on every card, clicking a card
  or its checkbox highlights it as selected, and the select-all icon toggles
  the whole list. **Delete selected** asks first, then removes the chosen cards
  whatever their lookup status; Favorites stay intact. **Cancel** leaves batch
  mode.
- **Keep** writes a card to the long-term JSON Favorites library. A short
  passage around the selection is sent to your configured model provider;
  nothing else leaves the machine.
- **Speak** reads the word, the meaning, and the example from an inbox card.
  IPA stays on the card; it is not spoken.
- **Copy** puts the word, IPA, meaning, example, note, context, and any Chinese
  explanation on the clipboard with one click.
- **Favorites** opens as its own sidebar page titled **Gloss · Favorites** from
  the **Favorites** button in the Gloss Inbox header or that sidebar tab. Cards are ordered by
  the last time you looked the word up or kept it. Click a card to reveal the
  example; the speaker reads word + meaning.
- **Delete favorites** works like the Inbox: press **Select** on the Favorites
  page, click cards or checkboxes to highlight selected words, use the
  select-all icon to toggle the whole list, then confirm **Delete selected**.
  This removes those entries from the Favorites JSON file; their Inbox cards
  stay and return to the unsaved state so they can be kept again later.
- **Digest** adds a **Gloss · Digest** sidebar tab (short **Digest** buttons
  inside the Inbox and Favorites pages) with daily (yesterday),
  weekly (the last complete Monday–Sunday local week), and monthly (the last
  complete local month) reports. After DSH starts, periods with completed
  lookup cards are aggregated in the background: the model groups worthwhile
  words by theme, explains why each is worth reviewing, suggests review
  actions, and lists the low-value words it ignored so you can judge the
  filtering. Results are cached locally by input and model setting, so opening
  the tab or restarting DSH does not call the model again for an unchanged
  period. A manual **Regenerate** is available. Reports use completed cards
  from this browser only; Favorites are not required.

## Requirements

- The DSH Web GUI. The client half is a Web client module.
- The built-in `@deepseek-ai/dsh-message-quotes` plugin. The Explain / Quote pill
  renders in its selection slot; the quote handler opens it.
- At least one configured model route. Lookups follow the current session
  model by default and can be pinned to a specific model in the plugin settings.
- A browser with at least one English voice for the speaker button. Without one,
  the button stays silent.

## Install

Install from npm:

```sh
dsh plugin --profile web add dsh-gloss
```

Replace `web` with your profile name (usually `desktop` for the desktop client).
The command installs the package into that profile and adds its bundle. Restart
`dsh`, then refresh the Web page.

If the just-published version is not being resolved yet, pin it:

```sh
dsh plugin --profile web add dsh-gloss@0.1.0
```

From a local checkout, point at the directory instead:

```sh
dsh plugin --profile web add /path/to/dsh-gloss
```

You can also add a local directory from **Settings → Plugins → Add plugin**.

## Use

1. Select a word or a short phrase in a message.
2. Click **Explain**. The popover closes at once and the Gloss Inbox opens on
   the right; the new card updates in place.
3. Keep reading, or select another word and press Explain again. Up to three
   lookups run at once and the rest queue.
4. With **Open the sidebar after each lookup** turned off, open **Gloss Inbox**
   from the toast or the sidebar tab instead.
5. Read the cards, press **Keep** on the useful ones, or open **Summary** to see
   the day's occurrences with their contexts. Press **Select** to highlight
   one or more cards (the icon toggles select all), then **Delete selected**
   and confirm; Favorites stay. Open **Favorites** from the Inbox header or the
   sidebar tab to see kept words.
6. The Favorites page supports the same **Select**, select-all, highlight, and
   confirmed **Delete selected** flow. Deleting there edits the Favorites file;
   matching Inbox cards stay and become available to keep again.
7. Open the **Gloss · Digest** sidebar tab, or press **Digest** in the Inbox or
   Favorites header, to read the automatically generated daily, weekly, and
   monthly reports. The groupings and ignored words are model suggestions;
   original lookup cards remain in the Inbox.

The gloss follows the sentence. For example, selecting `take off` in a sentence
about a plane gives the “leave the ground” sense, not “remove clothes”. A word
looked up twice in two different sentences becomes two inbox occurrences; the
summary keeps them separate so `ABC` can be `ABC News` in one place and
`American-born Chinese` in another.

## Data

The long-term Favorites library is plain JSON at:

```
~/.dsh/gloss/glossary.json
```

The Inbox is browser-local (`localStorage`) and is not synced between browsers.
It keeps recent lookups for the daily summary. **Delete selected** removes only
the chosen inbox cards; only **Keep** adds to the Favorites file, while the
Favorites page's **Delete selected** removes chosen entries from that JSON file
and clears the matching Inbox cards' saved state. Digest reports are also
browser-local and cached as generated; regenerating does not modify Favorites.

A fresh install starts with an empty glossary; the plugin does not ship or
import a sample wordbook. Set `DSH_HOME` to move the DSH home; the glossary
follows it. The stored fields may change between versions.

## How it works

- The host half registers one authenticated route. Lookups use the current
  session model unless the plugin configuration pins a provider and model, and
  stream completed fields back to the card while the model writes. Background
  digests use the pinned lookup model, or the DSH default model when lookup
  follows the session. Both select the lowest reasoning effort the chosen model
  supports.
  each lookup and remembers the source passage with each saved entry.
- The client half renders the selection pill, the Gloss Inbox with its
  three-at-a-time lookup queue and batch selection, the daily summary,
  Favorites, and the automatic digest tab.
- Saved entries are written atomically to the local JSON file; inbox entries
  stay in the browser.

## Roadmap

The low-friction inbox and a first automatic digest report are in the build.
The next direction is validating aggregation quality and a small daily review
queue. See
[ROADMAP.md](ROADMAP.md).

## Known issues

The card fills in progressively once the model starts writing, and a faster
lookup model can be pinned for Gloss. Digest reports still wait for the full
JSON reply and only reflect completed cards retained in this browser. Report
filtering quality needs real-world validation, and cross-browser sync is still
open. See [KNOWN-ISSUES.md](KNOWN-ISSUES.md).

## License

MIT © 2026 Yihao Wang. See [LICENSE](LICENSE).
