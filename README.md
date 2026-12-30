# Quacked In: Study Timer — website

Static marketing site and study blog for **Quacked In: Study Timer**, built with
[Astro](https://astro.build) and deployed to **Cloudflare Pages** at **https://quackedin.pages.dev**.

## Stack

- Astro 5 (static output, directory build format) + MDX content collections
- Hand-written CSS design system (Comic Neue Bold/Regular display type, Avenir
  Next body stack) — no UI framework or client runtime except the waitlist form
- Waitlist form posts JSON to the existing Oracle VPS API (`POST /v1/waitlist`,
  `https://129.153.30.136.sslip.io/v1/waitlist`); no secrets in this repo
- Analytics: Google Analytics 4 (`G-S14WMG6VPP`) loaded directly via gtag.js in
  `BaseLayout.astro`; conversion events are sent with `gtag('event', ...)`

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero with real iPhone captures, storybook road map, feature rows, trust strip, waitlist, FAQ |
| `/features/` | Deep feature explanations: focus timer, Screen Time shield, marshmallows/upgrades, storybook, privacy |
| `/download/` | Stable waitlist/dispatch URL (swap CTA to App Store after launch) |
| `/blog/` | Study blog index |
| `/blog/[slug]/` | Article template with BlogPosting/FAQPage/HowTo/Breadcrumb JSON-LD, key takeaways, aside CTA |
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

## SEO / AIEO

- **`robots.txt` is generated** from `src/pages/robots.txt.ts` using the build's
  `site` URL. It allows search engines and explicitly welcomes AI answer-engine
  crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot,
  PerplexityBot, Google-Extended, Applebot-Extended, CCBot) and points at
  `sitemap-index.xml`.
- **Sitemap** (`@astrojs/sitemap`) covers every indexable Astro route with
  lastmod/changefreq/priority from `astro.config.mjs`; `404` stays out.
- **`BaseLayout.astro`** emits per-page title, description, keywords, author,
  robots directives (`index, follow, max-image-preview:large`; 404 is
  `noindex, follow`), canonical, sitemap link, full Open Graph/Twitter cards, and
  JSON-LD (`Organization`, `WebSite`, `MobileApplication` on app pages).
- **Page JSON-LD:** home adds `FAQPage` + `HowTo`; features/support add
  `FAQPage`; article adds `BlogPosting`, `FAQPage`, `HowTo` (25-minute reset) and
  `BreadcrumbList`; contact adds `ContactPage`.
- **`public/llms.txt`** gives answer engines a plain-text summary, common
  questions, facts, page index, machine-readable file links and citation
  guidance. `public/googlefd3214e1e9fc2110.html` is the Search Console file.
- **Hosting:** Cloudflare Pages serves the generated `robots.txt` and
  `sitemap-index.xml` as built; attach a custom domain later for a shorter URL,
  then set `SITE_URL`, update the absolute URLs in `public/llms.txt`, add the new
  origin to `WAITLIST_ALLOWED_ORIGINS` on the VPS, and resubmit the sitemap in
  Search Console. The old Surge deployment (`quackedin.surge.sh`) was torn down;
  `*.surge.sh` subdomains are not indexed and override `robots.txt` with
  `Disallow: /`.

## Waitlist backend

The route and table live in the main `ducky-focus` repo under `server/`
(Rust axum/sqlx on the Oracle VPS): `POST /v1/waitlist`, migration
`server/migrations/0003_waitlist.sql`, CORS allow-list for
`https://quackedin.pages.dev`, 10/min rate limit. Responses: `201` joined,
`409 already_joined`, `400 invalid_email`, `429 rate_limited`. See
`server/README.md` and `docs/SERVER.md` there.

## Analytics

`src/layouts/BaseLayout.astro` loads the Google tag for GA4
(`G-S14WMG6VPP`) and `src/scripts/analytics.ts` sets up delegated click/toggle
listeners. Custom events sent to GA4 via `gtag('event', ...)`: 

| Event | Parameters | Fires when |
| --- | --- | --- |
| `waitlist_cta_click` | `location` | Clicking a "Join the waitlist" link (header, mobile menu, footer, hero, blog) |
| `cta_click` | `location`, `label` | Clicking other tracked marketing CTAs |
| `blog_post_click` | `location`, `label` | Opening a post from the blog index |
| `waitlist_form_start` | `form_source` | First keystroke in a waitlist email field |
| `waitlist_submit` | `form_source` | Submitting a valid waitlist email |
| `waitlist_signup` | `form_source`, `method` | Waitlist API returns `201` |
| `waitlist_already_joined` | `form_source` | Waitlist API returns `409` |
| `waitlist_error` | `form_source`, `reason` | `invalid_email`, `rate_limited`, `server_error` or `network_error` |
| `email_click` | `location`, `link_url`, `link_text` | Clicking any `mailto:` link |
| `file_download` | `location`, `file_name`, `link_text` | Clicking a press-kit `download` link |
| `faq_open` | `faq_question` | Opening a FAQ accordion item |

Elements opt in with `data-track="event_name"` plus optional
`data-track-location` and `data-track-label`. In GA4, mark `waitlist_signup` as
a Key event, and register `form_source`, `location`, `reason`, `method`, and
`faq_question` as event-scoped custom dimensions to break events down by source
and page placement.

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

## Deploying to Cloudflare Pages

Authenticate once on the Mac:

```sh
npx wrangler login
```

Then build and deploy to the `quackedin` Pages project:

```sh
npm run build
npx wrangler pages deploy dist --project-name quackedin --branch main --commit-dirty=true
```

The project's production URL is **https://quackedin.pages.dev**. `SITE_URL` can
override the canonical site URL in `astro.config.mjs` when a custom domain is
connected; the generated `robots.txt`, canonical links, Open Graph URLs, JSON-LD
and sitemap all follow it. Custom domain later: attach it in Cloudflare Pages,
set `SITE_URL` at build time (or change the default in `astro.config.mjs`),
update the absolute URLs in `public/llms.txt`, and add the new origin to the VPS
`WAITLIST_ALLOWED_ORIGINS` env var.
