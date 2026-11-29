# 验证记录

日期：2026-11-29。环境：Windows，本地 Edge Chromium，无头浏览器。

## 本次素材与动效迭代

- 首屏视频已实际播放验证：桌面加载 1280×720 版本，390px 手机加载 540×960 版本，均静音、5.47 秒循环；暂停按钮有效，离屏暂停。
- 减少动态效果下重新加载：video 无 src、不下载视频；显示对应手机封面，横条不自动运动，固定滚动为 0。
- 五道匹配菜图已逐张核对并本地保存，原始像素未裁改；只替换首页菜品横条，没有把素芝士包配给猪肉菜名，也没有修改菜单价格。
- 横条悬停减速至接近 0，移开逐渐恢复到正常速度；相邻循环副本提前加载，避免进入视口时空白。
- 实际滚轮输入后约每 180ms 采样页面位置：87、507、640、681、694、699，验证渐进收束而非直接跳到终点。
- 卡片键盘聚焦可直接显露；包子再切饺子只有后一张展开。
- 评价下一条切换时，旧/新评价同时处于约 0.947/0.053 透明度并各有过渡动画，确认是交叉淡化；隐藏评价对辅助技术不可见。
- 精选区末卡可移入视口，退出后页脚可到达；菜单锚点 `/menu/#noodle-combo` 在桌面定位约 120px 且目录高亮正确。
- MP4 预览服务增加 video/mp4 类型及 Range/206 响应，支持移动浏览器分段读取。
- 实测 `bytes=0-1023` 返回 206、video/mp4 与 1024 字节；模拟视频请求失败时封面仍加载显示，不出现空白首屏。
- 本轮四页在 1440、768、390px 的 12 组布局检查全部通过，无整页横向溢出或浏览器应用脚本错误；手机菜单锚点和自动可访问性检查通过。
- 本次 WOK HEY 站点被验证页面拦截，动效依据用户提供的已核查文档和确认方案实现，不宣称与实时参考站逐帧一致。

## 构建与内容

- `npm run build`：四个静态页面生成成功。
- `npm run check`：内部页面和锚点均存在，无重复 ID；所有点餐链接保持完整一致，电话值正确。
- 11 菜单分类、58 展示条目、63 现价规格；曾用价未进入页面。
- 周三休息、周五周六 22:00 关门；首页及联系页共用主数据。
- 数据来源审计留在 `data/menu.json`，没有把用户本地路径或原 Excel 全量内容发布到网页。

## 浏览器布局

- 四页均检查 1440 × 900、768 × 900、390 × 900 三档，共 12 个页面/视口组合。
- 无整页水平溢出，未见浏览器脚本错误，字体及脚本从本地资源加载。
- 检查桌面首页、卡片区、菜单、图库、联系页及手机页面截图。
- 手机菜单分类直接访问 `/menu/#noodle-combo`：标题不被顶部导航/分类栏遮挡，当前分类高亮正确。
- 修正了分类锚点双重偏移及 CSS 选择器优先级导致的遮挡。

## 交互

- 桌面两段固定滚动工作，手机/平板不启用；首页页脚可正常到达。
- 点开包子卡再点饺子卡，仅饺子卡展开；Enter 可关闭。
- 评价“下一条”从 1/3 切到 2/3，并暂停自动播放供阅读。
- 手机导航可打开，Escape 关闭并返回焦点；展开期间背景内容不可聚焦。
- 减少动态效果启用后，固定滚动数量为 0，跑马灯动画为 none，四张卡片仍可见且可翻面。
- 阻断全部 JavaScript 请求后，菜单仍显示 58 条可读条目、价格和点餐链接，无水平溢出。

## 可访问性与限制

- axe 自动检查首页桌面及菜单手机页面，修正重复 landmark 名称、底部快捷点餐区缺少 landmark；复查无自动判定的违规。
- 占位图背景含纹理/叠层，部分对比度被工具标为需人工判断；已视觉检查，但自动检查不等于完整合规认证。
- 检查了浏览器手机尺寸模拟，未做实体手机测试。
- 首屏和横条现已使用真实素材，其他图片/Logo 仍为占位方案；后续新素材需检查裁切、对比度与加载性能。
- 点餐、地图、社交均核对目标 URL；未下单、支付、发布网站或切换域名。

Feature video verification (2026-11-29): build and static checks passed. Browser checks at 1440×900, 768×1024, and 390×844 found no horizontal overflow and three 9:16 cards. Confirmed all three sources play, shared pause works, flipping pauses the hidden video, offscreen videos pause, and reduced motion avoids initial video fetching while allowing explicit playback. Feature pin is removed on tablet/mobile. Screenshots: .qa/features-desktop-final.png and .qa/features-mobile-final.png. Design detector reported only the existing Montserrat font choice; preserved the established typography.

## Review heading and appetite photos — 2026-11-29
Build and existing static checks passed. Browser checks: 1440px title/body both34.56px, 600px both24px, 390px both21.6px. All five images loaded in correct order at 1200×900; card media is4:3 and contains the whole image. Desktop scroll reaches the final drink card; mobile horizontal scroll also reaches it. No page horizontal overflow at checked widths and no browser errors reported. Inspected imagegen results against input photos and reviewed desktop/mobile screenshots. Existing Montserrat design-detector warnings remain intentionally unchanged. QA captures: .qa/reviews-updated-desktop.png, .qa/reviews-updated-mobile.png, .qa/picks-updated-desktop.png, .qa/picks-updated-desktop-end.png, .qa/picks-updated-mobile.png, .qa/picks-updated-mobile-end.png. AI relighting is a derivative edit, not a pixel-identical cutout.

## Homepage real map check — 2026-11-29
Verified actual Google street map and Bao Noodle marker in desktop and390px mobile browser captures. The iframe loads lazily; the persistent directions link remains usable independently. English mobile map capture: .qa/map-home-mobile-loaded.png.

## Menu photograph check — 2026-11-29
Three original-resolution photos load at1726/1920/1726px; names, anchors and workbook prices match their intended dishes. Cheese-pork text entry remains. Existing checks still pass58items/63variants. Desktop/mobile image captures: .qa/menu-hd-desktop.png and .qa/menu-hd-mobile.png. No horizontal overflow on mobile.

## Gallery video check — 2026-11-29
Verified seven cards in attachment order, three/two/one-column layouts at1440/820/390px without horizontal overflow. First row autoplays muted; lower rows have no src until near visibility. Manual pause/play and offscreen pause checked, including scrolling to last film. Reduced-motion reload keeps all7 paused with readyState0; manual play works and a user pause persists. All cards have native controls and posters. Trimmed outputs verified H.264720×1280 with AAC stereo and exact15.60/15.00s durations. Captures: .qa/gallery-notes-desktop.png and .qa/gallery-note-mobile.png. Browser errors empty in inspected sessions. Detector reported only existing Montserrat font warnings; established typography retained.

## 2026-11-29 — Brand refresh validation
- npm run build, npm run check and node --check src/site.js passed; Impeccable detector returned no findings for new brand CSS, template and script.
- All four routes checked at 390 and 1440 px: no horizontal overflow; correct logo loaded; all three shared online groups present; body background rgb(232,105,58). Header also checked at 768 and 1060 px with no internal overflow.
- Five marquee WebPs load at 1200×900; interior image decodes at 2400×1600. Screenshots inspected for header, footer, delivery dialog, mobile introduction, menu reading area, and interior background.
- Delivery modal: opens from desktop/mobile ordering, locks body scrolling, Escape closes, focus returns to trigger. Verified provider links remain external new-tab links.
- Actual navigation activates route-leaving, reaches Gallery/Menu, and overlay becomes hidden after entrance fade. Browser Back restores without stuck overlay.
- Reduced-motion mode hides the transition and leaves hero video paused. Gallery retains seven video notes. No browser console errors reported.
- Existing internal anchors, menu counts (58 items / 63 prices), telephone, opening hours and pickup URL checks pass.
- Preview continues at http://127.0.0.1:4173/ . Evidence: .qa/brand-*.png.

## 2026-11-29 — Palette rollback / square menu checks
- Build and existing check passed (four routes, anchors, 58 items, 63 prices, ordering URL and opening hours).
- Nine distinct recommendation item IDs resolve to real menu records. All nine local assets exist and are square 1200×1200.
- Desktop 1440 px: three columns, every image measured 313×313, no horizontal overflow. Mobile 390 px: two columns, square images, no overflow. Rendered screenshots inspected at both sizes.
- Clicking the spicy beef noodle photo sets the matching item hash, positions the item at the 170 px mobile offset, and highlights Noodle Soup.
- All four pages measured original body rgb(255,250,243), footer rgb(44,26,14). Homepage picks restored rgb(253,235,208); Good things retains rgb(232,105,58). Header fits at 1060 px.
- Browser errors empty. Impeccable detector returned no findings. Evidence: .qa/menu-square/.

## 2026-11-29 — Footer / Contact verification
- Build and existing route/menu/link checks passed. All four generated footers are identical. Home and Contact iframe URLs match.
- Inspected desktop 1440px and mobile 390px footer screenshots; mobile scrollWidth equals viewport width. Footer delivery link opens the two-provider modal and Escape closes it. Browser errors empty.
- Contact photo decodes at 2400×1600; no main-content placeholders remain. Live Google Maps screenshot shows the Bao Noodle location pin and nearby streets.
- Screenshots: .qa/footer-zen-desktop.png, .qa/footer-zen-mobile.png, .qa/contact-kitchen.png, .qa/contact-live-map.png.
