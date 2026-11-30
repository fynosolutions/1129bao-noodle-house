import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
const site=JSON.parse(await fs.readFile('data/site.json','utf8'));
const menu=JSON.parse(await fs.readFile('data/menu.json','utf8'));
const marquee=JSON.parse(await fs.readFile('data/marquee.json','utf8'));
assert.equal(marquee.length,7);
const menuIds=new Set(menu.categories.flatMap(c=>c.items.map(i=>i.id)));
for(const item of marquee){assert(menuIds.has(item.menuItemId));assert((await fs.stat(path.join('public',item.src))).size>1000);}
const routes=['/','/menu/','/contact-us/'];
const pages=new Map();
for(const route of routes)pages.set(route,await fs.readFile(path.join('dist',route,'index.html'),'utf8'));
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"');
for(const [route,html] of pages){
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`${route}: one main heading`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,`${route}: duplicate IDs`);
  assert(!html.includes('Powered by Menusifu'));
  for(const match of html.matchAll(/\bhref="([^"]+)"/g)){
    const href=decode(match[1]);
    if(href.startsWith('http')||href.startsWith('tel:'))continue;
    const url=new URL(href,`https://local.test${route}`);
    if(url.pathname.startsWith('/assets/')){await fs.access(path.join('dist',url.pathname));continue;}
    assert(pages.has(url.pathname),`${route}: missing internal route ${href}`);
    if(url.hash)assert(pages.get(url.pathname).includes(`id="${url.hash.slice(1)}"`),`${route}: missing anchor ${href}`);
  }
  const orders=[...html.matchAll(/data-order href="([^"]+)"/g)].map(m=>decode(m[1]));
  assert(orders.length>0);assert(orders.every(h=>h===site.orderUrl),`${route}: order URL mismatch`);
  assert(html.includes('tel:+16468562496'));
}
const renderedMenu=pages.get('/menu/');
const home=pages.get('/');
const redirect=await fs.readFile('dist/gallery/index.html','utf8');
assert(redirect.includes('url=/#gallery')&&!redirect.includes('<video'),'Legacy Gallery must redirect, not render a separate gallery');
assert(home.includes('id="gallery"'),'Gallery belongs on the homepage');
assert.equal((home.match(/id="gallery-video-/g)||[]).length,5);
assert.equal((home.match(/class="gallery-tile gallery-photo"/g)||[]).length,4);
for(const html of pages.values())assert(html.includes('href="/#gallery"')&&!html.includes('href="/gallery/"'));

assert.equal((home.match(/class="feature-card card-/g)||[]).length,3);
assert(!home.includes('Our kitchen'));
for(const key of ['bao','dumplings','noodles']){
  assert(home.includes(`data-src="/assets/features/${key}.mp4"`));
  for(const extension of ['mp4','jpg'])assert((await fs.stat(`dist/assets/features/${key}.${extension}`)).size>1000);
}
assert(home.includes('id="hero-video"')&&home.includes('playsinline')&&home.includes('muted loop'));
assert(home.includes('/assets/hero-food-mobile.mp4')&&home.includes('/assets/hero-poster-mobile.jpg'));
for(const file of ['hero-food.mp4','hero-food-mobile.mp4','hero-poster.jpg','hero-poster-mobile.jpg'])assert((await fs.stat(`dist/assets/${file}`)).size>1000);
assert(!/<video[^>]*\ssrc=/.test(home),'Video source is assigned only when motion is allowed or explicitly played');
assert.equal(menu.categories.length,11);
assert.equal((renderedMenu.match(/class="menu-item"/g)||[]).length,58);
assert(!renderedMenu.includes('$24.90')&&!renderedMenu.includes('$18.20'),'Former prices must not be published');
const variants=menu.categories.flatMap(c=>c.items.flatMap(i=>i.variants));
assert.equal(variants.length,63);
for(const category of menu.categories)for(const item of category.items){
  for(const variant of item.variants){assert(Number.isFinite(variant.price));assert(variant.price>0);assert(variant.sourceRows.length>0);}
}
assert.equal(menu.categories.find(c=>c.slug==='noodle-combo').items[0].variants[0].price,19.95);
assert.equal(menu.categories.find(c=>c.slug==='appetizer-combo').items[0].variants[0].price,14.95);
assert.equal(site.hours.find(h=>h.day==='Wednesday').open,null);
assert.equal(site.hours.find(h=>h.day==='Friday').close,'22:00');
assert.equal(site.hours.find(h=>h.day==='Saturday').close,'22:00');
for(const route of ['/','/contact-us/']){
  const html=pages.get(route);assert(html.includes('<dt>Wednesday</dt><dd>Closed</dd>'));
  assert(html.includes('<dt>Friday</dt><dd>10:30 AM – 10:00 PM</dd>'));
}
console.log('PASS: 3 pages, Gallery redirect, 5 homepage videos + 4 photos, all internal anchors, consistent ordering/telephone links, 11 categories, 58 items, 63 current prices, and opening hours.');
