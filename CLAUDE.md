# staten-island-greenbelt

Informational website for Staten Island Greenbelt park — history, trails, events, blog, and visitor info.

## Stack
Next.js 16 · TypeScript · Tailwind CSS 4 · gray-matter · next-mdx-remote

## Structure (flat `app/` structure)
```
app/layout.tsx              Navbar + Footer
app/page.tsx                Hero, Stats, About, Trails, Events, Blog, CTA
app/history/page.tsx        Timeline + ecology section
app/trails/page.tsx         All trail cards + rules
app/events/page.tsx         All events with categories + registration
app/blog/page.tsx           Featured post + grid
app/blog/[slug]/page.tsx    Full post with inline content + related posts
app/visit/page.tsx          Hours, entrances, directions, what to bring
app/contact/page.tsx        Contact form + info
app/globals.css             Nature/earth-tone design tokens + utility classes

components/
  Navbar.tsx                Scroll-aware transparent→white nav
  Footer.tsx                4-col forest-green footer

data/
  site.ts                   SITE constants, NAV_LINKS
  trails.ts                 Trail[] — 6 trails with difficulty, highlights, trailhead
  events.ts                 Event[] — 8 events with categories, registration, fee
  blog.ts                   BlogPost[] — 6 posts with images
```

## Design Tokens
- Forest greens: `--forest` `--forest-mid` `--forest-light` `--sage` `--sage-light`
- Earth tones: `--earth` `--earth-light` `--stone` `--cream` `--parchment`
- Body font: Georgia serif; UI/labels: system-ui sans-serif

## Commands
```
npm run dev      start dev server
npm run build    production build
npm run lint     eslint
```

## Notes
- Hero uses real Wikimedia Commons aerial photo of the Greenbelt
- All other photos from Pexels (nature/forest themed)
- Blog posts 1–3 have full inline content; others show excerpt only
- No dark mode — intentionally light, editorial nature aesthetic
