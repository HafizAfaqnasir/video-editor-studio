=== SK Studio — Motion, SEO & Brief Form ===
Built for salmankhan.services on top of the salman-khan theme. Deactivate to roll back everything.

Motion ("The Signal"): hero noise -> signal lens canvas (pointer-led, idle wander, paused off-screen),
headline word-mask reveal + mint signal trace under "traceable to revenue", section H2 word reveals,
portrait depth on pointer, magnetic CTAs, marquee follows scroll speed, cross-page view transitions.
Reduced motion: final states, no loops.

Brief form: posts to admin-ajax (JS) or admin-post (no JS). Every brief is saved under WP admin -> Briefs
and emailed to Salmankhan1@outlook.com + the site admin email (filter: sks_brief_recipients).
Fires dataLayer/gtag "generate_lead" on success.

SEO: ProfessionalService JSON-LD (areaServed, contact point, offer catalog of the service pages) linked to the
theme's #person; hero portrait served as WebP (666 KB -> 37 KB) + preloaded; WP version meta removed;
users sitemap removed; ?author=N and author archives redirect to /about/; REST users hidden from visitors;
nosniff / referrer / frame / permissions headers. On activation the default "Hello world!" post goes to Drafts
(restored on deactivation).
