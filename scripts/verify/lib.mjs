// 三个检查共用：起本地服务器、开浏览器、挡住不该发出去的东西。
import {spawn} from 'node:child_process'; import net from 'node:net'; import os from 'node:os'; import path from 'node:path'; import {chromium, webkit, devices} from 'playwright';
export {chromium, webkit, devices};
export const PAGES = ['/','/menu/','/gallery/','/contact-us/'];
export const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
export const DESKTOP = {viewport:{width:1440,height:900},userAgent:UA}, IPHONE = devices['iPhone 13'];

const freePort = () => new Promise((res,rej) => { const s = net.createServer(); s.on('error',rej); s.listen(0,'127.0.0.1',() => { const {port} = s.address(); s.close(() => res(port)); }); });
/** 起一份 dist/ 的本地服务器（随机空端口，不会撞上别的会话）。设了 CTA_BASE 就直接用那个网址。 */
export async function serve() {
  if (process.env.CTA_BASE) return {base:process.env.CTA_BASE.replace(/\/$/,''),stop(){}};
  const port = await freePort(), child = spawn('node',['scripts/serve.mjs'],{env:{...process.env,PORT:String(port)},stdio:'ignore'}), base = `http://127.0.0.1:${port}`;
  process.once('SIGTERM',()=>{ child.kill(); process.exit(1); });   // 超时被总命令停掉时，别把服务器留在后台
  for (let i=0;i<40;i++) { try { if ((await fetch(base+'/')).ok) return {base,stop:()=>child.kill()}; } catch {} await new Promise(r=>setTimeout(r,150)); }
  child.kill(); throw new Error('本地服务器没起来（先跑 npm run build）');
}
/** 新开一个干净的浏览器环境：统计代码一律挡掉（不把检查记成真客人）；联系表单一律在本机截住，绝不真发信。posts 里是被截住的表单；posts.down = true 时装作收信服务坏了。 */
export async function context(browser, opt) {
  const c = await browser.newContext({locale:'en-US',timezoneId:'America/New_York',...opt}), posts = []; c.setDefaultTimeout(8000);   // 弄坏时也要快：一步等 8 秒就算失败
  c.setDefaultNavigationTimeout(25000);
  await c.route(/googletagmanager|google-analytics|doubleclick|googleadservices/, r => r.abort());
  await c.route(/\/api\/contact\/|feast-contact\.fynosolutions\.xyz|formsubmit\.co/, r => { posts.push({url:r.request().url(),method:r.request().method(),body:r.request().postData()||''}); return r.fulfill(posts.down ? {status:500,contentType:'application/json',body:'{"success":false}'} : {status:200,contentType:'application/json',body:'{"success":true}'}); });
  return {c, posts};
}
/** 挡机器人的页面和 Google 一周营业时间：交给主仓的 site_truth.py 去看（先走数据接口，不通再开 Orca 浏览器）。只读，只在这台 Mac 上有；没跑起来就整批记「没核实」。 */
export const truth = q => new Promise(res => { let o = ''; const c = spawn('python3',[process.env.SITE_TRUTH||path.join(os.homedir(),'Desktop/CC-Max-2026/tools/site_truth.py')],{stdio:['pipe','pipe','ignore']}), k = setTimeout(()=>c.kill(),150000); c.on('error',()=>{}); c.stdin.on('error',()=>{}); c.stdout.on('data',d=>o+=d);
  c.on('close',()=>{ clearTimeout(k); try { res(JSON.parse(o)); } catch { res({ok:[],note:[],fail:[],unread:[...(q.pages||[]).map(p=>p[0]),...(q.google||[]).map(g=>g.name+' Google 一周营业时间')].map(n=>n+'（site_truth.py 没跑起来）')}); } }); c.stdin.end(JSON.stringify(q)); });
/** 统一的结尾：每个问题一行「 - 」，退出码 1 = 有问题。 */
export function finish(name, summary, fail) { const u = [...new Set(fail)]; console.log('  '+summary); console.log(u.length ? `${name} FAIL x${u.length}:\n - ${u.join('\n - ')}` : `${name} PASS`); process.exit(u.length?1:0); }
