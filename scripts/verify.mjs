import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { business, origin } from '../src/data/business.mjs';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const read = name => readFileSync(new URL(name, dist), 'utf8');
const hasFile = name => existsSync(new URL(name, dist));
const pageFile = route => route === '/' ? 'index.html' : route.slice(1) + '.html';
const routeForFile = file => file === 'index.html' ? '/' : '/' + file.slice(0, -5);
const files = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name.endsWith('.html'))
  .map(entry => path.relative(fileURLToPath(dist), path.join(entry.parentPath, entry.name)));

const robots = read('robots.txt');
assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'), 'Missing canonical sitemap in robots.txt');
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
const expected = files.filter(file => file !== '404.html').map(file => origin + routeForFile(file));
assert.deepEqual(sitemap.toSorted(), expected.toSorted(), 'Sitemap must list every indexable page once');
assert.match(read('404.html'), /name="robots" content="noindex, follow"/);

const titles = new Set();
const descriptions = new Set();
for (const canonical of sitemap) {
  const route = new URL(canonical).pathname;
  const html = read(pageFile(route));
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), 'Wrong canonical for ' + route);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, 'Expected one H1 for ' + route);
  assert.ok(html.includes(`href="${business.booking}"`) && html.includes(`href="${business.tel}"`), 'Missing booking or phone link on ' + route);

  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), 'Missing or duplicate title on ' + route);
  assert.ok(description && !descriptions.has(description), 'Missing or duplicate description on ' + route);
  titles.add(title);
  descriptions.add(description);

  for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?!\/)[^"#]*)"/g)) {
    assert.ok(hasFile(asset.slice(1)) || hasFile(pageFile(asset)), route + ' links to missing ' + asset);
  }
  for (const [, fragment] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${fragment}"`), route + ' links to missing #' + fragment);
  }
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
  assert.equal(scripts.length, 1, 'Missing structured data on ' + route);
  const schema = JSON.parse(scripts[0][1]);
  assert.ok(schema['@context'] && (schema['@type'] || schema['@graph']), 'Invalid JSON-LD on ' + route);
}

const config = JSON.parse(readFileSync(new URL('vercel.json', root), 'utf8'));
assert.equal(config.cleanUrls, true);
assert.equal(config.trailingSlash, false);
const canonicalRedirect = config.redirects.find(redirect => redirect.has?.some(condition => condition.type === 'host' && condition.value === 'markssc.com'));
assert.ok(canonicalRedirect?.permanent && canonicalRedirect.destination === origin + '/:path*', 'Missing canonical hostname redirect');
const redirects = new Map(config.redirects.filter(redirect => !redirect.has).map(redirect => [redirect.source, redirect]));
const missing = new Set([
  '/en/cat/accessories/shoe-accessories/insoles-DC3000065.html',
  '/en/cat/mens/mens-tops/t-shirts/graphic-DC3000670.html',
  '/en/customer-service/ontario-used-tire-recycling-program.html',
]);
const legacy = JSON.parse(readFileSync(new URL('scripts/legacy-paths.json', root), 'utf8'));
for (const route of legacy) {
  if (missing.has(route)) {
    assert.ok(!hasFile(route.slice(1)) && !redirects.has(route), 'Unrelated legacy URL should return 404: ' + route);
  } else if (!hasFile(pageFile(route))) {
    const redirect = redirects.get(route);
    assert.ok(redirect?.permanent && hasFile(pageFile(redirect.destination)), 'Missing working redirect for ' + route);
  }
}
for (const redirect of redirects.values()) {
  assert.ok(!hasFile(pageFile(redirect.source)), 'Redirect shadows a live page: ' + redirect.source);
  assert.ok(!redirects.has(redirect.destination), 'Redirect chain for ' + redirect.source);
}
console.log(`Verified ${sitemap.length} indexable pages, ${redirects.size} permanent path redirects, and ${legacy.length} legacy paths.`);
