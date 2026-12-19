# Known issues and roadmap

Tested on DSH `0.2.2-rc.5` and `0.3.0-rc.1`, Web GUI, with DeepSeek V4.1 Flash.

## Lookup latency is still model-bound

**Status:** improved, open. The card now fills in as the answer streams, but the
first meaning still waits for the model.

A lookup makes one streaming model call. The host parses completed fields as
the reply arrives, so the card can show the meaning before IPA, position,
example, note and Chinese finish. The prompt asks for `meaning` first; a model
that returns the keys in another order still streams, but the first visible
field may differ. The wait until the first meaning is:

1. route and model resolution,
2. time to the first token,
3. generation of the JSON fields.

The passage window (up to 1200 characters) and the optional Chinese sentence add
tokens. Provider and network latency are outside the plugin. The test baseline
is DeepSeek V4.1 Flash with the lowest reasoning effort the route offers (`off`
or `minimal`); a slower model or route will be slower.

The host logs one line per lookup:

```text
[gloss] "CRAQ" model=... resolve=80ms effort=minimal passage=640 ttft=700ms total=2600ms tokens=420/180
```

If `total - ttft` is large, generation dominates. If `ttft` is large, the route
is slow.

Planned work:

- [ ] Allow a dedicated fast gloss model, separate from the chat model.
- [ ] Prefetch a lookup when a selection is made, so Explain may already have an
      answer.
- [ ] Consider a two-phase reply: a short meaning call first, optional details
      second.

Workarounds today: the card fills in progressively and the inbox is
non-blocking, so you can start reading the meaning while the rest arrives; up
to three lookups run at once and the rest queue. Repeated lookups use the
in-memory cache, and saved words return immediately.

## Context is a window

The plugin sends about 400 characters before and 700 after the selection, capped
at 1200. That keeps the sentence in view without sending the entire message. A
definition in another paragraph, or a selection that spans several blocks, may
be missed. The prompt tells the model that the window can start or end
mid-sentence, so it does not treat the passage as broken.

## One saved entry per spelling

The glossary key is the lowercased surface form. "chain" in two different
contexts shares one entry. When the saved passage differs from the current one,
the inbox card says **Saved earlier** and offers **Look up here**; keeping it
again updates the entry. There is no delete, edit, or search UI yet.

## The Chinese line is automatic

The model decides per card whether a short Chinese explanation helps. It can be
inconsistent: sometimes it appears for a word you already know, sometimes it is
missing for a hard one. An Auto / Always / Never setting is future work.

## Speech depends on the browser

The speaker uses the browser's English voice. Linux browsers without an English
voice stay silent. Acronyms may be pronounced oddly; IPA is not spoken.

## Model compatibility

Tested with DeepSeek V4.1 Flash. The parser accepts code fences and trailing
text around the JSON object, but the plugin expects the requested fields. Other
models may be faster or slower, decide the Chinese line differently, or return a
different shape. DSH versions newer than `0.2.2-rc.5` may change the client slot
or the LLM API.

## Requirements

- DSH Web GUI and the built-in `@deepseek-ai/dsh-message-quotes` plugin.
- A configured model route.
- An English voice in the browser for the speaker.

## Reporting a failed lookup

Run DSH from a terminal and look for a `[gloss]` line after the failure. It
includes the model, effort, passage length, timing, and the failure reason:

```text
[gloss] "CRAQ" model=... effort=minimal passage=640 failed=... after=25000ms
```

Include that line when reporting an issue. It says whether the problem is
context capture, model resolution, a provider error, or an unreadable reply.

## The Inbox is browser-local

Inbox entries live in the browser's `localStorage`, not in the glossary file.
They do not sync between browsers or devices, and a full page reload marks any
still-pending lookup as interrupted so it can be retried. `Clear completed`
asks first, then removes completed cards; only **Keep** writes to the long-term
JSON glossary.

## The summary does not merge senses yet

**Summary** groups the day's completed lookups by spelling and lists every
occurrence with its context and source. It deliberately does not merge the same
word across contexts: `ABC` can mean `ABC News` in one sentence and
`American-born Chinese` in another. Sense clustering, with evidence contexts and
a user-confirmed merge, is future work.

## Lookups are capped at three at a time

The inbox queue runs at most three model calls concurrently and leaves the rest
queued. This keeps provider rate limits and cost predictable; a large batch of
selections will drain in order rather than all at once.

## Source opens the session, not the exact turn

The source line on an inbox card opens the session, scrolls to the selected
word, and briefly lights its whole line plus a padded box around the word when
that text is already loaded. If the word cannot be found, it falls back to the
source node or its turn. The card records the turn
number, but DSH does not expose a public turn-anchor or load-through hook to
client plugins; if the source turn is not in the loaded history, the flash
cannot find it and the session's restored scroll position decides where it
lands.

## See also

[ROADMAP.md](ROADMAP.md) describes the direction behind these limitations: the
capture inbox, the daily review queue, and the scheduling work that would make
the glossary a habit rather than a backlog.
