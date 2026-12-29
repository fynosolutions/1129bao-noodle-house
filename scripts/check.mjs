import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
const site=JSON.parse(await fs.readFile('data/site.json','utf8'));
const menu=JSON.parse(await fs.readFile('data/menu.json','utf8'));
const marquee=JSON.parse(await fs.readFile('data/marquee.json','utf8'));
assert.equal(marquee.length,6);
const menuIds=new Set(menu.categories.flatMap(c=>c.items.map(i=>i.id)));
for(const item of marquee){assert(menuIds.has(item.menuItemId));assert((await fs.stat(path.join('public',item.src))).size>1000);}
const routes=['/','/menu/','/gallery/','/contact-us/'];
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
// Combo membership, labels and assets follow the user's menu data.
const comboCategories=JSON.parse(await fs.readFile('data/home-combos.json','utf8'));
assert.deepEqual(comboCategories.flatMap(c=>c.choiceGroups.map(g=>g.options.length)),[8,3,12,11]);
assert.equal((home.match(/class="combo-wheel"/g)||[]).length,4);
const comboOptions=comboCategories.flatMap(c=>c.choiceGroups.flatMap(g=>g.options));
assert.equal(new Set(comboOptions.map(o=>o.id)).size,34);
for(const option of comboOptions){
  assert(decode(home).includes(option.displayLanguage==='zh'?option.nameZh:option.name));
  assert((await fs.stat(path.join('dist',option.image))).size>1000);
}
assert(comboOptions.filter(o=>o.sourceItemId>=2366 && o.sourceItemId<=2372).every(o=>o.displayLanguage==='en'));
const galleryHtml=pages.get('/gallery/');
assert(!home.includes('id="gallery"'),'Gallery has its own page');
assert(galleryHtml.includes('id="gallery"'));
assert.equal((galleryHtml.match(/id="gallery-video-/g)||[]).length,5);
assert.equal((galleryHtml.match(/class="gallery-tile gallery-photo(?: gallery-featured)?"/g)||[]).length,4);
for(const html of pages.values())assert(html.includes('href="/gallery/"')&&!html.includes('href="/#gallery"'));

assert(!home.includes('class="feature-section"'),'Good things section moved to Gallery');
assert.equal((galleryHtml.match(/class="feature-card card-/g)||[]).length,3);
assert(!home.includes('Our kitchen'));
for(const key of ['bao','dumplings','noodles']){
  const assetKey=key==='dumplings'?'dumplings-20261202':key==='noodles'?'noodles-20261205':key;
  assert(galleryHtml.includes(`data-src="/assets/features/${assetKey}.mp4"`));
  for(const extension of ['mp4','jpg'])assert((await fs.stat(`dist/assets/features/${assetKey}.${extension}`)).size>1000);
}
assert(home.includes('id="hero-video"')&&home.includes('playsinline')&&home.includes('muted loop'));
assert(home.includes('/assets/hero-food-mobile.mp4')&&home.includes('/assets/hero-poster-mobile.jpg'));
for(const file of ['hero-food.mp4','hero-food-mobile.mp4','hero-poster.jpg','hero-poster-mobile.jpg'])assert((await fs.stat(`dist/assets/${file}`)).size>1000);
assert(!/<video[^>]*\ssrc=/.test(home),'Video source is assigned only when motion is allowed or explicitly played');
assert.equal(menu.categories.length,10);
assert.equal((renderedMenu.match(/class="menu-item"/g)||[]).length,68);
assert(!renderedMenu.includes('$24.90')&&!renderedMenu.includes('$18.20'),'Former prices must not be published');
const variants=menu.categories.flatMap(c=>c.items.flatMap(i=>i.variants));
assert.equal(variants.length,78);
for(const category of menu.categories)for(const item of category.items){
  for(const variant of item.variants){assert(Number.isFinite(variant.price));assert(variant.price>0);assert(Number.isInteger(item.sourceItemId));}
}
assert.equal(comboCategories[0].items[0].variants[0].price,19.95);
assert.equal(comboCategories[1].items[0].variants[0].price,14.95);
const expectedHours=[
  ['Monday','22:00','10:00 PM'],['Tuesday','22:00','10:00 PM'],
  ['Wednesday','22:00','10:00 PM'],['Thursday','22:00','10:00 PM'],
  ['Friday','23:00','11:00 PM'],['Saturday','23:00','11:00 PM'],
  ['Sunday','22:00','10:00 PM']
];
assert.deepEqual(site.hours,expectedHours.map(([day,close])=>({day,open:'11:00',close})));
for(const route of ['/']){
  const html=pages.get(route);
  for(const [day,,close] of expectedHours)assert(html.includes(`<dt>${day}</dt><dd>11:00 AM – ${close}</dd>`));
}
for(const html of pages.values()){
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(schema.address.streetAddress,'110 Bowery');
  assert.equal(schema.address.addressLocality,'New York');
  assert.equal(schema.address.addressRegion,'NY');
  assert.equal(schema.address.postalCode,'10013');
  assert.deepEqual(schema.openingHoursSpecification.map(({dayOfWeek,opens,closes})=>[dayOfWeek,opens,closes]),expectedHours.map(([day,close])=>[day,'11:00',close]));
}
console.log('PASS: 4 pages, Gallery page with 5 videos + 4 photos, all internal anchors, consistent ordering/telephone links, 10 categories, 68 items, 78 current prices, and opening hours.');

// Search metadata and media budgets must survive future builds.
const descriptions=new Set();
for(const [route,html] of pages){
 assert(html.includes(`rel="canonical" href="${site.url}${route}"`));
 descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)[1]);
 assert(html.includes(`${site.url}/assets/brand/share-preview.jpg`));
 const footer=html.match(/<footer class="site-footer">([\s\S]*?)<\/footer>/)[1];
 assert(!/DoorDash|Uber Eats|Guest review excerpt/.test(footer));
 assert(!html.includes('Guest review excerpt from our original website'));
}
assert.equal(descriptions.size,routes.length);
assert((await fs.readFile('dist/robots.txt','utf8')).includes(`${site.url}/sitemap.xml`));
const sitemap=await fs.readFile('dist/sitemap.xml','utf8');
for(const route of routes)assert(sitemap.includes(`<loc>${site.url}${route}</loc>`));
assert((await fs.stat('dist/assets/brand/share-preview.jpg')).size>1000);
async function checkVideoBudget(dir){
 for(const entry of await fs.readdir(dir,{withFileTypes:true})){
  const file=path.join(dir,entry.name);
  if(entry.isDirectory())await checkVideoBudget(file);
  else if(entry.name.endsWith('.mp4'))assert((await fs.stat(file)).size<=3000000,`${file}: exceeds 3 MB video budget`);
 }
}
await checkVideoBudget('dist/assets');
console.log('PASS: unique page descriptions, canonical/share metadata, sitemap, robots, simplified footer and every video <= 3 MB.');

const contactPage=pages.get('/contact-us/');
assert(!contactPage.includes('<iframe')&&!contactPage.includes('<dl class="hours">'),'Contact links to homepage location details');
assert(contactPage.includes('href="/#visit"')&&home.includes('id="visit"')&&home.includes('<iframe'),'Homepage owns hours and map');
assert(contactPage.includes('action="/api/contact/" method="POST"')&&!contactPage.includes('formsubmit.co'),'Contact form must submit to our own contact hub, also without JavaScript');
{const js=await fs.readFile('src/site.js','utf8');const vj=JSON.parse(await fs.readFile('vercel.json','utf8'));assert(js.includes("post('/api/contact/')")&&js.includes('feast-contact.fynosolutions.xyz/submit/baonoodle'),'Contact form JS posts to the Fyno contact hub');assert(vj.rewrites?.some(r=>r.source==='/api/contact/'&&r.destination.endsWith('/submit/baonoodle')),'Same-site contact proxy');}
assert(!contactPage.includes('<fieldset disabled>')&&!contactPage.includes('onsubmit="event.preventDefault()"'),'Contact form must accept submissions');
for(const field of ['email','name','message','_honey','_subject'])assert(contactPage.includes(`name="${field}"`),`Contact form missing ${field}`);
assert(!contactPage.includes('Category to be confirmed')&&!contactPage.includes('Local preview'),'Contact page must not include draft content');

// Compare every displayed item and variant with the captured MealKeyway menu.
const source=JSON.parse(await fs.readFile('data/mealkeyway-menu.json','utf8'));
const liveCategories=source.menuCategories.filter(c=>c.saleItems.some(i=>!i.hiddenItem&&!i.disabled));
assert.deepEqual(menu.categories.map(c=>c.sourceCategoryId),liveCategories.map(c=>c.id));
for(const category of menu.categories){
 const live=liveCategories.find(c=>c.id===category.sourceCategoryId).saleItems.filter(i=>!i.hiddenItem&&!i.disabled);
 assert.deepEqual(category.items.map(i=>i.sourceItemId),live.map(i=>i.id));
 for(const item of category.items){
  const expected=live.find(i=>i.id===item.sourceItemId);
  assert.equal(item.name,expected.name.en);
  assert.deepEqual(item.variants.map(v=>[v.label,v.price]),expected.detailPrice?expected.detailPrice.prices.map(p=>[p.size.en,p.price]):[['',expected.price??expected.basePrice]]);
 }
}
for(const combo of comboCategories){
 const expected=source.menuCategories.flatMap(c=>c.saleItems).find(i=>i.id===combo.items[0].sourceItemId);
 for(const group of combo.choiceGroups)assert.deepEqual(group.options.map(o=>o.sourceItemId),expected.comboSections.find(s=>s.id===group.sourceSectionId).comboSectionSaleItems.map(i=>i.saleItemId));
}
assert(!home.includes('/assets/picks/dessert.webp'));
assert(!renderedMenu.includes('Mango Pomelo Sago'));
assert(home.includes('Explore appetizers')&&home.includes('href="/menu/#side-order"'));
console.log('PASS: MealKeyway category/item/price and combo membership parity; discontinued dessert removed.');
