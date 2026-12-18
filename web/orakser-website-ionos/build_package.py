"""Adds IONOS (Apache) files to site/ and zips it. Run from this folder."""
import re, zipfile, pathlib, sys
S = pathlib.Path('site'); B = 'https://www.orakser.com/'
sv = 'services/'
M = {}
def m(t, names):
    for n in names.split(): M[n] = t
m(sv+'trademark-registration.html', 'trademark-legal-services-pakistan trademark-registration-pakistan trademark_Registration_p trademark-law-explained what-is-trade-mark why-should-a-trademark-be-registered trade-mark-registration-process trademark-application tm_apply trademark-examination-process requirements-of-trade-mark renewal-of-trademark')
m(sv+'trademark-search.html', 'trademark-classification-search search-for-published-trademarks')
m(sv+'trademark-watch.html', 'trademark-monitoring-counsel trademark-watch-services')
m(sv+'brand-protection.html', 'brand-protection brand-protection-registration why-use-a-brand-protection-service why-brand-rights-matter importance-of-branding meaning-of-brand purpose-of-branding')
m(sv+'copyright-registration.html', 'copyright-legal-services-pakistan copyright-registration-pakistan copyright-registration-pakistan-old copyright-law-explained importance-of-copyright what-can-be-copyrighted what-cannot-be-copyrighted what-is-copyright who-can-apply-for-registration-of-copyright advantages-of-registering-your-copyright')
m(sv+'patent-registration.html', 'patent-legal-services-pakistan patent-pakistan patent-law-explained definition-of-patent examples-of-patent importance-of-patent the-main-purpose-of-patent types-of-patent utility-model what-cannot-be-patented why-do-you-need-a-patent what-is-patent procedure-of-filing-a-patent examination-process-of-patent')
m(sv+'design-registration.html', 'industrial-design-legal-services designs-registration-pakistan meaning-of-design what-design-rights-protect what-is-a-design-rights what-is-industrial-design registration-of-designs importance-of-registration-of-design what-designs-are-capable-of-being-registered')
m(sv+'licensing.html', 'licensing-pakistan definition-of-licensing importance-of-license-market purpose-of-licensing what-is-licensing-agreement')
m(sv+'franchising.html', 'franchising franchising-definition importance-of-franchising')
m(sv+'company-registration.html', 'corporate-legal-advisory-pakistan company-registration-pakistan requirements-of-company-registration types-of-companies')
m(sv+'domain-registration.html', 'domain-name-registration importance-of-domain-name purpose-of-domain-name what-is-domain_name')
m(sv+'drug-registration.html', 'drug-registration')
m(sv+'ntn-registration.html', 'ntn-registration')
m('about.html', 'about-orakser-law-practice ipo-pakistan')
m('contact.html', 'contact-orakser contact-us-trademark-registration contact-us-trademark-registration-bkup-11-23-2019 feedback')
m('blog.html', 'insights')
m(sv, 'legal-services-pakistan website-sitemap')
m('', 'thanku error error_message header footer')
for o, t in M.items():
    assert not (S/f'{o}.html').exists(), o
    assert (S/(t if t.endswith('.html') else t+'index.html')).exists(), t
h = ['# Orakser website on IONOS. Made by build_package.py.', 'DirectoryIndex index.html', 'ErrorDocument 404 /404.html', 'Options -Indexes', '',
 '# The site is static: no PHP may run here', '<FilesMatch "\\.(php\\d?|phtml|phar|py|exe|suspected)$">', 'Order allow,deny', 'Deny from all', '</FilesMatch>', '',
 'RewriteEngine On', '# https + www in one step', 'RewriteCond %{HTTP_HOST} ^(www\\.)?orakser\\.com$ [NC]', 'RewriteCond %{HTTPS} !=on [OR]', 'RewriteCond %{HTTP_HOST} ^orakser\\.com$ [NC]',
 'RewriteRule ^(.*)$ https://www.orakser.com/$1 [R=301,L,NE]',
 '# /about -> /about.html (short links that worked on Vercel)', 'RewriteCond %{REQUEST_FILENAME} !-d', 'RewriteCond %{REQUEST_FILENAME}.html -f', 'RewriteRule ^(.+[^/])$ /$1.html [R=301,L]', '',
 '<IfModule mod_headers.c>', '<FilesMatch "\\.(jpe?g|png|svg|webp|ico)$">', 'Header set Cache-Control "public, max-age=604800"', '</FilesMatch>',
 '<FilesMatch "\\.(css|js|html)$">', 'Header set Cache-Control "public, max-age=0, must-revalidate"', '</FilesMatch>', '</IfModule>', '', '# Old site pages -> matching new pages']
h += [f'RedirectMatch 301 ^/{re.escape(o)}(\\.html)?$ {B}{t}' for o, t in sorted(M.items())]
(S/'.htaccess').write_text('\n'.join(h)+'\n', encoding='ascii', newline='\n')
urls = sorted({re.search(r'<link rel="canonical" href="([^"]+)"', p.read_text(encoding='utf8')).group(1) for p in S.rglob('*.html') if 'rel="canonical"' in p.read_text(encoding='utf8')})
(S/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc></url>\n' for u in urls)+'</urlset>\n', encoding='utf8', newline='\n')
(S/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: https://www.orakser.com/sitemap.xml\n', newline='\n')
(S/'google1bccc4a8da13ade3.html').write_text('google-site-verification: google1bccc4a8da13ade3.html', newline='\n')
(S/'404.html').write_text('''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Orakser</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff;color:#0B1A33;font-family:"DM Sans",Arial,sans-serif;text-align:center}main{padding:24px}img{height:64px;width:auto}h1{font-size:28px;margin:24px 0 8px}p{margin:0 0 24px}a{color:#0B1A33;font-weight:700;margin:0 10px}</style></head>
<body><main><img src="/assets/img/logo.png" alt="Orakser"><h1>Page not found</h1><p>This page has moved or no longer exists.</p><a href="/">Home</a><a href="/services/">Services</a><a href="/contact.html">Contact</a></main></body></html>
''', encoding='utf8', newline='\n')
z = pathlib.Path('orakser-site.zip'); z.unlink(missing_ok=True)
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f:
    for p in sorted(S.rglob('*')):
        if p.is_file():
            i = zipfile.ZipInfo.from_file(p, p.relative_to(S).as_posix()); i.external_attr = 0o100644 << 16; i.compress_type = zipfile.ZIP_DEFLATED
            f.writestr(i, p.read_bytes())
print(len(M), 'redirects,', len(urls), 'sitemap urls,', sum(1 for p in S.rglob('*') if p.is_file()), 'files,', round(z.stat().st_size/1e6, 1), 'MB')
