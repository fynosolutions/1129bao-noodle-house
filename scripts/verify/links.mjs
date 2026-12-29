// 每个链接和按钮：文字和去向一致、站内链接落在对的地方、外部链接真的是本店、每个按钮点了真的有反应。电脑和手机各清点一遍。
import {serve, context, chromium, DESKTOP, IPHONE, PAGES, truth, finish} from './lib.mjs';
const fail = [], ok = (c,m) => { if (!c) fail.push(m); return c; };
// 第二份事实：故意不从 data/site.json 读，那边改错这里会红。店里真换了链接，两边一起改
const URLS = {
  order: 'https://order.mealkeyway.com/customer/release/index?mid=5234425971433854753242394c724e7044364f416e673d3d#/main',
  map: 'https://maps.app.goo.gl/tFMaLtBLpMWtmCtH6', tel: 'tel:+16468562496',
  instagram: 'https://www.instagram.com/baonoodlehouse/', facebook: 'https://www.facebook.com/profile.php?id=61582983545604',
  doordash: 'https://www.doordash.com/store/bao-noodle-house---110-bowery-41738379/', uber: 'https://www.ubereats.com/store/bao-noodle-house-110-bowery/S5WSp93WVi2wCFP2H-mHUA',
  grubhub: 'https://www.grubhub.com/restaurant/bao-noodle-house-bao-zhi-mian-110-bowery-new-york/14259496', fantuan: 'https://www.fantuanorder.com/store/bao-noodle-house/us-1442620390'};
// 文字 → 去向，按顺序第一条命中的算。字符串 = 必须一模一样
const RULES = [
  [/^Skip to content/,'#main'], [/^Order Pickup/,URLS.order], [/^Order Delivery/,'#delivery-options'], [/^Order( |$)/,URLS.order],
  [/^DoorDash/,URLS.doordash], [/^Uber Eats/,URLS.uber], [/^Grubhub/,URLS.grubhub], [/^Fantuan/,URLS.fantuan],
  [/^(Instagram|@baonoodlehouse)/,URLS.instagram], [/^Facebook/,URLS.facebook], [/^(Get directions|110 Bowery)/,URLS.map],
  [/^(Call us|Or call|646-856-2496)/,URLS.tel], [/^Bao Noodle House home/,'/'], [/^Home$/,'/'], [/^Menu$/,'/menu/'], [/^Gallery$/,'/gallery/'], [/^Contact$/,'/contact-us/'],
  [/^(Explore the menu|See the full menu)/,'/menu/'], [/^Made for your appetite/,'#our-story'], [/^Place a catering order online/,'/contact-us/?subject=catering#contact-form'],
  [/^(Plan a catering order|Let.s collaborate)/,'#contact-form'], [/^Pan-Fried Buns$/,'#menu-buns'], [/^Recommended dishes/,'#menu-recommendations'], [/^All Moments/,'#gallery-moments'], [/^View hours|^(Hours|Visit|Address|See hours)/i,'/#visit']];
// 同一个坏链接在很多页出现，只报一次，写清在哪几页
const bad = new Map(), link = (u,l,h,why) => { const k = `链接 |「${l.slice(0,40)}」→ ${h}：${why}`; bad.set(k,(bad.get(k)||new Set()).add(u)); };
const same = s => s.toLowerCase().replace(/\(.*?\)/g,' ').replace(/[^a-z]+/g,' ').trim().split(' ').map(w=>w.replace(/s$/,''));

const s = await serve(), b = await chromium.launch(); let nLinks = 0, nLand = 0, nBtn = 0, nExt = 0; const warn = [], seen = [];
const list = async p => p.evaluate(() => [...document.querySelectorAll('a[href]')].map(e => { const c = e.cloneNode(true); c.querySelectorAll('.sr-only,svg').forEach(x=>x.remove()); const t = x => (x||'').replace(/\s+/g,' ').trim();
  return {text:t(c.textContent),aria:t(e.getAttribute('aria-label')),alt:t(e.querySelector('img')?.alt),h3:t(e.querySelector('h3')?.textContent),cls:e.className,href:e.getAttribute('href'),target:e.target,rel:e.rel,side:!!e.closest('.category-sidebar,.gallery-category-nav')}; }));
const internal = new Map();
try {
  // ── ① 清点每个链接 ──
  const heading = {}; { const {c} = await context(b,DESKTOP), p = await c.newPage(); for (const u of PAGES) { await p.goto(s.base+u,{waitUntil:'domcontentloaded'}); Object.assign(heading, await p.evaluate(u=>Object.fromEntries([...document.querySelectorAll('main [id]')].map(e=>[u+'#'+e.id,(e.matches('h1,h2,h3')?e:e.querySelector('h1,h2,h3'))?.textContent.replace(/\s+/g,' ').trim()||''])),u)); } await c.close(); }
  await Promise.all([['电脑',DESKTOP],['手机',IPHONE]].flatMap(([dev,opt]) => PAGES.map(async u => { const {c} = await context(b,opt), p = await c.newPage(); await p.goto(s.base+u,{waitUntil:'load'}); const rows = await list(p); nLinks += rows.length; ok(rows.length>20,`链接 | ${u} ${dev} 只有 ${rows.length} 个链接，页面没出全`);
    for (const r of rows) { const l = r.aria||r.text||r.alt, no = (c,why) => { if (!c) link(u,l,r.href,why); };
      if (/^https?:/.test(r.href)) { if (r.target==='_blank') no(/noopener/.test(r.rel),'新标签没带 noopener'); }
      else if (!/^tel:|^mailto:/.test(r.href)) { const full = new URL(r.href,'http://x'+u); internal.set(full.pathname+full.search+full.hash,u); }
      // 指向某道菜、某个分类的：去到的地方标题要对得上
      const dish = /^(?:\/menu\/)?#(mealkeyway-\d+)$/.exec(r.href);
      if (dish) { const h = heading['/menu/#'+dish[1]], name = /cheese buns/i.test(r.text) ? 'cheese' : r.h3||(r.cls.includes('food-image')?'':l); no(h,'菜单上没有这道菜'); if (h&&name) no(same(name.replace(/^Order /,'')).every(w=>same(h).includes(w)),`点过去是「${h}」`); continue; }
      if (r.cls.includes('pick-card')) { const h = heading[r.href]; no(h!==undefined,'菜单上没有这个分类'); no(/^\/menu\/#/.test(r.href)&&same(h||'').some(w=>same(r.h3).includes(w))||/Appetizers/.test(r.h3)&&r.href==='/menu/#side-order',`点过去是「${h}」`); continue; }
      const rule = RULES.find(([re])=>re.test(l)); if (rule) { no(rule[1]===r.href,`应该去 ${rule[1]}`); continue; }
      if (r.side) { const h = heading[u+r.href]; no(h!==undefined&&same(l).every(w=>same(h).includes(w)),`点过去是「${h}」`); continue; }
      no(false,'没有规则管这个链接，确认去向后补进 RULES'); }
    await c.close(); })));

  // ── ② 站内链接真的落到地方（目标出现在屏幕里）；③ 每个按钮点了有反应；④ 外部链接打开是本店 ──
  const land = async () => { const q = [...internal]; await Promise.all(Array.from({length:4},async () => { const {c} = await context(b,{...DESKTOP,reducedMotion:'reduce'}), p = await c.newPage(); for (let x; (x=q.shift());) { const [u] = x; await p.goto('about:blank'); const r = await p.goto(s.base+u,{waitUntil:'load'}); nLand++;
      if (!ok(r.status()===200,`站内 | ${x[1]} 上的 ${u} 打开是 ${r.status()}`)) continue; const id = u.split('#')[1]; if (!id) continue; if (!ok(await p.locator('#'+id).count(),`站内 | ${x[1]} 上的 ${u}：页面里没有这个位置`)) continue;
      if (id==='delivery-options') continue; await p.waitForFunction(id=>{const r=document.getElementById(id).getBoundingClientRect();return r.top<innerHeight*.8&&r.bottom>60;},id,{timeout:4000}).catch(()=>fail.push(`站内 | ${x[1]} 上的 ${u}：打开后没停在那一段`)); } await c.close(); })); };
  const buttons = async () => { const {c} = await context(b,{...IPHONE}), p = await c.newPage(); const step = async (n,f) => { nBtn++; try { ok(await f(),`按钮 |「${n}」点了没反应`); } catch(e) { fail.push(`按钮 |「${n}」点不了：${e.message.split('\n')[0]}`); } }, txt = l => p.locator(l).first().textContent();
    const KNOWN = '.menu-toggle,.dialog-close,.video-toggle,.wheel-product,.wheel-step,.combo-play,#review-prev,#review-next,#review-pause,.feature-card,.contact-animation-toggle,.contact-send,.inline-video-toggle';
    const go = async u => { await p.goto(s.base+u,{waitUntil:'load'}); await p.waitForFunction(()=>window.baoReady); const odd = await p.evaluate(k=>[...document.querySelectorAll('button')].filter(x=>!x.matches(k)).map(x=>x.textContent.trim()||x.className),KNOWN); for (const o of odd) fail.push(`按钮 | ${u}「${o}」是新按钮，还没有检查管它`); };
    await go('/');
    await step('背景视频 播放/暂停',async()=>{ const a = await txt('.video-toggle'); await p.locator('.video-toggle').click(); await p.waitForFunction(a=>document.querySelector('.video-toggle').textContent!==a,a,{timeout:5000}); return true; });
    for (let i=0;i<await p.locator('.combo-wheel').count();i++) for (const d of [1,-1]) await step(`套餐转盘 ${i+1} ${d>0?'下一个':'上一个'}`,async()=>{ const w = p.locator('.combo-wheel').nth(i), a = await w.locator('.wheel-current-name').textContent(); await w.locator(`[data-step="${d}"]`).click(); return a!==await w.locator('.wheel-current-name').textContent(); });
    for (let i=0;i<await p.locator('.combo-play').count();i++) await step(`套餐 ${i+1} 暂停/继续转动`,async()=>{ const l = p.locator('.combo-play').nth(i), a = await l.textContent(); await l.click(); return a!==await l.textContent(); });
    for (const [id,n] of [['#review-next','下一条评价'],['#review-prev','上一条评价']]) await step(n,async()=>{ const a = await txt('#review-count'); await p.locator(id).click(); return a!==await txt('#review-count'); });
    await step('评价 暂停/播放',async()=>{ const a = await txt('#review-pause'); await p.locator('#review-pause').click(); return a!==await txt('#review-pause'); });
    await go('/gallery/');
    for (let i=0;i<await p.locator('.feature-card').count();i++) await step(`图库卡片 ${i+1}`,async()=>{ const l = p.locator('.feature-card').nth(i); await l.click(); return await l.getAttribute('aria-expanded')==='true'; });
    await step('图库视频 播放',async()=>{ const l = p.locator('.gallery-tile .inline-video-toggle').first(); await l.click(); await p.waitForFunction(()=>!document.querySelector('.gallery-tile video').paused,null,{timeout:6000}); return true; });
    await go('/contact-us/');
    await step('图标动画 暂停',async()=>{ const a = await txt('.contact-animation-toggle'); await p.locator('.contact-animation-toggle').click(); return a!==await txt('.contact-animation-toggle'); });
    for (const [t,v] of [['Plan a catering order','Catering & events'],['collaborate','Partnerships & creators']]) await step(t,async()=>{ await p.locator('.contact-help-card a',{hasText:t}).click(); return await p.locator('#contact-subject').inputValue()===v; });
    await c.close(); };
  // 点餐页不在这里开：走查已经用手机和电脑各开一次，再多开它会把这台电脑挡掉（403）
  // Uber Eats、饭团每次都挡机器人，直接交给 truth 去看（Uber 连营业时间里停没停单一起看）；别的临时被挡也换它再看一次。两条路都不通才记「没核实」
  const EXT = [['Google 地图','map',/Bao Noodle House/],['Instagram','instagram',/baonoodlehouse/i],['Facebook','facebook',/Bao Noodle House/],['DoorDash','doordash',/Bao noodle house.*110 Bowery/i],['Grubhub','grubhub',/Bao Noodle House.*110 Bowery/i]], again = [], row = (n,k) => [n,URLS[k],'bao noodle house',k==='fantuan'?'New York':'110 Bowery'];
  const told = async rows => { if (!rows.length) return; const t = await truth({pages:rows}); nExt += t.ok.length; seen.push(...t.ok); fail.push(...t.fail); warn.push(...t.unread); };
  const ext = async ([n,k,re]) => { const {c} = await context(b,DESKTOP), p = await c.newPage(); try { const r = await p.goto(URLS[k],{waitUntil:'domcontentloaded',timeout:25000}); await p.waitForFunction(([x,f])=>new RegExp(x,f).test(document.title),[re.source,re.flags],{timeout:9000}).catch(()=>{}); const t = await p.title(), at = p.url();
      if (re.test(t)&&r.status()<400) nExt++; else if ([401,403,429].includes(r.status())||/challenge|captcha|verif|moment|login/i.test(t+at)) again.push([n,k]); else fail.push(`外链 | ${n} 打开不是本店（${r.status()}「${t.slice(0,60)}」）：${URLS[k]}`); } catch(e) { fail.push(`外链 | ${n} 打不开：${e.message.split('\n')[0]}`); } await c.close(); };
  // 表单的收信服务活着、认这个域名（只问，不发信）
  const hub = async () => { const r = await fetch('https://feast-contact.fynosolutions.xyz/submit/baonoodle',{method:'OPTIONS',headers:{Origin:'https://www.baonoodlehouse.com','Access-Control-Request-Method':'POST'},signal:AbortSignal.timeout(15000)}).catch(()=>null); ok(r?.ok&&r.headers.get('access-control-allow-origin')==='https://www.baonoodlehouse.com','表单 | 收信服务没应答，或不认 www.baonoodlehouse.com'); };
  await Promise.all([land(),buttons(),hub(),told([row('Uber Eats','uber'),row('饭团','fantuan')]),...EXT.map(ext)]); await told(again.filter(([,k])=>['doordash','grubhub'].includes(k)).map(x=>row(...x))); warn.push(...again.filter(([,k])=>!['doordash','grubhub'].includes(k)).map(x=>x[0]));
} catch(e) { fail.push('链接 | 脚本中断：'+e.message.split('\n')[0]); } finally { await b.close(); s.stop(); }
for (const [k,us] of bad) fail.push(`${k}（在 ${[...us].sort().join(' ')}）`);
finish('LINKS',`清点链接 ${nLinks} 个次，站内落点 ${nLand} 个，按钮动作 ${nBtn} 个，外部网址核实 ${nExt} 个${warn.length?`；⚠️ 没核实：${warn.join('、')}`:''}${seen.map(x=>'\n  '+x).join('')}`,fail);
