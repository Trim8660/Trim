'use strict';
// Build-time rendering only. Editorial copy and product records live in data.js.
const ORIGIN = 'https://www.decodekbeauty.com';
const guides = {
  'pimple-patches': ['korean-pimple-patches-how-to-choose', 'When is a pimple patch useful?', 'Compare Korean pimple patches by format, patch size and intended use. Learn what to check before you choose a pack.'],
  'korean-sunscreen': ['korean-sunscreen-yesstyle', 'How to choose a Korean sunscreen', 'Compare Korean sunscreens by texture, label and regional version. Find the details that matter for your daily routine.'],
  'sheet-masks': ['korean-sheet-masks-hydration-guide', 'How to choose a hydrating sheet mask', 'Compare Korean sheet mask formats and ingredients, from individual masks to multipacks, and decide whether a mask suits your routine.'],
  'snail-serum': ['winter-serum-essence-2026', 'A closer look at COSRX Snail 96', 'A guide to Korean snail mucin essences and serums. Compare formulas and textures, and find out what to check on the label.'],
  'lip-tint': ['romand-lip-tints-yesstyle', 'Compare three rom&nd lip tints', 'Explore Korean lip tints by finish, texture and shade. Compare glossy and velvet options before choosing a colour.'],
  'cushion-foundation': ['korean-cushion-foundation-how-to-choose', 'A guide to cushion shades and finishes', 'Compare Korean cushion foundations by coverage, finish, undertone and refill format. Check your shade and the version sold by the retailer.']
};
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const scriptJSON = obj => JSON.stringify(obj).replace(/</g, '\\u003c');
const list = entries => (entries || []).map(s => `<li>${esc(s)}</li>`).join('');
const tags = entries => (entries || []).map(s => `<span class="tag">${esc(s)}</span>`).join('');
const skinWords = {oily:'oily', dry:'dry', combo:'combination', sensitive:'sensitive', acne:'acne-prone'};

const articleLink = k => `<a class="text-link" href="/blog/${guides[k][0]}/">${esc(guides[k][1])}</a>`;
function pageHead(title, description, route, image) {
  const url = ORIGIN + route, t = esc(title), d = esc(description), img = esc(ORIGIN + image);
  return `<title>${t}</title>\n<meta name="description" content="${d}">\n<link rel="canonical" href="${esc(url)}">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Decode K-Beauty">\n<meta property="og:title" content="${t}">\n<meta property="og:description" content="${d}">\n<meta property="og:url" content="${esc(url)}">\n<meta property="og:image" content="${img}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${t}">\n<meta name="twitter:description" content="${d}">\n<meta name="twitter:image" content="${img}">`;
}
function fill(template, values) {
  return template.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) throw Error(`Unknown template field: ${key}`);
    return values[key];
  });
}
function tile(p, skin = false) {
  const brand = esc(p.brand), name = esc(`${p.brand} ${p.name}`), src = `/images/${esc(p.id)}.jpg`;
  return skin ? `<div class="rec-visual"><span>${brand}</span><img src="${src}" alt="${name}" loading="lazy" onerror="this.remove()"></div>` : `<div class="p-visual">${brand}<img class="p-img" src="${src}" alt="${name}" loading="lazy" onerror="this.remove()"></div>`;
}
function buy(p, link) {
  const label = p.search ? 'Search on YesStyle' : 'View on YesStyle';
  return `<a class="btn" href="${esc(link(p))}" target="_blank" rel="sponsored noopener">${label}<i data-lucide="external-link" aria-hidden="true"></i></a>`;
}
function groupHeading(onPage, items) {
  return { '@type':'ItemList', name:onPage, itemListOrder:'https://schema.org/ItemListUnordered', itemListElement:items.map((p,i)=>({'@type':'ListItem',position:i+1,name:`${p.brand} ${p.name}`})) };
}
function navFallback() {
  return '<a class="nav-link" href="/#rankings">Product guides</a> <a class="nav-link" href="/quiz.html">Find my match</a> <a class="nav-link" href="/blog/">Blog</a>';
}
function renderCategory(template, key, cat, products, link) {
  const items = products.filter(p => p.cat === key), n=items.length, faq=cat.faqs || [];
  const cards = items.map(p=>`<article class="rank-card">${tile(p)}<div class="p-body"><div class="brand">${esc(p.brand)}</div><h3>${esc(p.name)}</h3><div class="p-meta"><span>${esc(p.size)}</span></div><div class="tags">${tags(p.tags)}</div><div class="proscons"><div><span class="proscons-label">Why consider it</span><ul class="pros">${list(p.pros)}</ul></div><div><span class="proscons-label">Keep in mind</span><ul class="cons">${list(p.cons)}</ul></div></div></div><div class="buy-block">${buy(p, link)}</div></article>`).join('\n');
  const table = `<table class="cmp"><thead><tr><th scope="col">Product</th><th scope="col">Pack or size</th><th scope="col">What to check</th></tr></thead><tbody>${items.map(p=>`<tr><th scope="row">${esc(p.brand)} ${esc(p.name)}</th><td>${esc(p.size)}</td><td>${esc(p.cons?.[0])}</td></tr>`).join('')}</tbody></table>`;
  const data={'@context':'https://schema.org','@graph':[groupHeading(cat.h1,items),{'@type':'FAQPage',mainEntity:faq.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}]};
  return fill(template,{HEAD:pageHead(cat.h1+' — Decode K-Beauty', guides[key][2],`/${key}/`,`/images/${items[0].id}.jpg`),NAV:navFallback(),NAME:esc(cat.name),TITLE:esc(cat.h1),INTRO:esc(cat.answerBlock),COUNT:`${n} products`,CARDS:cards,CRITERIA:list(cat.criteria),COMPARISON:table,GUIDE_LINK:articleLink(key),FAQ:faq.map(f=>`<details class="faq-item"><summary>${esc(f.q)}<i data-lucide="chevron-down" aria-hidden="true"></i></summary><p>${esc(f.a)}</p></details>`).join('\n'),JSON:scriptJSON(data),KEY:scriptJSON(key)});
}
function renderSkin(template, key, skin, categories, products, link) {
  const items=skin.categories.map(k=>products.find(p=>p.cat===k && skin.match.some(s=>(p.skinTypes||[]).includes(s)))).filter(Boolean);
  const cards=items.map(p=>`<article class="rec-card">${tile(p,true)}<div class="rec-body"><p class="rec-category"><a href="/${esc(p.cat)}/">${esc(categories[p.cat].name)}</a></p><div class="brand">${esc(p.brand)}</div><h3>${esc(p.name)}</h3><p class="rec-reason">${esc(p.pros?.[0])}</p><p class="rec-reason"><b>Profile tag:</b> ${esc((p.skinTypes || []).filter(s => skin.match.includes(s)).map(s => skinWords[s] || s).join(", "))}.</p><p class="rec-reason"><b>Keep in mind:</b> ${esc(p.cons?.[0])}</p><div class="tags">${tags((p.tags||[]).slice(0,2))}</div><div class="rec-footer">${buy(p, link)}</div></div></article>`).join('\n');
  return fill(template,{HEAD:pageHead(skin.h1+' — Decode K-Beauty',skin.description,`/${skin.path}/`,`/images/${items[0].id}.jpg`),NAV:navFallback(),NAME:esc(skin.navName),TITLE:esc(skin.h1),INTRO:esc(skin.description),COUNT:`${items.length} products`,PRINCIPLES:skin.principles.map(s=>`<div><i data-lucide="check" aria-hidden="true"></i><span>${esc(s)}</span></div>`).join(''),CARDS:cards,JSON:scriptJSON({'@context':'https://schema.org',...groupHeading(skin.h1,items)}),KEY:scriptJSON(key)});
}
module.exports = {renderCategory, renderSkin, pageHead, ORIGIN};
