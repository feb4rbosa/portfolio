import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const root = 'https://feb4rbosa.github.io/portfolio/';
const urls = [...readFileSync('sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,15);
assert.equal(new Set(urls).size,15);
const pages = new Map();
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}
for (const url of urls) {
  assert.ok(url.startsWith(root));
  const html = readFileSync(url.slice(root.length)+'index.html','utf8');
  const nodes = [...elements(parse(html))];
  const attrs = n => Object.fromEntries(n.attrs.map(a=>[a.name,a.value]));
  const all = name => nodes.filter(n=>n.tagName===name);
  const one = name => {
    const matches = all(name);
    assert.equal(matches.length,1,url+' '+name);
    return matches[0];
  };
  const lang = attrs(one('html')).lang;
  const title = one('title').childNodes[0].value;
  one('h1');
  const meta = Object.fromEntries(all('meta').map(attrs).map(a=>[a.name||a.property,a.content]));
  assert.ok(meta.description && meta.description===meta['og:description']);
  assert.equal(meta['og:title'],title);
  assert.equal(meta['og:url'],url);
  assert.ok(meta['og:image'].startsWith(root));
  const links = all('link').map(attrs);
  assert.deepEqual(links.filter(l=>l.rel==='canonical').map(l=>l.href),[url]);
  const variants = Object.fromEntries(links.filter(l=>l.hreflang).map(l=>[l.hreflang,l.href]));
  assert.deepEqual(Object.keys(variants).sort(),['en','es','pt-BR','x-default']);
  assert.equal(variants[lang],url);
  assert.equal(variants['x-default'],variants['pt-BR']);
  const json = all('script').find(n=>attrs(n).type==='application/ld+json');
  const graph = JSON.parse(json.childNodes[0].value)['@graph'];
  assert.ok(graph.some(n=>n.url===url && n.inLanguage===lang));
  for (const n of nodes) {
    const a = attrs(n);
    for (const path of [a.href,a.src,a.srcset]) {
      if (!path || path.startsWith('#')) continue;
      const dest = new URL(path,url);
      if (!dest.href.startsWith(root)) continue;
      const file = dest.pathname.slice('/portfolio/'.length);
      assert.ok(existsSync(file+(file.endsWith('/')||!file?'index.html':'')),dest.href);
    }
  }
  pages.set(url,variants);
}
for (const links of pages.values())
  for (const addr of Object.values(links)) assert.deepEqual(pages.get(addr),links,addr);
console.log('15 pages verified, including reciprocal language links.');
