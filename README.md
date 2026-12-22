# Since 01:08 ♡

A small, static, romantic "digital time capsule" website. Plain HTML, CSS and JavaScript — no build step, no backend, no paid APIs. Works on GitHub Pages.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Look and feel |
| `config.js` | The password, homepage text, letter and surprise |
| `memories/memories.js` | **Your memories — add new ones here** |
| `script.js` | Behaviour (timer, timeline, letter editing, music, surprise) |

## Try it locally

Open `index.html` in a browser. (If you use a hashed password, serve it over `localhost` — e.g. `python3 -m http.server` — because hashing needs a secure context.)

Default password: `change-me` — **change it in `config.js` before sharing.**

## Put it on GitHub Pages

1. Create a repository and upload these four files to the root.
2. Go to **Settings → Pages**, choose the `main` branch and `/ (root)`, then save.
3. After a minute your site appears at `https://<your-username>.github.io/<repo-name>/`.

## ⚠️ About the password (please read)

The password screen is **client-side only**. The page, `config.js` and every memory and letter are downloaded by anyone who visits the URL, so a person who views the page source or the files directly can read all of it and bypass the password screen. It is a gentle "knock on the door", **not real security, and this website is not truly private.**

- Using `passwordHash` instead of `password` stops the password being readable at a glance, but it can still be guessed or bypassed.
- On a free GitHub account, GitHub Pages sites are public. A *public repository* exposes all files too.
- The site includes `noindex` so search engines are asked to skip it, but that only discourages indexing — it is not protection.
- Photos you add to `memories/` are just as public as everything else: anyone with the address (or the repository) can open them directly. Only use photos you'd be fine with being seen.
- Do not put addresses, phone numbers, full names or anything sensitive on it. This site stores none: the only things saved in the browser are a short "unlocked" flag for the current tab session and, if you edit the letter, your edited text (in that browser only).

For genuinely private hosting, use something with real server-side access control (for example, an authenticated host or a private link-sharing service) instead.

### Making a hashed password

Pick your password (the check ignores capital letters, so hash the lowercase version), then run one of these and paste the result into `passwordHash` (and set `password` to `""`):

```bash
printf '%s' 'your-password' | sha256sum
```

or, on macOS:

```bash
printf '%s' 'your-password' | shasum -a 256
```

To turn the password screen off, set both `password` and `passwordHash` to `""`.

## Editing

### Text and dates
Everything in `config.js` is plain text. The key one is:

```js
momentISO: "2026-12-16T13:08:00+05:30"
```

The `+05:30` is Indian Standard Time, so the counter is correct wherever the page is opened. If that time is ever in the future, the counter automatically counts *down* instead.

### Add a memory (the easy way)
All memories live in one file: **`memories/memories.js`**. Open it, scroll to the bottom of the list, type `---` on its own line, then fill in a few lines:

```
---
date: 20 December 2026
time: 5:30 PM
approximate: yes
title: Your title here
note: Your note here
```

- `date` and `title` are the only required lines. `time`, `note` and `icon` are optional.
- `approximate: yes` adds an "Approximate" tag and writes "Approximately" before the time. Leave the line out when the time is exact.
- Only know a window? Add `between: 10:00 AM - 10:30 AM`. It's shown as "The actual time was somewhere between 10:00 AM and 10:30 AM." (and the time is set to the middle if you leave `time` out).
- `icon` can be `giggle`, `yes`, `hairtie`, `holding`, `letter`, `chocolate` or `gift`. Leave it out and one is picked for you.
- `image: first-hold.jpg` adds a photo to that memory. Copy the photo into the `memories/` folder next to `memories.js` and type just its file name (no spaces is safest). Keep photos small (around 1000 px wide, under 500 KB) so the site stays fast. If the photo can't be found, the memory still shows without it.
- Order doesn't matter: the timeline sorts itself by date and time.
- Lines starting with `#` are ignored. Don't type the backtick character (`` ` ``) inside the list.
- If a memory doesn't show up, open the site with `?check` on the end of the address (e.g. `index.html?check`) and it will say what couldn't be read.

A dashed "More memories coming…" card is always shown after the last memory. Change its words in `config.js` (`moreMemoriesTitle`, `moreMemoriesText`).

### The letter
Edit it in `config.js`, or click **Edit letter** on the page to change it directly. Edits made on the page are saved only in that browser (use **Reset to original** to undo). To change the letter for everyone, edit `config.js`.

### Music
Music never autoplays. Click **Choose music**, pick an audio file from your device, then press **Play**. The file stays on the device — nothing is uploaded. (Browsers can't keep a chosen file between visits, so it has to be chosen again each time.)

## Fonts
Headings use *Cormorant Garamond* and body text uses *Inter* from Google Fonts (free). If the fonts can't load, the page falls back to Georgia and system fonts.
