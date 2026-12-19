# dsh-gloss

Select text in a chat and pick **Explain**. The gloss does not open in a modal;
it lands in the **Gloss Inbox** and opens the right sidebar while you keep reading.
Up to three lookups run at once and the rest queue, so you can select several
words in one paragraph without waiting for each answer.

To show a notification without opening the sidebar, turn off **Open the sidebar
after each lookup** on the **Plugins → Gloss** page. The lookup still lands in
the Gloss Inbox, and the notification keeps its **Open** button.

The same page has **Lookup model**, set to **Follow current session** by
default. You can instead pick a model from the available list under any
provider route currently configured in DSH. A provider route is an access path
(such as a subscription or API configuration), not the model's owner; the
available list depends on your current configuration. Gloss lookups then stay
on that access route and model even when the main session switches models.
This only changes lookup behaviour. In both modes Gloss uses the lowest
reasoning effort the selected model supports.

Each inbox card shows the word, its contextual meaning, an optional Chinese
line, the source passage, and its session and time. The prompt asks for the
meaning first, and the host streams completed fields into the card: the meaning
can appear before IPA, position, example, note and Chinese finish. A failed card
keeps the fields already received and can be retried. Click the source line to
open the session, briefly light its source line, and highlight the selected word
in it; archived or deleted sessions show a notice.

**Select** turns on batch mode: every card gains a checkbox, clicking a card or
its checkbox highlights it as selected, and the select-all icon toggles the
whole list. **Delete selected** asks first, then removes the chosen inbox cards
whatever their lookup status; **Cancel** leaves batch mode. **Summary** still
groups the day's finished lookups by spelling and lists every occurrence with
its context and source; it does not merge senses yet.

**Keep** writes a card to the separate local **Favorites** library. Open
**Favorites** from the Inbox header or the **Gloss · Favorites** sidebar tab to
read saved cards and play their pronunciation. Deleting inbox cards never
removes Favorites. The Favorites page has the same **Select** flow: click cards
or checkboxes to highlight them, use the select-all icon for the whole list,
then confirm **Delete selected**. That removes the chosen entries from the
Favorites JSON file, while their Inbox cards stay and return to the unsaved
state so they can be kept again.

The sidebar also has a **Gloss · Digest** tab (the short button inside Inbox
and Favorites still says **Digest**). After DSH starts, it automatically
builds **Daily**, **Weekly**, and **Monthly** reports for the previous complete
local calendar day, Monday–Sunday week, and calendar month. Each report uses
completed lookup cards from this browser in that period (Favorites are not
required): the model groups genuinely useful words by theme, explains why they
are worth reviewing, suggests review actions, and lists the basic or low-value
words it ignored so you can judge whether filtering works. Results are cached
locally for the same input and model setting and can be regenerated manually.
Reports never modify Favorites. They reuse the Lookup model setting; when that
is set to follow the session, reports use the DSH default model, again at the
lowest reasoning effort the model supports.

The host half asks the session's current model for the gloss, or the fixed
lookup model pinned in the plugin settings, with the lowest reasoning effort
that model offers and the conversation's session id. It streams each completed
field back to the card while the model writes. It sends a short text window
around the selection, not the start of the paragraph, so the model sees the
sentence the word belongs to. For a technical or abstract sense the model may
add a short Chinese explanation; otherwise the gloss stays English only.

The long-term Favorites library lives at:

```
~/.dsh/gloss/glossary.json
```

The inbox and digest reports are browser-local (`localStorage`) and are not
synced across browsers. A fresh install starts with an empty Favorites library;
the plugin does not ship or import a sample wordbook. The Favorites file is
plain JSON so another tool can read it later. **Keep** adds to it and the
Favorites page's confirmed **Delete selected** removes chosen entries from it.

No free dictionary API is used. Pronunciation depends on the voices installed in
the browser; on a Linux browser without English voices the speaker button may
stay silent. IPA is shown on the card but is not spoken.
