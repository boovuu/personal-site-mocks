// Keep the public HTML usable from a plain static server, including without JavaScript.
// Run node scripts/sync-navigation.js after editing the shared header.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const template = fs.readFileSync(path.join(root, 'assets/site-header.html'), 'utf8').trim();
const pages = {
  'index.html': ['/', 'page'],
  'atlas/aeo.html': ['/atlas/', 'location'],
  'atlas/guided-story.html': ['/atlas/', 'location'],
  'atlas/index.html': ['/atlas/', 'page'],
  'dice.html': ['/dice.html', 'page'],
  'dice-story.html': ['/dice.html', 'location'],
  'about/index.html': [],
  'privacy/index.html': [],
  'docs/index.html': [],
  'docs/mcp/index.html': [],
  'docs/versioning/index.html': [],
  'cli/index.html': [],
  'sandbox/index.html': [],
  'workbench.html': [],
  'archive.html': [],
};
for (const directory of ['notes', 'work']) {
  for (const file of fs.readdirSync(path.join(root, directory))) {
    if (file.endsWith('.html')) pages[directory + '/' + file] = directory === 'work' ? ['/#work', 'location'] : [];
  }
}

// Legacy entry points have no header. Validate their routes before handing
// navigation checks to the real page. A missing header elsewhere still fails.
const redirects = { 'work/wos.html': 'work/website-workspace.html' };
for (const [file, target] of Object.entries(redirects)) {
  const source = fs.readFileSync(path.join(root, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const required = [
    ['canonical', `<link rel="canonical" href="https://bogdanvuckovic.com/${target}">`],
    ['meta refresh', `<meta http-equiv="refresh" content="0; url=/${target}">`],
    ['JavaScript redirect', `location.replace('/${target}'+location.search+location.hash)`],
    ['fallback link', `<a href="/${target}">`],
  ];
  for (const [label, markup] of required) {
    if (!source.includes(markup)) throw new Error(`Invalid ${label} in ${file}, expected /${target}`);
  }
  if (!Object.hasOwn(pages, target) || Object.hasOwn(redirects, target)) {
    throw new Error(`Unchecked navigation destination /${target} in ${file}`);
  }
  delete pages[file];
}

for (const [file, [active, current]] of Object.entries(pages)) {
  const dest = path.join(root, file);
  const source = fs.readFileSync(dest, 'utf8');
  const header = active ? template.replace('href="' + active + '"', 'href="' + active + '" aria-current="' + current + '"') : template;
  const slot = /<!-- shared navigation -->[\s\S]*?<!-- end shared navigation -->/;
  if (!slot.test(source)) throw new Error('Missing shared navigation in ' + file);
  const updated = source.replace(slot, '<!-- shared navigation -->\n' + header + '\n<!-- end shared navigation -->');
  if (updated === source) continue;
  if (process.argv.includes('--check')) {
    console.error('Outdated navigation in ' + file);
    process.exitCode = 1;
  } else fs.writeFileSync(dest, updated);
}
