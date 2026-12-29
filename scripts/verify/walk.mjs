// 像客人一样走一遍。① 4 页 × 4 种屏幕：破图、缺文件、横向溢出、脚本报错 ② 手机和电脑各走一趟并截图录屏：首页 → 菜单 → 自取点单 → 外卖 → 团餐询单 → 地址电话营业时间。
// 本店不收订位，订餐入口 = 团餐询单（联系页表单）。表单在本机截住，绝不真发信。
import fs from 'node:fs'; import path from 'node:path'; import {serve, context, chromium, webkit, devices, DESKTOP, IPHONE, PAGES, truth, finish} from './lib.mjs';
// 第二份事实：故意不从 data/site.json 读。店里真改了，两边一起改（营业时间毛 2026-12-14 定）
const FACT = {address:/110 Bowery, New York, NY 10013/, phone:'646-856-2496', tel:'tel:+16468562496', hours:Object.fromEntries(['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(d=>[d,`11:00 AM – ${/Fri|Sat/.test(d)?'11':'10'}:00 PM`])), offer:/Online catering orders over\s*\$200\s*get 2 free baskets of Xiao Long Bao/};
const INFO_API = 'https://order.mealkeyway.com/merchant/5234425971433854753242394c724e7044364f416e673d3d/info?getPosConfig=true';
const EV = process.env.EVIDENCE; if (EV) fs.mkdirSync(EV,{recursive:true});
const fail = [], ok = (c,m) => { if (!c) fail.push(m); return c; };
const s = await serve(), [cr,wk] = await Promise.all([chromium.launch(),webkit.launch()]);
const small = {...devices['Pixel 5'],viewport:{width:360,height:740},screen:{width:360,height:740}};
const SCREENS = [['iPhone 390',wk,IPHONE],['安卓 360',cr,small],['平板 768',cr,{viewport:{width:768,height:1024}}],['电脑 1440',cr,DESKTOP]];
let visited = 0, imgs = 0, media = 0;

const sweep = ([name,eng,opt]) => Promise.all(PAGES.map(async u => { const {c} = await context(eng,{...opt,reducedMotion:'reduce'}), p = await c.newPage();
  p.on('response',r=>{ if (r.status()>=400&&r.url().startsWith(s.base)) fail.push(`页面 | ${u} ${name} 有文件 ${r.status()}：${r.url().replace(s.base,'')}`); }); p.on('pageerror',e=>fail.push(`页面 | ${u} ${name} 脚本报错：${e.message.split('\n')[0]}`));
  const r = await p.goto(s.base+u,{waitUntil:'load'}); ok(r.status()===200,`页面 | ${u} 打开是 ${r.status()}`);
  // 懒加载的图也要真的下载一次；视频和封面只看文件在不在
  const st = await p.evaluate(async () => { const im = [...document.images]; for (const i of im) i.loading='eager'; await Promise.all(im.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,8000);}))); await document.fonts.ready;
    const vw = Math.min(innerWidth,screen.width||innerWidth), over = [];   // 手机模式下页面一超宽 innerWidth 会跟着变大，所以拿屏幕本身的宽度比
    if (document.documentElement.scrollWidth>vw+1) for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (r.width&&r.right>vw+1) { let a = e, skip = false; for (;a&&a!==document.body;a=a.parentElement) { const s = getComputedStyle(a); if (s.position==='fixed'||(a!==e&&s.overflowX!=='visible')) { skip = true; break; } } if (!skip) { over.push((e.textContent||e.tagName).trim().slice(0,24)); break; } } }
    const files = new Set([...document.querySelectorAll('video')].flatMap(v=>[v.dataset.src,v.dataset.desktopSrc,v.dataset.mobileSrc,v.getAttribute('poster')]).filter(Boolean));
    return {n:im.length,broken:im.filter(i=>!i.complete||!i.naturalWidth).map(i=>(i.currentSrc||i.src).split('/').pop()),sw:document.documentElement.scrollWidth,vw,over,files:[...files]}; });
  visited++; imgs += st.n; for (const x of st.broken) fail.push(`破图 | ${u} ${name}：${x}`); ok(st.sw<=st.vw+1,`溢出 | ${u} ${name}：页面宽 ${st.sw}，屏幕只有 ${st.vw}（超出的是「${st.over[0]||'?'}」）`);
  if (name==='电脑 1440') for (const f of st.files) { media++; const h = await fetch(s.base+f,{method:'HEAD'}); ok(h.ok,`页面 | ${u} 视频或封面打不开（${h.status}）：${f}`); }
  await c.close(); }));

const walk = async ([tag,eng,opt]) => { const {c,posts} = await context(eng,{...opt,...(EV?{recordVideo:{dir:path.join(EV,'_v'),size:opt.viewport}}:{})}), p = await c.newPage(), phone = tag==='手机'; let k = 0;
  const shot = async (n,pg=p) => { if (EV) await pg.screenshot({path:path.join(EV,`${tag}-${String(++k).padStart(2,"0")}-${n}.png`)}); };
  const step = async (n,f) => { try { await f(); } catch(e) { fail.push(`走查 | ${tag}「${n}」走不下去：${e.message.split('\n')[0]}`); } };
  const home = async () => { await p.goto(s.base+'/',{waitUntil:'load'}); await p.waitForFunction(()=>window.baoReady); };
  const pickup = () => phone ? p.locator('.mobile-order [data-order]') : p.locator('.header-order [data-order]'), delivery = () => phone ? p.locator('.mobile-order [data-delivery]') : p.locator('.header-order [data-delivery]');
  const formNote = () => p.waitForFunction(()=>{const r=document.getElementById('contact-form-status').getBoundingClientRect();return r.top>=document.querySelector('.site-header').getBoundingClientRect().bottom&&r.bottom<=innerHeight;},null,{timeout:4000}).catch(()=>null);   // 表单上的提示在屏幕里、没被导航盖住
  await step('首页',async()=>{ await home(); ok(/No\.1 Pan-Fried Buns in NYC Chinatown/.test((await p.locator('#home-buns-heading').textContent()).replace(/\s+/g,' ')),`走查 | ${tag} 首页主标语不是「No.1 Pan-Fried Buns in NYC Chinatown」`); await p.waitForTimeout(3800); await shot('首页'); });   // 3.8 秒：等标题的入场动画走完再截
  await step('首页套餐',async()=>{ await p.locator('.combo-card').first().scrollIntoViewIfNeeded(); await p.waitForTimeout(1200); await shot('首页套餐'); });
  await step('进菜单',async()=>{ await p.evaluate(()=>scrollTo(0,0)); if (phone) { await p.locator('.menu-toggle').click(); await p.waitForTimeout(400); await shot('展开导航'); await p.locator('#mobile-navigation a[href="/menu/"]').click(); } else await p.locator('.desktop-nav a[href="/menu/"]').click(); await p.waitForURL('**/menu/'); await p.waitForFunction(()=>window.baoReady); await p.waitForTimeout(700); await shot('菜单顶部');
    const link = p.locator('.category-sidebar a[href="#noodle-soup"]'); await link.click(); await p.waitForFunction(()=>{const r=document.getElementById('noodle-soup').getBoundingClientRect();return r.top>-20&&r.top<innerHeight*.5;},null,{timeout:6000}); await p.waitForTimeout(900); await shot('菜单-汤面'); ok(await p.locator('#noodle-soup .menu-item .prices strong').first().isVisible(),`走查 | ${tag} 汤面那一段看不到价格`); });
  await step('自取点单',async()=>{ await home(); const [t] = await Promise.all([c.waitForEvent('page',{timeout:20000}),pickup().click()]); await t.getByText('110 Bowery').first().waitFor({timeout:15000}).catch(async()=>{ throw new Error(`点餐页没出来，页面上是「${(await t.locator('body').innerText().catch(()=>'')).replace(/\s+/g,' ').slice(0,80)||'空白'}」`); }); await t.getByText('Signature Dishes').first().waitFor({timeout:15000}); await t.waitForTimeout(1200); const title = await t.title(); await shot('自取点单页',t); ok(/^Bao Noodle House/.test(title),`走查 | ${tag} 自取点过去不是本店：「${title}」`); await t.close(); });
  await step('外卖',async()=>{ await delivery().click(); const d = p.locator('#delivery-dialog'); await d.waitFor({state:'visible',timeout:4000}); await p.waitForTimeout(500); await shot('外卖平台'); const n = await d.locator('.delivery-platforms a:visible').evaluateAll(a=>a.map(x=>x.childNodes[0].textContent.trim())); ok(['DoorDash','Uber Eats','Grubhub','Fantuan 饭团'].every(x=>n.includes(x)),`走查 | ${tag} 外卖弹窗里的平台不全：${n.join('、')}`); await d.locator('.dialog-close').click(); await d.waitFor({state:'hidden',timeout:4000}); });
  await step('团餐询单',async()=>{ const a = p.locator('#catering a[href^="/contact-us/"]'); await a.scrollIntoViewIfNeeded(); await p.waitForTimeout(900); ok(FACT.offer.test((await p.locator('.catering-offer').innerText()).replace(/\s+/g,' ')),`走查 | ${tag} 团餐优惠不是「满 $200 送 2 笼小笼包」`); await shot('团餐'); await a.click(); await p.waitForURL('**/contact-us/**'); await p.waitForFunction(()=>window.baoReady);
    ok(await p.locator('#contact-subject').inputValue()==='Catering & events',`走查 | ${tag} 团餐点过去，表单主题没自动填好`); await p.locator('#contact-email').fill('verify@example.com'); await p.locator('#contact-message').fill('Local verify, not a real order'); await p.locator('.contact-send').click(); await p.locator('#contact-form-status[data-state="sent"]').waitFor({timeout:8000}); await p.waitForTimeout(400);
    const seen = await formNote(); await p.waitForTimeout(600);   // 等滚动动画走完；不能被顶部导航盖住
    await shot('团餐表单'); ok(seen,`走查 | ${tag} 表单发出后，「Thank you」那句提示不在屏幕里，客人只看到表单变空`);
    const x = posts[0]; ok(posts.length===1&&x.method==='POST'&&x.url.endsWith('/api/contact/'),`走查 | ${tag} 表单没发到 /api/contact/：${posts.map(q=>q.url).join('、')||'什么都没发'}`); ok(/Bao Noodle House website — Catering & events/.test(x?.body||'')&&/verify@example\.com/.test(x?.body||'')&&/not a real order/.test(x?.body||''),`走查 | ${tag} 表单发出的内容缺邮箱、主题或留言`); });
  await step('表单发送失败',async()=>{ posts.down = true; const before = posts.length; await p.locator('#contact-email').fill('verify@example.com'); await p.locator('#contact-message').fill('Local verify, not a real order'); await p.locator('.contact-send').click(); const note = p.locator('#contact-form-status[data-state="error"]'); await note.waitFor({timeout:8000}); const seen = await formNote(); await p.waitForTimeout(600); await shot('表单发送失败'); posts.down = false;
    ok(seen,`走查 | ${tag} 表单发送失败时，「Sorry, we couldn’t send that」那句提示不在屏幕里，客人不知道没发出去`); ok(posts.length-before===2,`走查 | ${tag} 发送失败时应该先试 /api/contact/ 再试备用地址，实际发了 ${posts.length-before} 次`); ok(await note.locator('a[href^="mailto:"]').count()===1&&await note.locator(`a[href="${FACT.tel}"]`).count()===1,`走查 | ${tag} 发送失败的提示里缺邮件或电话链接`); ok(await p.locator('#contact-message').inputValue()!=='',`走查 | ${tag} 发送失败后客人写的留言被清空了`); });
  await step('地址电话营业时间',async()=>{ await p.goto(s.base+'/#visit',{waitUntil:'load'}); const v = p.locator('#visit'); await v.locator('.hours').scrollIntoViewIfNeeded(); await p.waitForTimeout(1500); await shot('地址电话营业时间'); const t = (await v.innerText()).replace(/\s+/g,' '); ok(FACT.address.test(t),`走查 | ${tag} 地址不是 110 Bowery, New York, NY 10013`); ok(t.includes(FACT.phone),`走查 | ${tag} 电话不是 ${FACT.phone}`); ok(await v.locator('a.phone').getAttribute('href')===FACT.tel,`走查 | ${tag} 电话按钮拨的号不对`);
    const h = await v.locator('.hours>div').evaluateAll(d=>Object.fromEntries(d.map(x=>[...x.children].map(e=>e.textContent.trim())))); for (const [d,w] of Object.entries(FACT.hours)) ok(h[d]===w,`走查 | ${tag} ${d} 营业时间写的是「${h[d]||'没有'}」，应该是「${w}」`); });
  const v = p.video(); await c.close(); if (EV&&v) await v.saveAs(path.join(EV,`${tag}-录屏.webm`)); };

// 营业时间、地址、电话再和收银系统的点餐设置现对一遍
const live = async () => { let m; for (let i=0;i<2&&!m;i++) m = await fetch(INFO_API,{signal:AbortSignal.timeout(15000)}).then(r=>r.json()).then(j=>j.merchant).catch(()=>null); if (!ok(m?.pickUpOpenTimeRange,'营业时间 | 收银系统的营业时间没能现读')) return;
  const f = x => { const h = Math.floor(x/3600), n = Math.floor(x%3600/60); return `${h%12||12}:${String(n).padStart(2,'0')} ${h>=12&&h<24?'PM':'AM'}`; };
  Object.keys(FACT.hours).forEach((d,i) => { const r = m.pickUpOpenTimeRange[i+1]||[], got = r.map(x=>`${f(x.fromMidNightDis)} – ${f(x.toMidNightDis)}`).join(', ')||'不营业'; ok(got===FACT.hours[d],`营业时间 | ${d}：官网记录 ${FACT.hours[d]}，收银系统现在是 ${got}`); });
  ok(/^110 Bowery/.test(m.address1)&&m.zipCode==='10013','地址 | 收银系统里的地址变了：'+m.address1+' '+m.zipCode); ok([m.telephone1,m.telephone2].includes(FACT.phone),`电话 | 收银系统里没有 ${FACT.phone}：${m.telephone1} / ${m.telephone2}`); };

// 营业时间再和 Google 商家页对，一周七天逐天比（2026-12-29 起；以前只对收银系统）
const seen = []; const week = async () => { const t = await truth({google:[{name:'包之面',q:'Bao Noodle House',ll:'40.7178,-73.9950',addr:'110 Bowery',hours:Object.values(FACT.hours)}]}); fail.push(...t.fail); seen.push(...t.ok,...t.note,...t.unread.map(x=>'⚠️ 没核实：'+x)); };
try { await Promise.all([...SCREENS.map(sweep),walk(['手机',wk,IPHONE]),walk(['电脑',cr,DESKTOP]),live(),week()]); } catch(e) { fail.push('走查 | 脚本中断：'+e.message.split('\n')[0]); }
finally { await cr.close(); await wk.close(); s.stop(); if (EV) fs.rmSync(path.join(EV,'_v'),{recursive:true,force:true}); }
ok(visited===16,`页面 | 只看了 ${visited} 次，应该是 16 次`);
finish('WALK',`看了 4 页 × 4 种屏幕，图 ${imgs} 张次，视频和封面 ${media} 个；手机和电脑各走一趟；营业时间和收银系统现对${seen.map(x=>'\n  '+x).join('')}`,fail);
