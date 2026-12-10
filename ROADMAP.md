# Roadmap

*This is a direction, not a schedule.*

`dsh-gloss` began with a small question: what does this word mean *here*? The
card answers that question without leaving the paragraph. The next question is
larger: how does the answer become part of a habit?

The bottleneck is no longer explanation. It is the distance between noticing a
word and meeting it again.

The first step is now in the build: **the Gloss Inbox**. Explain records a
candidate, the popover closes, and a small queue fills the cards in the
background. The daily review is next.

## The loop

A vocabulary tool lives or dies on a loop:

```text
notice -> capture -> triage -> review -> notice again
```

Most tools optimize one step and ignore the rest. This one already makes
capture pleasant. The work ahead is to close the loop without turning reading
into data entry, or review into a second job.

## Two frictions

### Capture: the cost is the decision

Selecting a word and clicking Explain is quick. Deciding whether the word is
worth keeping, which notebook it belongs to, and what it says about the reader's
level is not. That decision is the real cost, and it arrives at the worst
possible moment: in the middle of reading.

Direction:

- Let Explain record a candidate, and let Keep promote it. Capture first,
  classify later.
- Keep an inbox of recent lookups. Triage it in a short weekly pass, not one
  decision at a time.
- Make the first answer fast: prefetch on selection, show a short gloss
  immediately, and let the example and extra detail arrive afterwards.
- Never make the reader choose a folder before they have understood the word.

### Review: the cost is the queue

A polished review screen does not help when the queue is three hundred cards
deep. The heaviest part of review is not the button; it is the size of the debt.

Direction:

- Schedule with a modern memory model such as
  [FSRS](https://github.com/open-spaced-repetition/fsrs4anki), and cap new
  cards so the daily queue stays small.
- Make the first screen today's review, not the collection. "A few cards, a few
  minutes" is a better invitation than "you have saved 500 words".
- One card, one decision. Keep editing, tagging, and organizing out of the
  review session.
- Keep cards atomic. A card that asks for five things cannot be graded
  honestly, and a queue of dishonest grades is worse than a short one.
- Let cards retire gracefully. "Known" should mean less frequent, not deleted.

## Principles

- **Capture now, decide later.** The reader's attention belongs to the text.
- **Review is the product; the glossary is the inbox.** Saving is not the goal.
- **One card, one fact.** A card is a question, not a summary.
- **Keep the passage.** A word without its sentence is a different word.
- **Use the reader's language as a bridge, not a crutch.** A short Chinese note
  can unlock a technical term; it should not replace the English habit.
- **Local first, portable always.** The glossary is plain JSON, and it should
  remain easy to export, inspect, and move.

## A possible sequence

1. **An inbox for lookups.** Done in the current build: Explain records a
   candidate, the popover closes, and up to three lookups run in parallel. Keep
   promotes a card to the glossary; a weekly triage surface is still ahead.
2. **A daily review.** A small due queue, a visible time estimate, and a
   scheduler that protects the reader from their own enthusiasm.
3. **A quieter reading flow.** Prefetch, instant gloss, and progressive detail,
   so the card costs less attention than the word.
4. **Portability.** Export and import in formats other tools can read, so the
   glossary outlives the plugin.

## Not the goal

- A general-purpose dictionary. The context is the point.
- A deck factory. AI can draft, but it cannot decide what is worth knowing; a
  card the reader never edited is a card they never made.
- Gamification that replaces recall with recognition, or streaks with substance.
- A cloud account that holds the glossary hostage.

## Open questions

- How much should the tool notice on its own before it becomes noise?
- Is a full scheduler necessary for a personal glossary, or do simpler intervals
  earn most of the benefit?
- Should review live inside DSH, in the sidebar, or in a separate surface?
- How much of the passage can be sent to a model without making the reader
  uneasy?

## What success looks like

A reader looks up a word without leaving the paragraph. A day's review takes a
few minutes and is the first thing they see. The glossary becomes a by-product
of reading, not a list of promises to study later.
