import fs from 'node:fs/promises';
import path from 'node:path';
const site = JSON.parse(await fs.readFile('data/site.json','utf8'));
const assets = JSON.parse(await fs.readFile('data/assets.json','utf8'));
const menu = JSON.parse(await fs.readFile('data/menu.json','utf8'));
const categories = menu.categories;
const marquee = JSON.parse(await fs.readFile('data/marquee.json','utf8'));
const hero = assets.hero;
const menuSpotlights = JSON.parse(await fs.readFile('data/menu-spotlights.json','utf8'));
const galleryClips = JSON.parse(await fs.readFile('data/gallery.json','utf8'));
const galleryPhotos = JSON.parse(await fs.readFile('data/gallery-photos.json','utf8'));
const gallerySections = JSON.parse(await fs.readFile('data/gallery-sections.json','utf8'));
const pickImages = JSON.parse(await fs.readFile('data/picks.json','utf8'));
function pickMedia(key){
  const image=pickImages[key];
  return `<div class="media"><img src="${esc(image.src)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"></div>`;
}
const esc = (v='') => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const money = p => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(p);
const imageIcon = '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="7" y="9" width="34" height="30" rx="3"/><circle cx="17" cy="19" r="3"/><path d="m9 35 11-10 7 6 6-5 7 8"/></svg>';
const brand = () => assets.logo.src ? `<img class="brand-logo" src="${esc(assets.logo.src)}" alt="Bao Noodle House 包之面" width="2109" height="257">` : '<span class="brand-placeholder"><strong>BAO<span>包之面</span></strong><small>NOODLE HOUSE</small></span>';
function media(key, cls='', caption='Photo placeholder') {
  const item = assets[key];
  return `<div class="media ${cls}" data-asset="${key}">${item.src ? `<img src="${esc(item.src)}" alt="${esc(item.alt)}" ${key==='hero'?'fetchpriority="high"':'loading="lazy"'} width="${item.width||1000}" height="${item.height||800}">` : `<div class="placeholder" role="img" aria-label="${esc(item.alt)} — image placeholder"><span class="placeholder-mark">${imageIcon}<span>${caption}</span></span><span class="placeholder-caption">${esc(item.alt)}</span></div>`}</div>`;
}
const order = (_label='Order Pickup',cls='') => `<span class="order-actions ${cls==='header-order'?'header-order':''}"><a class="button ${cls==='header-order'?'':cls}" data-order href="${esc(site.orderUrl)}" target="_blank" rel="noopener noreferrer">Order Pickup<span class="sr-only"> (opens in a new tab)</span></a><a class="button delivery-button ${['light','glass'].includes(cls)?'glass':'outline'}" href="#delivery-options" data-delivery aria-haspopup="dialog" aria-controls="delivery-dialog">Order Delivery</a></span>`;
const externalLink = (name,url) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;
const deliveryLinks = () => site.delivery.map(p=>externalLink(p.name,p.url)).join('');

const directions = (cls='') => `<a class="button ${cls}" href="${site.mapsUrl}" target="_blank" rel="noopener noreferrer">Get directions<span class="sr-only"> (opens in a new tab)</span></a>`;
const nav = [['/','Home'],['/menu/','Menu'],['/#gallery','Gallery'],['/contact-us/','Contact']];
function header(current) {
  return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header ${current==='/'?'over-hero':''}"><a class="brand" href="/" aria-label="Bao Noodle House home">${brand()}</a><nav class="desktop-nav" aria-label="Main navigation">${nav.map(([url,label])=>`<a href="${url}" ${current===url?'aria-current="page"':''}>${label}</a>`).join('')}</nav>${order('Order online','header-order')}<button class="menu-toggle" aria-expanded="false" aria-controls="mobile-navigation" aria-label="Open navigation"><span></span><span></span></button></header><nav id="mobile-navigation" class="mobile-nav" aria-label="Mobile navigation" hidden>${nav.map(([url,label])=>`<a href="${url}" ${current===url?'aria-current="page"':''}>${label}</a>`).join('')}${order()}</nav>`;
}
function hours() {
  const format = time => {if (!time) return 'Closed'; const [h,m]=time.split(':').map(Number);return `${h%12||12}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;};
  return `<dl class="hours">${site.hours.map(h=>`<div><dt>${h.day}</dt><dd>${h.open?`${format(h.open)} – ${format(h.close)}`:'Closed'}</dd></div>`).join('')}</dl>`;
}
function contact(compact=false) {
  if(compact)return `<section class="contact-section home-contact section" aria-labelledby="contact-heading"><div class="contact-intro"><h2 id="contact-heading">Come on<br>over.</h2><div class="visit-detail"><h3>Address</h3><a class="address" href="${site.mapsUrl}" target="_blank" rel="noopener noreferrer">110 Bowery, New York, NY 10013<span class="sr-only"> (opens in a new tab)</span></a></div><div class="visit-detail"><h3>Opening hours · New York time</h3>${hours()}</div><div class="visit-detail"><h3>Phone</h3><a class="phone" href="${site.telephone}">${site.phone}</a></div><div class="button-row">${directions()}${order()}</div></div><div class="map-slot map-live"><iframe src="${esc(site.mapsEmbedUrl)}" title="Google Maps: Bao Noodle House, 110 Bowery, New York" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><a class="map-caption" href="${site.mapsUrl}" target="_blank" rel="noopener noreferrer">Open in Google Maps <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg><span class="sr-only"> (opens in a new tab)</span></a></div></section>`;
  return `<section class="contact-section section ${compact?'compact':''}" aria-labelledby="contact-heading"><div class="contact-details"><div class="contact-intro"><p class="eyebrow">Find us in New York</p><h2 id="contact-heading">Come on<br>over.</h2><a class="address" href="${site.mapsUrl}" target="_blank" rel="noopener noreferrer">110 Bowery<br>New York, NY 10013</a><a class="phone" href="${site.telephone}">${site.phone}</a><div class="button-row">${directions()}${order('Order online','outline')}</div></div><div class="opening"><h3>Opening hours</h3><p class="hours-note">New York local time</p>${hours()}</div></div><div class="map-slot map-live"><iframe src="${esc(site.mapsEmbedUrl)}" title="Google Maps: Bao Noodle House, 110 Bowery, New York" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><a class="map-caption" href="${site.mapsUrl}" target="_blank" rel="noopener noreferrer">110 Bowery, New York <span>Open Google Maps<span class="sr-only"> (opens in a new tab)</span></span></a></div></section>`;
}
function footer() {
  return `<footer class="site-footer"><div class="footer-layout"><div class="footer-identity"><a class="brand footer-brand" href="/" aria-label="Bao Noodle House home">${brand()}</a><div class="footer-location"><h2>Find your Bao</h2><address>${externalLink('110 Bowery, New York, NY 10013',site.mapsUrl)}<a href="${site.telephone}">${site.phone}</a></address></div></div><nav class="footer-jump-links" aria-label="Footer navigation"><div>${nav.map(([url,label])=>`<a href="${url}">${label==='Contact'?'Location & hours':label}<span aria-hidden="true">↗</span></a>`).join('')}${externalLink('Google Maps',site.mapsUrl)}</div><div id="delivery-options">${externalLink('Order Pickup',site.orderUrl)}<a href="#delivery-options" data-delivery aria-haspopup="dialog" aria-controls="delivery-dialog">Order Delivery<span aria-hidden="true">↗</span></a>${deliveryLinks()}${externalLink('Instagram',site.instagram)}${externalLink('Facebook',site.facebook)}</div></nav></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Bao Noodle House</span><span>包之面 · New York</span><a href="#main">Back to top</a></div></footer><div class="mobile-order" role="region" aria-label="Quick ordering">${order()}</div><dialog id="delivery-dialog" aria-labelledby="delivery-heading"><button class="dialog-close" aria-label="Close delivery options" autofocus>×</button><p class="eyebrow">Bao, delivered.</p><h2 id="delivery-heading">Choose your<br>delivery platform.</h2><div class="delivery-platforms">${deliveryLinks()}</div></dialog>`;
}

const features = [
  ['bao','Bao buns','包','Pan-fried buns, cheese buns and steamed buns. Explore our bao selection.','dumplings-buns'],
  ['dumplings','Dumplings','饺','From soup dumplings to pan-fried shrimp dumplings, discover a plate to share.','steamed-or-pan-fried-dumpling'],
  ['noodles','Noodles','面','From Noodles with Peanut Sauce to a comforting bowl of noodle soup.','noodle-soup']
];
function featureMedia(key){
  return `<span class="media feature-media"><img src="/assets/features/${key}.jpg" alt="" width="720" height="1280" loading="lazy"><video id="feature-video-${key}" data-src="/assets/features/${key}.mp4" width="720" height="1280" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video></span>`;
}
// Find category slugs from the authoritative data rather than duplicating spelling.
const categoryFor = (term) => categories.find(c=>c.title.toLowerCase().includes(term.toLowerCase()));
const categoryUrl = term => `/menu/#${categoryFor(term)?.slug || categories[0].slug}`;

function heroMedia(){
  return `<div class="media hero-media"><picture class="hero-poster"><source media="(max-width:767px)" srcset="${esc(hero.mobilePoster)}"><img src="${esc(hero.poster)}" alt="Noodles and broth at Bao Noodle House" width="1280" height="720" fetchpriority="high"></picture><video id="hero-video" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-desktop-src="${esc(hero.video)}" data-mobile-src="${esc(hero.mobileVideo)}"></video></div><div class="hero-shade" aria-hidden="true"></div><button id="video-toggle" class="video-toggle" aria-controls="hero-video" aria-label="Play background video" hidden>Play video</button><span id="video-status" class="sr-only" role="status"></span>`;
}

function home() {
  const stripGroup = duplicate => `<div class="marquee-group" ${duplicate?'aria-hidden="true"':''}>${marquee.map(item=>`<a class="food-tile" draggable="false" ${duplicate?'tabindex="-1"':''} href="/menu/#${esc(item.menuItemId)}"><div class="media"><img src="${esc(item.src)}" alt="${esc(item.alt)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async"></div><span>${esc(item.title)}</span></a>`).join('')}</div>`;
  const picks=[['bao','Dumplings & buns','A little crisp. A little comfort.','dumplings & buns'],['noodles','Noodle soup','Find your next favorite bowl.','noodle soup'],['skewers','Skewers','Something delicious to share.','skewers'],['dessert','Dessert','Save a little room.','dessert'],['drinks','Drinks','A refreshing finish.','drinks']];
  return `<section class="hero" aria-labelledby="hero-heading">${heroMedia()}<div class="hero-content"><p class="hero-location">Bao Noodle House <span>110 Bowery, New York</span></p><h1 id="hero-heading" aria-label="FRESH BAO. FLAVORFUL NOODLES.">${['FRESH BAO.','FLAVORFUL','NOODLES.'].map(line=>`<span class="hero-line" aria-hidden="true">${[...line].map(letter=>`<span class="hero-letter">${letter===' '?'&nbsp;':letter}</span>`).join('')}</span>`).join('')}</h1><p>Come, taste, and enjoy.</p><div class="button-row">${order('Order online','light')}<a class="button glass" href="/menu/">Explore the menu</a></div></div><a class="hero-scroll" href="#our-story">Made for your appetite <span>Scroll to explore</span></a><span class="hero-side" aria-hidden="true">包 · 面 · 饺</span></section>
  <section id="our-story" class="story section"><p class="eyebrow">Welcome to Bao Noodle House</p><h2>Your bao.<br>Your noodles.<br><span>Your happy place.</span></h2><div class="story-copy"><p>${site.about}</p><a class="text-link" href="/menu/">Find your favorite</a></div></section>
  <section class="food-strip" aria-label="Explore our dishes"><div class="strip-control"><span>Bao, noodles & everything in between</span></div><div class="marquee-window"><div class="marquee-track">${stripGroup(false)}${stripGroup(true)}</div></div></section>
  <section class="feature-section" aria-labelledby="feature-heading"><div class="feature-inner"><div class="section-heading"><h2 id="feature-heading">Good things<br>come together.</h2><div class="feature-tools"><p>Tap a card. Get to know us.</p></div></div><div class="feature-cards">${features.map(([key,title,zh,copy],i)=>`<button class="feature-card card-${i}" aria-expanded="false" aria-label="${title}: show details"><span class="card-inner"><span class="card-front">${featureMedia(key)}<span class="card-symbol" aria-hidden="true">${zh}</span><span class="card-title">${title}<span class="card-action" aria-hidden="true">+</span></span></span><span class="card-back" aria-hidden="true"><span class="card-symbol" aria-hidden="true">${zh}</span><span><strong>${title}</strong><span class="card-description">${copy}</span></span><span class="card-close">Tap to close <span aria-hidden="true">−</span></span></span></span></button>`).join('')}</div></div></section>
  <section class="reviews section" aria-labelledby="reviews-heading"><p class="eyebrow" id="reviews-heading">Kind words from our guests</p><span class="quote-mark" aria-hidden="true">“</span><div class="review-slides" aria-live="off">${site.reviews.map((r,i)=>`<blockquote class="review ${i===0?'active':''}" ${i?'hidden':''}><p>“${r}”</p><footer>Guest review excerpt from our original website</footer></blockquote>`).join('')}</div><div class="review-controls"><button class="round-button" id="review-prev" aria-label="Previous review">‹</button><span id="review-count">1 / ${site.reviews.length}</span><button class="round-button" id="review-next" aria-label="Next review">›</button><button class="plain-button" id="review-pause" aria-pressed="false">Pause</button></div></section>
  <section class="picks-section" aria-labelledby="picks-heading"><div class="picks-inner"><div class="picks-heading"><div><p class="eyebrow">Find your next favorite</p><h2 id="picks-heading">Follow your<br>appetite.</h2></div><a class="button outline" href="/menu/">See the full menu</a></div><div class="picks-viewport"><div class="picks-track">${picks.map(([key,title,copy,term],i)=>`<a class="pick-card pick-${i}" href="${categoryUrl(term)}">${pickMedia(key)}<div><span class="eyebrow">On the menu</span><h3>${title}</h3><p>${copy}</p><span class="text-link">Explore ${title.toLowerCase()}</span></div></a>`).join('')}</div></div></div></section>
  <section class="visit" aria-labelledby="visit-heading">${media('visit','visit-media')}<div class="visit-content"><p class="eyebrow">Your table is on Bowery</p><h2 id="visit-heading">SEE YOU<br>AT BAO.</h2><div class="visit-bottom"><p>110 Bowery, New York.<br>Bao buns, noodles, and a warm welcome.</p><div class="button-row">${directions('light')}${order('Order online','glass')}</div></div></div></section>${gallery()}${contact(true)}`;
}
function prices(item) {return `<div class="prices">${item.variants.map(v=>`<span>${v.label?`<small>${esc(v.label)}</small>`:''}<strong>${money(v.price)}</strong></span>`).join('')}</div>`;}
function menuRecommendations(){
  const items=categories.flatMap(c=>c.items);
  return `<section class="menu-recommendations" id="menu-recommendations" aria-labelledby="recommendations-heading"><div class="category-heading"><h2 id="recommendations-heading">Recommended dishes</h2><span class="recommendations-count">Nine to explore</span></div><div class="menu-spotlights">${menuSpotlights.map(image=>{const item=items.find(x=>x.id===image.itemId);return `<a href="#${item.id}" class="spotlight"><div class="media"><img src="${esc(image.src)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"></div><div class="spotlight-caption"><h3>${esc(item.name)}</h3>${prices(item)}</div></a>`;}).join('')}</div></section>`;
}
function menuPage() {
  return `<section class="page-intro section"><p class="eyebrow">Bao Noodle House</p><h1>Find your<br>favorite.</h1><div class="intro-bottom"><p>Bao buns, dumplings, noodles and more.<br>Explore our menu, then order online.</p>${order()}</div></section><div class="menu-layout section"><aside class="category-sidebar" aria-label="Menu directory"><nav aria-label="Menu categories"><span class="directory-label">Explore the menu</span><a href="#menu-recommendations" aria-current="location">Recommended dishes</a>${categories.map((c,i)=>`<a href="#${c.slug}" ${i===0?'aria-current="location"':''}>${esc(c.title)}</a>`).join('')}</nav></aside><div class="menu-content">${menuRecommendations()}${categories.map((c,i)=>`<section class="menu-category" id="${c.slug}" aria-labelledby="heading-${c.slug}"><div class="category-heading"><span class="category-index">${String(i+1).padStart(2,'0')}</span><h2 id="heading-${c.slug}">${esc(c.title)}</h2><span class="category-zh" lang="zh">${esc(c.titleZh||'')}</span></div>${c.notes?.length?`<div class="category-notes">${c.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div>`:''}<div class="menu-items">${c.items.map(item=>`<article class="menu-item" id="${item.id}"><div><h3>${esc(item.name)}</h3>${item.description?`<p>${esc(item.description)}</p>`:''}</div>${prices(item)}</article>`).join('')}</div></section>`).join('')}<aside class="menu-note" aria-label="Ordering information"><h3>Ready to order?</h3><p>Choose your dishes on our online ordering page. For menu questions, call <a href="${site.telephone}">${site.phone}</a>.</p>${order()}</aside></div></div>${cta()}`;
}
function cta(){return `<section class="cta section"><div><p class="eyebrow">Bao Noodle House · 110 Bowery</p><h2>Hungry?<br>We thought so.</h2></div><div class="button-row">${order('Order online','light')}<a class="button glass" href="${site.telephone}">Call us</a></div></section>`;}
function gallery(){
  const clips=galleryClips.slice(0,5);
  const tiles=clips.flatMap((clip,i)=>{
    const video=`<figure class="gallery-tile${i===0?' gallery-featured':''}"><video id="gallery-video-${clip.key}" data-src="/assets/gallery/${clip.key}.mp4" poster="/assets/gallery/${clip.key}.jpg" width="720" height="1280" muted loop playsinline disablepictureinpicture preload="none" aria-label="${esc(clip.title)} video"></video><span class="gallery-status sr-only" role="status"></span></figure>`;
    const image=galleryPhotos[i];
    const photo=image?`<figure class="gallery-tile gallery-photo"><img src="${esc(image.src)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" style="object-position:${esc(image.position)}" loading="lazy" decoding="async"></figure>`:'';
    return i<clips.length-1?[video,photo]:[video];
  });
  const chapters=gallerySections.map((chapter,index)=>{
    const media=chapter.media.map((item,i)=>{
      const framing=`width="${item.width}" height="${item.height}" style="object-position:${esc(item.position||'50% 50%')}"`;
      let content;
      if(item.type==='video'){
        content=`<video id="chapter-video-${chapter.id}-${i}" data-src="${esc(item.src)}" poster="${esc(item.poster)}" ${framing} muted loop playsinline disablepictureinpicture preload="none" aria-label="${esc(item.alt)}"></video><span class="gallery-status sr-only" role="status"></span>`;
      }else if(item.src){
        content=`<img src="${esc(item.src)}" alt="${esc(item.alt)}" ${framing} loading="lazy" decoding="async">`;
      }else{
        content=`<div class="gallery-photo-placeholder" role="img" aria-label="${esc(item.alt)} — photo coming soon">${imageIcon}<span>Photo coming soon</span></div>`;
      }
      return `<figure class="gallery-chapter-media${i===0?' gallery-chapter-major':''}">${content}</figure>`;
    }).join('');
    return `<section id="${chapter.id}" class="gallery-chapter${index%2?' gallery-chapter-reverse':''}" aria-labelledby="${chapter.id}-heading"><div class="gallery-chapter-heading"><h3 id="${chapter.id}-heading">${esc(chapter.title)}</h3><p>${esc(chapter.description)}</p></div><div class="gallery-chapter-grid">${media}</div></section>`;
  }).join('');
  return `<section id="gallery" class="home-gallery section" aria-labelledby="gallery-heading"><h2 id="gallery-heading">Gallery.</h2><nav class="gallery-category-nav" aria-label="Gallery categories"><a href="#gallery-moments">All Moments</a>${gallerySections.map(chapter=>`<a href="#${chapter.id}">${esc(chapter.title)}</a>`).join('')}</nav><section id="gallery-moments" class="gallery-moments" aria-labelledby="gallery-moments-heading"><h3 id="gallery-moments-heading">A table worth <em>gathering around</em></h3><div class="gallery-wall">${tiles.join('')}</div></section>${chapters}</section>`;
}
function contactPage(){return `<section class="page-intro contact-page-intro section"><p class="eyebrow">Bao Noodle House · New York</p><h1>Meet us<br>on Bowery.</h1><div class="intro-bottom"><p>Bao buns and flavorful noodles.<br>We look forward to welcoming you.</p></div></section>${contact()}<section class="contact-store section">${media('store')}<div><h2>A little Bao.<br>A lot to love.</h2><p>${site.about}</p><a class="button outline" href="/menu/">Explore the menu</a></div></section>`;}
const pages=[['/','Bao Noodle House | Bao Buns & Noodles in New York',home],['/menu/','Menu | Bao Noodle House',menuPage],['/contact-us/','Hours & Location | Bao Noodle House',contactPage]];
const schema={'@context':'https://schema.org','@type':'Restaurant',name:site.name,telephone:'+16468562496',address:{'@type':'PostalAddress',streetAddress:'110 Bowery',addressLocality:'New York',addressRegion:'NY',postalCode:'10013',addressCountry:'US'},servesCuisine:'Chinese',hasMenu:'https://www.baonoodlehouse.com/menu/',sameAs:[site.instagram,site.facebook],openingHoursSpecification:site.hours.filter(h=>h.open).map(h=>({'@type':'OpeningHoursSpecification',dayOfWeek:h.day,opens:h.open,closes:h.close}))};
await fs.mkdir('dist/assets/vendor',{recursive:true});
await fs.mkdir('dist/assets/fonts',{recursive:true});
await fs.mkdir('public/assets',{recursive:true});
await fs.cp('public','dist',{recursive:true});
await fs.copyFile('node_modules/gsap/dist/gsap.min.js','dist/assets/vendor/gsap.min.js');
await fs.copyFile('node_modules/gsap/dist/ScrollTrigger.min.js','dist/assets/vendor/ScrollTrigger.min.js');
await fs.copyFile('node_modules/lenis/dist/lenis.min.js','dist/assets/vendor/lenis.min.js');
await fs.copyFile('node_modules/lenis/dist/lenis.css','dist/assets/vendor/lenis.css');
await fs.copyFile('node_modules/lenis/LICENSE','dist/assets/vendor/Lenis-LICENSE.txt');
for (const weight of [400,500,600,700,800,900]) await fs.copyFile(`node_modules/@fontsource/montserrat/files/montserrat-latin-${weight}-normal.woff2`,`dist/assets/fonts/montserrat-${weight}.woff2`);
await fs.copyFile('node_modules/@fontsource/montserrat/files/montserrat-latin-700-italic.woff2','dist/assets/fonts/montserrat-700-italic.woff2');
await fs.writeFile('dist/assets/site.css',(await fs.readFile('src/site.css','utf8'))+'\n'+(await fs.readFile('src/brand.css','utf8')));
await fs.writeFile('dist/assets/site.js',await fs.readFile('src/site.js'));
for (const [url,title,render] of pages){
  const dir=path.join('dist',url);await fs.mkdir(dir,{recursive:true});
  await fs.writeFile(path.join(dir,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="Fresh bao buns, dumplings and flavorful noodles at 110 Bowery, New York. Explore the Bao Noodle House menu, find our opening hours and order online."><meta name="theme-color" content="#C0392B"><script>try{if(sessionStorage.getItem('bao-route-transition')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('route-entering');sessionStorage.removeItem('bao-route-transition')}catch{}</script><link rel="preload" as="image" href="/assets/brand/bao-logo.png"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="/assets/fonts/montserrat-800.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/vendor/lenis.css"><link rel="stylesheet" href="/assets/site.css"><script type="application/ld+json">${JSON.stringify(schema)}</script><script defer src="/assets/vendor/gsap.min.js"></script><script defer src="/assets/vendor/ScrollTrigger.min.js"></script><script defer src="/assets/vendor/lenis.min.js"></script><script defer src="/assets/site.js"></script></head><body class="${url==='/'?'home-page':'interior-page'}"><div class="page-transition" aria-hidden="true">${brand()}</div>${header(url)}<main id="main">${render()}</main>${footer()}<noscript><style>.menu-toggle,.plain-button,.review-controls{display:none}.feature-card .card-back{position:static;transform:none;display:flex}.feature-card .card-front{display:none}.feature-card{height:auto;min-height:320px}.feature-card .card-inner{height:auto}.desktop-nav{display:flex!important;flex-wrap:wrap}.site-header{flex-wrap:wrap;position:relative}.header-order{display:inline-flex}</style></noscript></body></html>`);
}
await fs.writeFile('dist/404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Bao Noodle House</title><link rel="stylesheet" href="/assets/site.css"><main class="section page-intro"><h1>Lost your way?</h1><p>Let’s get you back to Bao.</p><a class="button" href="/">Back to home</a></main></html>');
console.log(`Built ${pages.length} static pages and ${categories.length} menu categories.`);

// Static-host fallback; Vercel performs the same redirect at the HTTP layer.
await fs.mkdir('dist/gallery',{recursive:true});
await fs.writeFile('dist/gallery/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=/#gallery"><meta name="robots" content="noindex"><title>Gallery | Bao Noodle House</title><link rel="canonical" href="/#gallery"><script>location.replace("/#gallery")</script></head><body><a href="/#gallery">View Gallery on our homepage</a></body></html>');
