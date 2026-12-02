<!-- Hallmark · pre-emit critique: P4 H4 E4 S5 R4 V4 -->
# Fit-ro redesign research

12 November 2026 · Research and reference selection only

## Recommendation

Build one consistent black-and-orange design system with smoky glass, using Linear for interface hierarchy, Equinox for fitness photography and atmosphere, Airbnb for discovery behavior, and Revolut for the membership-card presentation. Raycast is a useful supporting reference for dark floating navigation. These are design judgments and strong benchmarks for particular jobs; ‘10/10’ is not an objective score or a promise that every reference is flawless.

The references do not all use black/orange or glass. Borrow their specific composition or interaction, then translate it into Fit-ro’s Persian RTL system. Avoid making each page look like a different brand.

## What was inspected

All 49 distinct sitemap URLs were visited, covering the main pages, 19 articles, 8 credit products, 2 unavailable gym URLs, 7 article categories, a product category and an author archive. Also inspected navigation-only gyms/coaches, gym map mode, magazine pagination, login/registration and the gym-application login gate. Mobile homepage, map, shop and login were checked at 390 px. Those four captures had no horizontal overflow at that width; this is not a complete responsive or accessibility audit.

No account was created, OTP requested, form submitted or payment made. The actual signed-in member wallet, QR check-in, visit/order history, coach dashboard, gym-owner dashboard and application form remain unreviewed. The empty checkout redirects to cart. Working gym details were unavailable.

## Priority findings

1. Gym discovery returns no public results, and both gym URLs in the sitemap return 404. This prevents validation of the main discovery-to-visit journey. The redesign needs real, published venue data and a useful empty state.
2. The eight standalone credit products inherit a physical-retail template, including shipping, guarantees and inconsistent rating presentation. A credit purchase must clearly identify points, validity, price and the receiving account.
3. The magazine has unrelated demo articles and categories. Fitness headlines sometimes open repeated technology content. Visual changes alone will not resolve this trust problem.
4. Search filters need a simpler hierarchy. Prefer meaningful choices and selectable options over requiring exact city/amenity text. Keep acceptance hours and operational status clear without making visitors parse internal terminology.
5. Login gates separate public discovery from buying and membership. Preserve the visitor’s chosen gym/package through login and make that transition understandable.
6. Registration’s ‘terms and rules’ link currently resolves to the account URL. A real policy destination is needed before launch; its wording and business rules require owner-provided content.

## Page-by-page reference shortlist

### Homepage

**Fit-ro:** `/`  
**Primary reference:** [Equinox](https://www.equinox.com/) — Visual direction.

**Current finding:** A clear gym search and the membership card are useful foundations. The desktop page is dominated by text and panels; mobile uses a substantially different, more visual journey.

**Fit-ro adaptation:** Use an image-led opening with a short Persian headline and a frosted search panel. Keep discovery as the first action. Bring Fit-ro’s card and the three-step credit explanation immediately below.

**Supporting reference:** [Raycast supplies the dark floating navigation and surface treatment.](https://www.raycast.com/).

### Gym search · list

**Fit-ro:** `/gyms/`  
**Primary reference:** [ClassPass search](https://classpass.com/search) — Discovery flow.

**Current finding:** The unfiltered directory returned zero gyms. Filters are mostly text inputs and operational terms are prominent.

**Fit-ro adaptation:** Use photograph-led results, sport and neighborhood chips, points per visit, distance when available, and clear acceptance hours. Put advanced filters in a drawer. Give an empty result a useful next action.

**Inspection limit:** ClassPass was readable through web retrieval; its interactive browser view was blocked by a security check.

### Gym search · map

**Fit-ro:** `/gyms/?gx_view=map`  
**Primary reference:** [Airbnb search](https://www.airbnb.com/s/Los-Angeles--CA/homes) — Map interaction.

**Current finding:** Map mode is available, but there were no gym results to inspect. Current copy says the map contains only the current results page.

**Fit-ro adaptation:** Desktop: synchronized list on the right and map on the left for RTL. Mobile: full map with a draggable results sheet. Use orange point-cost pins, a clear selected pin, and a ‘search this area’ action. Map results should follow the visible area; cluster them when needed.

**Inspection limit:** The reference loaded its list/map structure, but listing data stayed in a loading state in this browser. Its complete live map interaction was not verified.

### Gym detail

**Fit-ro:** `/gym/*`  
**Primary reference:** [ClassPass · EnergyX Fitness](https://classpass.com/studios/energyx-fitness-hemisfair-san-antonio) — Venue information.

**Current finding:** Both gym-detail URLs in Fit-ro’s sitemap returned 404, including the Green gym and a QA-named entry.

**Fit-ro adaptation:** Lead with a real photo gallery. Show points per entry, acceptance schedule, amenities, neighborhood, directions, and check-in instructions. Keep a booking/visit summary visible. Only show reviews and verification labels backed by real data.

**Inspection limit:** This is a proposed Fit-ro detail direction; an existing working Fit-ro detail page could not be reviewed.

### Coaches

**Fit-ro:** `/coaches/`  
**Primary reference:** [Equinox personal training](https://www.equinox.com/personaltraining) — Fitness presentation.

**Current finding:** The heading repeats, and a dense filter form appears before any coach. No coach results were available.

**Fit-ro adaptation:** Use real portraits, specialties, coaching approach, verified workplace and available hours. Reuse the gym directory’s filters and result cards. Add a profile view only if coach profiles are part of the product scope.

### Credit packages

**Fit-ro:** `/shop/`  
**Primary reference:** [Linear pricing](https://linear.app/pricing) — Comparison hierarchy.

**Current finding:** Three fixed packages and a custom builder already exist. A long explanation precedes the buying decision. Fixed packages display 30-day validity, while custom duration changes pricing.

**Fit-ro adaptation:** Show points, total in toman, validity and purchase action together. Put the custom builder beside a live summary. Explain estimates using the selected gym’s entry cost when available. Preserve Fit-ro’s real expiry and pricing rules.

**Supporting reference:** [Use ClassPass’s credit explanation as a clarity reference, while keeping Fit-ro’s own business model.](https://classpass.com/features).

### Individual credit product

**Fit-ro:** `/product/* · 8 URLs`  
**Primary reference:** [Linear pricing](https://linear.app/pricing) — Purchase information.

**Current finding:** All eight sitemap products use a retail template with physical-goods guarantees, shipping copy, empty imagery, mixed Persian/English text and a 5/5 display alongside no reviews.

**Fit-ro adaptation:** Use a focused credit summary: points, validity, total, recipient account and terms. Evaluate whether these pages should share the shop purchase flow. Any redirects or retirement of old products need a later implementation decision.

### Login and registration

**Fit-ro:** `/my-account/`  
**Primary reference:** [Airbnb login](https://www.airbnb.com/login) — Authentication flow.

**Current finding:** Login uses mobile-number OTP. Registration asks users to choose athlete, coach or gym owner and includes optional email and referral fields.

**Fit-ro adaptation:** Make mobile number and OTP the core flow. Use one compact smoky-glass panel with clear labels, resend timing and inline errors. Keep secondary registration fields later where business rules allow. Retain the approved verification mechanism.

### Member wallet · card · history

**Fit-ro:** `Account area · login required`  
**Primary reference:** [Revolut cards](https://www.revolut.com/cards/) — Card presentation.

**Current finding:** The public homepage shows a membership card concept. The actual signed-in wallet, history, check-in and role dashboards were not accessible.

**Fit-ro adaptation:** Proposed: balance and earliest expiry, top-up action, active credit bundles, visit history and a black/orange membership card. Keep the check-in QR on an opaque high-contrast panel and explain whether the user scans the gym QR or shows a personal QR.

**Inspection limit:** Revolut’s public card page was readable through web retrieval, but its browser view was security-blocked. No signed-in Revolut dashboard or Fit-ro dashboard was reviewed.

### Cart and checkout

**Fit-ro:** `/cart/ · /checkout/`  
**Primary reference:** [Stripe Checkout](https://stripe.com/payments/checkout) — Payment-flow demonstration.

**Current finding:** The cart was empty. Checkout redirected to cart; purchasing a shop package first requires login.

**Fit-ro adaptation:** Proposed: one clear credit-package summary with points, expiry policy, total and the receiving account. Remove physical delivery fields from a digital-credit purchase where rules permit. Design payment pending, failure and success states.

**Inspection limit:** Stripe’s public product page and examples were inspected; a payment was not made. This is a UX reference, not a recommendation to change Fit-ro’s payment provider.

### Magazine · categories · articles · author

**Fit-ro:** `/blog/ · /category/* · article URLs · /author/*`  
**Primary reference:** [Nike Stories](https://www.nike.com/stories) — Editorial presentation.

**Current finding:** Nineteen articles and seven categories retain unrelated demo material. Several fitness headlines open repeated text about phone technology. Blog pages 2 and 3 and the author archive also expose it.

**Fit-ro adaptation:** Use a featured story, purposeful topic navigation, real editorial photography and readable Persian article columns. Keep body copy on opaque surfaces. Replace demo material through an editorial plan before launching the redesigned journal.

**Supporting reference:** [Nike Coaching is the focused fitness-content reference.](https://www.nike.com/stories/coaching).

### About

**Fit-ro:** `/about-us/`  
**Primary reference:** [Linear About](https://linear.app/about) — Brand narrative.

**Current finding:** The page explains the Tehran-first rollout and early development stage, but relies heavily on repeated abstract statements and panels.

**Fit-ro adaptation:** Use a short story supported by real Tehran gym and team photography, the real company identity and a clear rollout statement. Keep the existing honest early-stage positioning. Use glass sparingly around supporting facts.

### Contact and support

**Fit-ro:** `/contact-us/`  
**Primary reference:** [Linear Contact](https://linear.app/contact) — Intent routing.

**Current finding:** Phone, email, office information and FAQs are present. Athlete support and business partnership inquiries share the same destination.

**Fit-ro adaptation:** Route visitors by purpose: account/credit help, gym partnership, coach inquiries and general contact. Keep contact methods immediately visible, followed by relevant short FAQs and office details.

### Gym partnership application

**Fit-ro:** `/my-account/fitpass-gym-application/`  
**Primary reference:** [ClassPass Partners](https://classpass.com/partners/) — Partner acquisition.

**Current finding:** The About page links to this application route, which shows login when logged out.

**Fit-ro adaptation:** Proposed: a public partnership explanation, actual eligibility requirements and clear next steps, leading into the existing authenticated application. Retain approval-dependent access.

**Inspection limit:** Fit-ro’s application form was gated. ClassPass’s public partner content was retrieved, but its interactive browser view was blocked.

### Favorites

**Fit-ro:** `/wishlist/`  
**Primary reference:** [Airbnb Wishlists](https://www.airbnb.com/wishlists) — Saved-place concept.

**Current finding:** The route currently shows only a page title.

**Fit-ro adaptation:** If retained, turn it into saved gyms using the same cards as discovery, with a clear empty state and map access.

**Inspection limit:** The reference’s signed-in saved collections were not accessible; its public logged-out state was retrieved.

### Comparison

**Fit-ro:** `/compare/`  
**Primary reference:** [Apple comparison](https://www.apple.com/iphone/compare/) — Comparison structure.

**Current finding:** The route currently shows only a page title.

**Fit-ro adaptation:** If retained, compare a small number of gyms by points per visit, location, hours and amenities. Use a readable solid table and a clear best-fit action. Decide whether this utility is needed before rebuilding it.

### 404 and unavailable pages

**Fit-ro:** `Sample-page URL · unavailable /gym/*`  
**Primary reference:** [Linear](https://linear.app) — Shared visual system.

**Current finding:** The old sample page and both sitemap gym links return 404. The gym error is a very minimal message.

**Fit-ro adaptation:** Use the shared dark shell with a concise unavailable-page message, search and ‘Find a gym’ action. This is Fit-ro’s proposed recovery design, not a reviewed Linear 404 reference.

## Glass and color direction

- Near-black canvas, graphite reading surfaces, warm white text and the existing orange identity. Suggested starting tokens: canvas #090B0D, panel #161A1E, primary orange #FF5A1F, warm highlight #FF8A4C, text #F6F6F3. These are proposed values, not an extracted current brand specification.
- Use translucent smoky panels for floating navigation, search overlays, selected map results and the membership card. Give them a subtle edge highlight and enough background detail to make the glass visible.
- Keep prices, article text, payment forms and QR codes on sufficiently opaque surfaces. Test contrast over the actual backdrop. Orange actions can use dark labels if white text does not meet contrast requirements.
- Use one strong Persian type family with purposeful weight/size hierarchy; verify license and Persian glyph quality when selecting it. Keep mobile numbers, OTP, card IDs and prices directionally stable inside RTL layouts.
- Keep orange for primary actions, selected pins and meaningful emphasis. Status must remain understandable through labels/icons as well as color.
- On mobile, make map discovery and the membership action easy to reach. Avoid stacking long explanatory/filter forms above the actual task.
- Preserve the product distinction between membership identification and the QR method that actually confirms admission. The public site describes two possible QR workflows, so ‘show your card’ should not imply that the decorative membership card alone admits a user.

## Cohesive directions to choose from

**Recommended: athletic black + smoky glass.** Equinox supplies real athletic imagery; Linear supplies the interface discipline; orange makes search, credit purchases and active map pins unmistakable. Use glass at the interactive edges. Best match for a marketplace that must feel both desirable and trustworthy.

**Alternative: more expressive glass.** Give the homepage card and map overlays more depth and warm light, supported by Raycast’s dramatic dark composition and [Apple’s Liquid Glass material reference](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/). Keep the reading and payment surfaces quiet. This needs more careful backdrop, readability and mobile-performance work.

## Suggested selection order

Select the overall visual direction, then the discovery/map layout, then the wallet/card presentation. Carry those decisions into the remaining page templates. The gated screens need a separate authenticated review before a complete rebuild scope can be locked.

## Source and evidence notes

Live browser screenshots are in output/playwright/fitro. Some references animate or use video; screenshots are still moments. Linear, Raycast, Nike, Equinox, Stripe, Airbnb login and the Apple material article were visually inspected. ClassPass and Revolut public pages were readable through web retrieval but their interactive browser views were security-blocked. Airbnb search exposed the split layout but results remained loading, and its signed-in wishlists were not reviewed. Stripe is a design/flow reference only, not a payment-provider recommendation.

Reference examples support design evaluation, not copying their proprietary images, exact copy or customer claims. Use Fit-ro-owned or appropriately licensed photography during implementation.

