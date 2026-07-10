# Tests

Automated test suite for **Aging Successfully**. Two layers, both exercising the
real `index.html` (no mocks of the app's own code).

## Layout

```
tests/
├── unit/          # vitest + jsdom — loads the real index.html and runs its inline script
│   ├── helpers/load-page.js   # builds a JSDOM from index.html, stubs the lucide CDN global
│   ├── demo-chat.test.js      # chat send / typing indicator / host-reply cycling / Enter vs Shift+Enter
│   ├── sandbox-popups.test.js # open room, popup mutual-exclusion, Escape layering, toasts, close
│   └── page-structure.test.js # required ids/sections, room-trigger data attrs, mobile menu + aria
└── e2e/           # @playwright/test — real Chromium against a python http.server
    ├── landing.spec.js        # page load, lucide icons, mobile menu, back-to-top
    └── live-room.spec.js      # full sandbox flow incl. real chat round-trip
```

## Running

```bash
npm install                 # first time only
npx playwright install chromium   # first time only, for the e2e layer

npm run test:unit           # fast — jsdom, no browser
npm run test:e2e            # Playwright (serves the site on :7582 automatically)
npm test                    # both
```

The e2e config starts `python3 -m http.server 7582` for you and tears it down
after. Override the port with `PORT=<n>`.

CI runs both layers on every push/PR via `.github/workflows/tests.yml`.
