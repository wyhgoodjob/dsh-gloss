# dsh-gloss

Select text in a chat and pick **Explain** to get a short gloss — an explanation
of the word as it is used in that sentence — read aloud with the browser's
English voice.

**Save** keeps the gloss in a local glossary. Open it from the right sidebar's
**+** menu, or from the **Glossary** link inside the card. Saved glosses are
listed most-recently-seen first. Click a card to see the example.

The host half asks the model currently selected in DSH for the gloss, with the
lowest reasoning effort the model offers and the conversation's session id. It
sends a short text window around the selection, not the start of the paragraph,
so the model sees the sentence the word belongs to. For a technical or abstract
sense the model may add a short Chinese explanation; otherwise the gloss stays
English only. The glossary lives at:

```
~/.dsh/gloss/glossary.json
```

The first run imports a glossary from an earlier build when the new file does
not exist. The file is plain JSON so another tool can read it later.

No free dictionary API is used. Pronunciation depends on the voices installed in
the browser; on a Linux browser without English voices the speaker button may
stay silent. IPA is shown on the card but is not spoken.
