# dsh-gloss

English | [中文](README.zh.md)

Select a word or phrase in a DSH chat. The gloss arrives in the **Gloss Inbox**
and opens the right sidebar automatically; keep the useful ones in a local glossary.

![The Gloss Inbox beside a 3FS passage: CRAQ and lease are done, idempotent is still loading](docs/demo.png)

**Explain** sends a card to the **Gloss Inbox** while you keep reading. Up to
three lookups run at once; the card fills in while the model writes, with the
meaning requested first. **Summary** groups the day's occurrences by spelling
and keeps each context separate, so the same word can be compared across
sentences.

**Status:** early prototype, usable. Tested with DeepSeek V4.1 Flash on DSH
`0.2.2-rc.5` and `0.3.0-rc.1`. The UI and the lookup prompt may change. See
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
- **Inbox** collects every lookup, newest first. A card fills in as the model
  writes; queued, loading, and failed states stay visible. Completed fields
  appear while later fields are still generating, and a failed card keeps any
  partial fields for retry. The source line opens its session, briefly lights
  its source line, and highlights the selected word in it; archived or deleted
  sessions show a notice. **Summary** groups the day's finished lookups by
  spelling and lists every occurrence with its context and source. It does not
  merge senses yet.
- **Keep** writes a card to the long-term JSON glossary. A short passage around
  the selection is sent to your configured model provider; nothing else leaves
  the machine.
- **Speak** reads the word, the meaning, and the example from an inbox card.
  IPA stays on the card; it is not spoken.
- **Copy** puts the word, IPA, meaning, example, note, context, and any Chinese
  explanation on the clipboard with one click.
- **Glossary** opens from the **Glossary** button in the Gloss Inbox header. It
  is the curated side-panel page; cards are ordered by the last time you looked
  the word up or kept it. Click a card to reveal the example; the speaker reads
  word + meaning.

## Requirements

- The DSH Web GUI. The client half is a Web client module.
- The built-in `@deepseek-ai/dsh-message-quotes` plugin. The Explain / Quote pill
  renders in its selection slot; the quote handler opens it.
- A configured model route. The plugin uses the session's current default model.
- A browser with at least one English voice for the speaker button. Without one,
  the button stays silent.

## Install

```sh
dsh plugin --profile web add github:wyhgoodjob/dsh-gloss
```

Replace `web` with your profile name. The command installs the package into
that profile and adds its bundle. Restart `dsh`, then refresh the Web page.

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
   the day's occurrences with their contexts. **Clear completed** asks first,
   then removes completed cards; saved glossary entries stay. Open **Glossary**
   from the Inbox header to see kept words.

The gloss follows the sentence. For example, selecting `take off` in a sentence
about a plane gives the “leave the ground” sense, not “remove clothes”. A word
looked up twice in two different sentences becomes two inbox occurrences; the
summary keeps them separate so `ABC` can be `ABC News` in one place and
`American-born Chinese` in another.

## Data

The long-term glossary is plain JSON at:

```
~/.dsh/gloss/glossary.json
```

The Inbox is browser-local (`localStorage`) and is not synced between browsers.
It keeps recent lookups for the daily summary; **Clear completed** asks first and
removes completed cards. Only **Keep** writes to the glossary file.

A fresh install starts with an empty glossary; the plugin does not ship or
import a sample wordbook. Set `DSH_HOME` to move the DSH home; the glossary
follows it. The stored fields may change between versions.

## How it works

- The host half registers one authenticated route, calls the current model for
  a short contextual gloss, and streams completed fields back to the card
  while the model writes. It selects the model's lowest reasoning effort for
  each lookup and remembers the source passage with each saved entry.
- The client half renders the selection pill, the Gloss Inbox with its
  three-at-a-time lookup queue, the daily summary, and the glossary.
- Saved entries are written atomically to the local JSON file; inbox entries
  stay in the browser.

## Roadmap

The low-friction inbox is now in the build. The next direction is the loop
around it: a small daily review, a scheduler that keeps the collection from
becoming a backlog, and a way to triage the inbox. See
[ROADMAP.md](ROADMAP.md).

## Known issues

The card now fills in progressively: the prompt asks for the meaning first, so
it can appear while IPA, position, example, note and Chinese are still
generating. A dedicated fast model, prefetch, and cross-browser inbox sync are
still open. See [KNOWN-ISSUES.md](KNOWN-ISSUES.md).

## License

MIT © 2026 Yihao Wang. See [LICENSE](LICENSE).
