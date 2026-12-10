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


## 2026-11-30 — Marquee pointer interaction correction
Removed inert from the seamless-loop duplicate group because it disabled pointer hit testing and text selection when the repeated first dishes entered view. Duplicate links remain aria-hidden with tabindex=-1 to avoid redundant keyboard/screen-reader entries. All dish titles support text selection; native media/link dragging is suppressed. Keyboard focus still reveals original cards, but pointer focus no longer repositions the carousel during text selection. Verified hover scaling on the duplicate Pan-Fried Pork Buns and Rainbow Dumplings and actual mouse-drag selection without navigation.


## 2026-11-30 — Homepage contact block inspired by Easy Joy
Homepage Come on over now follows the supplied Easy Joy See you on Mulberry reference: left-aligned large heading, stacked address/hours/phone and rectangular actions, with a large rectangular Google Maps embed on the right and a separate light footer link strip. The section uses Bao orange #E8693A, white heading, dark brown readable body copy, white buttons and deep-orange #AD401B button text. Bao's 110 Bowery address, seven-day schedule including Wednesday closure, phone, ordering and directions links are retained. The live map continues to locate Bao; no Easy Joy business content is copied. Below 768px, details stack above the map. Rules are scoped to .home-contact, leaving the standalone Contact page unchanged.
Verification: build/check and whitespace checks passed; desktop 1440px and mobile 390px renders inspected with no horizontal overflow, live Google map tiles and Bao marker verified, delivery dialog tested, and the Contact page retains its existing cream layout. Reference: https://www.easyjoybuffet.com/ and the user-supplied screenshot.


## 2026-11-30 — Gallery category chapters
User confirmed through grilling: retain Gallery and all existing nine media tiles, add A table worth gathering around above that wall (gathering around in real Montserrat 700 italic), and append Bao & Dumplings, Noodles & Soup, Skewers & Sides. A nonsticky pill navigation links All Moments and each chapter. Each new chapter has a heading, one sentence of menu-grounded English copy and three photo placeholders, with no lightbox or image links. All nine new photos await user-supplied assets; records live in data/gallery-sections.json.
Layout follows the verified Easy Joy Gallery reference: 12-column desktop grid, large frame spanning six columns and two 9:16 frames spanning three columns each; large frames alternate left/right/left. At <=1000px the large frame becomes full-width 4:3 above two portrait frames; gap is 20px desktop and 12px below 600px, corners 8px. Existing nine-tile geometry and materials remain unchanged. Cream background, Bao colors and typography continue.
Validation: build/check and internal-anchor checks passed. Desktop 1440px and mobile 390px chapter renders inspected, reverse ordering and mobile stacking measured, all category destinations verified below the fixed header, no horizontal overflow or browser errors. Design scanner's font warning is intentionally retained because Montserrat is the approved existing brand typeface.

## 2026-11-30 — Bao & Dumplings supplied media
Replaced this chapter's three placeholders with the user-supplied full-length bao preparation video, Chicken Pan-Fried Buns and Soup Dumpling photos, in that order. Preserved existing desktop large-frame proportions and mobile 4:3 main frame, with two portrait photo frames. Video is cover-cropped at 50% 65% to emphasize the steamers; photos focus on the buns and lifted dumpling. Chapter records now use media to support mixed content. The other two chapters retain their six placeholders.
Converted the 18.47-second 120fps HDR HEVC MOV to a 720x1280 30fps SDR H.264 MP4 (7.46 MB), with faststart and no audio; original source untouched. A frame from the converted video supplies the poster. Photos are WebP at source resolution. Extended existing Gallery playback behavior to chapter videos: muted looping when visible, pause offscreen or for reduced-motion, no playback controls, image links or captions.
Validation: build/check and git diff --check passed. Desktop 1440px and mobile 390px inspected; video duration 18.466667 seconds, successful decoding, autoplay, mute, loop and controls=false verified. Offscreen and reduced-motion pauses passed, both photos loaded, mobile large frame measured 343x257 above two 166x294 frames, no horizontal overflow or browser errors.

## 2026-12-01 — Noodles & Soup supplied photos
Replaced all three Noodles & Soup placeholders with the user's photos in upload order: Pan-Fried Pork Chop Noodle Soup in the large frame, Pan-Fried Pork Chop Potato Noodle Soup and Jumbo Shrimp Potato Noodles Soup in the small frames. Preserved the alternating desktop layout (large frame on the right) and mobile large-first layout. Converted to WebP at original dimensions, with cover positioning focused on pork chop and shrimp. No image links or captions added; Skewers & Sides retains its three placeholders.
Validation: build/check and whitespace checks passed. All three images loaded at their original dimensions; desktop 1440px and mobile 390px crops visually inspected, no horizontal overflow or browser errors. One initial desktop anchor wait timed out during viewport initialization; subsequent browser measurement confirmed the section at 120.3px below the viewport top.

## 2026-12-01 — Noodles & Soup clarity and lighting
After grilling approval, edited all three original JPEGs using built-in image_gen. Large pork chop noodle soup: warm soft upper-side key light and gentle fill, improved clarity. Both smaller photos: deep focus across food, bowl rims and wood background, warm coherent grading. Preserved overall composition and main ingredients; fine textures are AI reconstructed rather than recovered original detail. New versioned WebP files retain previous original WebPs for rollback; PNG masters and exact prompts are in downloads/noodles-enhanced/. Gallery grid, crop positions and order unchanged.
Outputs: large 1536x1024, small images 1448x1086 each. Build/check and whitespace checks passed. Desktop 1440px and mobile 390px inspected; all enhanced assets loaded at expected dimensions, no overflow or browser errors.

## 2026-12-01 — Skewers & Sides supplied media
Replaced the final three placeholders with the user's full skewers seasoning clip, Fried Wings (4) and Crispy Chicken photos in upload order. Video uses the existing large frame, cover position 50% 55%, muted looping, offscreen/reduced-motion pause and no controls. Converted full 25.966667s HDR HEVC clip to SDR H.264 720x1280 at 30fps with faststart and no audio, preserving original MOV. Poster is from 12 seconds.
Edited both photos through built-in image_gen to match the approved warm soft key light and gentle fill, with clear food and background. Kept main plating, four wing pieces, basket and chicken serving bowl; fine detail is AI reconstructed. PNG masters and exact prompts saved in downloads/sides-enhanced, versioned WebP copies in public/assets/gallery. Original user files untouched.
Validation: build/check and whitespace checks passed. Desktop 1440px and mobile 390px renders inspected, image loading and no horizontal overflow verified, video duration/decoding/mute/loop/no controls checked; normal-motion autoplay, reduced-motion pause and offscreen pause passed. Gallery now has zero photo placeholders. Browser reported no errors.

## 2026-12-01 — Bao & Dumplings photo lighting and clarity
Edited the original Chicken Pan-Fried Buns and Soup Dumpling photos with built-in image_gen to match the approved warm soft side lighting, gentle fill and clear texture of the other Gallery chapters. Retained main dishes, composition and serving ware; fine details are AI reconstructed. Saved versioned enhanced WebPs and PNG masters plus prompts in downloads/bao-enhanced; original images remain available. Updated only the two Bao image records and dimensions (1536x1024, 1448x1086), preserving video, layout and crop positions.
Validation: build/check and whitespace checks passed. Enhanced image loading and desktop 1440px / mobile 390px renders verified; no overflow or browser errors. Retook mobile capture after anchor positioning settled to verify the correct section.

## 2026-12-01 — Gallery chapter description typography
All three chapter descriptions explicitly inherit the site's Montserrat font and use medium weight 500, with existing text-orange #AD401B (shared with homepage contact buttons) for legibility on cream. Built successfully, all three computed styles verified in browser, heading render inspected. Layout and copy unchanged.

## 2026-12-01 — Homepage wording and text colors
Changed Bao chapter copy from colorful dumplings to steamed buns. Homepage Come on over contact details now inherit white, including address, hours and phone. Map footer link is white on the section orange to keep it visible; orange-on-white ordering buttons remain. Guest review heading, quotation mark, review body and attribution now use the same #AD401B text orange as Gallery descriptions.
Validation: build/check passed; browser computed colors verified for every contact detail and review paragraph, exact Bao wording verified, rendered contact/review styles inspected.

## 2026-12-01 — Contact store section colors
Changed the A little Bao. A lot to love. section background to brand orange #E8693A and body paragraph to white with font-weight 700 as requested. Build and whitespace checks passed; browser computed styles and rendered section verified.

## 2026-12-01 — Contact details orange panel
User confirmed through grilling: only the screenshot's address/phone/hours/buttons region becomes orange with bold white text and pale white dividers; keep Meet us on Bowery intro and map unchanged. Wrapped standalone contact's first two children in .contact-details, a full-width orange panel that inherits the existing desktop columns and mobile single column. Address, phone, Opening hours, time-zone note and daily hours use white at weight 700. Three existing pill buttons use white backgrounds, deep orange bold text, cream hover and visible white focus rings; labels and destinations retained.
Validation: build/check and whitespace checks passed. Desktop 1440px/mobile 390px styles and renders inspected, no horizontal overflow or console errors. Verified map area still cream, all details white/700, button labels/colors/radii/URLs, and Order Delivery opens the existing dialog.

## 2026-12-01 — Homepage headline wave entrance
User clarified the requested twist is a traveling wave. Replaced the short fade/slide reveal with per-letter vertical waves and subtle rotation/skew across the three existing headline rows. Adjacent letters start 55ms apart, rows 100ms apart, peak travel is 22% of font size with 8-degree local rotation; oscillations decay to rest in exactly 3.5 seconds. Preserved the heading's accessible full-text label and visible no-JS/reduced-motion fallback. Plays once per page initialization, including refresh and cross-page Home navigation; same-page Home scroll does not replay. Runtime reduced-motion changes clear transforms, and motion preference changes do not retrigger a completed entrance.
Validation: build/check and whitespace checks passed. Desktop 1440px/mobile 390px keyframes inspected; browser verified varying per-letter heights, 3.5-second non-repeating timeline, no mobile clipping over 50ms samples, no overflow, cleared transforms after natural completion, same-page Home does not replay, cross-page Home does play, and initial/runtime reduced motion is static. No browser errors.

## 2026-12-01 — Directional story and review entrances
Replaced the shared short upward reveal for story title/copy with opposing horizontal entrances: heading from left, copy from right, each 1.6 seconds with power2 easing and responsive travel capped at 110px (5.5vw). Added a 1.4-second, 48px upward entrance to the review-slides container so the carousel retains independent control of quote visibility. Each reveal runs once when entering the viewport and clears temporary transform/opacity; reduced-motion mode leaves content static.
Validation: build/check and whitespace checks passed. Desktop 1440px/mobile 390px checked for directions, durations, final positions and no overflow. Review-next still advances to 2/3 with exactly one visible quote. Reduced-motion computed styles confirm untransformed, opaque content. No browser errors.

## 2026-12-01 — Two soup carousel additions
Added the user's Special Wonton Soup and Hot & Sour Soup after the five existing carousel dishes, preserving the shared rounded frames, selectable labels, hover zoom, scrolling and menu-anchor navigation. Edited both supplied photos with built-in image_gen to match the existing cream studio backgrounds, soft upper-left lighting, gentle fill and natural contact shadows. Original files untouched; edited PNG masters and exact prompts are saved in downloads/marquee-soups, with 1200x900 WebP website assets. Updated the required carousel count check to seven.
Validation: build/check and whitespace checks passed. Browser confirmed seven originals and seven loop duplicates, loaded images, matching menu anchors, 1.06 hover zoom, selectable labels and no horizontal overflow at 1440px and 390px. Desktop/mobile renders inspected; no browser errors.

## 2026-12-01 — Yelp location and hours alignment
Aligned opening hours with the user's Yelp Location & hours screenshot: Monday–Thursday 11:00–22:30, Friday–Saturday 11:00–23:30, Sunday 11:00–22:00, America/New_York. Wednesday is now open. Verified the existing 110 Bowery, New York, NY 10013 address matches the screenshot across contact panels, footer, map query and structured data. Yelp URL could not be retrieved, so the supplied screenshot is the source. Homepage/contact hours and all pages' Restaurant structured data derive from data/site.json. Updated existing validation for all seven days and schema address/hours. Excluded source-media downloads and local environment files from deployment uploads; website-ready media remain in public/assets.

## 2026-12-02 — Shared footer alignment and larger logo
Confirmed through grilling: keep existing dark/white styling, content and copyright across Home, Menu and Contact. Enlarge the horizontal logo without distortion; align desktop logo/location/two-column navigation at their top edge, with equal-width link dividers and shared row heights. Desktop logo now reaches 450px (previously 340px); mobile fills the content width. Tablet retains logo/location above the links, mobile stacks logo, location and two-column links. CSS subgrid keeps paired dividers aligned even when a narrow-screen label wraps. No content or destination changes.
Validation: build/check and whitespace checks passed. Inspected desktop 1440px, tablet 1024px and mobile 390px renders; verified all three pages share the footer and 11 links, desktop logo is 450px and three top edges match. Checked 320px for no horizontal overflow and synchronized link row boundaries. No browser errors.

## 2026-12-02 — Footer address below logo
Grouped the shared footer logo and location details in one left-aligned block, placing address/phone below the logo with 28px separation. Desktop/tablet keep the two navigation columns alongside; mobile stacks the identity block above navigation. Retained the 450px desktop logo, colors, copy and destinations. Build/check passed; desktop and mobile renders verified equal left edges, correct vertical order and no horizontal overflow.

## 2026-12-03 — Menu row photography
Added 52 matched MealKeyway dish photos to existing menu rows; retained all sections and prices. Source IDs/URLs in data/menu-images.json, six unresolved entries in MENU-MISSING-IMAGES.md. Category links have a 44px minimum width and height. Original photos optimized as local WebP. Build/check and image decoding passed; browser rendering could not be verified because Edge exited during startup. Existing detector warnings concern unchanged typography and decorative borders.

## 2026-12-03 — Contact inquiry layout
User confirmed through grilling: retain Bao styling; Let's talk. heading and phone/Instagram/address strip; View hours & directions links to /#visit. Two unconfirmed help cards appear only in local builds (omitted when VERCEL=1 or NODE_ENV=production); no Catering or assumed business categories. Send us a message. has email/message required and name optional, with a disabled fieldset and explicit not-open status until a receiving email and delivery service are configured. No message submission or success claim is implemented. Activation requires real email delivery and receipt testing, with values retained on failure. Homepage final visit block now includes the map and seven-day hours; Contact no longer duplicates these or the store/about panel. Footer entry is now Contact.
Validation: local and production build/check passed; production draft-card exclusion verified. Desktop and 390px contact renders inspected; no horizontal overflow, two local draft cards, disabled form confirmed. Homepage #visit has seven days and a map. Detector warnings are existing unrelated font/border choices.

## 2026-12-03 — Uniform menu photography
User approved all menu food photographs on exact solid #FF963D, without gradients, while keeping homepage imagery unchanged. Reused 26 existing transparent imagegen assets; generated 28 additional cutouts with built-in imagegen. Composited 54 independent 960x640 lossless WebP assets over RGB(255,150,61), verified exact corner pixels. All 58 menu entries now have images; recommendations and top buns/cheese feature share the same menu-only palette. User supplied/approved cheese buns, shrimp dumplings, fries and pork skewers. Noodle combo uses its source dishes with all promotional text/prices removed. Cheese image is shared by both cheese-bun menu entries. Master cutouts, source mapping, original images and exact prompts are in assets-source/menu-updates; delivery files in public/assets/menu-orange. Build/check passed, all 58 row images loaded, all main menu images use the new directory and desktop has no overflow. Mobile noodle-combo section visually checked.

## 2026-12-03 — Restore menu studio lighting
User requested depth after the exact flat orange pass. Relit all 54 unique menu photos with built-in imagegen, using one shared cheese-bun lighting reference: soft upper-left key, gentle right fill, vessel contact shadows, lower-right cast shadows and restrained orange tabletop illumination. This supersedes exact per-pixel flat #FF963D; orange remains the common base hue with natural light variation. Delivered 58 menu rows plus recommendations and top feature through independent public/assets/menu-lit assets, leaving homepage imagery untouched. Masters and exact prompts/results are in assets-source/menu-updates/lit and relight-prompts.json. Display media at 3:2 to preserve complete photos without flat-color letterbox bands. All 58 row photos and every main menu photo decoded successfully. Build/check passed, desktop/mobile renders inspected with no horizontal overflow.

## Content requirement — 2026-12-04

Do not advertise a no-tipping policy anywhere on the website. Do not use “No tipping”, “No tips”, “Tip-free”, or equivalent Chinese claims in page copy, metadata, image descriptions, or new media. The user has explicitly withdrawn this claim.
