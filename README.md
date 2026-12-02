# Fit-ro homepage preview

A portable, buildless Persian RTL recreation using large athletic portraits behind the existing Persian sections, Fit-ro's black/orange identity, all-glass interface surfaces and Fit-ro's original walking silhouette with a refined gait, a spatial color mask and an end-of-page celebration.

## Preview

Open homepage/index.html directly, or run from this folder:

    python -m http.server 8765 --bind 127.0.0.1

Then visit http://127.0.0.1:8765/homepage/ . Direct file navigation was blocked by the browser tool, so the localhost version is the verified preview. Gym search, account, packages and navigation links lead to the existing WordPress pages. The map is a local preview image, not a live gym-results map.

## Files

- homepage/index.html: portable page.
- homepage/home-content.html: shared body markup for the PHP adapter.
- homepage/styles.css and homepage/app.js: scoped visual behavior and progressive enhancement.
- homepage/assets/walker-core.js: original Fit-ro geometry and gait functions, wrapped for reuse without the old homepage DOM.
- wordpress/page-fitro-home.php and wordpress/README.md: additive WordPress page-template integration.
- REDESIGN-CHECKLIST.md: page-by-page progress.
- research/HOMEPAGE-QA.md: actual checks, exceptions and remaining integration limits.

If updating markup, keep index.html's .fitro-page body and home-content.html in sync. The adapter reads home-content.html. The included PHP is not a live site update, and compatibility with the actual Fit-ro UI plugin must be checked on staging.

## Image, font and animation sources

All runtime images and scripts are local. Fitness photographs are now posed athletic portraits behind existing sections. Source JPGs and rejected assets stay in the workspace; the ZIP includes only used runtime assets. Each portrait has 960, 1600 and source-width WebP variants.

- Hero: Foad Shariyati — Muscular Man Posing in Gym with Confidence. https://www.pexels.com/photo/muscular-man-posing-in-gym-with-confidence-31329760/
- Strength background: Jyron Barclay — Powerful Female Athlete Posing in Gym Setting. https://www.pexels.com/photo/powerful-female-athlete-posing-in-gym-setting-32560027/
- Boxing background: Alexa Popovich — Muscular Man with Tattoos. https://www.pexels.com/photo/muscular-man-with-tattoos-14898708/
- Flow background: Pedro Furtado — Athletic Woman Posing in Sunlit Gym Outfit. https://www.pexels.com/photo/athletic-woman-posing-in-sunlit-gym-outfit-29138818/
- Membership background: Jaime Blanchart — Topless, Muscular Man Portrait. https://www.pexels.com/photo/topless-muscular-man-portrait-20337692/
- Coaching background: Achi Murusidze — Athletic Woman Posing Confidently in Gym Setting. https://www.pexels.com/photo/athletic-woman-posing-confidently-in-gym-setting-35649991/
- All six portraits: Pexels License, https://www.pexels.com/license/ . Credits also appear in the footer under ‘منابع تصاویر’. These are illustrative athletic portraits; no Fit-ro affiliation or verified professional status is asserted.
- Logo/character reference: Fit-ro. The character's recognizable headband, dumbbell and palette remain; its connected pose rig has been rebuilt. Original source is retained in research/source; rejected implementation in research/walker-rejected-v3.js.
- Map: local OpenStreetMap tile mosaic around Tehran. https://www.openstreetmap.org/copyright . Attribution remains below the map.
- Font: self-hosted Estedad from Fit-ro's bundled assets; SIL OFL notice in homepage/assets/OFL-Estedad.txt.
- Runtime animation: locally bundled GSAP 3.15.1, https://gsap.com/standard-license/ . Notice in homepage/assets/LICENSE-GSAP.txt; original JS copyright header retained. No CDN or build step is required.
- Installed guidance: official gsap-core and gsap-timeline skills, plus OpenMontage svg-character-animation. See research/INSTALLED-MOTION-SKILLS.md.

Strength/boxing/flow links retain their existing directory destinations. Hovering or focusing a category previews the corresponding portrait. Purchase, account, map and support routes remain intact.

## Delivery limits

The preview reflects the public content/prices observed during research. The PHP adapter must connect the pricing summaries to the current product/credit data and be checked with the installed Fit-ro plugins before production activation. No login, credit-purchase, payment or check-in backend was replaced.

