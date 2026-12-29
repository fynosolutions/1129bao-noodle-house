// 价格对收银系统。每次现读，没有快照：读不到就算没过。
// 正本一 = 店里的线上点餐菜单（MenuSifu / MealKeyway，和官网「Order Pickup」打开的是同一份），按菜品编号逐道比：价格、规格、菜名、有没有多菜少菜、套餐里能选什么。
// 正本二 = 店内收银最近 7 天的实际成交价（主仓脚本，不进本公开仓），防止线上点餐和店里收银两边价格不一样。
import {execFile} from 'node:child_process'; import {promisify} from 'node:util'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import {serve, context, chromium, PAGES, finish} from './lib.mjs';
const POS_DIR = process.env.BAO_POS_DIR || path.join(os.homedir(),'Desktop/CC-Max-2026/restaurant/baonoodle-004-verify');
// 店号写死在这里，故意不从 data/site.json 读：那边写错了，这里要能发现
const MENU_API = 'https://order.mealkeyway.com/merchant/5234425971433854753242394c724e7044364f416e673d3d/menu?productLine=ONLINE_ORDER&posPlatform=POS';
const fail = [], note = [], usd = v => v==null ? '无' : '$'+v.toFixed(2), clean = s => (s||'').replace(/\s+/g,' ').trim();
const readOnline = async () => { for (let i=0;;i++) try { const r = await fetch(MENU_API,{signal:AbortSignal.timeout(15000)}); if (!r.ok) throw new Error('HTTP '+r.status); return await r.json(); } catch(e) { if (i===1) throw e; } };
const readRegister = async () => { for (let i=0;;i++) try { return JSON.parse((await promisify(execFile)('python3',[path.join(POS_DIR,'read_register.py')],{timeout:40000,maxBuffer:32e6})).stdout); } catch(e) { if (i===1) throw e; } };

const readSite = async () => { const s = await serve(), b = await chromium.launch(); try { const {c} = await context(b,{viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const texts = {}, pages = {};
  await Promise.all(PAGES.map(async u => { const p = await c.newPage(); await p.goto(s.base+u,{waitUntil:'load'}); pages[u] = p;
    texts[u] = await p.evaluate(() => document.body.textContent+' '+document.title+' '+[...document.querySelectorAll('meta[name=description],meta[property="og:description"],script[type="application/ld+json"]')].map(m=>m.content||m.textContent).join(' ')); }));
  const menu = await pages['/menu/'].evaluate(() => { const t = e => (e?.textContent||'').replace(/\s+/g,' ').trim(), pr = e => [...e.querySelectorAll('.prices>span')].map(x=>({size:t(x.querySelector('small')),price:Number(t(x.querySelector('strong')).replace('$',''))}));
    const row = (e,where,id) => { const h = e.querySelector('h3')?.cloneNode(true); const zh = t(h?.querySelector('.menu-zh')); h?.querySelector('.menu-zh')?.remove(); return {where,id:+id.replace('mealkeyway-',''),name:t(h),zh,prices:pr(e)}; };
    return [...[...document.querySelectorAll('.menu-item')].map(e=>row(e,'菜单',e.id)), ...[...document.querySelectorAll('.spotlight')].map(e=>row(e,'推荐菜',e.getAttribute('href').slice(1))), ...[...document.querySelectorAll('.buns-menu')].map(e=>({where:'菜单页顶上的水煎包',id:null,name:'',zh:'',prices:pr(e)}))]; });
  const combos = await pages['/'].evaluate(() => [...document.querySelectorAll('.combo-card')].map(e=>({title:e.querySelector('h3').textContent.trim(),price:Number(e.querySelector('.combo-price').textContent.replace('$','')),wheels:[...e.querySelectorAll('.combo-wheel')].map(w=>[...w.querySelectorAll('.wheel-product')].map(x=>x.dataset.name))})));
  return {menu,combos,texts}; } finally { await b.close(); s.stop(); } };

const [online,register,web] = await Promise.allSettled([readOnline(),readRegister(),readSite()]);
if (web.status==='rejected') finish('PRICES','官网页面没读出来',['价格 | 官网页面读不出来：'+web.reason.message.split('\n')[0]]);
if (online.status==='rejected') finish('PRICES','正本没读到',['价格 | 正本读不到（线上点餐菜单）：'+online.reason.message+`。没有正本就不算查过${/40[39]|429/.test(online.reason.message)?'；多半是短时间跑太多遍被点餐网站挡了，等一阵再跑，别连着试':''}`]);
const {menu,combos,texts} = web.value, cats = online.value.menuCategories, every = new Map(cats.flatMap(c=>c.saleItems.map(i=>[i.id,i])));
const pricesOf = i => i.detailPrice ? i.detailPrice.prices.map(p=>({size:p.size.en,price:p.price})) : [{size:'',price:i.price??i.basePrice}];
const live = new Map(cats.flatMap(c=>c.saleItems).filter(i=>!i.hiddenItem&&!i.disabled).map(i=>[i.id,i]));
if (live.size<50) fail.push(`价格 | 线上点餐菜单只读到 ${live.size} 道（平时 69），这次不算查过`);

let compared = 0; const all = new Set([...live.values()].flatMap(pricesOf).map(p=>p.price)), items = menu.filter(m=>m.where==='菜单');
for (const m of menu) {
  const buns = m.id===null, i = live.get(buns?2965:m.id) , at = `${m.where}「${m.name||'Pan-Fried Buns'}」`;   // 2965 = 顶上那块用的菜，见 scripts/build.mjs bunsFeature
  if (!i) { fail.push(`价格 | ${at} 官网有，收银的线上菜单里没有了（编号 ${m.id}）`); continue; }
  const want = pricesOf(i);
  for (const w of want) { const got = m.prices.find(p=>p.size===w.size); compared++; if (!got) fail.push(`价格 | ${at} 收银有规格「${w.size||'单价'}」${usd(w.price)}，官网没写`); else if (got.price!==w.price) fail.push(`价格 | ${at}${w.size?' '+w.size:''} | 官网 ${usd(got.price)} | 收银 ${usd(w.price)}`); }
  for (const p of m.prices) if (!want.some(w=>w.size===p.size)) fail.push(`价格 | ${at} 官网写了规格「${p.size||'单价'}」${usd(p.price)}，收银没有这个规格`);
  if (!buns && clean(i.name.en)!==m.name) fail.push(`菜名 | ${at} 收银现在叫「${clean(i.name.en)}」`);
  if (m.where==='菜单') { if (m.zh && clean(i.name['zh-cn']) && clean(i.name['zh-cn'])!==m.zh) fail.push(`菜名 | ${at} 官网中文「${m.zh}」，收银中文「${clean(i.name['zh-cn'])}」`); if (i.outOfStock||i.soldOut) note.push(`${m.name} 收银标着卖完，官网照常显示`); }
}
for (const [id,i] of live) if (!items.some(m=>m.id===id)) fail.push(`漏菜 | 收银在卖「${clean(i.name.en)}」${pricesOf(i).map(p=>usd(p.price)).join(' / ')}（编号 ${id}），官网没有`);

// 套餐：价格 + 转盘里能选的菜要和点餐页一样（data/home-combos.json 只用来知道哪个转盘对哪一组）
const def = JSON.parse(fs.readFileSync('data/home-combos.json','utf8'));
for (const c of combos) { const d = def.find(x=>x.title===c.title), i = d && live.get(d.items[0].sourceItemId); if (!i) { fail.push(`套餐 | 首页「${c.title}」在收银里找不到`); continue; }
  compared++; if (c.price!==i.basePrice) fail.push(`价格 | 首页套餐「${c.title}」 | 官网 ${usd(c.price)} | 收银 ${usd(i.basePrice)}`);
  d.choiceGroups.forEach((g,k) => { const sec = i.comboSections.find(s=>s.id===g.sourceSectionId), opts = (sec?.comboSectionSaleItems||[]).map(o=>every.get(o.saleItemId)).filter(o=>o&&!o.disabled), has = (o,n) => [clean(o.name.en),clean(o.name['zh-cn'])].includes(clean(n));
    for (const n of c.wheels[k]||[]) if (!opts.some(o=>has(o,n))) fail.push(`套餐 | 首页「${c.title}」转盘里的「${n}」，点餐页已经选不到`);
    for (const o of opts) if (!(c.wheels[k]||[]).some(n=>has(o,n))) fail.push(`套餐 | 点餐页「${c.title}」能选「${clean(o.name.en)}」，首页转盘里没有`); }); }
if (combos.length!==def.length) fail.push(`套餐 | 首页只看到 ${combos.length} 个套餐，应该是 ${def.length} 个`);

// 其他地方（文案、描述、结构化数据）写的价，必须是收银里真有的价
for (const [u,t] of Object.entries(texts)) for (const m of new Set(t.match(/\$\d+\.\d{2}/g)||[])) if (!all.has(Number(m.slice(1)))) fail.push(`价格 | ${u} 上写了 ${m}，收银里没有任何菜是这个价`);

let reg = 0, days = '没读到';
if (register.status==='rejected') fail.push('价格 | 店内收银的成交价没能现读：'+String(register.reason.stderr||register.reason.message).trim().split('\n').at(-1).slice(0,160));
else { days = register.value.days.join(' 到 '); for (const m of items) for (const p of m.prices) { const r = register.value.items.find(x=>x.name===m.name&&x.size===p.size); if (!r) continue; reg++; if (r.price!==p.price) fail.push(`店内价 | 「${m.name}」${p.size?' '+p.size:''} | 官网 ${usd(p.price)} | 店内最常收 ${usd(r.price)}（${days} 收了 ${r.n} 次）`); }
  if (reg<40) fail.push(`价格 | 店内成交价只对上 ${reg} 个（平时 60 以上），菜名可能整批改了，这次不算查过`); }
if (compared<85) fail.push(`价格 | 只比了 ${compared} 个价（平时 91），页面结构可能变了，这次不算查过`);
finish('PRICES',`正本：线上点餐菜单现读 ${live.size} 道，比了 ${compared} 个价；店内成交价 ${days}，比了 ${reg} 个${note.length?' · 只提醒：'+note.join('；'):''}`,fail);
