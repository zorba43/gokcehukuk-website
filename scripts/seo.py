"""public/ altındaki statik sayfalara canonical + Open Graph/Twitter etiketlerini yazar,
public/sitemap.xml ve public/robots.txt dosyalarını üretir.

Kullanım (repo kökünden):  python scripts/seo.py
Yeni sayfa / haber ekledikten sonra yeniden çalıştırın. Etiketler
<!-- SEO:BEGIN --> ... <!-- SEO:END --> arasında tutulur; script tekrar
çalıştırıldığında bu blok baştan yazılır.
"""
import glob
import html
import io
import os
import re
from datetime import date

SITE = "https://gokcehukuklaw.com"
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
DEFAULT_IMAGE = "/assets/hero/traffic.jpg"

# Next.js (app/) tarafındaki herkese açık sayfalar — sitemap için.
APP_PAGES = ["/kazabildir", "/kaza-bildir"]


def url_path(rel):
    rel = rel.replace(os.sep, "/")
    if rel == "index.html":
        return "/"
    return "/" + rel[: -len(".html")]


def first_content_image(s):
    body = s[s.index("</header>"):] if "</header>" in s else s
    m = re.search(r'<img\b[^>]*\bsrc="([^"]+)"', body)
    if not m or "logo" in m.group(1):
        return None
    src = m.group(1).split("?")[0]
    return src if src.startswith("/") else "/" + src


PAGE_IMAGE = {"/": DEFAULT_IMAGE, "/biz-kimiz": "/assets/biz-kimiz-hero.jpg"}


def seo_block(path, title, desc, image, kind):
    E = lambda v: html.escape(v, quote=True)
    url = SITE + path
    img = SITE + image
    return "\n".join([
        "<!-- SEO:BEGIN (scripts/seo.py ile üretilir) -->",
        f'<link rel="canonical" href="{url}">',
        '<meta property="og:site_name" content="Gökçe Hukuk Danışmanlık">',
        '<meta property="og:locale" content="tr_TR">',
        f'<meta property="og:type" content="{kind}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:title" content="{E(title)}">',
        f'<meta property="og:description" content="{E(desc)}">',
        f'<meta property="og:image" content="{img}">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{E(title)}">',
        f'<meta name="twitter:description" content="{E(desc)}">',
        f'<meta name="twitter:image" content="{img}">',
        "<!-- SEO:END -->",
    ])


paths = []
for f in sorted(glob.glob(os.path.join(ROOT, "**", "*.html"), recursive=True)):
    rel = os.path.relpath(f, ROOT)
    path = url_path(rel)
    s = io.open(f, encoding="utf-8").read()
    s = re.sub(r"\n?<!-- SEO:BEGIN.*?<!-- SEO:END -->", "", s, flags=re.S)
    title = html.unescape(re.search(r"<title>(.*?)</title>", s, re.S).group(1).strip())
    dm = re.search(r'<meta name="description" content="([^"]*)">', s)
    desc = html.unescape(dm.group(1)) if dm else ""
    image = PAGE_IMAGE.get(path) or first_content_image(s) or DEFAULT_IMAGE
    kind = "article" if path.startswith(("/basin/", "/guncel/")) else "website"
    anchor = dm.group(0) if dm else re.search(r"<title>.*?</title>", s, re.S).group(0)
    s = s.replace(anchor, anchor + "\n" + seo_block(path, title, desc, image, kind), 1)
    io.open(f, "w", encoding="utf-8", newline="").write(s)
    paths.append(path)

today = date.today().isoformat()
urls = sorted(set(paths + APP_PAGES), key=lambda p: (p != "/", p))
with io.open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n") as fh:
    fh.write('<?xml version="1.0" encoding="UTF-8"?>\n')
    fh.write('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for p in urls:
        fh.write(f"  <url><loc>{SITE}{p}</loc><lastmod>{today}</lastmod></url>\n")
    fh.write("</urlset>\n")

with io.open(os.path.join(ROOT, "robots.txt"), "w", encoding="utf-8", newline="\n") as fh:
    fh.write("User-agent: *\n")
    fh.write("Allow: /\n")
    # Başvuru detayları (kişisel veri) ve API uçları dizine eklenmesin.
    fh.write("Disallow: /basvuru/\n")
    fh.write("Disallow: /api/\n")
    fh.write(f"\nSitemap: {SITE}/sitemap.xml\n")

print(f"{len(paths)} sayfa güncellendi, sitemap: {len(urls)} adres")
