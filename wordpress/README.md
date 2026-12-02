# WordPress integration

This is an additive page-template adapter, not a deployed theme or plugin update.

1. Work in a staging copy of the current WordPress site with an active child theme.
2. Copy `page-fitro-home.php` to the child theme root.
3. Copy the complete `homepage` folder to the child theme root and rename that copy `fitro-homepage`.
4. Create a page or edit the existing homepage and select the **Fit-ro Glass Homepage** page template. Use WordPress Reading settings to select it as the static front page where appropriate.
5. Verify alongside the existing Fit-ro UI engine. If that plugin injects a global header/footer or page-wide styles on this template, use its documented per-page exclusion mechanism before enabling this template. The plugin PHP source was not supplied, so no unverified filter or hook names are included here.

The adapter calls `wp_head`, `wp_body_open` and `wp_footer`, enqueues CSS/JS through WordPress, derives asset paths from the child theme and rewrites internal destinations to the installation's home URL. Existing WooCommerce login/shop/cart/credit/check-in logic is not replaced. No API keys or accounts are required for the static assets.

The preview embeds the public prices observed during research: 350/500/650 points for 3,500,000/5,000,000/6,500,000 toman and 30-day validity. For production, bind these three summaries to the current Fit-ro product/credit source and verify the pricing/expiry rules. Source product IDs and plugin contracts were not provided; this adapter deliberately does not guess them.

PHP is not installed on the current preview host, and a WordPress runtime is not attached, so PHP execution and plugin compatibility remain staging checks. The HTML/CSS/JavaScript preview is independently browser-tested.
