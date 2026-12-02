# Homepage verification

## Scope and result
Portable Persian RTL homepage completed on 12 November 2026. The existing live WordPress site was not changed. WordPress PHP template included for staging integration; PHP/WordPress runtime execution is unverified because neither is installed/attached here.

## Browser checks
- No horizontal overflow at 320, 375, 414, 768 and 1440 px.
- Final design inspector at 1440, 768 and 390 px: zero FAIL findings with the documented brief-specific allowances below; no broken images, body reading size 16 px, maximum measured heading length two lines.
- Final desktop, tablet and mobile fold/page screenshots were opened and visually reviewed.
- Menu opens and closes; Escape restores the menu trigger focus.
- Neighborhood shortcut sets the search input and selected state.
- Sport selection works. Search destination verified by locally intercepting navigation; no search request was sent during this check. Destination uses the real /gyms/ route, city Tehran, active status, grid view and gx_q with the chosen terms. Backend interpretation of combined terms remains the existing WordPress implementation's responsibility.
- FAQ expands; links retain real destinations.
- Pause control stops background animation. Original Smooth Stride geometry changes on scroll.
- Reduced-motion media query verified: ambient animation is none and motion controls are disabled after the media-change event.
- JavaScript syntax checks pass for app.js and walker-core.js. Browser console: zero errors/warnings in the final local page.
- Static lint: zero FAIL; two copy warnings are the existing Fit-ro ‘MORE THAN A GYM’ brand slogan.

## Explicit scanner allowances
Glass, gradients, surface edges and depth are user requirements; the default style prohibitions do not apply. The pricing card titles are actual package names, not decorative eyebrows. Pricing calendar icons describe package validity. Small branding and attribution metadata deliberately remain smaller than running text. Motion is limited to the requested background/walker, the hero image and useful controls; extra entrance animations were not added to meet an arbitrary moving-element count. These account for glass, gradient, shadow, hairline, eyebrow, button-fx, outlined-box, icon-cards, small-text and still-page allowances.

Remaining warnings: warm off-white foreground misclassified as cream palette; responsive/component font-size count; no footage; composition's multiple text anchors; glass navigation. These are retained intentionally. No Equinox video was copied; moving background and original walker supply the motion.

## Render critique
ROUND 2
Seen in one second: a photographic gym opening and a clear Persian discovery action.
Idea (one sentence): Fit-ro's pass and original walking figure connect finding a Tehran gym with a credit-based visit.
Live thing: neighborhood/sport search routes to the actual gym directory; original gait follows scroll progress.
Layout words by section: hero=photographic opening / discovery=form-map split / sports=photographic choices / membership=pass and ordered journey / packages=comparison / coaches=portrait split / FAQ=accordion / close=action / footer=contact and wayfinding.
Scores: design 8.0 · usability 8.0 · creativity 7.0 · content 8.0 → overall 7.8.
Caps applied: the idea is shared with the fitness marketplace category, so creativity is capped at 7. User-pinned glass/gradients override the corresponding stylistic caps. This is a self-review, not an independent award rating.
Top three problems from round 1, now resolved:
1. Broken exported logo in desktop/mobile headers and pass: corrected SVG's boolean HTML attribute for valid XML.
2. Map provider returned an API-key notice as image content: replaced with verified OpenStreetMap tiles and proper attribution.
3. Small Persian reading copy: increased running copy to 16 px and secondary text contrast, then confirmed responsive composition.

## REA provenance
The downloaded REA 6.4.0 repo captured Equinox using its owned-browser scenario provider. Evidence ID: ev_20623a871270edaeaf8f8ef78c6352e7755b68d9bc9a78fb4128f3da003087c2. Canonical evidence and compact interpretation are in research/equinox-rea-evidence.json and research/EQUINOX-REA-SUMMARY.json. Observation: heading sequence, DOM and page structure. Inference: photo-led composition and large heading rhythm improve Fit-ro's introduction. Equinox's source code, commercial imagery and proprietary fonts were not reused.

## Design-direction record
Taste draw: one-motif, seed 802400536. Impeccable seed: 49ff3738. User-pinned Equinox photography, all-glass surfaces, alternating black/orange and real three-package content override incompatible dealt shapes/materials/plan counts. See DESIGN.md. Figma skill was read and its asset/token reuse principles applied; no Figma file/node was supplied or written.


## Direct-file check

The browser tool blocked file:// navigation. Direct-file rendering was not verified; the served localhost preview is the verified entry. The subsequent DOM read remained on localhost and is not file-protocol evidence.

## Homepage revision 2 — 2026-11-12

- Replaced page-height percentage fades with repeating black/orange gradient bands (2200 px desktop, 1600 px mobile). Added brighter secondary text for the orange regions.
- Preserved the original walker gait and added a headband. Its body blends from orange to near-black using the background band at its actual screen position; dumbbell and headband blend from charcoal to orange. Browser samples confirmed both states and repeated switches further down the page.
- Replaced the coaching photograph and hero; added a three-image athletic gallery. Four distinct Pexels photographs are local, with photographer/source/license credits in the footer and README. Professional status of the subjects is not asserted.
- Responsive browser checks at 320, 390, 768 and 1440 px: no horizontal overflow or broken images. Reviewed desktop, tablet and mobile fold/full-page screenshots.
- Original walker headband follows the head geometry. Reduced motion verified with the preference enabled before page load: ambient animation stopped and motion control disabled. Dynamic media-toggle verification was inconclusive in this browser tooling.
- JavaScript syntax checks passed for app.js and walker-core.js. Final design-taste inspection: zero FAIL at 1440, 768 and 390 px under the existing explicit design allowances. Evidence: .taste-skill/revision-2/report.json and research/taste-revision-2.json.
- Portable and PHP-shared body markup remain identical. WordPress/PHP execution remains a staging integration check; no production change was made.

## Homepage revision 3 — wide photographs and smoother walking

- Six distinct athletic photographs, now large scene backgrounds. Two new sources: Antoni Shkraba boxing / Ketut Subiyanto yoga (Pexels; exact source and license links in README and footer). Responsive WebP files use 960, 1600 and source width up to 3200 px. JPG masters remain local but are excluded from delivery.
- Walker retains original silhouette; gait now has longer ground contact, lower swing clearance, relaxed opposing arms, a more upright posture and damped starts/stops. Reviewed eight gait phases plus rest/celebration in research/v3-gait-contact-sheet.png (captured before final standing-leg adjustment).
- Spatial color mask verified: at scroll 290 on desktop, sampled upper-to-lower opacities were 0.1279, 0.4712, 0.8296, 0.9999. At 370 all were 1; at 1400 all were 0. This confirms that the color boundary traverses the figure vertically and repeats with the field.
- End-of-page celebration verified at desktop and mobile: both wrists rise above the head; the figure reaches celebration 1.000 and returns to 0.000 after scrolling away. Mobile checks at 320 and 390 px: no horizontal overflow, no broken images.
- Pause control verified. With reduced motion enabled before load, ambient animation is none, motion controls are disabled, and the bottom presents the static celebration pose. Browser page errors: none in these checks.
- Final design-taste inspection: zero FAIL at 1440, 768 and 390 px with existing explicit user-design allowances. No broken images or horizontal overflow. All final screenshots reviewed in .taste-skill/revision-3-final; report in research/taste-revision-3-final.json.
- PHP adapter now rewrites responsive srcset paths as well as src. PHP execution remains unverified because PHP is not installed here. Shared portable / PHP body markup is identical.

| Before | After | Why |
| --- | --- | --- |
| Small photograph grids | Wide scene backgrounds with glass captions | Matches the requested hero-like photography |
| Abrupt gait activation | Damped stride and a grounded stance | Makes starting and stopping less mechanical |
| One color across the figure | Document-aligned vertical palette mask | Color crosses legs, torso and head in sequence |
| Same pose at page end | Smooth raised-hands finish | Acknowledges completing the homepage |

ROUND 2 (revision 3, final confirmation)
Seen in one second: an athletic photographic opening with a direct Persian gym discovery action.
Idea (one sentence): Large training scenes and Fit-ro's adaptive walking figure connect finding a gym to starting a visit.
Live thing: neighborhood/sport search retains the real gym route; the walker changes color through the repeating field and celebrates completion.
Layout words by section: hero=photographic opening / discovery=form-map split / sports=three wide scenes / training=single wide scene / membership=pass and journey / packages=comparison / coaches=photographic scene / FAQ=accordion / close=action / footer=wayfinding.
Scores: design 8.0 · usability 7.5 · creativity 7.0 · content 8.0 → overall 7.7.
Caps applied: category-shared fitness photography caps creativity at 7; explicit glass and gradient requirements override stylistic prohibitions. Self-review only.
Top three problems from the first inspection and fixes:
1. Coaching crop hid the athlete behind the copy (desktop-page-03): moved the portrait toward the left and opened the crop.
2. Resting/celebration knees looked crouched (gait contact sheet): lifted resting hips and equalized the leg lengths.
3. Three small repeated training photos weakened the requested background treatment: replaced them with one distinct wide training scene.
Remaining limitation: the requested large photo treatment lengthens the desktop page to about ten viewports. Static illustration retains the brand mascot's stylized anatomy.

## Homepage revision 4 — replaces rejected revision 3

User selected large background photographs behind existing sections and requested modeling-style athletic imagery. Six posed portraits are now used; exact creators, licenses and sources are in README and footer. Three motion skills installed and read; see INSTALLED-MOTION-SKILLS.md.

| Before | After | Why |
| --- | --- | --- |
| Repeated framed sports/photo panels | Photos behind existing section content | Follows the user's clarified choice |
| Workout snapshots | Posed athletic portraits | Matches the requested campaign/modeling feel |
| Independently shifted upper body and legs | One connected pelvis and fixed limb roots | Prevents separation during the walk |
| Variable body thickness during scrolling | Consistent character proportions | Avoids deformation during the gait |
| Character crossing the photo edge | Character in the clear gradient gutter | Color contrast follows the visible background |

Verification on final implementation:

- Browser sampled 64 gait phases. 78 planted-foot samples: maximum ground-contact error 0.0088 SVG units, no invalid geometry. Cycle endpoint ankle-position error 0. Four distinct actual animated poses captured while scrolling; stops settle to resting.
- Reviewed research/v4-gait-review.png: eight stride phases, rest and finish. This rig was unchanged after that capture.
- Spatial color-mask stops at scroll 280: 0.0521 / 0.3347 / 0.7010 / 0.9646 from upper to lower figure samples; at scroll 500 all 1, at 1450 all 0. The transition crosses the figure vertically and repeats with the field.
- End state reaches celebration 1.000; both wrists are above the head. Responsive end checks at 320 / 390 / 768 px: zero overflow and zero broken images. Reduced motion disables motion controls and applies the paused class. Browser page errors: none.
- Keyboard category focus changes to the corresponding background portrait; links retain the gym directory destinations. No backend behavior was changed.
- Final inspector: zero FAIL at 1440 / 768 / 390 under the existing explicit user-design allowances; no broken images or horizontal overflow. All final screenshots viewed. Evidence: .taste-skill/revision-4-final/report.json and research/taste-revision-4-final.json.
- Portable / PHP shared body markup identical; runtime scripts and responsive images are included in ZIP. WordPress adapter enqueues local GSAP as an app dependency. PHP execution still requires staging verification.

ROUND 2 (revision 4, final confirmation)
Seen in one second: an athletic portrait and a clear Persian gym-discovery action.
Idea (one sentence): Posed athletic photography frames Fit-ro's existing discovery and credit journey while the adaptive mascot accompanies scrolling.
Live thing: neighborhood/sport search keeps its real destination; category focus previews portrait backgrounds; mascot walks, changes color and celebrates the end.
Layout words by section: hero=portrait backdrop / discovery=form-map split / sports=portrait and category controls / membership=portrait with glass pass and journey / packages=comparison / coaches=portrait backdrop with glass copy / FAQ=accordion / close=action / footer=wayfinding.
Scores: design 7.8 · usability 7.8 · creativity 7.0 · content 8.0 → overall 7.7.
Caps applied: category-shared athletic art direction caps creativity at 7; pinned glass/gradient instructions override style prohibitions. Subjective self-review, not an independent rating.
Top three problems from first inspection and fixes:
1. Hero image inherited RTL right anchoring and sat behind the headline: explicitly cleared right and placed the portrait left.
2. Portraits retained hard image edges: added edge masks and cover crops to blend them into the section field.
3. Mobile membership portrait competed with the paragraph: moved its visible area below the introduction and kept it behind the pass.
Remaining limits: stylized mascot anatomy; stock photographs rather than a commissioned Fit-ro campaign; real WordPress/plugin integration remains unverified.
