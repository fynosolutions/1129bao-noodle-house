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

## 2026-11-29 — Four Instagram films at the start of Gallery
User confirmed 1B/2A/3A/4A through grilling: prepend the four downloaded reels in supplied link order, retain Gallery's existing inline autoplay and native controls, make all four additions silent, and add an English title plus one-sentence description to each. The new cards are A Table to Share, Noodles, Bao & Tea, Dumplings Up Close, and Bowls & Bites. Captions describe visible food and dining content without repeating in-video promotional offers.

Gallery now has eleven cards, retaining the original seven entries and their order. Existing orange paper styling and desktop three / tablet two / phone one-column layouts remain. Original downloads are preserved; new H.264 fast-start files and chosen posters live in public/assets/gallery, with source links and poster times in data/gallery.json. Audio is removed from all four web copies; the full video streams are retained, capped at 720px wide without upscaling the 360px source.

Validation: build/check passed; all new videos decoded without errors and have no audio streams; original seven data entries match HEAD. Desktop 1440px and phone 390px checks confirm ordering, controls, muted looping autoplay, pause/resume, offscreen pause, and no horizontal overflow. Rendered desktop/mobile layouts inspected.


## 2026-11-29 — Homepage Gallery (supersedes standalone paper notes)
User confirmed the Good Coconut layout through grilling: Gallery now appears after SEE YOU AT BAO and before contact/map. It contains the first five entries of data/gallery.json, interleaved with four explicitly labeled photo placeholders (nine tiles total); remaining source entries are retained for later use. Bao colors and Montserrat remain. Individual captions and tilted paper treatments are removed.
Desktop uses four columns, a first tile spanning two columns and two rows, 4:5 small tiles, 18px corners and 16px gaps. At <=800px it becomes two columns with a 4:3 full-width first tile; <=560px gaps become 10px. Source videos use centered cover crops as approved. Visible videos autoplay muted with a simple accessible Play/Pause control, pause offscreen, and respect reduced motion. No lightbox or media navigation is added.
Header, mobile and footer Gallery links use /#gallery. Same-page clicks scroll smoothly with the existing scroll system; cross-page links land on the homepage section. /gallery/ is a redirect-only static fallback, with permanent redirects configured for Vercel. Reference layout verified from https://goodcoconutusa.com/brand.css.
Validation: build/check passed; rendered 1440px and 390px layouts inspected, 768px breakpoint measured. No horizontal overflow at these widths. Cross-page mobile navigation, legacy redirect, autoplay, manual pause/resume, and reduced-motion pause verified in Edge. Four photo placeholders remain intentionally pending supplied photos.


## 2026-11-29 — Supplied Gallery photographs
Replaced all four Gallery photo placeholders in attachment order: 煎包.jpg, 菜品_鲜肉云吞汤.jpg, 咸豆花.jpg, 全家福照片.jpg. Original photographs are used without generative edits; delivery WebP copies are capped at 1600px on the long edge. Source paths, accessible English descriptions, dimensions and focal positions are in data/gallery-photos.json. Portrait bao/wonton frames favor the lower food subjects (65% vertical position); tofu and the table spread use centered cover crops. The approved nine-tile layout, five videos and navigation remain unchanged.

Follow-up: user requested removal of Gallery Play/Pause buttons. Gallery videos now autoplay silently without visible controls; offscreen, hidden-tab and overlay pauses remain. Reduced-motion and blocked-autoplay visitors see the original posters. Hero and other sections retain their existing controls.


## 2026-11-29 — Home / Gallery scroll correction
Reproduced Home reloading the homepage from /#gallery: the old anchor handler required a hash, so the Home link fell through to native page navigation. Home and the logo now scroll to the top in the existing document; Gallery scrolls to its section without invoking a route overlay. Same-document anchors are handled before page transitions, and cross-page Gallery links bypass the branded transition. Initial font/load hash alignment is limited to the original incoming hash and stops once the visitor navigates or interacts. Browser Back to the hashless homepage restores the top. Long anchor journeys use a distance-based 0.8–2.2 second ease-in/out instead of the wheel easing's fast initial leap.
Validation: npm build/check passed. Desktop 1440x1000 and mobile 390x844 Home → Gallery retain the document, never show the transition overlay, close mobile navigation and land below the fixed header. Desktop sampled scroll positions showed no directional reversals; rapid Gallery → Home → Gallery clicks, browser Back and reduced-motion anchors passed. No browser errors.
