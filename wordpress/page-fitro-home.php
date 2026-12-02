<?php
/**
 * Template Name: Fit-ro Glass Homepage
 * Description: Portable homepage adapter. Copy this template to a child theme and place
 * the homepage folder beside it under the name fitro-homepage. No parent-theme changes.
 */
defined('ABSPATH') || exit;

$fitro_asset_base = trailingslashit(get_stylesheet_directory_uri()) . 'fitro-homepage/';
$fitro_content_file = trailingslashit(get_stylesheet_directory()) . 'fitro-homepage/home-content.html';
$fitro_css_file = trailingslashit(get_stylesheet_directory()) . 'fitro-homepage/styles.css';
if (!is_readable($fitro_content_file)) {
    wp_die(esc_html__('Fit-ro homepage files are missing. Install the fitro-homepage folder first.', 'fitro'));
}
$fitro_version = is_readable($fitro_css_file) ? (string) filemtime($fitro_css_file) : '1.0.0';
wp_enqueue_style('fitro-glass-home', $fitro_asset_base . 'styles.css', array(), $fitro_version);
wp_enqueue_script('fitro-gsap', $fitro_asset_base . 'assets/gsap.min.js', array(), '3.15.1', true);
wp_enqueue_script('fitro-original-walker', $fitro_asset_base . 'assets/walker-core.js', array(), $fitro_version, true);
wp_enqueue_script('fitro-glass-home', $fitro_asset_base . 'app.js', array('fitro-original-walker', 'fitro-gsap'), $fitro_version, true);
?><!doctype html>
<html <?php language_attributes(); ?> dir="rtl">
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class('fitro-preview'); ?>>
<?php wp_body_open(); ?>
<?php
// This is a local, administrator-installed template file; it contains no user input.
// Replace portable asset references with escaped theme asset URLs, and same-site links
// with this WordPress installation's home URL. WooCommerce endpoints remain untouched.
$fitro_markup = file_get_contents($fitro_content_file);
$fitro_markup = preg_replace_callback(
    '/src="assets\/([^"]+)"/',
    static function ($match) use ($fitro_asset_base) {
        return 'src="' . esc_url($fitro_asset_base . 'assets/' . $match[1]) . '"';
    },
    $fitro_markup
);
$fitro_markup = preg_replace_callback(
    '/srcset="([^"]+)"/',
    static function ($match) use ($fitro_asset_base) {
        $fitro_candidates = preg_replace_callback(
            '/(^|,\s*)assets\/([^\s,]+)/',
            static function ($candidate) use ($fitro_asset_base) {
                return $candidate[1] . esc_url($fitro_asset_base . 'assets/' . $candidate[2]);
            },
            $match[1]
        );
        return 'srcset="' . esc_attr($fitro_candidates) . '"';
    },
    $fitro_markup
);
$fitro_markup = str_replace('https://www.fit-ro.com/', esc_url(trailingslashit(home_url())), $fitro_markup);
echo $fitro_markup; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- trusted local HTML; dynamic URL replacements escaped above.
?>
<?php wp_footer(); ?>
</body>
</html>

