// Run with npm --prefix tools run build. Portuguese index.html is the homepage source.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import messages from '../language.js';
import { copy, cases } from './content.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const source = readFileSync('index.html', 'utf8');
const base = 'https://feb4rbosa.github.io/portfolio/';
const author = 'Felipe Barbosa Franceliano';
const locales = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_ES' };
const languages = Object.keys(locales);
const route = (lang, path = '') => (lang === 'pt-BR' ? '' : lang + '/') + path;
const url = (lang, path) => base + route(lang, path);
const esc = str => str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const paths = ['', 'servicos/', ...cases.map(c => 'projetos/' + c.slug + '/')];
const person = {
  '@type': 'Person', '@id': base + '#felipe', name: author, url: base,
  image: base + 'assets/felipe.webp', alumniOf: { '@type':'CollegeOrUniversity', name:'FATEC Mauá' },
  knowsAbout: ['SQL','Python','Power BI','Excel','JavaScript'],
  sameAs: ['https://github.com/feb4rbosa','https://www.linkedin.com/in/felipe-barbosa-franceliano/','https://www.instagram.com/feb4rbosa/']
};
const website = { '@type':'WebSite', '@id':base+'#website', url:base, name:author, inLanguage:languages };
const ref = item => ({ '@id':item['@id'] });
const external = key => source.match(new RegExp('data-i18n-text="'+key+'"[^>]*href="([^"]+)"'))[1];
const whatsapp = source.match(/href="(https:\/\/wa.me\/[^"]+quero%20conversar[^"]+)"/)[1];

function metadata(lang, path, title, desc, item) {
  const t = copy[lang];
  const canonical = url(lang, path);
  const profile = { ...person, jobTitle:t.job };
  const page = {
    '@type': !path ? 'ProfilePage' : item ? 'Article' : 'WebPage',
    url:canonical, name:title, inLanguage:lang, isPartOf:ref(website),
    author:ref(person), mainEntity:ref(person)
  };
  const graph = [website, profile, page];
  if (path) {
    const entity = item ? {
      '@type':'CreativeWork', name:item.name, url:external(item.action),
      creator:ref(person), image:base+'assets/'+item.image+'.webp'
    } : { '@type':'Service', name:t.service, provider:ref(person), url:canonical };
    page.mainEntity = entity;
    page.description = desc;
    if (item) Object.assign(page, { headline:item.name+' | '+item[lang][0], image:entity.image });
    page.breadcrumb = {
      '@type':'BreadcrumbList', itemListElement:[author, item?.name ?? t.service].map((name,i) =>
        ({ '@type':'ListItem', position:i+1, name, item:i ? canonical : url(lang) }))
    };
  }
  const alternate = [...languages, 'x-default'].map(l =>
    `<link rel="alternate" hreflang="${l}" href="${url(l === 'x-default' ? 'pt-BR' : l, path)}">`).join('\n    ');
  const picture = item ? item.image+'.webp' : 'compartilhar.jpg';
  const bind = key => path ? '' : ' data-i18n-content="'+key+'"';
  return `<title${path ? '' : ' data-i18n-text="page"'}>${esc(title)}</title>
    <meta name="description"${bind('description')} content="${esc(desc)}">
    <link rel="canonical" href="${canonical}">
    ${alternate}
    <meta property="og:type" content="${item ? 'article' : 'website'}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:locale" content="${locales[lang]}">
    <meta property="og:title"${bind('page')} content="${esc(title)}">
    <meta property="og:description"${bind('description')} content="${esc(desc)}">
    <meta property="og:image" content="${base}assets/${picture}">
    <meta property="og:image:alt" content="${item?.name ?? author}">
    <meta property="og:image:type" content="${item ? 'image/webp' : 'image/jpeg'}">
    <meta property="og:image:width" content="${item ? 1280 : 1200}">
    <meta property="og:image:height" content="${item ? 800 : 630}">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>`;
}

const home = source.replace(/<!-- SEO -->[^]*?<!-- \/SEO -->/,
  '<!-- SEO -->\n    '+metadata('pt-BR','',author+' | '+copy['pt-BR'].home,copy['pt-BR'].description)+'\n    <!-- /SEO -->');
const parsed = parse(home, { sourceCodeLocationInfo:true });

// Change only bound fields. Keep original whitespace, nested SVG and CSP hashes.
function localize(lang) {
  if (lang === 'pt-BR') return home;
  const edits = [];
  const edit = (loc,value) => edits.push([loc.startOffset,loc.endOffset,value]);
  function walk(el) {
    const attrs = Object.fromEntries((el.attrs ?? []).map(a=>[a.name,a.value]));
    const loc = el.sourceCodeLocation;
    const attr = (key,val) => edit(loc.attrs[key],key+'="'+esc(val)+'"');
    if (el.tagName === 'html') attr('lang',lang);
    if (el.tagName === 'a' && attrs.lang) {
      attr('href','../'+route(attrs.lang));
      attr('aria-current',String(lang === attrs.lang));
    }
    for (const name of ['src','srcset','href']) {
      if (/^(assets\/|\.\/favicon|[\w-]+\.(css|js)$)/.test(attrs[name])) attr(name,'../'+attrs[name].replace(/^\.\//,''));
    }
    for (const [key,id] of Object.entries(attrs)) {
      if (!key.startsWith('data-i18n-')) continue;
      const field = key.slice(10);
      const value = messages[id]?.[lang];
      if (!value) throw Error('Missing '+lang+' translation for '+id);
      const text = field === 'text';
      const node = text && el.childNodes.find(n=>n.nodeName==='#text' && n.value.trim());
      const original = text ? node.value.trim() : attrs[field];
      edit(loc.attrs[key], `${key}="${id}" data-pt-${field}="${esc(original)}"`);
      if (text) edit(node.sourceCodeLocation, node.value.replace(original,esc(value)));
      else attr(field,value);
    }
    for (const child of el.childNodes ?? []) walk(child);
  }
  walk(parsed);
  let result = home;
  for (const [start,end,value] of edits.sort((a,b)=>b[0]-a[0]))
    result = result.slice(0,start)+value+result.slice(end);
  return result.replace('rel="canonical" href="'+base+'"','rel="canonical" href="'+url(lang)+'"')
    .replace('property="og:url" content="'+base+'"','property="og:url" content="'+url(lang)+'"')
    .replace('content="pt_BR"', 'content="'+locales[lang]+'"')
    .replace(/<script type="application\/ld\+json">.*?<\/script>/,
      metadata(lang,'',messages.page[lang],messages.description[lang]).match(/<script.*<\/script>/)[0]);
}

const arrow = '<svg aria-hidden="true" class="external" viewBox="0 0 20 20"><path d="M3 17 17 3M5 3h12v12" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const bolt = source.match(/<svg class="bolt"[^]*?<\/svg\s*>/)[0];
const labels = { 'pt-BR':'Português do Brasil', en:'English', es:'Español' };
function article(lang,path,item) {
  const t = copy[lang];
  const up = '../'.repeat(route(lang,path).split('/').length-1);
  const start = up + route(lang);
  const [heading,desc,question,context,choice,solution,scenario,detail,example] = item?.[lang] ?? [t.service,t.intro];
  const title = (item ? item.name+' | '+heading : t.service)+' | '+author;
  const links = languages.map(l =>
    `<a lang="${l}" hreflang="${l}" aria-label="${labels[l]}" href="${up+route(l,path)}" aria-current="${l===lang}">${l.slice(0,2).toUpperCase()}</a>`).join('\n        ');
  const visit = item && (messages[item.action][lang] ?? source.match(
    new RegExp('data-i18n-text="'+item.action+'"[^>]*>([^<]+)'))[1].trim());
  const alt = item && (messages[item.alt][lang] ?? source.match(
    new RegExp('data-i18n-alt="'+item.alt+'"[^>]* alt="([^"]+)"'))[1]);
  const body = item ? `
      <div class="feature">
        <div>
          <p class="kicker">${t.cases} / 0${cases.indexOf(item)+1}</p>
          <h1>${item.name}</h1>
          <p class="lead">${heading}</p>
          <a class="action" href="${external(item.action)}" rel="noopener noreferrer" target="_blank">${visit} ${arrow}</a>
        </div>
        <img src="${up}assets/${item.image}.webp" alt="${esc(alt)}" width="1280" height="800">
      </div>
      <section><h2>${question}</h2><p>${context}</p></section>
      <section><h2>${choice}</h2><p>${solution}</p></section>
      <section><h2>${scenario}</h2><div><p>${detail}</p><p>${example}</p></div></section>
      <footer><a href="${start}#projetos">← ${t.back}</a><a href="${start}servicos/">${t.details} →</a></footer>`
    : `
      <div class="feature">
        <h1>${heading}</h1>
        <div><p class="lead">${desc}</p><a class="action" href="${whatsapp}" target="_blank" rel="noopener noreferrer">${t.quote} ${arrow}</a></div>
      </div>
      ${t.offers.map(([label,body],i)=>`<section><h2><small>0${i+1}</small>${label}</h2><p>${body}</p></section>`).join('\n      ')}
      <section><h2>${t.examples}</h2><div class="samples">${cases.map((c,i)=>`<a href="${start+paths[i+2]}"><img src="${up}assets/${c.image}.webp" loading="lazy" width="1280" height="800" alt="">${c.name} →</a>`).join('')}</div></section>
      <section><h2><a href="${whatsapp}" target="_blank" rel="noopener noreferrer">${t.quote} ${arrow}</a></h2><p>${t.brief}</p></section>
      <footer><a href="${start}#contato">← ${t.back}</a></footer>`;
  return `<!doctype html>
<html lang="${lang}" data-theme="dark">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="referrer" content="no-referrer">
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; font-src 'self' data:; base-uri 'none'; object-src 'none'">
    ${metadata(lang,path,title,desc,item)}
    <link rel="icon" href="${up}favicon.svg">
    <link rel="stylesheet" href="${up}barlow.css">
    <link rel="stylesheet" href="${up}article.css">
    <script src="${up}article.js" defer></script>
  </head>
  <body>
    <header>
      <a class="brand" href="${start}" aria-label="${t.back}">${bolt}felipebarbosa<span>.</span></a>
      <nav aria-label="${t.language}">
        ${links}
        <button type="button" hidden data-labels="${['light','reading','dark'].map(id=>messages[id][lang]).join('|')}"></button>
      </nav>
    </header>
    <main>${body}
    </main>
  </body>
</html>
`;
}

const entries = [];
for (const lang of languages) {
  for (const [i,path] of paths.entries()) {
    const dir = route(lang,path);
    if (dir) mkdirSync(dir,{recursive:true});
    writeFileSync(dir+'index.html', path ? article(lang,path,cases[i-2]) : localize(lang));
    entries.push('  <url><loc>'+url(lang,path)+'</loc></url>');
  }
}
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`);
