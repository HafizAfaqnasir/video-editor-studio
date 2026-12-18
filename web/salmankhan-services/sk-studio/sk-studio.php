<?php
/**
 * Plugin Name: SK Studio — Motion, SEO & Brief Form
 * Description: Motion layer ("noise → signal" hero, headline reveals, magnetic CTAs, view transitions), SEO hardening (ProfessionalService schema, WebP hero, author/user cleanup) and a real backend for the brief form. Works on top of the salman-khan theme; deactivate to roll everything back.
 * Version: 1.0.1
 * Author: Salman Khan
 * Requires at least: 6.4
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'SKS_VER', '1.0.1' );
define( 'SKS_URL', plugin_dir_url( __FILE__ ) );
define( 'SKS_DIR', plugin_dir_path( __FILE__ ) );

/** Where brief-form submissions are emailed. Filter `sks_brief_recipients` to change. */
function sks_recipients() {
	$list = array( 'Salmankhan1@outlook.com', get_option( 'admin_email' ) );
	return array_values( array_unique( array_filter( apply_filters( 'sks_brief_recipients', $list ), 'is_email' ) ) );
}

/* =====================================================================
   1. Front-end assets (motion layer)
   ===================================================================== */
add_action( 'wp_enqueue_scripts', function () {
	if ( is_admin() ) {
		return;
	}
	wp_enqueue_style( 'sk-studio', SKS_URL . 'assets/css/sk-studio.css', array(), SKS_VER );
	wp_enqueue_script( 'sk-studio', SKS_URL . 'assets/js/sk-studio.js', array(), SKS_VER, array( 'strategy' => 'defer', 'in_footer' => true ) );
	wp_localize_script( 'sk-studio', 'SKS', array(
		'ajax' => admin_url( 'admin-ajax.php' ),
		'wa'   => 'https://wa.me/923333251441',
	) );
}, 20 );

/* Mark motion-capable browsers before first paint so the headline doesn't flash before its reveal. */
add_action( 'wp_head', function () {
	echo "<script>(function(d){if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))d.classList.add('sks-pre')})(document.documentElement)</script>\n";
}, 0 );

/* Start the headline reveal as soon as the HTML is parsed (before the deferred/footer scripts), for a fast LCP. */
add_action( 'wp_footer', function () {
	?>
<script>(function(d){var r=d.documentElement,h=d.querySelector('.hero h1');if(!h||!r.classList.contains('sks-pre'))return;var n=0;h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());(function w(e){[].slice.call(e.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(d.createTextNode(p));return}var o=d.createElement('span'),i=d.createElement('span');o.className='sks-wd';o.setAttribute('aria-hidden','true');i.textContent=p;i.style.setProperty('--w',n++);o.appendChild(i);f.appendChild(o)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')w(c)})})(h);h.dataset.sksSplit='1';h.classList.add('sks-split');h.style.setProperty('--words',n);r.classList.add('sks-ready');requestAnimationFrame(function(){requestAnimationFrame(function(){h.classList.add('sks-in')})})})(document)</script>
	<?php
}, 1 );

/* Preload the hero portrait (LCP) on the front page. */
add_action( 'wp_head', function () {
	if ( ! is_front_page() ) {
		return;
	}
	$base = SKS_URL . 'assets/img/';
	printf(
		'<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="%1$s" imagesrcset="%2$s" imagesizes="(max-width: 959px) 100vw, 959px">' . "\n",
		esc_url( $base . 'salman-cutout.webp' ),
		esc_attr( $base . 'salman-cutout-240x300.webp 240w, ' . $base . 'salman-cutout-768x961.webp 768w, ' . $base . 'salman-cutout-818x1024.webp 818w, ' . $base . 'salman-cutout.webp 959w' )
	);
}, 1 );

/* =====================================================================
   2. HTML pass: WebP portrait + no-JS form fallback
   ===================================================================== */
add_action( 'template_redirect', function () {
	if ( is_admin() || wp_doing_ajax() || is_feed() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
		return;
	}
	ob_start( 'sks_filter_html' );
}, 0 );

function sks_filter_html( $html ) {
	if ( stripos( $html, '<html' ) === false ) {
		return $html;
	}
	// 666 KB PNG portrait -> 37 KB WebP (same sizes, alpha kept).
	$html = preg_replace(
		'#https?://[^"\'\s,]+/wp-content/uploads/2026/12/salman-cutout(-\d+x\d+)?\.png#',
		SKS_URL . 'assets/img/salman-cutout$1.webp',
		$html
	);
	// Form posts to admin-post.php when JavaScript is off.
	$fallback = '<form id="brief-form" method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">'
		. '<input type="hidden" name="action" value="sks_brief">'
		. '<div class="sks-hp" aria-hidden="true"><label>Leave empty<input type="text" name="sks_website" tabindex="-1" autocomplete="off"></label></div>';
	$html = str_replace( '<form id="brief-form">', $fallback, $html );
	// Result of a no-JS submission.
	if ( isset( $_GET['brief'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		$ok   = 'sent' === $_GET['brief']; // phpcs:ignore
		$note = $ok
			? '<p class="sks-done-k">Brief received</p><p class="sks-done-p">Thank you. I’ll reply within one working day.</p>'
			: '<p class="sks-done-p">That didn’t go through. Please try again, or WhatsApp me on +92 333 3251441.</p>';
		$html = str_replace( '<form id="brief-form"', '<div class="sks-done">' . $note . '</div><form id="brief-form"', $html );
	}
	return $html;
}

/* =====================================================================
   3. Brief form backend (saved as private "Briefs" + emailed)
   ===================================================================== */
add_action( 'init', function () {
	register_post_type( 'sks_brief', array(
		'labels'          => array( 'name' => 'Briefs', 'singular_name' => 'Brief', 'menu_name' => 'Briefs' ),
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => true,
		'menu_icon'       => 'dashicons-email-alt',
		'supports'        => array( 'title', 'editor' ),
		'capability_type' => 'post',
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
		'map_meta_cap'    => true,
	) );
} );

function sks_handle_brief() {
	$f = function ( $k, $multi = false ) {
		$v = isset( $_POST[ $k ] ) ? wp_unslash( $_POST[ $k ] ) : '';
		return $multi ? sanitize_textarea_field( $v ) : sanitize_text_field( $v );
	};

	// Spam traps: honeypot field + per-IP rate limit (no nonce: pages are cached).
	if ( '' !== $f( 'sks_website' ) ) {
		return array( true, 'ok' );
	}
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '0';
	$key = 'sks_rl_' . md5( $ip );
	$n   = (int) get_transient( $key );
	if ( $n >= 5 ) {
		return array( false, 'Too many requests. Please try again in an hour or WhatsApp me.' );
	}

	$d = array(
		'Name'                         => $f( 'name' ),
		'Email'                        => sanitize_email( $f( 'email' ) ),
		'Website or company'           => $f( 'company' ),
		'Market'                       => $f( 'market' ),
		'Monthly ad budget'            => $f( 'budget' ),
		'Needs help with'              => $f( 'help' ),
		'Goal and preferred call time' => $f( 'goal', true ),
	);
	if ( '' === $d['Name'] || ! is_email( $d['Email'] ) ) {
		return array( false, 'Please add your name and a valid email.' );
	}
	set_transient( $key, $n + 1, HOUR_IN_SECONDS );

	$body = '';
	foreach ( $d as $label => $val ) {
		$body .= $label . ': ' . ( '' === $val ? '—' : $val ) . "\n";
	}
	$body .= "\nPage: " . esc_url_raw( wp_get_referer() ? wp_get_referer() : home_url( '/' ) );

	wp_insert_post( array(
		'post_type'    => 'sks_brief',
		'post_status'  => 'private',
		'post_title'   => $d['Name'] . ' — ' . $d['Market'] . ' — ' . $d['Monthly ad budget'],
		'post_content' => $body,
	) );

	$sent = wp_mail(
		sks_recipients(),
		'Strategy call request — ' . $d['Name'],
		$body,
		array( 'Reply-To: ' . $d['Name'] . ' <' . $d['Email'] . '>' )
	);
	// Saved in WP admin even if mail fails, so the lead is never lost.
	return array( true, $sent ? 'sent' : 'saved' );
}

add_action( 'wp_ajax_sks_brief', 'sks_ajax_brief' );
add_action( 'wp_ajax_nopriv_sks_brief', 'sks_ajax_brief' );
function sks_ajax_brief() {
	list( $ok, $msg ) = sks_handle_brief();
	$ok ? wp_send_json_success( array( 'status' => $msg ) ) : wp_send_json_error( array( 'message' => $msg ), 400 );
}

add_action( 'admin_post_sks_brief', 'sks_post_brief' );
add_action( 'admin_post_nopriv_sks_brief', 'sks_post_brief' );
function sks_post_brief() {
	list( $ok ) = sks_handle_brief();
	$to = wp_get_referer() ? wp_get_referer() : home_url( '/' );
	wp_safe_redirect( add_query_arg( 'brief', $ok ? 'sent' : 'error', $to ) . '#brief' );
	exit;
}

/* =====================================================================
   4. SEO
   ===================================================================== */

/* ProfessionalService entity, linked to the theme's #person / #website nodes. */
add_action( 'wp_head', function () {
	if ( ! is_front_page() && ! is_page( array( 'about', 'contact', 'services' ) ) ) {
		return;
	}
	$home     = home_url( '/' );
	$services = array();
	$pages    = get_posts( array(
		'post_type'      => 'page',
		'post_status'    => 'publish',
		'posts_per_page' => 30,
		'post_name__in'  => array(
			'performance-marketing-consultant', 'google-ads-management', 'meta-ads-management',
			'ga4-google-tag-manager-setup', 'server-side-tracking-meta-conversions-api', 'gohighlevel-setup-crm-automation',
			'marketing-dashboards', 'landing-pages-cro', 'marketing-audits', 'digital-marketing-training',
			'fractional-growth-leadership', 'ai-automation', 'tracking-care-maintenance',
		),
	) );
	foreach ( $pages as $p ) {
		$services[] = array(
			'@type'       => 'Offer',
			'itemOffered' => array(
				'@type' => 'Service',
				'name'  => wp_strip_all_tags( get_the_title( $p ) ),
				'url'   => get_permalink( $p ),
			),
		);
	}
	$data = array(
		'@context'           => 'https://schema.org',
		'@type'              => 'ProfessionalService',
		'@id'                => $home . '#business',
		'name'               => 'Salman Khan — Performance Marketing',
		'url'                => $home,
		'image'              => get_stylesheet_directory_uri() . '/assets/img/og-image.png',
		'logo'               => get_stylesheet_directory_uri() . '/assets/img/apple-touch-icon.png',
		'description'        => 'Performance marketing, Google Ads, Meta Ads, GA4 and server-side tracking for businesses in the USA, UK, UAE, Saudi Arabia and Pakistan.',
		'email'              => 'Salmankhan1@outlook.com',
		'telephone'          => '+92-333-3251441',
		'address'            => array( '@type' => 'PostalAddress', 'addressLocality' => 'Karachi', 'addressCountry' => 'PK' ),
		'areaServed'         => array(
			array( '@type' => 'Country', 'name' => 'United States' ),
			array( '@type' => 'Country', 'name' => 'United Kingdom' ),
			array( '@type' => 'Country', 'name' => 'United Arab Emirates' ),
			array( '@type' => 'Country', 'name' => 'Saudi Arabia' ),
			array( '@type' => 'Country', 'name' => 'Pakistan' ),
		),
		'founder'            => array( '@id' => $home . '#person' ),
		'provider'           => array( '@id' => $home . '#person' ),
		'knowsLanguage'      => array( 'en', 'ur' ),
		'contactPoint'       => array(
			'@type'             => 'ContactPoint',
			'contactType'       => 'sales',
			'email'             => 'Salmankhan1@outlook.com',
			'telephone'         => '+92-333-3251441',
			'availableLanguage' => array( 'English', 'Urdu' ),
		),
	);
	if ( $services ) {
		$data['hasOfferCatalog'] = array( '@type' => 'OfferCatalog', 'name' => 'Services', 'itemListElement' => $services );
	}
	echo '<script type="application/ld+json">' . wp_json_encode( apply_filters( 'sks_business_schema', $data ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
}, 30 );

/* Hide the WordPress / Elementor version from the markup. */
remove_action( 'wp_head', 'wp_generator' );
add_filter( 'the_generator', '__return_empty_string' );

/* No user/author sitemap; no author archives (stops username enumeration via ?author=N). */
add_filter( 'wp_sitemaps_add_provider', function ( $provider, $name ) {
	return 'users' === $name ? false : $provider;
}, 10, 2 );
add_action( 'init', function () {
	if ( ! is_admin() && isset( $_GET['author'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		wp_safe_redirect( home_url( '/about/' ), 301 );
		exit;
	}
}, 1 );
add_action( 'template_redirect', function () {
	if ( is_author() ) {
		wp_safe_redirect( home_url( '/about/' ), 301 );
		exit;
	}
}, 1 );
add_filter( 'rest_endpoints', function ( $endpoints ) {
	if ( ! is_user_logged_in() ) {
		unset( $endpoints['/wp/v2/users'], $endpoints['/wp/v2/users/(?P<id>[\d]+)'] );
	}
	return $endpoints;
} );

/* Light security headers (safe defaults; no HSTS / CSP changes). */
add_action( 'send_headers', function () {
	if ( is_admin() ) {
		return;
	}
	header( 'X-Content-Type-Options: nosniff' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	header( 'X-Frame-Options: SAMEORIGIN' );
	header( 'Permissions-Policy: camera=(), microphone=(), geolocation=()' );
} );

/* =====================================================================
   5. Activation: take the default "Hello world!" post out of the index
      (moved to Drafts, put back on deactivation).
   ===================================================================== */
register_activation_hook( __FILE__, function () {
	$p = get_page_by_path( 'hello-world', OBJECT, 'post' );
	if ( $p && 'publish' === $p->post_status && false !== stripos( $p->post_content, 'Welcome to WordPress' ) ) {
		wp_update_post( array( 'ID' => $p->ID, 'post_status' => 'draft' ) );
		update_option( 'sks_drafted_hello', $p->ID, false );
	}
	flush_rewrite_rules();
} );
register_deactivation_hook( __FILE__, function () {
	$id = (int) get_option( 'sks_drafted_hello' );
	if ( $id && get_post( $id ) && 'draft' === get_post_status( $id ) ) {
		wp_update_post( array( 'ID' => $id, 'post_status' => 'publish' ) );
	}
	delete_option( 'sks_drafted_hello' );
	flush_rewrite_rules();
} );
