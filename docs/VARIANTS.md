# Hero A/B Variants

The landing page ships with two hero treatments so you can A/B test which one
converts better. There is no build step and no backend — the variant is chosen
entirely client-side from a URL query parameter.

## How to switch

| URL | Hero shown |
| --- | --- |
| `/` (or anything without the param) | **Variant A** (default) |
| `/?variant=b` | **Variant B** |

The toggle runs on page load: it reads `?variant=b` from the URL, hides one
hero `<section>` and reveals the other, and stamps `data-hero-variant="a"` or
`"b"` on `<html>` (handy for analytics or CSS hooks). Anything other than `b`
falls back to Variant A, so a bad param can never leave the page heroless.

## The two heroes

### Variant A — "Age Boldly. Live Fully. Together." (default)
- **Layout:** two-column split — copy on the left, a hero photo with a floating
  "Happening Now" pill on the right.
- **Headline:** brand/aspiration led.
- **Primary CTA:** *Join the Community — Free* (anchor).
- **Secondary CTA:** *See Upcoming Klatches* → `#klatches`.
- Marked up as `<section id="home">`.

### Variant B — "One big button. A whole room of friends."
- **Layout:** centered single column with a soft top gradient, a live
  "12 friendly rooms live right now" pulse pill, and a 3-stat proof strip
  (1 button / 30 sec / 0 apps).
- **Headline:** product/benefit led — leans on the one-button promise.
- **Primary CTA:** *Try a Live Room Now — Free* — this one is **interactive**:
  it carries `data-open-room` and launches the live-room sandbox immediately
  (into the "Morning Coffee & News" room), so a visitor experiences the product
  before signing up.
- **Secondary CTA:** *See how it works* → `#first-visit`.
- Social-proof avatar row + "no passwords ever shared" trust line.
- Marked up as `<section id="home-b">`, `hidden` until the toggle reveals it.

## Where it lives

Both `<section>`s and the toggle `<script>` are in `index.html`, right after the
navigation. The rest of the page (Klatches, sandbox, tutorials, footer) is shared
and identical for both variants — only the hero changes.

## Verified

Rendered headless (Chromium) at 1280px:

- `/` → Variant A visible, Variant B hidden, `data-hero-variant="a"`, no console errors, no horizontal overflow.
- `/?variant=b` → Variant B visible, Variant A hidden, `data-hero-variant="b"`, no console errors, no horizontal overflow.
- Variant B primary CTA opens the live sandbox in the "Morning Coffee & News" room.
