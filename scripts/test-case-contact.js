const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const source = readFileSync(join(__dirname, '../assets/trackers.js'), 'utf8');
const origin = 'https://bogdanvuckovic.com';
const casePath = '/work/website-workspace.html';
const eventName = 'case_contact_click';
const linkedinEvent = ['event', 'linkedin_cta_click', { send_to: 'G-WGJ3XD54PL' }];
const tagEvent = ['event', eventName, { send_to: 'G-WGJ3XD54PL' }];

function target() {
  const listeners = {};
  return {
    addEventListener(type, fn) { (listeners[type] ??= []).push(fn); },
    fire(type = 'click', options = {}) {
      for (const fn of listeners[type] ?? []) fn({ type, button: 0, isTrusted: true, ...options });
    },
  };
}

function visit({ pathname = casePath, host = origin, iframe = false, gpc = false, consent = false,
                 cookie = '', webdriver = false } = {}) {
  const window = { ...target(), location: { origin: host, pathname } };
  window.top = iframe ? {} : window;
  const attrs = new Set();
  const link = {
    ...target(), href: host + '/#contact',
    hasAttribute: key => attrs.has(key), setAttribute: key => attrs.add(key),
  };
  const linkedinAttrs = new Set();
  const linkedin = {
    ...target(), href: 'https://www.linkedin.com/in/boovuu/',
    hasAttribute: key => linkedinAttrs.has(key), setAttribute: key => linkedinAttrs.add(key),
  };
  const checkbox = target();
  const scripts = [];
  const elements = [];
  const storage = new Map(consent ? [['atlas.clarity-consent.v1', 'granted']] : []);
  const document = {
    cookie,
    head: { appendChild: script => { scripts.push(script.src); elements.push(script); } },
    body: { appendChild(panel) { this.panel = panel; } },
    getElementById: id => document.body.panel?.id === id ? document.body.panel : null,
    getElementsByTagName: () => [{ parentNode: { insertBefore() {} } }],
    createElement: () => ({ style: {}, querySelector: selector => selector === 'input' ? checkbox : {} }),
    querySelectorAll: () => [],
    querySelector: selector => ({
      'footer a[data-atlas-cta="case-contact"]': link,
      '#contact a[data-atlas-cta="linkedin"]': linkedin,
    })[selector],
  };
  function load() {
    vm.runInNewContext(source, {
      window, document, navigator: { globalPrivacyControl: gpc, webdriver },
      localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
    });
  }
  load();
  return {
    window, document, link, linkedin, checkbox, scripts, elements, load,
    commands: () => Array.from(window.dataLayer ?? []).filter(item => item.event !== 'gtm.js').map(item => structuredClone([...item])),
    clarity: () => Array.from(window.clarity?.q ?? [], args => structuredClone([...args])),
  };
}

test('dashboard browsers and WebDriver tests never start collection or send either CTA', () => {
  for (const options of [{cookie: '__Secure-atlas_skip=1'}, {cookie: 'a=4; __Secure-atlas_skip=1; b=5'}, {webdriver: true}]) {
    for (const pathname of ['/', casePath]) {
      const page = visit({ ...options, pathname, consent: true });
      page.link.fire();
      page.linkedin.fire('auxclick', { button: 1 });
      assert.equal(page.window['ga-disable-G-WGJ3XD54PL'], true);
      assert.equal(page.window.dataLayer, undefined);
      assert.equal(page.window.reb2b, undefined);
      assert.deepEqual(page.scripts, []);
      assert.deepEqual(page.clarity(), []);
      assert.deepEqual(page.commands(), []);
    }
  }
});

test('only the exact opt-out cookie is honored, including when set from another tab', () => {
  const page = visit({ pathname: '/', consent: true, cookie: 'other__Secure-atlas_skip=1; __Secure-atlas_skip=10' });
  page.linkedin.fire();
  assert.deepEqual(page.commands(), [linkedinEvent]);
  const before = page.clarity();
  page.document.cookie = '__Secure-atlas_skip=1';
  page.window.fire('focus');
  assert.equal(page.window['ga-disable-G-WGJ3XD54PL'], true);
  page.linkedin.fire();
  assert.deepEqual(page.commands(), [linkedinEvent]);
  assert.deepEqual(page.clarity(), before);
  const second = visit();
  second.document.cookie = '__Secure-atlas_skip=1';
  second.link.fire();
  assert.deepEqual(second.commands(), []);
});

test('the case footer alone marks the public contact link and loads tracking once', () => {
  const html = readFileSync(join(__dirname, '..', casePath), 'utf8');
  assert.equal(html.match(/data-atlas-cta="case-contact"/g)?.length, 1);
  const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
  assert.match(footer, /<a\b(?=[^>]*href="\/#contact")(?=[^>]*data-atlas-cta="case-contact")[^>]*>Start a conversation →<\/a>/);
  const tags = html.match(/<script\b[^>]*src="\/assets\/trackers\.js[^"]*"[^>]*>/g);
  assert.equal(tags?.length, 1);
  assert.match(tags[0], /\bdefer\b/);
  assert.doesNotMatch(tags[0], /data-clarity-only/);
});

test('each primary or middle activation queues one GA4 event through the existing GTM container', () => {
  const page = visit();
  assert.deepEqual(page.commands(), []);
  assert.deepEqual(page.scripts, ['/tags/?id=GTM-MBGWTGHQ']);
  page.link.fire();
  assert.deepEqual(page.commands(), [tagEvent]);
  assert.deepEqual(page.clarity(), []);
  page.load();
  page.link.fire('auxclick', { button: 1 });
  assert.deepEqual(page.commands(), [tagEvent, tagEvent]);
});

test('scripted, canceled, right-click and retargeted actions are ignored by both trackers', () => {
  const page = visit({ consent: true });
  const initial = page.clarity();
  page.link.fire('click', { isTrusted: false });
  page.link.fire('click', { defaultPrevented: true });
  page.link.fire('auxclick', { button: 2 });
  page.link.href = origin + '/#work';
  page.link.fire();
  assert.deepEqual(page.commands(), []);
  assert.deepEqual(page.clarity(), initial);
});

test('case events require the exact public page, a top-level window and no GPC signal', () => {
  for (const options of [{ pathname: '/' }, { host: 'https://www.bogdanvuckovic.com' }, { iframe: true }, { gpc: true }]) {
    const page = visit({ ...options, consent: true });
    const initial = page.clarity();
    page.link.fire();
    assert.deepEqual(page.commands(), [], JSON.stringify(options));
    assert.deepEqual(page.clarity(), initial);
    if (options.gpc) assert.deepEqual(initial, []);
  }
});

test('opting in starts Clarity and marks the case event while preserving LinkedIn tracking', () => {
  const page = visit();
  page.checkbox.checked = true;
  page.checkbox.fire('change');
  assert.ok(page.scripts.includes('https://www.clarity.ms/tag/zjxc30ib05'));
  page.link.fire();
  assert.deepEqual(page.commands(), [tagEvent]);
  assert.deepEqual(page.clarity(), [
    ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }],
    ['upgrade', eventName], ['event', eventName],
  ]);
  const home = visit({ pathname: '/', consent: true });
  home.linkedin.fire();
  assert.deepEqual(home.commands(), [linkedinEvent]);
  assert.deepEqual(home.clarity().slice(1), [['upgrade', 'linkedin_cta_click'], ['event', 'linkedin_cta_click']]);
});

test('only real homepage LinkedIn activations mark the realtime report once, independently of Clarity', () => {
  const page = visit({ pathname: '/' });
  page.linkedin.fire('click', { isTrusted: false });
  page.linkedin.fire('click', { defaultPrevented: true });
  page.linkedin.fire('auxclick', { button: 2 });
  assert.deepEqual(page.commands(), []);
  page.linkedin.fire();
  page.load();
  page.linkedin.fire('auxclick', { button: 1 });
  page.linkedin.href = 'https://www.linkedin.com/';
  page.linkedin.fire();
  assert.deepEqual(page.commands(), [linkedinEvent, linkedinEvent]);
  assert.deepEqual(page.clarity(), []);
  for (const options of [{gpc: true}, {iframe: true}, {pathname: '/about/'}, {host: 'http://localhost'}]) {
    const other = visit({pathname: '/', ...options});
    other.linkedin.fire();
    assert.deepEqual(other.commands(), []);
  }
});

test('gateway on the apex only, one bootstrap, no extra tag on a repeated script', () => {
  const page = visit({ consent: true });
  page.load();
  assert.deepEqual(page.scripts, ['https://www.clarity.ms/tag/zjxc30ib05', '/tags/?id=GTM-MBGWTGHQ']);
  assert.equal(page.window.dataLayer.filter(e => e.event === 'gtm.js').length, 1);
  for (const options of [{host: 'https://www.bogdanvuckovic.com'}, {iframe: true}]) {
    assert.deepEqual(visit(options).scripts, ['https://www.googletagmanager.com/gtm.js?id=GTM-MBGWTGHQ']);
  }
});

test('recording controls preserve the homepage Google tag and keep Expedition Clarity-only', () => {
  const home = readFileSync(join(__dirname, '../index.html'), 'utf8');
  const expedition = readFileSync(join(__dirname, '../atlas/expedition.html'), 'utf8');
  const tags = html => html.match(/<script\b[^>]*src="\/assets\/trackers\.js[^"]*"[^>]*>/g) ?? [];
  assert.equal(tags(home).length, 1);
  assert.doesNotMatch(tags(home)[0], /data-clarity-only/);
  assert.ok(home.indexOf(tags(home)[0]) < home.indexOf('/assets/recording-choice.js'));
  assert.equal(tags(expedition).length, 1);
  assert.match(tags(expedition)[0], /data-clarity-only/);
  for (const decision of ['skip', 'denied', 'granted']) {
    const page = visit({pathname: '/'});
    assert.deepEqual(page.scripts, ['/tags/?id=GTM-MBGWTGHQ']);
    if (decision !== 'skip') {
      page.checkbox.checked = decision === 'granted';
      page.checkbox.fire('change');
    }
    page.linkedin.fire();
    assert.deepEqual(page.commands(), [linkedinEvent]);
    assert.equal(page.window.dataLayer.filter(item => item.event === 'gtm.js').length, 1);
    assert.equal(page.scripts.filter(url => url.includes('clarity.ms')).length, decision === 'granted' ? 1 : 0);
  }
});

test('failed loader falls back once without a second data layer or Clarity tag', () => {
  const page = visit({ consent: true });
  page.link.fire();
  page.elements[1].onerror();
  assert.deepEqual(page.scripts, ['https://www.clarity.ms/tag/zjxc30ib05', '/tags/?id=GTM-MBGWTGHQ',
    'https://www.googletagmanager.com/gtm.js?id=GTM-MBGWTGHQ']);
  assert.deepEqual(page.commands(), [tagEvent]);
  assert.equal(page.window.dataLayer.length, 2);
  const late = visit();
  late.document.cookie = '__Secure-atlas_skip=1';
  late.elements[0].onerror();
  assert.equal(late.scripts.length, 1);
});
