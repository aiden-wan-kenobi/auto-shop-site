import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);
const booking = scripts.find(script => script.includes('resolveBookingUrl'));
const paid = 'https://myalp.io/eom6az';
const fallback = 'https://myalp.io/ukpeoc';
const campaign = '?utm_source=google&utm_medium=cpc&utm_campaign=msc_pmax_2027';
const key = 'msc.booking';
const store = new Map();
const localStorage = {
  getItem: name => store.get(name),
  setItem: (name, value) => store.set(name, value),
  removeItem: name => store.delete(name),
};
let now = 0;
function visit(search = '', options = {}) {
  const link = { href: fallback };
  runInNewContext(booking, {
    location: { search }, URLSearchParams, localStorage, Date: { now: () => now }, performance,
    document: { querySelectorAll: selector => {
      assert.equal(selector, `a[href="${fallback}"]`);
      return [link];
    } },
    window: { addEventListener() {} }, navigator: {}, ...options,
  });
  return link.href;
}

assert.equal(visit(), fallback);
for (const value of ['google', 'cpc', 'msc_pmax_2027']) {
  assert.equal(visit(campaign.replace(value, 'other')), fallback);
}
assert.equal(visit(campaign + '&gclid=a&gbraid=b&wbraid=c'), paid);
const saved = JSON.parse(store.get(key));
assert.deepEqual([saved.gclid, saved.gbraid, saved.wbraid], ['a', 'b', 'c']);
now = 30 * 86400000 - 1;
assert.equal(visit(), paid);
now++;
assert.equal(visit(), fallback);
assert.equal(store.has(key), false);
assert.equal(visit(campaign + '&gclid=a'), paid);
assert.equal(visit('?utm_source=email'), fallback);
assert.equal(visit(), fallback);
assert.equal(store.get(key)?.includes('gclid') ?? false, false);
assert.equal(visit(campaign, { navigator: { globalPrivacyControl: true } }), paid);
assert.equal(store.has(key), false);
assert.equal(visit(campaign, { localStorage: null }), paid);
assert.equal(visit('', { localStorage: null }), fallback);
const consent = ad_storage => ({ window: {
  dataLayer: [['consent', 'update', { ad_storage }]], addEventListener() {},
} });
visit(campaign);
assert.equal(visit('', consent('denied')), fallback);
assert.equal(visit(campaign), paid);
assert.equal(store.has(key), false);
assert.equal(visit(campaign, consent('granted')), paid);
assert.equal(visit(), paid);
console.log('Verified booking destinations, click IDs, replacement, expiry and storage restrictions.');

const analytics = scripts.find(script => script.includes('booking_click'));
const window = {};
let click;
runInNewContext(analytics, {
  window, location: { origin: 'https://www.markssc.com' },
  document: {
    createElement: () => ({}), head: { append() {} },
    addEventListener(name, handler) { if (name === 'click') click = handler; },
  },
});
for (const [href, lead_source] of [[paid, 'msc_pmax_2027'], [fallback, 'default']]) {
  const link = { href, closest: selector => selector === '.mobile-actions' };
  const before = window.dataLayer.length;
  click({ target: { closest: () => link } });
  assert.equal(window.dataLayer.length, before + 1);
  assert.deepEqual(structuredClone([...window.dataLayer.at(-1)]), [
    'event', 'booking_click', { cta_location: 'mobile_bar', lead_source },
  ]);
}
