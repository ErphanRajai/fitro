# Fit-ro.com public website audit

**Audit date** December 2, 2026 (Pacific time)  
**Entry URL** [fit-ro.com](https://fit-ro.com/)  
**Canonical host** [www.fit-ro.com](https://www.fit-ro.com/)

## Executive summary

The most consequential confirmed problems are slow mobile rendering and an ineffective skip-to-content link on commerce pages. Prioritize image delivery and initial response time, then fix the keyboard shortcut and remove obsolete category links from the legacy templates. Correct the XML sitemap and HTTPS asset URLs in the same release.

The mobile homepage, gym directory, and package shop measured **8.2 s, 8.1 s, and 6.7 s** for Largest Contentful Paint in Lighthouse. In Playwright, the mobile menu opened and reached the gym directory, the directory’s list and map controls switched views, the package builder updated locally, and the account interface accepted input without a submission. The directory returned zero gyms and the coach page returned zero coaches in the tested views. Availability across locations and accounts remains unverified.

The public HTTPS endpoint negotiated TLS 1.2 and 1.3 with a trusted certificate. Several browser hardening headers were absent, and Chrome blocked 16 HTTP font URLs per Lighthouse run. The header gaps describe the observed public responses.

## Scope and public sitemap

The crawl used the homepage, six Yoast child sitemaps, primary navigation, and same-host links to depth three. It followed safe navigational redirects, used a single crawl worker with a 450 ms pause between page checks, and capped query variants. Four initial socket failures succeeded on retry. The [page inventory](page-inventory.csv) is the URL-level sitemap. It records 72 requested URLs, 67 successful final responses and five 404s. Seven of the successful responses followed a redirect, including the empty checkout route.

| Public area | Observed routes |
| --- | --- |
| Discovery | [Home](https://www.fit-ro.com/), [gym directory](https://www.fit-ro.com/gyms/), [map](https://www.fit-ro.com/gyms/?gx_view=map), [coaches](https://www.fit-ro.com/coaches/), and sampled gym search URLs |
| Commerce | [Packages](https://www.fit-ro.com/shop/), eight sitemap-listed product pages, [cart](https://www.fit-ro.com/cart/), [checkout](https://www.fit-ro.com/checkout/), comparison, wishlist, and product categories |
| Account | [Public account entry](https://www.fit-ro.com/my-account/) and a linked public entry for gym applications |
| Editorial | [Magazine](https://www.fit-ro.com/blog/), 19 article URLs from the post sitemap, seven editorial categories, and one public author archive |
| Support | [About](https://www.fit-ro.com/about-us/), [contact](https://www.fit-ro.com/contact-us/), [FAQ](https://www.fit-ro.com/faq/), [terms](https://www.fit-ro.com/terms/), and [privacy](https://www.fit-ro.com/privacy-policy/) |
| Crawl directives | [robots.txt](https://www.fit-ro.com/robots.txt), [sitemap index](https://www.fit-ro.com/sitemap_index.xml), and six child sitemaps |

**Severity scale.** High means substantial friction on a core journey. Medium means a reproducible functional, accessibility, or discoverability issue. Low means a limited-impact defect or hardening gap. No critical issue was observed in this scope.

## Confirmed findings

### F01 · High · Mobile visitors wait several seconds for primary content

- **Affected URLs** [Home](https://www.fit-ro.com/), [gyms](https://www.fit-ro.com/gyms/), and [packages](https://www.fit-ro.com/shop/).
- **Evidence** Mobile Lighthouse performance scores were 57, 59, and 62. LCP was 8.2 s, 8.1 s, and 6.7 s. Root-document response times were 1.15 s, 0.88 s, and 1.16 s. The reports estimate 637–690 KiB in image-delivery savings. One shared PNG transferred about 417 KiB, the shared logo JPEG about 222 KiB, and the strength image about 310 KiB on home and gyms. [Lighthouse results](lighthouse-results/).
- **Reproduce** Run Lighthouse 13.6.0 with the mobile preset and inspect Performance, LCP, and Improve Image Delivery. In DevTools Network, reload with a cold cache and sort by transferred size.
- **Recommended fix** Size shared assets to their rendered slots and serve responsive WebP or AVIF variants. Prioritize the LCP image, defer assets outside the first viewport, and profile the HTML response path to identify where public-page caching is safe. Repeat the lab runs and compare against field data.

### F02 · Low · Hidden legacy commerce links point to 404 pages

- **Affected URLs** [Cart](https://www.fit-ro.com/cart/) and four linked targets under /product-category/.
- **Evidence** Cart HTML links to [supplements](https://www.fit-ro.com/product-category/supplements/), [sport-equipments](https://www.fit-ro.com/product-category/sport-equipments/), [the-weights](https://www.fit-ro.com/product-category/the-weights/), and [jogging-suit](https://www.fit-ro.com/product-category/jogging-suit/). Each HTTPS destination returned HTTP 404. In the sampled desktop cart and product render, these HTTP hrefs belonged to a hidden legacy navigation block. The legacy labels include subscriptions, gym information, and fitness blogs. [Page inventory](page-inventory.csv).
- **Reproduce** Inspect the links in the cart DOM or request the four destinations directly while signed out.
- **Recommended fix** Update the shared legacy navigation to point to current packages, gym, or magazine URLs where the intent matches. Remove links with no equivalent. Add redirects only for retired URLs with a relevant replacement.

### F03 · Medium · Commerce skip link has no destination

- **Affected URLs** [Shop](https://www.fit-ro.com/shop/) and sampled product detail pages in the inventory.
- **Evidence** The shop’s Persian skip link targets #content. Playwright found zero matching destinations and the main landmark uses id="main". The same unresolved fragment appears in the raw HTML of the eight sitemap-listed products.
- **Reproduce** Open the shop, focus the skip link with Tab, then inspect its href and the target ID in Elements. On a product page, repeat the target check.
- **Recommended fix** Point the skip link to the actual main landmark on each commerce template. Verify that pressing Enter takes keyboard focus to the main content.

### F04 · Medium · Chrome blocks mixed-content fonts

- **Affected URLs** [Home](https://www.fit-ro.com/), [gyms](https://www.fit-ro.com/gyms/), and [shop](https://www.fit-ro.com/shop/).
- **Evidence** All four Lighthouse reports flagged 16 insecure requests. Chrome logged blocked HTTP requests for YekanBakhFaNum font files in WOFF2 and WOFF formats. The first Playwright homepage visit logged duplicate occurrences. [Lighthouse results](lighthouse-results/).
- **Reproduce** Load a page over HTTPS in a fresh Chromium session. Open Console and filter for “Mixed Content” or “YekanBakhFaNum”.
- **Recommended fix** Update the stored font references to HTTPS or same-origin relative URLs. Regenerate generated CSS and clear relevant caches. Verify the fonts are served over HTTPS and the console is clear.

### F05 · Medium · Sitemap includes a 404, noindex pages, and a redirect

- **Affected URLs** [Page sitemap](https://www.fit-ro.com/page-sitemap.xml), [sample page](https://www.fit-ro.com/برگه-نمونه/), [cart](https://www.fit-ro.com/cart/), [checkout](https://www.fit-ro.com/checkout/), and [account](https://www.fit-ro.com/my-account/).
- **Evidence** The sample page returned 404. Cart and account carried noindex directives. The sitemap-listed checkout URL returned 302 to the empty cart, whose canonical identifies /cart/.
- **Reproduce** Open the page sitemap, request each listed example in a signed-out session, and compare the initial status, final response, and robots metadata.
- **Recommended fix** Exclude retired, redirecting, and deliberately noindexed routes from the sitemap. Keep the existing noindex policy on account and cart where it matches their intended use.

### F06 · Medium · Public discovery metadata is incomplete

- **Affected URLs** [Home](https://www.fit-ro.com/), [gym directory](https://www.fit-ro.com/gyms/), [coaches](https://www.fit-ro.com/coaches/), [shop](https://www.fit-ro.com/shop/), and other pages marked in the inventory.
- **Evidence** All four Lighthouse runs failed the meta-description check. The crawl counted 42 HTTP 200 responses without an explicit noindex or a description, including redirect aliases and sampled search variants. The canonical gym and coach URLs were reachable from the homepage and absent from all six child sitemaps. The gym directory has a base canonical. The coach directory emitted no canonical in its HTML.
- **Reproduce** Check each page’s description and canonical in DevTools, then compare the clean directory URLs against the child sitemap entries.
- **Recommended fix** Write distinct descriptions for indexable landing pages. Decide which directory URLs should appear in search, then publish their canonical URLs in the sitemap and define a consistent policy for filtered URLs.

### F07 · Low · robots.txt and the sitemap index advertise redirecting HTTP URLs

- **Affected URLs** [robots.txt](https://www.fit-ro.com/robots.txt) and [sitemap index](https://www.fit-ro.com/sitemap_index.xml).
- **Evidence** The robots file points to the HTTP sitemap index. The index advertises six HTTP child sitemap URLs. The equivalent HTTPS documents returned 200. Sampled HTTP index and child URLs returned 301 first.
- **Reproduce** Open both documents over HTTPS and inspect their sitemap locations. Request a listed HTTP URL without following redirects.
- **Recommended fix** Emit canonical HTTPS URLs in robots.txt and the index, then refresh the submitted sitemap through the site owner’s search tools.

### F08 · Medium · Editorial sitemap carries unrelated articles and misleading slugs

- **Affected URLs** [Post sitemap](https://www.fit-ro.com/post-sitemap.xml), [Android article](https://www.fit-ro.com/android-13-makes-continuous-updates-easier/), and [fitness article under a Xiaomi slug](https://www.fit-ro.com/the-latest-renders-of-xiaomi/).
- **Evidence** Both examples returned 200 with self-canonicals and index directives. The Android article remains a technology article. The Xiaomi slug now serves a muscle-building exercise article. A Surface-event slug similarly serves a strength-supplement article.
- **Reproduce** Open the post sitemap and compare the linked slugs, rendered titles, and article topics.
- **Recommended fix** Review the editorial archive against the current fitness publication. Publish retained fitness articles under descriptive URLs with relevant permanent redirects. Retire unrelated pages with a status and indexing policy appropriate to each item.

### F09 · Medium · Several visible labels differ from accessible names

- **Affected URLs** [Home](https://www.fit-ro.com/), [gyms](https://www.fit-ro.com/gyms/), and [shop](https://www.fit-ro.com/shop/).
- **Evidence** Lighthouse flagged Label Content Name Mismatch on shared elements such as the brand and trust-seal links, and on the gym list control, which visibly says “لیست” and announces “فهرست باشگاه‌ها”. It also flagged a skipped heading level in the gym directory. The accessibility category still scored 98–100 because some checks are unscored. [Lighthouse results](lighthouse-results/).
- **Reproduce** In the mobile gyms report, open Label Content Name Mismatch and Heading Order. Inspect the list control’s visible text and computed accessible name.
- **Recommended fix** Include the visible wording in accessible names where it identifies a control, and adjust the gym section heading levels. Verify names and focus behavior with keyboard, screen reader, and voice control.

### F10 · Low · Trust seal image times out in the audit environment

- **Affected URLs** [Home](https://www.fit-ro.com/), [gyms](https://www.fit-ro.com/gyms/), and [shop](https://www.fit-ro.com/shop/).
- **Evidence** All four Lighthouse runs logged ERR_TIMED_OUT for the seal image on trustseal.enamad.ir. A single direct check to the public verification destination also reached a connection timeout from the audit host. [Lighthouse results](lighthouse-results/).
- **Reproduce** Open Network on a cold load and filter by trustseal.enamad.ir. Check the seal request and try the verification link from the audience’s network.
- **Recommended fix** Verify availability from the intended region. Preserve a readable verification link and use a fallback state so the footer remains intelligible while the external image loads or fails.

### F11 · Low · Browser hardening headers are sparse on public HTML

- **Affected URLs** Representative responses from [home](https://www.fit-ro.com/), [gyms](https://www.fit-ro.com/gyms/), [cart](https://www.fit-ro.com/cart/), and [account](https://www.fit-ro.com/my-account/).
- **Evidence** No sampled HTML response sent Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, or Permissions-Policy. The account template sent X-Frame-Options and a CSP with frame-ancestors 'self'. The homepage, gyms, and cart supplied neither of those frame restrictions. [Technical observations](technical-observations.md).
- **Reproduce** Inspect the document response headers in a new browser session or use curl -sS -D - -o NUL against each URL on Windows.
- **Recommended fix** Roll out HSTS after checking HTTPS readiness of covered hosts. Set an explicit referrer and MIME-sniffing policy, and scope browser permissions to the features that require them. Define consistent framing rules and test a report-only resource CSP against maps, payments, and trust-seal integrations before enforcement.

## Interaction coverage

| Public surface | Result |
| --- | --- |
| Home | Desktop search opened, accepted a generic query, and closed with Escape. A homepage disclosure opened. The mobile bottom menu opened and its gyms link navigated to the directory. |
| Gym directory and map | The map link opened map view. The mobile filter dialog opened, list/map selectors updated pressed state, and map tiles rendered on one follow-up. Availability and map timing varied between loads. |
| Packages | The one-month builder started at 300 points, its configured ceiling. Decrease changed it to 290. Selecting two months moved the value to the new range minimum of 310. The purchase action was left untouched. |
| Account | Sign-in phone field was editable and required. The registration tab exposed labelled fields. No OTP, verification, or registration action was invoked. |
| FAQ and contact | FAQ disclosure opened. The contact page presented contact links and disclosures. Calls and emails were left untouched. |
| Cart, checkout, links | Empty cart rendered. The public checkout URL redirected to cart. Internal link destinations were crawled. Instagram returned an HTTP 200 to a lightweight check. Its account content was outside the review. |
| Responsive layout | All 21 template/viewport loads matched their configured document width at 1440 or 390 CSS px. The homepage also matched at 320, 768, and 1024 CSS px. The public templates vary by viewport and the mobile menu was tested directly. |

## Lighthouse results

Four one-off local Lighthouse 13.6.0 navigation runs used the four requested categories. Each HTML report has a matching machine-readable JSON file in the [results directory](lighthouse-results/).

| Route and profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Home mobile](lighthouse-results/home-mobile.report.html) | 57 | 100 | 73 | 92 | 8.2 s | 0 | 150 ms |
| [Home desktop](lighthouse-results/home-desktop.report.html) | 81 | 100 | 73 | 92 | 1.5 s | 0 | 0 ms |
| [Gyms mobile](lighthouse-results/gyms-mobile.report.html) | 59 | 98 | 73 | 92 | 8.1 s | 0.057 | 30 ms |
| [Shop mobile](lighthouse-results/shop-mobile.report.html) | 62 | 100 | 73 | 92 | 6.7 s | 0 | 10 ms |

## Items requiring further evidence

- **Map lifecycle error.** Chromium logged an uncaught null invalidateSize error during a pass that blocked non-GET requests, near map navigation and page transitions. The unblocked mobile retries did not reproduce it. The public script supports a timing hypothesis because a resize callback dereferences a map that a fallback can clear. Confirm under routine network variation in staging and inspect the map lifecycle before assigning a production frequency.
- **Gym and coach coverage.** Empty responses and fallback messages occurred under observed public conditions. Provider health, coverage by city, partner counts, and the completeness of the underlying data require owner-side checks.
- **Operational and security verification.** Server configuration, source quality, authorization, session lifecycle, inventory, payment behavior, and monitoring require administrator, source, or staging access. See the [technical observations](technical-observations.md).
- **Index coverage and performance in the field.** Search Console and real-user telemetry are needed to verify actual indexing, rankings, and user experience.

## Limitations

- The audit was a point-in-time sample from one network using Chromium and desktop/mobile emulation. Safari, Firefox, physical devices, assistive technologies, and other regions remain outside the verification.
- Discovery covered sitemap-listed and linked pages within the stated traversal. Search, filter permutations, pagination beyond the crawl, unlinked URLs, and external services were sampled or excluded.
- Forms were inspected and edited locally. Login, SMS, registration, purchases, account actions, and production mutations were outside the test scope.
- Lighthouse scores are lab measurements. Accessibility scores cover automated checks and carry no conformance claim.
- A replacement-cost estimate is omitted because public pages do not establish the scope of the accounts, geospatial data, wallet, integrations, or operating workflows.
