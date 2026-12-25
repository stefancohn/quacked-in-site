# Quacked In: Study Timer — website

Static marketing site and study blog for **Quacked In: Study Timer**, built with
[Astro](https://astro.build) and deployed to **https://quackedin.surge.sh**.

## Stack

- Astro 5 (static output, directory build format) + MDX content collections
- Hand-written CSS design system (Comic Neue Bold/Regular display type, Avenir
  Next body stack) — no UI framework or client runtime except the waitlist form
- Waitlist form posts JSON to the existing Oracle VPS API (`POST /v1/waitlist`,
  `https://129.153.30.136.sslip.io/v1/waitlist`); no secrets in this repo
- Privacy-friendly: no analytics/tracking cookies, no third-party scripts

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero with real iPhone captures, storybook road map, feature rows, trust strip, waitlist, FAQ |
| `/features/` | Deep feature explanations: focus timer, Screen Time shield, marshmallows/upgrades, storybook, privacy |
| `/download/` | Stable waitlist/dispatch URL (swap CTA to App Store after launch) |
| `/blog/` | Study blog index |
| `/blog/[slug]/` | Article template with Article/FAQ/Breadcrumb JSON-LD, key takeaways, aside CTA |
| `/privacy/`, `/terms/` | Policies (effective 2026-12-25) |
| `/support/`, `/contact/` | FAQ + email `quackedinfocus@gmail.com` |
| `/press/` | Press facts, colors, app icon, screenshots, contact |
| `/rss.xml`, `/sitemap-index.xml`, `/robots.txt`, `/llms.txt` | Feeds / crawler + AI answer-engine helpers |

## Content

Blog posts live in `src/content/blog/*.md` with validated frontmatter
(`title`, `description`, `pubDate`, `author`, `category`, `readingTime`,
`keyTakeaways`, `faqs`). Launch article:
`how-to-stop-checking-your-phone-while-studying-on-iphone.md`.

Copy and page metadata live in `src/data/site.ts` and each page under
`src/pages/`. Shared design tokens and components are in `src/styles/global.css`
and `src/components/`.

## Waitlist backend

The route and table live in the main `ducky-focus` repo under `server/`
(Rust axum/sqlx on the Oracle VPS): `POST /v1/waitlist`, migration
`server/migrations/0003_waitlist.sql`, CORS allow-list for
`https://quackedin.surge.sh`, 10/min rate limit. Responses: `201` joined,
`409 already_joined`, `400 invalid_email`, `429 rate_limited`. See
`server/README.md` and `docs/SERVER.md` there.

## Development

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + static build to dist/
npm run preview    # serve dist/
```

Playwright/Chrome were used locally for visual QA at 1440px and 390px viewports
and for end-to-end waitlist form checks (invalid, new, duplicate).

## Image assets

Real iPhone captures came from the main repo's `tools/dev/menu_probe.tscn`
(Focus picker, running session, Ducky upgrades/shop, Journey roadmap, Ducky
status, world) at 414×896, then upscaled to 828×1792 WebP with sharp. Ducky pose
cutouts come from `docs/promo/banners/src/captures/poses/`. Fonts are Comic Neue
(SIL Open Font License; license in `public/fonts/OFL.txt`). App icon from
`assets/brand/`.

## Deploying to Surge

Authenticate once on the Mac (interactive):

```sh
npx surge login       # or: npx surge token
```

Then:

```sh
npm run build
npx surge ./dist quackedin.surge.sh
```

`SITE_URL` can override the canonical site URL in `astro.config.mjs` when a
custom domain is connected. Custom domain later: add it to Surge, update
`SITE_URL`, `public/robots.txt`, `public/llms.txt`, and the VPS
`WAITLIST_ALLOWED_ORIGINS` env var.
