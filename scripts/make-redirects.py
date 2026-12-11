#!/usr/bin/env python3
"""Generate public/.htaccess (Apache, cPanel) and public/_redirects (Netlify)
from one list, so the two never drift apart.

- Old pages that have a new home redirect there (MOVED below).
- Old pages that still exist at the same path on the new site need nothing.
- Every other old page, and old file folders (uploads, PDFs, images),
  redirect to the same path on archive.isabs.hr.

Run after changing MOVED or old-urls.txt:  python3 scripts/make-redirects.py
"""
import json
import re
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARCHIVE = "https://archive.isabs.hr"
DOMAIN = "isabs.hr"

# Old path -> new path. Keep in sync with the site's pages.
MOVED = {
    "/membership-application/": "/membership/#apply",
    "/the-isabs-future-scientist-award/": "/about/awards/#future-scientist-award",
    "/the-isabs-future-scientist-award-application/": "/about/awards/#future-scientist-award",
    "/moses-schanfield-young-investigator-award-yia/": "/about/awards/#msyia",
    "/nobel-spirit-session/": "/nobel-spirit/",
    "/welcome/": "/conferences/14th/",
    "/14th-isabs-conference-topics/": "/conferences/14th/#topics",
    "/14th-conference-invited-speakers/": "/conferences/14th/speakers/",
    "/conference-program/": "/conferences/14th/#documents",
    "/book-of-abstracts/": "/conferences/14th/#documents",
    "/conference-layout/": "/conferences/14th/#documents",
    "/isabs-2026-video/": "/conferences/14th/#video",
    "/sponsors/": "/conferences/14th/#sponsors",
    "/satellite/": "/conferences/14th/satellite-events/",
    "/9th-croatian-human-genetics-conference/": "/conferences/14th/satellite-events/#chgc",
    "/2nd-croatian-personalized-precision-medicine-conference/": "/conferences/14th/satellite-events/#cppmc",
    "/international-regenerative-medicine-experts-society-iarmes/": "/conferences/14th/satellite-events/#iarmes",
    "/european-olympic-committees-medical-commission/": "/conferences/14th/satellite-events/#eoc",
    "/inflammaging-in-clinical-practice/": "/conferences/14th/satellite-events/#inflammaging",
    "/biochemical-and-genetic-pathways-to-anterior-cruciate-ligament-injuries-a-new-framework-for-injury-prevention/": "/conferences/14th/satellite-events/#technology-transfer",
    "/14th-isabs-and-mayo-clinic-conference-featured-in-lijecnicke-novine/": "/news/14th-conference-in-lijecnicke-novine/",
    "/dragan-primorac-a-profile-of-a-pioneer-in-the-future-of-personalized-medicine-eu-reporter/": "/news/dragan-primorac-profile-eu-reporter/",
    "/aafs-and-its-associated-academy-isabs-continuing-an-outstanding-collaboration/": "/news/aafs-and-isabs-collaboration/",
    "/harald-zur-hausen-1936-2023-great-loss-for-the-isabs-and-the-entire-scientific-community/": "/news/harald-zur-hausen-1936-2023/",
    "/4496/": "/news/dragan-primorac-excellence-in-all-segments/",
    "/pharmacogenetics-in-clinical-practice/": "/news/pharmacogenetics-in-clinical-practice/",
    "/the-american-academy-of-forensic-sciences-launched-aafs-connect-new-video-platform/": "/news/aafs-connect-video-platform/",
    "/croatian-premier-tennis-event-and-isabs-together-against-covid-19/": "/news/croatian-premier-tennis-against-covid-19/",
    "/covid-19-disease-myth-and-reality/": "/news/covid-19-disease-myth-and-reality/",
    "/plenkovic-welcomed-an-american-nobel-prize-winner-of-croatian-origin-who-is-responsible-for-one-of-the-most-important-discoveries-in-medicine-history-this-was-modrichs-first-visit-to-the-hom/": "/news/plenkovic-welcomes-paul-modrich/",
    "/special-issue-of-genes-stem-cells-application-in-clinical-practice-advances-and-challenges/": "/news/genes-special-issue-stem-cells/",
    "/american-academy-of-forensic-sciences-presents-one-of-most-significant-awards-to-prof-dragan-primorac-md-phd/": "/news/aafs-award-to-dragan-primorac/",
    "/mayo-clinic-ranked-1-in-the-nation/": "/news/mayo-clinic-ranked-1/",
}

# Past conference pages.
for _o in ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th", "13th"]:
    MOVED[f"/{_o}-isabs-conference/"] = f"/conferences/{_o}/"
    MOVED[f"/past_conferences/{_o}-isabs-conference/"] = f"/conferences/{_o}/"
MOVED["/10th-isabs-conference-2/"] = "/conferences/10th/"
MOVED["/12th-conference-invited-speakers/"] = "/conferences/12th/"

# Files that moved into the new site (plus scripts/moved-files.json: press clippings,
# conference books of abstracts and brochures).
MOVED_FILES = {
    "/doc/ISABS_bylaws.pdf": "/docs/isabs-bylaws.pdf",
    "/wp-content/uploads/2026/06/ISABS-2026-BOOK.pdf": "/docs/isabs-2026-book-of-abstracts.pdf",
    "/wp-content/uploads/2026/06/ISABS-14-program-v38.pdf": "/docs/isabs-2026-conference-program.pdf",
    "/wp-content/uploads/2026/06/ISABS-14-layout-v11.pdf": "/docs/isabs-2026-conference-layout.pdf",
    "/wp-content/uploads/2025/10/Sponsors.pdf": "/docs/isabs-2026-sponsorship-guidelines.pdf",
    "/wp-content/uploads/2026/06/PROGRAM-Biochemical-and-Genetic-Pathways.pdf": "/docs/isabs-2026-technology-transfer-program.pdf",
}

# Old pages that exist at the same path on the new site.
SAME = {"/", "/about/", "/committee/", "/about/awards/", "/membership/", "/press/", "/croatian-medical-journal/", "/contacts/"}

# Whole old folders that now live only on the archive (files and WordPress listings).
ARCHIVE_PREFIXES = [
    "wp-content", "wp-includes", "doc", "img", "newsletter", "mediapress", "publications", "video",
    "past_conferences", "category", "tag", "author", "photo-gallery", "bwg_gallery", "bwg_album",
]

# "/news/" was a post on the old site; on the new site it is the news index, so it stays.
SAME.add("/news/")


MOVED_FILES.update(json.loads((ROOT / "scripts" / "moved-files.json").read_text()))


def old_pages():
    lines = (ROOT / "scripts" / "old-urls.txt").read_text().splitlines()
    return sorted(l.strip() for l in lines if l.strip() and not l.startswith("#"))


def htaccess_rule(old, new):
    body = re.escape(old.strip("/")).replace("\\ ", "\\s")
    pattern = "^" + body + ("/?$" if old.endswith("/") else "$")
    flags = "[R=301,L,NE]" if "#" in new else "[R=301,L]"
    return f"RewriteRule {pattern} {new} {flags}"


def netlify_path(p):
    return urllib.parse.quote(p, safe="/:#")


def main():
    pages = old_pages()
    to_new = {**MOVED}
    to_archive = [p for p in pages if p not in MOVED and p not in SAME]

    ht = []
    nf = []
    for old, new in sorted(to_new.items()):
        ht.append(htaccess_rule(old, new))
        nf.append(f"{netlify_path(old)}  {new}  301")
    for old, new in sorted(MOVED_FILES.items()):
        ht.append(htaccess_rule(old, new))
        nf.append(f"{netlify_path(old)}  {new}  301")
    for old in to_archive:
        ht.append(htaccess_rule(old, ARCHIVE + old))
        nf.append(f"{netlify_path(old)}  {ARCHIVE}{netlify_path(old)}  301")
    prefix_alt = "|".join(ARCHIVE_PREFIXES)
    ht.append(f"RewriteRule ^(({prefix_alt})/.*)$ {ARCHIVE}/$1 [R=301,L,NE]")
    for p in ARCHIVE_PREFIXES:
        nf.append(f"/{p}/*  {ARCHIVE}/{p}/:splat  301")

    esc = DOMAIN.replace(".", r"\.")
    htaccess = f"""# Generated by scripts/make-redirects.py. Edit that script, not this file.
DirectoryIndex index.html
Options -Indexes
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{{HTTPS}} !=on
RewriteRule ^ https://%{{HTTP_HOST}}%{{REQUEST_URI}} [R=301,L]
RewriteCond %{{HTTP_HOST}} ^www\\.{esc}$ [NC]
RewriteRule ^ https://{DOMAIN}%{{REQUEST_URI}} [R=301,L]

# Old WordPress URLs -> new pages or archive.isabs.hr (mirrored in public/_redirects for Netlify)
{chr(10).join(ht)}
</IfModule>

<IfModule mod_headers.c>
Header always set X-Frame-Options "DENY"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
<If "%{{HTTP_HOST}} == 'new.{DOMAIN}'">
Header always set X-Robots-Tag "noindex, nofollow"
</If>
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType text/css "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType image/webp "access plus 1 month"
ExpiresByType image/png "access plus 1 month"
ExpiresByType application/pdf "access plus 1 month"
</IfModule>
"""
    (ROOT / "public" / ".htaccess").write_text(htaccess)
    (ROOT / "public" / "_redirects").write_text(
        "# Generated by scripts/make-redirects.py. Edit that script, not this file.\n" + "\n".join(nf) + "\n"
    )
    print(f"{len(to_new)} moved pages, {len(MOVED_FILES)} moved files, {len(to_archive)} pages to archive, {len(ARCHIVE_PREFIXES)} archive folders")


if __name__ == "__main__":
    main()
