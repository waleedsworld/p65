# Aging Successfully 🌅

> A warm, safe, dead-simple online community for adults 60+ — where big buttons, plain language,
> and friendly faces beat confusing menus every single time.

**Aging Successfully** is a single-page community site for older adults who want to meet real people,
join live video **Klatches**, learn practical things, and stay connected every week. No separate apps,
no fiddly links — just one big *"Try a Live Room"* button and a room full of friendly faces.

And it isn't a mockup. A fully interactive **live-room sandbox** is baked right into the page: pick a
room, do a calm camera-and-sound check, then type in the chat and watch the host reply. Two brand-new
tools now sit alongside it — a guided **Klatch Finder** that matches you to your people, and a
**Comfort & Accessibility toolbar** that lets any visitor dial in text size, contrast, and motion.
All client-side. No backend, no build step. Open the file and it just works.

![Aging Successfully — full product tour](docs/media/demo.gif)

---

## 🎉 What's new in this release

This round was a deep, end-to-end enhancement. The highlights:

- **🧭 Klatch Finder (new).** A guided three-question matcher (*"What sounds enjoyable? When are you
  free? How big a group feels comfortable?"*) that suggests groups that fit you — plus a searchable,
  filterable directory of every Klatch. Match me, or browse all.
- **🎛️ Comfort & Accessibility toolbar (new).** A floating control any visitor can pop open to bump
  text size up four steps, switch on high-contrast, underline every link, and calm all motion — and it
  **remembers your choices** on that device.
- **✨ UI polish layer (new).** Scroll-reveal entrances, a slim reading-progress bar, gentle image
  fade-ins, hero skeleton shimmer, and nav elevation on scroll — all gated behind
  `prefers-reduced-motion` so it never makes anyone queasy.
- **♿ Accessibility + performance pass.** A real `<main>` landmark, decorative icons hidden from
  screen readers, keyboard-first modals, and lazy/priority image hints.
- **🛡️ Robustness hardening.** No horizontal scroll on any device, icon-CDN failures degrade silently
  (a missing icon can no longer take down the whole page), and the mobile menu self-corrects on rotate/resize.
- **🅰️🅱️ A/B hero variant.** Add `?variant=b` to the URL for a product-demo-forward hero. See
  [`docs/VARIANTS.md`](docs/VARIANTS.md).
- **🔎 SEO, social & PWA.** Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`, a full favicon set,
  and an installable web-app manifest.
- **🧪 Automated test suite + CI.** Vitest + jsdom unit tests and Playwright end-to-end tests, wired to
  GitHub Actions.

---

## 🎬 The live-room sandbox

This is still the heart of the page. Click **any** "Try a Live Room" / "Open Room" / "View Klatch
Details" button and the sandbox takes over the screen:

![Interactive live room with working chat](docs/media/live-room.png)

What you can actually do in there:

| Action | What happens |
| --- | --- |
| **Type in chat + Send** | Your message appears, the host "types…", then sends a friendly demo reply |
| **Mute / Camera / Captions / Raise Hand** | Each pops a little toast so the control feels alive |
| **Help** | Opens a plain-language "what everything does" guide |
| **Safety** | Opens the scam-safety reminder |
| **Report Concern** | Routes to the Safety modal (privately, no fuss) |
| **`Esc`** | Backs out one layer at a time, then closes the room |

---

## 🧭 Find your people, fast

The new **Klatch Finder** answers the hardest question for a newcomer: *where do I even start?*
Answer three gentle questions and it suggests groups that fit — or flip to **Browse all** and filter
by interest, time of day, and group size.

![Klatch Finder — guided matcher and searchable directory](docs/media/klatch-finder.png)

---

## 🎛️ Built for real eyes and real hands

Accessibility isn't a footnote here — it's the whole point. Beyond the tuned 17–19px base type, 52px
tap targets, and thick focus rings, every visitor gets a **Comfort & Accessibility toolbar** in the
corner: four text-size steps, high-contrast mode, link underlines, and a "calm motion" switch — all
remembered on the device, no account needed.

---

## 📱 Looks right on your phone too

The nav collapses into a tidy hamburger menu, the hero stacks, and every card goes full-width.

<p align="center">
  <img src="docs/media/mobile-hero.png" alt="Mobile hero" width="45%">
  &nbsp;&nbsp;
  <img src="docs/media/mobile-menu.png" alt="Mobile menu open" width="45%">
</p>

---

## 🚀 Run it yourself (yes, really, in 30 seconds)

There's **no build step, no npm install, no toolchain** to see the site. It's one HTML file that pulls
Tailwind and Lucide icons from a CDN.

### Option 1 — Just open it
Double-click `index.html`. Done. (Some browsers get picky about local files + icons; if icons look
missing, use Option 2.)

### Option 2 — A tiny local server (recommended)
You need [Python](https://www.python.org/downloads/) — it's almost certainly already on your machine.

```bash
# 1. Grab the code
git clone https://github.com/waleedsworld/p65.git
cd p65

# 2. Serve it on a local port
python3 -m http.server 4319

# 3. Open your browser to:
#    http://localhost:4319/
```

### Option 3 — Any static host
Drop the folder onto Netlify, Vercel, Cloudflare Pages, or GitHub Pages. There's nothing to configure —
`index.html` is the whole show. (This site ships live at **agingsuccess.techrealm.ai**.)

---

## 🧪 Running the tests

The product code has no dependencies, but the test suite does. One `npm install` and you're set:

```bash
npm install              # dev-only: vitest, jsdom, @playwright/test
npm run test:unit        # fast jsdom unit tests
npm run test:e2e         # Playwright end-to-end (spins up its own server)
npm test                 # both
```

CI runs the same suite on every push via `.github/workflows/tests.yml`.

---

## 🧱 What's inside

```
p65/
├── index.html          # the entire site + sandbox + finder + comfort toolbar (HTML/CSS/vanilla JS)
├── assets/             # logo, senior portraits, and a full favicon/icon set
├── docs/
│   ├── media/          # demo GIF + screenshots used in this README
│   └── VARIANTS.md     # notes on the ?variant=b A/B hero
├── tests/              # vitest unit + Playwright e2e
├── site.webmanifest    # installable PWA manifest
├── sitemap.xml · robots.txt · favicon.ico
└── package.json        # dev-only test tooling (the site itself needs nothing)
```

**Stack:** plain HTML, [Tailwind CSS](https://tailwindcss.com/) (CDN), [Lucide](https://lucide.dev/)
icons, and hand-written vanilla JavaScript. No framework, no bundler, no dependencies to `npm audit`
at 2am.

---

## 🛠️ Making changes

Everything visitor-facing lives in `index.html`:

- **Copy & sections** — plain HTML, top to bottom, in reading order.
- **Colors** — brand teal is `#0F4C5C`, warm paper is `#FDFBF7`. Search-and-replace to re-theme.
- **Sandbox behavior** — rooms are configured via `data-room-name` / `data-room-topic` on the trigger
  buttons; the host's canned replies live in the `demoReplies` array.
- **Klatch Finder data** — the `klatches` and `interests` arrays near the bottom of the file.
- **A/B hero** — the `#home-b` section plus the `?variant=b` switch. See `docs/VARIANTS.md`.

Change something, refresh the browser, see it instantly. That's the whole loop.

---

## 💡 Ideas for where it could go next

- Wire the sandbox chat to a real WebSocket backend for actual live rooms.
- Add a proper calendar view for upcoming Klatches.
- Swap the CDN Tailwind for a compiled build if you want to ship it at scale.
- Real auth + verified-member onboarding (the "Join Free" flow is a placeholder today).

---

## 📄 License & credits

Built with heart, designed for simplicity. Portrait photography is from stock sources for
demonstration; the "Aging Successfully" brand and copy are original to this project.

Made by **Waleed Ajmal**. Age boldly. Live fully. Together. 💙
