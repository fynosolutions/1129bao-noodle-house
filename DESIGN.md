# Bao Noodle House

## Confirmed direction

Four static pages: /, /menu/, /gallery/, /contact-us/. English first, no accounts, database, checkout or administrative UI. Existing ordering, telephone, maps and social links stay intact. Local preview is this delivery; production/domain migration is separate.

Palette extracted from the supplied workbook: brick #C0392B, orange #E8693A, dark brown #2C1A0E, apricot #FDEBD0 and white #FFFFFF. Montserrat provides the compact heavy display type and readable body copy. Reference colours are replaced by these source colours. Small orange text on cream is avoided for contrast.

Home: full-width red media placeholder and centred oversized headline → looping food strip → overlapping click-to-flip feature cards → generous testimonial → scroll-driven menu category cards → full-width Bowery visit panel → contact/map → dark footer. Desktop motion follows WOK HEY; small screens use normal document scrolling and native horizontal swipe. Reduced motion and no-JS retain all essential content.

Menu: left-aligned oversized title → persistent desktop category directory + numbered long menu sections and text price rows. This follows ZEN's reading structure while sharing Bao's typography, header and footer. A single real menu, without fabricated meal-period tabs.

Gallery: deliberately reserved photo frames with descriptive captions, ready for supplied assets. Contact: readable address, telephone, New York hours and map destination. No fake form.

Revision confirmed after grilling: the hero uses a trimmed food segment from the supplied MP4 with a separately framed mobile version, poster, mute/loop and pause control. The marquee uses five matching real dishes from the ordering page in softly rounded landscape frames. Its separate data/marquee.json avoids unintentionally replacing placeholder images elsewhere. Other image/logo slots remain placeholders. All address/directions actions retain the supplied Google Maps destination. Food imagery is never fabricated.

Motion revision: unify desktop scrolling with a 1.1-second Lenis easing clock and GSAP; use gradual marquee speed changes, distinct overlapping diagonal card trajectories over 2.6 viewports, measured horizontal travel with short entry/exit breathing room, and genuine overlapping review fades. Mobile keeps native scroll. Reduced motion starts with the real video poster and no automatic movement. The live WOK HEY page was challenge-blocked during comparison; the supplied reference report is the motion specification.

Menu authority: 0616 包之面最新菜单 副本.xlsx. Display current prices only. Signature cheese buns are pork; full category allows pork or chicken. Old website supplies the story/reviews/contact information, never supersedes the workbook menu.

## Design review

The defining treatment is monumental, tightly set Bao typography over red, with curved section edges and deliberately staggered media frames. This comes from the supplied reference and actual menu palette, rather than a generic restaurant card grid. Interior pages quieten the motion for reading. Placeholder assets are a known preview limitation, not final restaurant photography.

Feature video update: “Good things come together.” now has three portrait films in supplied order: 包子.mov → Bao buns; 4.mp4 → Dumplings; 3.mp4 → Noodles. Our kitchen is removed. All clips retain their full duration and native 9:16 framing, encoded as silent H.264 720×1280 with fast start. The cards grow to approximately 321×570 at 1440×900, maintain full-frame contain sizing, wrap at tablet widths, and stack on phones. Playback starts only on visible card fronts, pauses offscreen/on flip/tab hiding, and has a shared Play/Pause control by the heading. Reduced motion defaults to posters. Desktop feature pinning requires at least 1000×850 so the taller cards remain accessible.

## Appetite photography update — 2026-11-29
User confirmed five source photos in attachment order: Xiao Long Bao(5).png, Spicy Beef Bone Noodle Soup.jpg, Chicken Skewers(3).png, Mango Pomelo Sago w.Taro Balls.jpg, _25A0274.JPG. Built-in imagegen edits unify a warm cream matte backdrop and soft upper-left key/right fill while retaining recognizable food and original vessels. All images use 4:3 full-subject compositions. The tall drink deliberately has more side space. Source downloads are unchanged; full-resolution edited masters and exact prompts live in assets-source/picks/. Web versions live in public/assets/picks/ (1200×900 WebP, five files totaling 517346 bytes). data/picks.json isolates these photos to Follow your appetite. Existing category names, links and motion remain.

The review heading and body share --review-font-size: default clamp(1.4rem,2.4vw,2.5rem), 1.5rem at ≤767px, 1.35rem at ≤420px. Existing heading wording and color remain.

## Maps, menu photographs, and video notes — 2026-11-29
The homepage contact section now embeds the verified Bao Noodle House Google Map at110 Bowery. Its separate Open Google Maps link retains the supplied destination; map UI requests English. Contact page was outside this map-replacement scope.

Menu spotlight photos use matching original files from the ordering service, not its344×193 previews: pork buns1726×971, soup dumplings1920×1080, peanut noodles1726×971. Origins and target menu IDs live in data/menu-spotlights.json. User confirmed that the cheese-pork spotlight becomes Soup Dumplings(6), because the ordering service only supplies vegetarian cheese buns. Existing Excel menu body, variants, prices and pork cheese-bun row are retained. Source photographs are preserved without generative reconstruction.

Gallery now consists of seven orange paper notes (#E8693A), in supplied attachment order, with original9:16 films, subtle tilted paper styling, and content-specific English captions. Desktop uses three columns, tablet two, phone one. data/gallery.json holds titles, source filenames and poster times. Native controls expose pause, audio and fullscreen; explicit Play/Pause buttons support keyboard access. Visible clips autoplay muted, offscreen/tab-hidden/menu-hidden clips pause, user pauses persist, and reduced motion starts with posters. Original audio is retained as AAC, with H.264720×1280/30fps/fast-start browser deliveries. User-approved trimming removes only black/text outros: 全呈现.mov ends at15.600s, 锅贴.mov at15.000s. All other clips retain their full timelines and original in-frame graphics.

## 2026-11-29 — Approved orange brand refresh
- Main background: #E8693A on Home, Menu, Gallery and Contact. Dark brown type; cream retained for menu reading and food photography. Overrides are in src/brand.css, appended by scripts/build.mjs.
- Full supplied bilingual logo: transparent PNG with tightly cropped margins; shared header/footer and route transition. Master edits and exact prompts: assets-source/brand-refresh/edit-prompts.json.
- Homepage marquee: five 1200×900 WebP images, warm cream matte surface, upper-left soft key and right fill. Original dish mapping remains in data/marquee.json. AI enhancement may subtly change fine photographic/printed details.
- SEE YOU AT BAO: supplied open-kitchen interior, 2400×1600 WebP, cover crop and dark readability overlay.
- Shared Find Bao online footer: Reviews & maps (Google Maps), Follow us (original Instagram/Facebook), Delivery (DoorDash/Uber Eats). Catering intentionally absent per Q6. No verified Grubhub merchant URL was found, so it is omitted.
- Pickup opens the existing MealKeyway URL. Delivery opens an accessible native modal with verified merchant links; without JavaScript, the anchor reaches footer Delivery links.
- Route transition: user-approved orange + Bao logo, 240 ms exit and 240 ms entrance. Reduced motion skips it. Easy Joy's dynamic transition could not be verified due to its security checkpoint; this is the approved alternative, not a claim of exact replication.
- Sources: https://www.easyjoybuffet.com/gallery/ ; https://www.doordash.com/store/bao-noodle-house---110-bowery-41738379/ ; https://www.ubereats.com/store/bao-noodle-house-110-bowery/S5WSp93WVi2wCFP2H-mHUA . Existing social links retained from supplied original-site data.

## 2026-11-29 — Palette rollback and nine square menu recommendations (latest)
This decision supersedes the previous orange-dominant palette. Restored paper #FFFAF3 body, apricot #FDEBD0 picks/mobile navigation, red #C0392B actions, dark brown footer and original orange feature/gallery notes. The supplied logo, shared online footer, delivery selector, interior photograph and approved short logo transition remain. A small cream backing keeps the black logo legible on hero photography and the dark footer.

Menu follows the Zen reference's left directory + right long menu, square image grid, dish names and red prices. A distinct Recommended dishes section contains nine real Bao dishes in a desktop 3×3 grid; mobile uses two columns (one below 361px). Recommendations cover existing menu categories and link to their precise item anchors. Titles and prices are rendered from data/menu.json, not duplicated.

Square image set: pan-fried pork buns, soup dumplings, peanut noodles, rainbow dumplings, braised pork noodles, lamb skewers, spicy beef bone noodle soup, chicken skewers, mango pomelo sago. All 1200×1200 WebP, consistent warm cream matte backgrounds and soft studio lighting. Edited using built-in image_gen; originals and prompts in assets-source/menu-square/edit-prompts.json, delivery files in public/assets/menu-square/.

Reference: https://zenramensushiny.com/menu/ plus the user's supplied ZEN layout document. Current text/structure was accessible via web fetch; the interactive browser encountered a Vercel checkpoint. No Zen food photos, pricing or business offerings were copied.

## 2026-11-29 — Shared footer / Contact update
- The supplied Zen footer screenshot supersedes the previous Find Bao online columns: a single dark footer has the full Bao logo at left, real address/telephone in the middle, and two columns of arrow/divider links at right. Existing real social/map/delivery links remain; no Zen-only services are added. Logo uses a white CSS treatment for the dark background.
- Contact now uses the same live Google Maps embed and caption as Home. The open-kitchen photo supplied as 室内环境_开放厨房2.jpg replaces Contact's store placeholder; public/assets/brand/open-kitchen-contact.webp is 2400×1600, preserving the original 3:2 frame.

## 2026-11-29 — Header, transition and appetite colors
- Homepage header now has the same full cream #FFFAF3 background at the top and after scrolling, with dark navigation text and the regular ordering buttons. Removed the isolated logo backing at the hero top.
- Route transition background now matches the navigation cream #FFFAF3; timing and supplied logo unchanged.
- Follow your appetite background uses #E8693A, exactly matching Good things come together, per the latest user instruction.
- Verification: build/check passed. Browser measured matching top/scrolled header and transition colors; picks and feature colors both rgb(232,105,58). Desktop/mobile have no horizontal overflow; screenshots inspected; no browser errors.
