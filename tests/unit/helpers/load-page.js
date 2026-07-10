import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';

const here = dirname(fileURLToPath(import.meta.url));
const INDEX_HTML = resolve(here, '../../../index.html');

/**
 * Load the real index.html into a fresh JSDOM instance and execute its inline
 * <script>. The external CDN scripts (Tailwind, Lucide) are never fetched by
 * jsdom (resources are not "usable"), so we stub the only global the inline
 * script depends on — `lucide` — before parsing runs.
 *
 * Returns { window, document } for the freshly built page.
 */
export function loadPage() {
  const html = readFileSync(INDEX_HTML, 'utf8');

  const virtualConsole = new VirtualConsole();
  // Swallow jsdom "not implemented" noise (e.g. window.scrollTo) — irrelevant to logic tests.
  virtualConsole.on('jsdomError', () => {});

  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) {
      // The inline script calls lucide.createIcons() at load and on menu toggle.
      window.lucide = { createIcons() {} };
      // jsdom doesn't implement scrollTo; make it a no-op the page can call safely.
      window.scrollTo = () => {};
      window.HTMLElement.prototype.scrollIntoView = () => {};
    },
  });

  return { window: dom.window, document: dom.window.document, dom };
}
