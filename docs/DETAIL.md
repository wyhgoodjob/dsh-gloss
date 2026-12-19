# dsh-gloss

Select text in a chat and pick **Explain**. The gloss does not open in a modal;
it lands in the **Gloss Inbox** and opens the right sidebar while you keep reading.
Up to three lookups run at once and the rest queue, so you can select several
words in one paragraph without waiting for each answer.

To show a notification without opening the sidebar, turn off **Open the sidebar
after each lookup** on the **Plugins → Gloss** page. The lookup still lands in
the Gloss Inbox, and the notification keeps its **Open** button.

Each inbox card shows the word, its contextual meaning, an optional Chinese
line, the source passage, and its session and time. The card fills in as the
answer streams: the prompt asks for the meaning first, then the remaining
fields appear as the model completes them. Click the source line to open the
session, briefly light its source line, and highlight the selected word in it;
archived or deleted sessions show a notice. **Summary** groups the day's
finished lookups by spelling and lists every occurrence with its context, so the
same word can be compared across sentences. **Keep** writes a card to the local
glossary; **Clear completed** asks first, then removes completed inbox cards.

The host half asks the model currently selected in DSH for the gloss, with the
lowest reasoning effort the model offers and the conversation's session id. It
streams each completed field back to the card while the model writes. It sends
a short text window around the selection, not the start of the paragraph, so
the model sees the sentence the word belongs to. For a technical or abstract
sense the model may add a short Chinese explanation; otherwise the gloss stays
English only.

The long-term glossary lives at:

```
~/.dsh/gloss/glossary.json
```

The inbox is browser-local (`localStorage`) and is not synced across browsers.
A fresh install starts with an empty glossary; the plugin does not ship or
import a sample wordbook. The glossary file is plain JSON so another tool can
read it later.

No free dictionary API is used. Pronunciation depends on the voices installed in
the browser; on a Linux browser without English voices the speaker button may
stay silent. IPA is shown on the card but is not spoken.
