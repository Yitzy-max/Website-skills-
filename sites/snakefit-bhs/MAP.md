# SnakeFit × BHS — Site Map & Folder Guide

Every section of the site has its own folder. To change something, find its folder below.
Text lives in `content.json` (or `.md`) files; the `.astro` file next to it is the design.

```
src/
├── settings/site.json                  ← business name, phone, email, address, hours, socials (used everywhere)
│
├── sections/
│   ├── global/
│   │   ├── header/   menu.json         ← top menu + dropdowns + "Book" button
│   │   ├── footer/   footer.json       ← footer link columns (Train With Us / Company / Legal)
│   │   └── video/                      ← shared video player (YouTube, Vimeo, or .mp4)
│   │
│   ├── 01-homepage/
│   │   ├── 01-hero/                    ← first screen: headline, buttons, stats
│   │   ├── 02-founder-video/           ← founder intro + gym walkthrough video
│   │   ├── 03-who-we-are/
│   │   ├── 04-what-makes-us-different/
│   │   ├── 05-packages-preview/        ← pulls prices from 03-packages-pricing automatically
│   │   └── 06-why-trust-us/            ← proof numbers + testimonials
│   │
│   ├── 02-trainer-marketplace/
│   │   ├── TrainerCards.astro          ← the 4 cards
│   │   ├── TrainerProfile.astro        ← profile page design (shared by all trainers)
│   │   └── trainers/
│   │       ├── trainer-1/  profile.md + photos/
│   │       ├── trainer-2/  profile.md + photos/
│   │       ├── trainer-3/  profile.md + photos/
│   │       └── trainer-4/  profile.md + photos/
│   │
│   ├── 03-packages-pricing/
│   │   └── packages/
│   │       ├── 1-one-on-one.md
│   │       ├── 2-semi-private.md
│   │       ├── 3-group-classes-bootcamps.md
│   │       └── 4-vip-coaching.md
│   │
│   ├── 04-free-evaluation-booking/
│   │   ├── trainer-evaluation/         ← Path A: pick a trainer → their calendar
│   │   └── vip-evaluation/             ← Path B: free Zoom consult with the founder
│   │
│   └── 05-pages/
│       ├── about/                      ← Our Story, Founder, The Gym
│       ├── contact/                    ← contact form
│       └── legal/                      ← terms.md, privacy.md, waiver.md
│
└── pages/                              ← page addresses + which sections go on each page
    ├── index.astro         → /            (homepage section order lives here)
    ├── trainers/           → /trainers and /trainers/<slug>
    ├── packages.astro      → /packages
    ├── book.astro          → /book
    ├── about.astro, contact.astro, terms/privacy/waiver.astro, thank-you.astro, 404.astro
```

## Common edits
| I want to… | Edit |
|---|---|
| Change a trainer's bio, video, certs, reviews | `trainers/trainer-N/profile.md` |
| Add a trainer photo | drop it in `trainers/trainer-N/photos/`, then `portrait: ./photos/name.jpg` |
| Connect a trainer's booking calendar | `bookingLink:` in their `profile.md` |
| Connect the founder's Zoom booking | `calendarLink` in `04-free-evaluation-booking/vip-evaluation/content.json` |
| Change a price | the package's `.md` in `03-packages-pricing/packages/` (updates homepage + packages + trainer pages) |
| Make a package "Buy Now" | `action: "buy-now"` + `buyLink:` (Stripe payment link) |
| Change the menu or a dropdown | `global/header/menu.json` (Trainers dropdown fills itself) |
| Change footer links | `global/footer/footer.json` |
| Reorder homepage sections | move the lines in `pages/index.astro` |
| Add a 5th trainer | copy `trainer-4/` → `trainer-5/`, edit `profile.md` (page, card, menu, booking all appear automatically) |

## Run it
```
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # final site → dist/
```
