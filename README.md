# Rotaract E-Club of Wonderland — Website

Production-ready React website for the Rotaract E-Club of Wonderland (District 9142).
Built with React 19, Vite, TypeScript, Tailwind CSS, Framer Motion, Radix UI, React Hook Form and Zod. No backend — forms post to Google Sheets via Google Apps Script.

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript check only
```

Requires Node 18+.

## Folder structure

```
src/
  animations/       Framer Motion variants (fadeUp, stagger, etc.)
  components/
    layout/         Navbar, Footer, Layout shell, PageSkeleton, Logo
    sections/home/  The 12 homepage sections
    shared/         Reusable cards, FAQ accordion, forms, gallery, timeline…
    ui/             shadcn/ui-style primitives (button, card, input, accordion…)
  constants/site.ts SITE config, nav, socials, FORM ENDPOINTS ← edit here first
  context/          Reserved for future providers (auth, member portal)
  data/             ALL editable content: stats, projects, events, news, FAQs…
  forms/schemas.ts  Zod validation schemas
  hooks/            useCountUp, useScrollToTop, useSEO
  pages/            One file per route (lazy-loaded)
  routes/           Router table
  services/         formService.ts — the single Google Sheets gateway
  styles/           globals.css (Tailwind + design tokens)
  types/            Domain types (Project, ClubEvent, NewsPost…)
  utils/            cn(), formatDate(), formatNumber()
public/             favicon, robots.txt, sitemap.xml, manifest
```

## Editing content (no code knowledge needed beyond copy-paste)

| What | Where |
|---|---|
| Club name, district, charter year, email, phone, meeting times | `src/constants/site.ts` |
| Navigation links, social links | `src/constants/site.ts` |
| Impact statistics (animated counters) | `src/data/stats.ts` |
| Projects | `src/data/projects.ts` |
| Events | `src/data/events.ts` |
| News posts | `src/data/news.ts` |
| Testimonials | `src/data/testimonials.ts` |
| FAQs (all pages) | `src/data/faqs.ts` |
| Leadership | `src/data/leadership.ts` |
| History timeline | `src/data/timeline.ts` |
| Partners/sponsor logos | `src/data/partners.ts` |
| Membership types, requirements, process | `src/data/membership.ts` |
| Training videos & downloads | `src/data/training.ts` |
| Headlines / paragraphs on the homepage | `src/components/sections/home/*.tsx` |

### Replacing placeholder media

- **Images**: every image currently comes from `placeholderImage()` in `src/constants/site.ts` (placehold.co URLs). Drop real files into `src/assets/images/` and replace the URLs in the data files, or point `placeholderImage` at your CDN.
- **Logo**: replace the inline SVG in `src/components/layout/Logo.tsx` (used in navbar + footer) and `public/favicon.svg`.
- **Hero video**: `src/components/sections/home/Hero.tsx` contains a commented `<video>` swap — put an .mp4 at `public/videos/hero-placeholder.mp4` and switch the tags.
- **YouTube videos**: edit the URLs in `src/data/training.ts` (`https://www.youtube.com/embed/YOUR_VIDEO_ID`).

## Google Sheets form setup (3 forms: membership, contact, newsletter)

Each form posts JSON to a Google Apps Script Web App, which appends a row to a Sheet.

**1. Create a Google Sheet** (one per form, or one spreadsheet with three tabs).

**2. Extensions → Apps Script**, paste:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  // First submission creates the header row automatically
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(Object.keys(data));
  }
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  sheet.appendRow(headers.map(h => data[h] ?? ""));

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

**3. Deploy → New deployment → Web app**
- Execute as: **Me**
- Who has access: **Anyone**
- Copy the `/exec` URL.

**4. Paste the URL** into `src/constants/site.ts`:

```ts
export const FORM_ENDPOINTS = {
  membership: "https://script.google.com/macros/s/XXXX/exec",
  contact:    "https://script.google.com/macros/s/YYYY/exec",
  newsletter: "https://script.google.com/macros/s/ZZZZ/exec",
};
```

Done. Until configured, forms show a friendly "not connected yet" message instead of failing silently.

> Note: submissions use `mode: "no-cors"`, so the browser can't read the Apps Script response — a resolved request is treated as success. This is the standard pattern for Apps Script form backends.

## Swapping to a real backend later (Supabase / Node.js)

Only **one file** changes: `src/services/formService.ts`. Replace the fetch inside `submitForm()` with a Supabase insert or API call — every form component already goes through it. The types in `src/types/index.ts` double as your API contracts.

The structure is ready for: member portal & auth (add providers in `src/context/`), events registration, blog CMS (swap `src/data/news.ts` for an API call), admin dashboard, certificates (placeholder already on the Training page).

## Design system

- **Colors**: Rotaract Crimson `#D91F5D`, Dark Navy `#1B2A41`, Gold `#F4B400`, Success `#16A34A`, Background `#FAFAFA` — full scales in `tailwind.config.ts`.
- **Type**: Poppins (headings), Inter (body), Manrope (statistics) — loaded from Google Fonts in `index.html`.
- **Motion**: subtle fade/slide/scale variants in `src/animations/variants.ts`; counters via `useCountUp`; `prefers-reduced-motion` respected globally.

## Accessibility & performance

Skip link, visible focus rings, aria labels on interactive controls, semantic landmarks, lazy-loaded images, route-level code splitting with vendor chunking, per-page SEO titles/descriptions (`useSEO`), sitemap + robots.txt + manifest included.

## Deployment

Static site — deploy `dist/` to Netlify, Vercel or any static host.
For Netlify SPA routing, add a `_redirects` file to `public/` containing:

```
/*  /index.html  200
```

(Vercel handles SPA fallback automatically for Vite projects.)
