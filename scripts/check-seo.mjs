import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { menuPrices } from '../assistant/facts.mjs';

execFileSync(process.execPath, ['scripts/build-bilingual-sitemap.mjs', '--check'], { stdio: 'inherit' });

const origin = 'https://centrestjhotpot.ca';
const root = path.resolve('public');
const { directionsUrl, profileUrl } = JSON.parse(await readFile('app/map-links.json', 'utf8'));
const params = new URL(directionsUrl).searchParams;
assert.equal(params.get('api'), '1');
assert.equal(params.get('destination_place_id'), 'ChIJ8-Fuf2ZlcVMRs_mH9AOEQRo');
assert.equal(params.get('destination'), '2213 Centre St N #2243, Calgary, AB T2E 2T4');
const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const files = new Map();
const clean = text => text.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
async function documentFor(url) {
  const route = new URL(url).pathname;
  const filename = path.join(root, route, 'index.html');
  if (!files.has(filename)) files.set(filename, await readFile(filename, 'utf8'));
  return files.get(filename);
}
// Previews must be regenerated and reviewed whenever a print master changes.
const menuHeaders = (await readFile(path.join(root, '_headers'), 'utf8')).split(/\r?\n/);
const downloadPages = await Promise.all(['/menu/', '/ayce-hot-pot-calgary/'].map(route => documentFor(origin + route)));
for (const [download, preview, masterHash, previewHash, legacy] of [
  ['centre-street-japanese-hotpot-menu-2026-09.pdf', 'centre-street-menu-web-20261215.pdf',
    '8a6987f818c2042bae251d32ccc0183879b8c8e61949f14fd2b426c03b71c372', '61457b0fdc41b0de59e11bd79aae7d6a59e569f1d5fa922d6fd3afba2ee9f8d0', 'centre-street-japanese-hotpot-menu.pdf'],
  ['centre-street-ayce-menu-2026-08.pdf?v=20260824-599', 'centre-street-ayce-web-20261215.pdf',
    '21792cd8d0879021810ac88e7e2e8b975e6ff0757b9e5b9b80340fdda531a68a', '5da7c988787a0528684a5c5aae3526df75aca32d0292c276775aacbd7b60daa9'],
]) {
  assert.ok(downloadPages.some(html => html.includes(`href="/menu/${download}"`)), 'Unlinked menu original: ' + download);
  const [master] = download.split('?');
  const pdfs = [[master, masterHash], [preview, previewHash]];
  if (legacy) pdfs.push([legacy, masterHash]);
  for (const [file, hash] of pdfs) {
    const rule = menuHeaders.indexOf('/menu/' + file);
    assert.ok(rule >= 0, 'Missing PDF header rule: ' + file);
    assert.equal(menuHeaders[rule + 1]?.trim(), `Link: <${origin}/menu/${download}>; rel="canonical"`, 'Wrong PDF canonical: ' + file);
    const pdf = await readFile(path.join(root, 'menu', file));
    assert.equal(createHash('sha256').update(pdf).digest('hex'), hash, 'Review menu master and web preview together: ' + file);
  }
}
const zhPages = Object.values(JSON.parse(await readFile('app/zh-hant/page-data.json', 'utf8')));
const titles = new Set();
const inbound = new Set();
let links = 0, answers = 0;
for (const url of urls) {
  const html = await documentFor(url);
  const title = clean(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '');
  const description = clean(html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? '');
  assert.ok(title && !titles.has(title), `${url}: missing or duplicate title`);
  titles.add(title);
  const route = new URL(url).pathname;
  if (!route.startsWith('/zh-hant/')) {
    const sourcePath = route === '/' ? path.resolve('app/layout.tsx') : path.resolve('app', route.slice(1), 'page.tsx');
    const source = await readFile(sourcePath, 'utf8');
    assert.equal(source.match(/\bcanonical:\s*"([^"]+)"/)?.[1], route, `${url}: source canonical differs from the published route`);
    assert.equal(source.match(/\btitle:\s*"([^"]+)"/)?.[1], title, `${url}: source and published titles differ`);
    assert.equal(source.match(/\bdescription:\s*"([^"]+)"/)?.[1], description, `${url}: source and published descriptions differ`);
  }
  if (route.startsWith('/zh-hant/')) {
    const source = zhPages.find(page => page.path === route);
    assert.ok(source, `${url}: missing Chinese page source`);
    assert.equal(title, source.title, `${url}: Chinese source and published titles differ`);
    assert.equal(description, source.description, `${url}: Chinese source and published descriptions differ`);
  }
  if (html.includes('data-dining-helper')) assert.match(html, /<section\b[^>]*\bdata-dining-helper\b[^>]*\bdata-nosnippet(?:\s|=|>)/, `${url}: chat boilerplate can leak into search snippets`);
  assert.match(html, /<meta\s+name="description"\s+content="[^"]+"/s, `${url}: missing description`);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${url}: expected one H1`);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), `${url}: canonical mismatch`);
  assert.doesNotMatch(html, /name="robots"[^>]*content="[^"]*noindex/, `${url}: sitemap includes noindex page`);
  const body = html.split('</head>')[1];
  const copy = clean(body);
  assert.doesNotMatch(copy, /100\s*(?:cm|公分|厘米)\s*以下免費/i, `${url}: free admission only applies below 100 cm`);
  assert.doesNotMatch(copy, /(?:加稅|稅另計|\btax(?:es)?\b)/i, `${url}: remove extra tax wording from guest copy`);
  for (const [, href] of body.matchAll(/href="([^"]+)"/g)) {
    const target = new URL(href.replace(/&amp;/g, '&'), url);
    if (target.hostname === 'www.google.com' && target.pathname.startsWith('/maps/dir')) {
      assert.equal(target.href, directionsUrl, `${url}: directions must point to the restaurant`);
    }
    if (target.origin !== origin) continue;
    if (target.pathname !== new URL(url).pathname) inbound.add(target.origin + target.pathname);
    const filename = path.join(root, decodeURIComponent(target.pathname));
    const info = await stat(filename).catch(() => null);
    assert.ok(info, `${url}: missing internal link ${href}`);
    if (target.hash && info.isDirectory()) {
      const targetHtml = await documentFor(target);
      assert.ok(targetHtml.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${url}: missing anchor ${href}`);
    }
    links++;
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(json);
    for (const node of schema['@graph'] ?? [schema]) {
      if (node['@type'] === 'WebPage' && (route === '/' || route === '/ayce-hot-pot-calgary/')) {
        assert.equal(node.name, title, `${url}: structured title differs from the page title`);
        assert.equal(node.description, description, `${url}: structured description differs from the meta description`);
      }
      const restaurant = node['@type'] === 'Restaurant' ? node : node.about;
      if (restaurant?.hasMap) assert.equal(restaurant.hasMap, profileUrl, `${url}: incorrect Google Maps listing`);
      if (node['@type'] !== 'FAQPage') continue;
      for (const question of node.mainEntity) {
        const visible = [...body.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].find(([, source]) => clean(source.match(/<h2[^>]*>(.*?)<\/h2>/s)?.[1] ?? '') === question.name);
        assert.ok(visible, `${url}: FAQ question is not visible: ${question.name}`);
        assert.equal(clean(visible[1].match(/<p[^>]*>(.*?)<\/p>/s)?.[1] ?? ''), clean(question.acceptedAnswer.text), `${url}: FAQ answer differs from schema`);
        answers++;
      }
    }
  }
}
// Keep public restaurant reference pages and AI-readable facts aligned with menu rates.
const menuHtml = await documentFor(`${origin}/menu/`);
const menuSchema = [...menuHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(([, json]) => JSON.parse(json)).find(schema => schema['@type'] === 'Menu');
const diningPrices = menuPrices(menuSchema);
// Keep example totals for two adults in sync with the live menu, in cents.
const pairTotals = [2 * diningPrices.personal, 2 * diningPrices.ayce, diningPrices.couple, 2 * (diningPrices.ayce + diningPrices.snacks)];
const aycePage = await documentFor(origin + '/ayce-hot-pot-calgary/');
const ayceAnswer = clean(aycePage.split('</head>')[1]);
for (const amount of [pairTotals[1], pairTotals[3]]) {
  const price = '$' + (amount / 100).toFixed(2);
  assert.ok(ayceAnswer.includes(price), 'AYCE page must show the current total for two of ' + price);
}
for (const prefix of ['', 'zh-hant/']) {
  const guide = await documentFor(origin + '/' + prefix + 'calgary-hot-pot-guide/');
  const body = clean(guide.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '');
  for (const amount of pairTotals) {
    const price = '$' + (amount / 100).toFixed(2);
    assert.ok(body.includes(price), prefix + 'price guide must show the current total of ' + price);
  }
}
const referencePages = [
  ['llms.txt', await readFile(path.join(root, 'llms.txt'), 'utf8')],
  ...await Promise.all(['/restaurant-info/', '/zh-hant/restaurant-info/'].map(async route => [route, clean((await documentFor(origin + route)).split('</head>')[1])])),
];
assert.match(referencePages[0][1], /^#\s+\S/m, 'llms.txt: missing document heading');
assert.match(referencePages[0][1], /\[[^\]]+\]\(https:\/\/centrestjhotpot\.ca\/[^)\s]*\)/, 'llms.txt: official sources must be Markdown links');
for (const [label, text] of referencePages) {
  assert.doesNotMatch(text, /(?:加稅|稅另計|\btax(?:es)?\b)/i, `${label}: remove extra tax wording`);
  for (const key of ['ayce', 'personal', 'snacks', 'solo', 'couple']) {
    const price = `$${(diningPrices[key] / 100).toFixed(2)}`;
    assert.ok(text.includes(price), `${label}: missing current ${key} price ${price}`);
  }
}
for (const url of urls) assert.ok(inbound.has(url), `${url}: indexed page has no incoming link from another sitemap page`);
console.log(`SEO checks passed: ${urls.length} sitemap pages, ${links} internal links, ${answers} visible FAQ answers match structured data.`);
