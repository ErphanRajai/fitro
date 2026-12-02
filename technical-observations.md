# Fit-ro.com technical observations

**Observation date** December 2, 2026 (Pacific time)  
**Collection** Anonymous HTTP GETs, four TLS version handshakes, local Chrome 158.0.8127.88 under Playwright, and Lighthouse 13.6.0. The live public site was the evidence source.

## HTTP and transport

| Request | Observed response |
| --- | --- |
| http://fit-ro.com/ | 301 → https://fit-ro.com/ |
| https://fit-ro.com/ | 301 → https://www.fit-ro.com/ |
| http://www.fit-ro.com/ | 301 → https://www.fit-ro.com/ |
| https://www.fit-ro.com/ | 200 |
| http://www.fit-ro.com/sitemap_index.xml | 301 → HTTPS equivalent |
| http://www.fit-ro.com/page-sitemap.xml | 301 → HTTPS equivalent |
| https://www.fit-ro.com/checkout/ | 302 → /cart/ as an anonymous visitor with an empty cart |

The TLS checks used SNI for www.fit-ro.com. The peer rejected TLS 1.0 and 1.1 with a protocol-version alert. TLS 1.2 negotiated ECDHE-RSA-AES128-GCM-SHA256. TLS 1.3 negotiated TLS_AES_256_GCM_SHA384. Both successful handshakes negotiated HTTP/2 through ALPN. The certificate validated locally, was issued by Let's Encrypt YR2, and contained DNS names *.fit-ro.com and fit-ro.com. Its observed validity period was October 4, 2026 09:28 UTC through January 2, 2027 09:28 UTC. Some HTTP/1.1 document responses advertised HTTP/3 via Alt-Svc. The HTTP/3 transport itself was outside these checks.

## Response headers and browser policy

| Control or signal | Evidence from sampled public responses |
| --- | --- |
| Server header | LiteSpeed appeared in representative public HTML responses. |
| Compression | The crawl received Brotli-encoded HTML and Vary: Accept-Encoding,User-Agent on representative responses. |
| Caching | Home had no explicit Cache-Control in the sampled response. Cart, account, gym, and coach responses had private/no-store directives. Sampled frontend assets returned public, max-age=1209600. |
| HSTS, MIME, referrer, permissions | Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy were absent across the sampled HTML responses. |
| Content Security Policy | The account and application entry responses sent frame-ancestors 'self'. No resource-loading CSP or report-only CSP was observed in the sampled headers and no CSP meta tag was found in the sampled HTML. |
| Frame controls | Account and application entry responses sent X-Frame-Options: SAMEORIGIN. Home, cart, gyms, and shop lacked both observed frame controls. |
| Secure context | Chromium reported a secure context on the sampled HTTPS pages. The browser blocked insecure font requests. |
| Link-level policy | The external trust-seal link used target="_blank", rel="noopener", and referrerpolicy="origin". |
| Cookies | No Set-Cookie header appeared in the recorded anonymous final HTML responses. Fresh Playwright contexts recorded zero cookies for the canonical origin on the 21 template/profile loads. No production login or cart action occurred. Session cookie attributes require a separate authorized test. |

The header review records presence and scope using public responses. Embedded content, cross-site sessions, and server-side controls require separate verification.

## Public frontend assets

The browser loaded WordPress-style wp-includes and wp-content paths, an HTML REST discovery link, a Yoast sitemap and JSON-LD, Hello Elementor styles, Elementor-generated page CSS, WooCommerce styles, and jQuery plus jQuery Migrate. Fitro UI Engine and Fit Pass were visible in custom asset paths. Version query strings show the identifiers advertised on the public build. The evidence supports an interpretation of a WordPress-oriented frontend with custom page templates and interactions. The backend runtime, database, deployed dependency inventory, and server-side implementation require owner-side evidence.

The following assets were downloaded through their published URLs. Sizes are decoded bytes, where the body was available.

| Asset | Bytes | Observable code or markup |
| --- | ---: | --- |
| [Fitro UI Engine frontend.css](https://www.fit-ro.com/wp-content/plugins/fitro-ui-engine/assets/css/frontend.css?ver=2.0.0-rc138-97c5c9a127cdcf2f) | 316,161 | Shared directory selectors and 89 media-query declarations. Lighthouse measured about 42 KiB transferred. |
| [Fit Pass frontend.css](https://www.fit-ro.com/wp-content/plugins/fit-pass/assets/css/frontend.css?ver=4.8.1-rc88) | 189,143 | A second shared stylesheet with 54 media-query declarations. |
| [Elementor page CSS](https://www.fit-ro.com/wp-content/uploads/elementor/css/post-3768.css?ver=1789300650) | 75,604 | Generated page styles containing an HTTP URL reference. |
| [Fitro UI Engine frontend.js](https://www.fit-ro.com/wp-content/plugins/fitro-ui-engine/assets/js/frontend.js?ver=2.0.0-rc138) | 48,673 | DOM event handlers, account UI validation, directory state, and map lifecycle handling. |
| [Mobile journey script](https://www.fit-ro.com/wp-content/plugins/fitro-ui-engine/assets/js/mobile-journey.js?ver=2.0.0-rc138) | 45,700 | A separate client-side enhancement corresponding to the layout shown at narrow widths. |
| [Home script](https://www.fit-ro.com/wp-content/plugins/fitro-ui-engine/assets/js/home.js?ver=2.0.0-rc138) | 6,360 | Page-specific DOM listeners and fetch logic. |
| [Coach script](https://www.fit-ro.com/wp-content/plugins/fitro-ui-engine/assets/js/coaches.js?ver=2.0.0-rc138) | 7,565 | Event listeners and a public directory lookup triggered by the page. |
| [jQuery](https://www.fit-ro.com/wp-includes/js/jquery/jquery.min.js?ver=3.7.1) | 87,553 | Public jQuery bundle. The browser logged jQuery Migrate 3.4.1. |

Lighthouse recorded the shared PNG at 426,545 resource bytes, the Fitro logo JPEG at 227,478, and journey-strength.jpg at 316,999. The mobile homepage transferred 1,412 KiB in total. The shop transferred 1,174 KiB. The gym page transferred 1,360 KiB. See the network records and image savings in the [Lighthouse results](lighthouse-results/).

The initial HTML exposes links and Persian RTL markup. The rendered home contains two heading variants with one visible at the sampled breakpoints. Native details elements handle the mobile drawer and several disclosures. Custom scripts attach to DOM elements for search, map switching, account state, and other controls. Leaflet attribution and requests to Neshan were observed on the public map. Browser-rendered JSON-LD included WebSite and Organization on the tested directories, and WebPage/BreadcrumbList variants on several other public pages.

## Network, JavaScript, and interaction evidence

- **Mixed content.** Chrome blocked 16 unique insecure YekanBakhFaNum URLs across the audited Lighthouse routes. The Lighthouse audit IDs are is-on-https, errors-in-console, and inspector-issues.
- **External seal.** All four Lighthouse runs recorded ERR_TIMED_OUT for the seal image. The verification URL timed out on a limited direct check. The sampled Instagram profile URL returned HTTP 200 to HEAD. External availability is regional and time-dependent.
- **Map lifecycle hypothesis.** The guarded browser pass recorded “Cannot read properties of null (reading 'invalidateSize')” around desktop directory/map transitions. The public frontend bundle schedules a callback that reads state.map and separately clears that state during map fallback. During unblocked mobile follow-up, the directory switched views and four tile images completed with nonzero intrinsic dimensions. To verify the timing hypothesis in staging, open the directory, switch to map, exercise its fallback with a constrained network, and inspect exceptions during teardown. Cancel outstanding resize callbacks on disposal or validate the current map instance before using it.
- **Request filtering.** Guarded Playwright passes blocked non-GET background requests during part of the coverage, including public lookup and third-party quota requests. Those aborts were test artifacts. An unblocked passive follow-up observed the site's normal page-load lookup traffic. No form or transaction was submitted in either pass. Browser navigation can cancel outstanding image requests. Only independent timeouts or confirmed status failures are treated as network findings.
- **Form observations.** Sign-in and registration views expose phone fields in separate form states. Native constraint checks differ between those states, and public JavaScript contains phone-format handling. A local validity result only describes the inspected field state. The package builder verified local count/expiry changes. Contact displays phone/email link actions without a visible message form in the sampled view.
- **Legacy destinations.** The four failing category hrefs were present in a hidden legacy block on the sampled cart and product pages. The rendered shop and sampled product had no element reachable through their #content skip link. The cart had a matching #content target.
- **Layout evidence.** The homepage had one visible H1 and no document-level horizontal overflow at widths of 320, 390, 768, 1024, and 1440 CSS px. Other representative templates fit the tested 390 and 1440 widths. See [mobile menu](screenshots/mobile-home-menu.jpg), [directory filters](screenshots/mobile-gyms-filters.jpg), [map detail](screenshots/mobile-map-detail.jpg), and the [screenshot directory](screenshots/).

## Owner-side follow-up

Confirm the asset enqueue rules and the source of stored HTTP font references. Inspect the map fallback lifecycle in staging. Check search indexing and Core Web Vitals through the site's actual owner tools. Review privacy controls, session flags, authenticated workflows, application configuration, monitoring, and data integrity through administrator or source access.
