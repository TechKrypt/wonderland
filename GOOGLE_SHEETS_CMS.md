# Google Sheets CMS — Setup Guide

The website reads nearly all its content (news, events, stats, projects, leadership, testimonials, partners, FAQs, timeline, gallery, training, and club contact details) from **one Google Spreadsheet**. Editors update the Sheet; the site updates itself. No code, no rebuilds, no deploys.

If the Sheet is ever unreachable or a tab is empty, the site silently falls back to the built-in content in `src/data/` — it can never go blank.

---

## Part A — One-time setup (you, ~15 minutes)

### 1. Import the content template

1. Sign in to the **club Google account**.
2. Go to sheets.google.com → open a **new blank spreadsheet**.
3. **File → Import → Upload** → select `wonderland-content-template.xlsx` → Import location: **Replace spreadsheet** → Import data.
4. Rename the spreadsheet to `Wonderland Website Content`.

You now have 13 tabs: README (instructions for editors) + 12 content tabs, pre-filled with sample rows and dropdowns.

**Optional but recommended:** on each tab, select the whole `Published` column (click the column letter), then **Insert → Checkbox** — turns TRUE/FALSE into tickboxes.

### 2. Attach the content script

1. In the spreadsheet: **Extensions → Apps Script**.
2. Delete whatever is in the editor and paste the entire contents of `google-setup/content-apps-script.js`.
3. Save (Ctrl+S).

### 3. Deploy it

1. **Deploy → New deployment** → gear icon → **Web app**.
2. Execute as: **Me**. Who has access: **Anyone**. → **Deploy**.
3. Authorize when asked (Advanced → Go to project → Allow — normal for your own scripts).
4. Copy the **Web app URL** (ends in `/exec`).

### 4. Connect the site

Open `src/constants/site.ts` and paste the URL:

```ts
export const CONTENT_ENDPOINT =
  "https://script.google.com/macros/s/YOUR_REAL_ID/exec";
```

Commit and push. Once deployed, the site is Sheet-driven.

### 5. Verify

Open the `/exec` URL directly in a browser — you should see JSON starting with `{"news":[...`. Then load the website: the sample rows from the Sheet should appear (e.g. only 3 leadership cards instead of 6 — the Sheet's rows now win).

---

## Part B — How editors use it (share this with the media team)

Everything they need is on the **README tab inside the spreadsheet**, but in short:

- **Add news**: News tab → new row → tick Published, fill Title, pick Category, Date (YYYY-MM-DD), Excerpt, paste an image link, set ReadMinutes. Tick **Featured** on exactly one post to make it the big story.
- **Add an event**: Events tab → same idea. Past events disappear from the homepage automatically.
- **Update stats**: change the numbers on the Stats tab.
- **Take something down**: untick its Published box.
- **Images**: upload the photo to the club's Google Drive → right-click → **Share → Anyone with the link** → **Copy link** → paste into the image cell. The site converts it automatically. (Photos under ~1 MB load fastest.)
- **Club details** (email, phone, meeting time, district): Settings tab → edit the Value column only.

**Never** rename tabs or touch row 1 (the headers). Row order = display order on Leadership, Timeline, Stats, FAQs, Gallery and Training.

### How fast do edits show?

The script caches for 5 minutes. So: edit → wait up to 5 min → refresh the site. (Visitors' browsers also keep a 10-minute session cache, so a returning visitor may see the update on their next visit rather than instantly.)

---

## Part C — The three forms (separate from the CMS)

Form **submissions** (membership applications, contact messages, newsletter signups) still flow *into* Google Sheets via their own scripts — see `google-setup/forms-apps-script.js` and the "Google Sheets form setup" section of README.md. Three small spreadsheets, one script each, three `/exec` URLs pasted into `FORM_ENDPOINTS` in `src/constants/site.ts`.

Keep the content spreadsheet and the form spreadsheets separate — editors get edit access to the content one; form spreadsheets stay private to the board.

---

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| Site shows built-in placeholder content | `CONTENT_ENDPOINT` still has `PASTE_`, or the deployment isn't "Anyone" access. Open the `/exec` URL in an incognito window — it must show JSON without asking for login. |
| Edited the script but nothing changed | Apps Script edits require **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Saving alone doesn't update the live URL. |
| A row doesn't appear | Published unticked, required cell (Title/Name/Label) empty, or the row is on the wrong tab. |
| Image shows broken | Drive file isn't shared as "Anyone with the link", or the link points to a folder instead of a file. |
| Event vanished | Its date is in the past — that's by design on the homepage. |
