import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { loadPage } from './helpers/load-page.js';

const hidden = (el) => el.classList.contains('hidden');

describe('live-room sandbox + popup layering', () => {
  let window;
  let document;

  beforeEach(() => {
    ({ window, document } = loadPage());
  });

  afterEach(() => {
    window.close();
  });

  const $ = (id) => document.getElementById(id);
  const pressEscape = () =>
    document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

  it('opens the sandbox from a klatch trigger with that room\'s name + topic', () => {
    const trigger = document.querySelector('[data-open-room][data-room-name="Better Sleep Circle"]');
    expect(trigger).not.toBeNull();
    trigger.click();

    expect(hidden($('live-sandbox'))).toBe(false);
    expect(hidden($('prejoin-popup'))).toBe(false);
    expect($('sandbox-room-name').textContent).toBe('Better Sleep Circle');
    expect($('sandbox-room-topic').textContent.length).toBeGreaterThan(0);
    expect(document.body.classList.contains('overflow-hidden')).toBe(true);
  });

  it('falls back to the default room for a stale "#" CTA outside the footer', () => {
    const stale = [...document.querySelectorAll('a[href="#"]')].find(
      (a) => !a.closest('footer') && !a.closest('#live-sandbox'),
    );
    expect(stale).not.toBeNull();
    stale.click();
    expect(hidden($('live-sandbox'))).toBe(false);
    expect($('sandbox-room-name').textContent).toBe('Monday Morning Gardeners');
  });

  it('enforces mutual exclusion between prejoin / safety / help popups', () => {
    document.querySelector('[data-open-room]').click(); // opens sandbox + prejoin

    $('open-safety-popup').click();
    expect(hidden($('safety-popup'))).toBe(false);
    expect(hidden($('help-popup'))).toBe(true);
    expect(hidden($('prejoin-popup'))).toBe(true);

    $('open-help-popup').click();
    expect(hidden($('help-popup'))).toBe(false);
    expect(hidden($('safety-popup'))).toBe(true);

    $('join-video-button').click();
    expect(hidden($('prejoin-popup'))).toBe(false);
    expect(hidden($('help-popup'))).toBe(true);
  });

  it('routes "Report Concern" to the Safety popup', () => {
    document.querySelector('[data-open-room]').click();
    $('report-concern-button').click();
    expect(hidden($('safety-popup'))).toBe(false);
  });

  it('peels back one popup layer per Escape, then closes the sandbox', () => {
    document.querySelector('[data-open-room]').click();
    $('open-help-popup').click(); // help on top of an (implied) prejoin flow

    pressEscape(); // closes help
    expect(hidden($('help-popup'))).toBe(true);
    expect(hidden($('live-sandbox'))).toBe(false);

    $('open-safety-popup').click();
    pressEscape(); // closes safety
    expect(hidden($('safety-popup'))).toBe(true);
    expect(hidden($('live-sandbox'))).toBe(false);

    // With every popup closed, the next Escape closes the whole sandbox.
    pressEscape();
    expect(hidden($('live-sandbox'))).toBe(true);
    expect(document.body.classList.contains('overflow-hidden')).toBe(false);
  });

  it('close button tears down the sandbox and all popups', () => {
    document.querySelector('[data-open-room]').click();
    $('close-sandbox').click();
    expect(hidden($('live-sandbox'))).toBe(true);
    expect(hidden($('prejoin-popup'))).toBe(true);
    expect(document.body.classList.contains('overflow-hidden')).toBe(false);
  });

  it('room control buttons surface a toast with their action label', () => {
    document.querySelector('[data-open-room]').click();
    const muteBtn = document.querySelector('[data-room-action="Microphone muted"]');
    expect(muteBtn).not.toBeNull();
    muteBtn.click();
    const toast = $('room-toast');
    expect(hidden(toast)).toBe(false);
    expect(toast.textContent).toBe('Microphone muted');
  });
});
