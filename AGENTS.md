# AGENTS.md — Bao Noodle House 官网

给在这个仓里干活的 AI 助手和同事。先读完这页再动手。配色、版式和历次定稿在 `DESIGN.md`，验证记录在 `QA.md`。

## 这是什么

- Bao Noodle House 包之面（Fyno 内部店号 004）的官网。英文为主，菜名带中文。
- 静态站：`scripts/build.mjs` 把 `data/` 里的内容生成 HTML，输出到 `dist/`。没有登录、后台、站内支付。
- 正式域名：https://www.baonoodlehouse.com （根域名跳到 `www`）。2026-12-14 晚切到本站。
- 页面：首页、`/menu/`、`/gallery/`、`/contact-us/`。

## 怎么上线

- 推 `main` = 直接上正式站。Vercel 项目连着本仓，生产分支是 `main`（2026-12-21 核对）。
- 所以：先开分支，开 PR，看过再合并。合并后等一两分钟，打开正式域名回读改动。
- Vercel 构建会跑 `npm run build && npm run check`。检查不过就不会上线，别为了过检查去删检查项。
- `bao-noodle-house-wheat.vercel.app` 会永久跳到正式域名；不带 `-wheat` 的那个不是我们的项目，别发给人。

## 本地怎么跑（Node 20 以上）

```sh
npm ci
npm run dev       # 先构建再起预览，http://127.0.0.1:4173 ，端口被占用就 PORT=别的端口
npm run build     # 改了代码或数据后重新生成
npm run check     # 页面、锚点、点餐链接、电话、套餐数量
npm run preview   # 只起预览，不重新构建
```

4173 被占说明别人在用，换端口。关预览只关自己起的进程，别用 `pkill`。

## 改哪里

- 店名、电话、营业时间、所有外链、评价：`data/site.json`。
- 菜单分类、菜品、价格：`data/menu.json`。菜名和价格以店里的线上点餐菜单为准，不猜。
- 图片入口：`data/assets.json` 和其他 `data/*.json`。图片文件在 `public/assets/`。
- 样式：`src/site.css`、`src/brand.css`（品牌色，构建时接在后面）。交互：`src/site.js`。跳转和表单转发：`vercel.json`。

## 不能碰

- 2027-01-11 之前不改网址、页面标题和描述：域名刚切换，搜索排名还在稳定期。这段时间只换图、改正文小错。
- 不删 `vercel.json` 里的跳转（根域名跳 `www`、旧网址、预览域名跳正式域名）和 `/api/contact/` 转发。
- 不删统计代码。不改点餐链接里的完整参数。
- 店名永远写全「Bao Noodle House」，不单写「Bao」。主标语用「No.1 Pan-Fried Buns in NYC Chinatown」，不写 only、唯一。
- 不写「不收小费」这类说法（No tipping、Tip-free 及中文同义）。
- 只显示现价，不显示曾用价。芝士煎包是素馅，别配到猪肉菜名上。
- 不写老板姓名、私人电话、经营公司名。不提交 `.env`、`.vercel` 和任何密钥。

## 图片

- 面和煎包用店里实拍抠图，不用 AI 凭空画的菜。一张图只配它拍的那道菜。
- 菜单配图是透明底菜品放在统一的橙色底上，新图照这个做。
- 图库内容都放 `/gallery/`，首页别越放越多。换图或视频时换新文件名。视频要有封面，系统开了「减少动态效果」时只显示封面。

## 交付前检查

1. 跑 `npm run -s verify`（步骤和退出码见 `.claude/skills/verify/SKILL.md`）。它包含 `npm run build` 和 `npm run check`。
2. 手机尺寸看每个改过的页：iPhone 390 宽、安卓 360 宽。没有横向滚动，图不破，按钮字不变蓝。这是模拟，汇报里写明，请人用真手机再看。
3. 标题不许一个词单独占一行。
4. 自取、外卖、电话、地图按钮逐个点，文字和去向一致。
5. 合并后回读正式域名：改动在，首页和菜单页能开。
