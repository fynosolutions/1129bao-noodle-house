# Bao Noodle House 网站重做

已实现首页、菜单、图库和联系页。网站为静态 HTML/CSS/JavaScript，无登录、后台或站内支付。构建后内容直接写入 HTML，脚本加载失败仍可浏览菜单和使用点餐链接。

## 本地运行

需要 Node.js 20 或更新版本。在本目录运行：

```powershell
npm install
npm run dev
```

打开 http://127.0.0.1:4173/ 。若依赖已经安装，无需重复安装。修改代码或数据后运行 `npm run build`，再刷新浏览器。

已有构建时，也可在 PowerShell 运行 `./scripts/start-preview.ps1`，启动独立的隐藏后台预览进程。它会检查已有服务，避免重复启动，并将日志保存到 `.preview/`。电脑重启后需重新运行。

```powershell
npm run build
npm run check
npm run preview
```

`dist/` 是完整静态网站。Vercel 使用 `npm ci` 安装依赖，执行 `npm run build && npm run check`，发布 `dist/`。配置在 `vercel.json`，保留 `/menu/`、`/contact-us/` 页面；Gallery 位于首页 `/#gallery`，旧 `/gallery/` 自动跳转到该区域。

## 已确认内容

- 配色来自最新 Excel：砖红 `#C0392B`、橙色 `#E8693A`、深棕 `#2C1A0E`、浅杏色 `#FDEBD0`、白色。页面浅底为白色与浅杏色的近白衍生色。
- 菜单以 MealKeyway 公开菜单为准（2026-12-09 核对，12-29 再核；猪肉芝士水煎包已下架，不放）：10 类、68 条菜品、78 个价格规格。快照保存在 `data/mealkeyway-menu.json`，菜品保留线上 ID。
- 拉面套餐仅显示 $19.95，小吃套餐仅显示 $14.95；不展示曾用价。
- 芝士煎包为素馅（玉米、胡萝卜、洋葱、芝士）；猪肉和鸡肉煎包独立列出。
- 营业时间按用户提供的 Google Maps 截图：周一至周四 11 AM–10 PM；周五、周六 11 AM–11 PM；周日 11 AM–10 PM（2026-12-14 毛改）。以 `data/site.json` 为准。营业时间显示为纽约当地时间，不虚构节假日安排。
- 全站点餐链接保留原完整 `mid` 参数和 `#/main`；电话、地图及社交链接集中配置。
- 评价为旧站评价的静态节选，未添加作者、评分总数或实时 Google 评分。

## 文件与维护

| 文件 | 作用 |
| --- | --- |
| `data/site.json` | 店名、联系方式、营业时间、所有外链、介绍和评论 |
| `data/menu.json` | 菜单分类、菜品、规格、价格及来源记录 |
| `data/assets.json` | Logo、菜品、首屏、门店、地图的素材入口 |
| `scripts/build.mjs` | 四页模板与静态生成 |
| `src/site.css`、`src/brand.css` | 布局、字体、响应式、动效及已确认的品牌调整 |
| `src/site.js` | 导航、翻面、评价、滚动和菜单分类定位 |
| `public/assets/` | 已使用的图片、Logo、视频和封面；构建时复制到输出目录 |

首页首屏使用用户提供的视频；三张特色卡片使用竖版视频；五张轮播菜品图和 Follow your appetite 的五张图片均使用已处理素材。首页 Appetizers 使用春卷图，替换已下架甜品；菜单推荐区使用现售菜品照片，名称和价格与完整菜单共用数据。

Gallery 有七段视频，保留控制按钮、静音自动播放、离屏暂停和减少动态效果支持。首页及 Contact 使用同一个真实地图入口，Contact 和首页到店区使用不同的实景照片。

透明 Logo 已用于导航、转场和页尾。页尾为左侧 Logo、中间地址电话、右侧链接的布局。导航和转场背景为奶油白；Good things come together 与 Follow your appetite 使用橙色。

全站区分 Order Pickup 与 Order Delivery：自取跳转原 MealKeyway，外卖弹窗提供 DoorDash、Uber Eats、Grubhub 和 Fantuan 饭团。饭团链接来自其公开店铺页面；Grubhub 使用用户提供的店铺直达链接（店铺 ID 14259496）。各平台链接集中在 data/site.json 中维护。没有登录、后台或站内结账。

原始修图输出及提示词位于 assets-source/。该目录纳入源码归档，但 .vercelignore 排除它及本地分析、浏览器截图、开发工具、预览日志；线上仅发布构建产物。不要提交 .env、.vercel 或鉴权文件。

菜单含桌面固定目录、手机横向分类栏、当前分类高亮、URL 锚点与直接访问。价格和名称全部为真实文本。

详见 `QA.md`。实际营业、下单和支付由现有第三方平台承接，本次核对链接值，没有提交订单或验证支付。

2026-12-09：菜单的 67 张配图使用透明底素材，共用纯橙色背景和菜品轮廓阴影；素材位于 `public/assets/menu-unified/`。Gallery 的 Skewers & Sides 下方新增 Inside Bao，包含环境视频和两张实景照片。首页侧边和视频卡片统一书法字形，顺序为包、饺、面。
