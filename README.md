# Moyu · Novel Studio

When I write a novel, the world-building, characters and prose always end up scattered. So I built this little web app: I talk to it, it lays everything out as cards, and I just click the text to change it. It saves on its own.

**How I open it**: with the official full share link I got when I published it, something like `https://<app-domain>/?sharecode=<share-code>`. I'm not posting the actual domain or share code here; a bare address without `?sharecode=` just says "link incomplete".

---

## How I actually use it

**Pick a book first.** I land on the "我的故事" (My Stories) shelf. Click a cover and I'm in that book's writing page; the dashed "＋ 新故事" (New Story) box at the end opens right there for a title. I can keep several books going at once, and they never mix.

**Click whatever I want to change.** Titles, character profiles, world rules, chapter prose — almost every bit of text. One click and I'm editing, click away and it's saved, `Esc` cancels. No save button to remember.

**Talk to the AI inside the page.** The chat box on the left takes plain language: "Make Shen Yan colder", "Continue chapter two", "Rewrite this in first person", "Make A He and Shen Yan master and apprentice". It updates the cards, writes the prose and adds the relations — but it only ever touches the story, it doesn't mess with the interface.

**Draw the character map.** Switch the character section to "关系" (Relations) and there's a "＋ 新人物" (New Character) node right in the diagram. Every character circle has a small ＋ handle: click it, then another character, and I've got a link; click an existing line to edit or delete it. Different relations get different colours and line styles, and the labels shift around so they don't pile up. Clicking a circle opens that character's profile.

**Chapters and the main plot.** The main plot sits at the bottom, one card per chapter, and I write the prose straight into the card — it shows the word count. When I export the story bible, the full text comes with it.

**It works on my phone too.** Bottom tabs switch between "对话" (Chat) and "画布" (Canvas); the shelf, cards and detail sheets are all laid out for a phone, and clicking text still works the same way.

World details — places, factions, objects, rules — inspiration fragments, light and dark themes, Markdown or JSON export: all there when I need them.

---

## A few things I keep in mind

- Everything lives in the browser, so switching devices or clearing the cache won't sync it. I export a copy now and then.
- The in-page AI runs in the cloud and only works from the official full link. Local previews and GitHub Pages aren't accepted by the cloud, so the AI won't connect — everything else still works.
- For a big rewrite of a book, I let WorkBuddy edit `data.js` in our chat; books I create inside the page just stay in the browser. Neither one overwrites what I've written.
- This repo is a redacted copy: the config file is blank and the real values sit in a private local file outside the repo and outside the deploy folder — never committed, never uploaded. Before I republish I fill the values back in, then redact again. No personal info, accounts, full credentials or full share codes here.

## If you want to run it yourself

Just double-click `index.html`. To get closer to the live version, run `python -m http.server 8080` in the folder and open `http://localhost:8080`. It's plain static files — nothing to install, no build step. This copy is redacted, so the in-page AI won't connect; the rest is all there.

Five files: `index.html` for structure, `styles.css` for styling, `app.js` for all the logic, `data.js` for the seed stories, `cloud-config.js` for the cloud config (blank in this redacted copy). GitHub Pages works too — same features, minus the AI chat.
