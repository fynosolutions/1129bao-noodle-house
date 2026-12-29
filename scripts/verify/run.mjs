// 一条命令验收官网：npm run verify。步骤和怎么看结果见 .claude/skills/verify/SKILL.md
// 退出码：0 = 全过 · 1 = 有新问题（先当成这次改动弄坏的）· 3 = 没有新问题，只剩 known.json 里登记过、等人定的（也不算过）· 2 = 没跑起来
// known.json 在主仓 restaurant/baonoodle-004-verify/，不进本公开仓。只有毛或店里定了「先放着」才往里加，不许为了变绿自己加。
import {spawn} from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const DIR = process.env.BAO_POS_DIR || path.join(os.homedir(),'Desktop/CC-Max-2026/restaurant/baonoodle-004-verify');
const now = new Date(), two = n => String(n).padStart(2,'0');
const EV = process.env.EVIDENCE || path.join(os.homedir(),`Desktop/01_餐厅客户/004_包之面/10_官网/${two(now.getMonth()+1)}-${two(now.getDate())}-官网验收/${two(now.getHours())}${two(now.getMinutes())}`);
const t0 = Date.now(), log = [];
const run = (name,cmd,args,env={}) => new Promise(res => { const s = Date.now(), c = spawn(cmd,args,{env:{...process.env,...env},stdio:['ignore','pipe','pipe']}); let o = ''; c.stdout.on('data',d=>o+=d); c.stderr.on('data',d=>o+=d);
  const kill = setTimeout(()=>{ o += `\n - ${name} | 超过 2 分钟没跑完`; c.kill(); },120000);
  c.on('close',code => { clearTimeout(kill); log.push(`===== ${name} exit=${code}\n${o}`); res({name,code:code??1,o,s:Math.round((Date.now()-s)/1000)}); }); });

const build = await run('构建','node',['scripts/build.mjs']);
if (build.code) { console.log(build.o.slice(-1500)+'\n没跑：网站构建不出来（新开的 worktree 先 npm ci）'); process.exit(2); }
const res = [build, ...await Promise.all([
  run('仓里原有检查','node',['scripts/check.mjs']), run('价格对收银','node',['scripts/verify/prices.mjs']),
  run('手机电脑各走一遍','node',['scripts/verify/walk.mjs'],{EVIDENCE:EV}), run('按钮和链接','node',['scripts/verify/links.mjs'])])];
// 每个检查的问题拆成一条一条；拆不出来的（原有检查是断言，停在第一个错）取报错那几行
const issues = []; for (const r of res) if (r.code) { const l = r.o.split('\n').filter(x=>/^ - /.test(x)).map(x=>x.slice(3).trim()); issues.push(...(l.length ? l : [r.name+' | '+(/(?:AssertionError|Error)[^\n]*(?:\n(?!\s+at )[^\n]+){0,6}/.exec(r.o)?.[0].replace(/\s+/g,' ').slice(0,300)||'退出码 '+r.code)])); }
const file = path.join(DIR,'known.json'), known = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file,'utf8')).items : [];
const key = i => i.replace(/（\d{4}-\d\d-\d\d 到 .*?）/,'');   // 店内成交价那类带日期和次数，比较前去掉
const K = new Map(known.map(k=>[key(k.issue),k])), I = new Set(issues.map(key)), fresh = issues.filter(i=>!K.has(key(i))), old = issues.filter(i=>K.has(key(i))), gone = known.filter(k=>!I.has(key(k.issue)));
for (const r of res) console.log(`${r.code?'✗':'✓'} ${r.name}（${r.s} 秒）${(r.o.match(/^  \S.*$/gm)||[]).slice(0,1).filter(()=>/verify|价格|走|按钮/.test(r.name)).map(x=>'\n   '+x.trim()).join('')}`);
if (fresh.length) console.log(`\n新问题 ${fresh.length} 个：\n - ${fresh.join('\n - ')}`);
if (old.length) console.log(`\n登记过、等人定的 ${old.length} 个：\n - ${old.map(i=>`${i}  〔${K.get(key(i)).wait}〕`).join('\n - ')}`);
if (gone.length) console.log(`\n已经不再出现、可以从 known.json 删掉的 ${gone.length} 个：\n - ${gone.map(k=>k.issue).join('\n - ')}`);
const code = fresh.length ? 1 : old.length ? 3 : 0;
const last = `${['VERIFY PASS','VERIFY FAIL：有新问题','','VERIFY 没有新问题；还有登记过的老问题等人定'][code]} · 用时 ${Math.round((Date.now()-t0)/1000)} 秒 · 截图录屏 ${EV}`;
fs.mkdirSync(EV,{recursive:true}); fs.writeFileSync(path.join(EV,'完整输出.txt'),log.join('\n\n')+'\n\n'+last+'\n'); console.log('\n'+last); process.exit(code);
