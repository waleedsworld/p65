import { chromium, devices } from '@playwright/test';
import fs from 'fs';

const BASE = 'http://localhost:4319';
const OUT = '/tmp/cap';
fs.mkdirSync(OUT, { recursive: true });
const shot = '/tmp/deep-p65-integrate/docs/media';
fs.mkdirSync(shot, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  // ---------- VIDEO: full product tour ----------
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 2,
    recordVideo: { dir: OUT, size: { width: 1280, height: 800 } },
    colorScheme: 'light',
  });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await sleep(1200);

  // Scroll through the landing page to show reveal animations
  for (const y of [0, 500, 1100, 1700, 2400]) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'smooth' }), y);
    await sleep(900);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await sleep(1000);

  // Open Klatch Finder (NEW feature)
  await page.locator('[data-open-finder]').first().click();
  await sleep(1200);
  // pick a couple of interests
  const chips = page.locator('#finder-interests button');
  if (await chips.count()) {
    await chips.nth(0).click(); await sleep(400);
    await chips.nth(2).click(); await sleep(400);
  }
  const times = page.locator('#finder-times button');
  if (await times.count()) { await times.nth(0).click(); await sleep(400); }
  const sizes = page.locator('#finder-sizes button');
  if (await sizes.count()) { await sizes.nth(0).click(); await sleep(400); }
  await page.locator('#finder-submit').click();
  await sleep(1600);
  // switch to Browse tab
  await page.locator('[data-finder-tab="browse"]').click();
  await sleep(1000);
  await page.locator('#finder-search').fill('garden');
  await sleep(1200);
  await page.locator('#finder-close').click();
  await sleep(800);

  // Open a live room (the interactive sandbox)
  await page.locator('[data-open-room]:visible').first().click();
  await sleep(1200);
  // dismiss prejoin
  const dismiss = page.locator('#prejoin-popup [data-dismiss-popup]');
  if (await dismiss.count()) { await dismiss.first().click(); await sleep(900); }
  // type in chat
  const input = page.locator('#demo-chat-input');
  await input.click();
  await input.type('Good morning everyone!', { delay: 55 });
  await sleep(400);
  await page.locator('#demo-chat-send').click();
  await sleep(2600);
  await input.click();
  await input.type('So lovely to see you all', { delay: 55 });
  await page.locator('#demo-chat-send').click();
  await sleep(2600);
  await page.keyboard.press('Escape');
  await sleep(700);
  await page.keyboard.press('Escape');
  await sleep(900);

  // Comfort toolbar (NEW feature): open and bump text size + contrast
  const fab = page.locator('#comfort-fab').first();
  if (await fab.count()) {
    await fab.click({ timeout: 3000 }).catch(() => {});
    await sleep(900);
    const bigger = page.locator('[data-text-size="2"]').first();
    if (await bigger.count()) { await bigger.click().catch(()=>{}); await sleep(1000); }
    const contrast = page.locator('[data-comfort-flag="as-contrast"]').first();
    if (await contrast.count()) { await contrast.click().catch(()=>{}); await sleep(1100); }
  }
  await sleep(800);

  await ctx.close();
  const vids = fs.readdirSync(OUT).filter((f) => f.endsWith('.webm'));
  if (vids.length) fs.renameSync(`${OUT}/${vids[0]}`, `${OUT}/tour.webm`);

  // ---------- SCREENSHOTS ----------
  // Desktop light
  const c1 = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light' });
  const p1 = await c1.newPage();
  await p1.goto(BASE, { waitUntil: 'networkidle' });
  await p1.evaluate(() => document.querySelectorAll('.as-reveal').forEach(e => e.classList.add('as-in')));
  await sleep(800);
  await p1.screenshot({ path: `${shot}/hero.png` });
  // klatch finder screenshot
  await p1.locator('[data-open-finder]').first().click();
  await sleep(1000);
  await p1.screenshot({ path: `${shot}/klatch-finder.png` });
  await c1.close();

  // Desktop dark (page is light-brand, but capture the live room which is dark)
  const c2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'dark' });
  const p2 = await c2.newPage();
  await p2.goto(BASE, { waitUntil: 'networkidle' });
  await sleep(500);
  await p2.locator('[data-open-room]:visible').first().click();
  await sleep(900);
  const d2 = p2.locator('#prejoin-popup [data-dismiss-popup]');
  if (await d2.count()) { await d2.first().click(); await sleep(700); }
  await p2.locator('#demo-chat-input').fill('Hello from the demo!');
  await p2.locator('#demo-chat-send').click();
  await sleep(2400);
  await p2.screenshot({ path: `${shot}/live-room.png` });
  await c2.close();

  // Mobile
  const iPhone = devices['iPhone 13'];
  const c3 = await browser.newContext({ ...iPhone, colorScheme: 'light' });
  const p3 = await c3.newPage();
  await p3.goto(BASE, { waitUntil: 'networkidle' });
  await p3.evaluate(() => document.querySelectorAll('.as-reveal').forEach(e => e.classList.add('as-in')));
  await sleep(700);
  await p3.screenshot({ path: `${shot}/mobile-hero.png` });
  // open hamburger
  const burger = p3.locator('#mobile-menu-toggle').first();
  if (await burger.count()) { await burger.click().catch(()=>{}); await sleep(700); await p3.screenshot({ path: `${shot}/mobile-menu.png` }); }
  await c3.close();

  await browser.close();
  console.log('capture done');
}
run().catch((e) => { console.error(e); process.exit(1); });
