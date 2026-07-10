import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { loadPage } from './helpers/load-page.js';

describe('page structure + contracts the script relies on', () => {
  let window;
  let document;

  beforeEach(() => {
    ({ window, document } = loadPage());
  });

  afterEach(() => {
    window.close();
  });

  it('renders the key landing sections', () => {
    for (const id of ['home', 'first-visit', 'klatches', 'tutorials', 'articles']) {
      expect(document.getElementById(id), `missing #${id}`).not.toBeNull();
    }
    expect(document.querySelector('footer')).not.toBeNull();
  });

  it('exposes every element id the inline script wires up', () => {
    const requiredIds = [
      'demo-chat-feed', 'demo-chat-input', 'demo-chat-send', 'live-sandbox',
      'close-sandbox', 'sandbox-room-name', 'sandbox-room-topic', 'prejoin-popup',
      'safety-popup', 'help-popup', 'open-safety-popup', 'open-help-popup',
      'prejoin-open-help', 'join-video-button', 'room-toast', 'report-concern-button',
      'mobile-menu-toggle', 'mobile-menu', 'back-to-top',
    ];
    for (const id of requiredIds) {
      expect(document.getElementById(id), `missing #${id}`).not.toBeNull();
    }
  });

  it('gives every room trigger a name and a topic', () => {
    const triggers = [...document.querySelectorAll('[data-open-room]')];
    expect(triggers.length).toBeGreaterThanOrEqual(5);
    for (const t of triggers) {
      expect(t.dataset.roomName, 'trigger missing data-room-name').toBeTruthy();
      expect(t.dataset.roomTopic, 'trigger missing data-room-topic').toBeTruthy();
    }
  });

  it('toggles the mobile menu and keeps aria-expanded in sync', () => {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');

    expect(menu.classList.contains('hidden')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    expect(menu.classList.contains('hidden')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Close menu');

    toggle.click();
    expect(menu.classList.contains('hidden')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('closing a mobile nav link collapses the menu', () => {
    const toggle = document.getElementById('mobile-menu-toggle');
    toggle.click();
    const link = document.querySelector('[data-mobile-link]');
    expect(link).not.toBeNull();
    link.click();
    expect(document.getElementById('mobile-menu').classList.contains('hidden')).toBe(true);
  });
});
