import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { loadPage } from './helpers/load-page.js';

// The host reply is produced by a real 900ms setTimeout inside index.html.
// We run real timers and wait a hair longer than that.
const REPLY_DELAY = 1000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

describe('live-room demo chat', () => {
  let window;
  let document;

  beforeEach(() => {
    ({ window, document } = loadPage());
  });

  afterEach(() => {
    window.close();
  });

  const feed = () => document.getElementById('demo-chat-feed');
  const input = () => document.getElementById('demo-chat-input');
  const sendBtn = () => document.getElementById('demo-chat-send');

  const userBubbles = () =>
    [...feed().querySelectorAll(':scope > div')].filter((d) => d.className.includes('text-right'));

  it('appends the typed message as a "You" bubble and clears the input', () => {
    input().value = 'Hello everyone';
    sendBtn().click();

    const mine = userBubbles();
    expect(mine).toHaveLength(1);
    expect(mine[0].textContent).toContain('You');
    expect(mine[0].textContent).toContain('Hello everyone');
    expect(input().value).toBe('');
  });

  it('shows a typing indicator immediately, then swaps it for a host reply', async () => {
    input().value = 'Hi there';
    sendBtn().click();

    // Typing indicator present and send is disabled while "typing".
    expect(document.getElementById('demo-typing')).not.toBeNull();
    expect(sendBtn().disabled).toBe(true);

    await sleep(REPLY_DELAY);

    // Typing node removed, replaced by the host's canned reply, send re-enabled.
    expect(document.getElementById('demo-typing')).toBeNull();
    expect(sendBtn().disabled).toBe(false);
    const last = feed().lastElementChild;
    expect(last.textContent).toContain('Elena P.');
    expect(last.textContent).toContain('Group Host');
    expect(last.textContent).toContain('Thanks for saying hello');
  });

  it('cycles through the canned host replies on successive sends', async () => {
    input().value = 'first';
    sendBtn().click();
    await sleep(REPLY_DELAY);
    const firstReply = feed().lastElementChild.textContent;

    input().value = 'second';
    sendBtn().click();
    await sleep(REPLY_DELAY);
    const secondReply = feed().lastElementChild.textContent;

    expect(firstReply).toContain('Thanks for saying hello');
    expect(secondReply).toContain('Great question');
    expect(secondReply).not.toBe(firstReply);
  });

  it('ignores empty or whitespace-only messages', () => {
    input().value = '   ';
    sendBtn().click();
    expect(userBubbles()).toHaveLength(0);
    expect(document.getElementById('demo-typing')).toBeNull();
  });

  it('sends on Enter but not on Shift+Enter', () => {
    const dispatchKey = (opts) =>
      input().dispatchEvent(new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...opts }));

    input().value = 'shift enter should not send';
    dispatchKey({ key: 'Enter', shiftKey: true });
    expect(userBubbles()).toHaveLength(0);

    input().value = 'plain enter sends';
    dispatchKey({ key: 'Enter', shiftKey: false });
    expect(userBubbles()).toHaveLength(1);
    expect(userBubbles()[0].textContent).toContain('plain enter sends');
  });
});
