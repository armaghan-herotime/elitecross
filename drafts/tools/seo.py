"""SEO for the Pit Lane site: titles, meta and social tags, structured data, sitemap, robots, .htaccess.
Used by build_pitlane_pages.py. Change SITE if the domain changes.
"""
import html, json, os, re, subprocess

SITE = "https://elitecrossmobiletyre.co.uk"
LASTMOD = "2026-12-18"
HERE = os.path.dirname(os.path.abspath(__file__))
SHARED = os.path.join(HERE, "..", "shared")
e = html.escape


def ec_data():
    """Content from shared/data.js (one source for phone, services, steps, brands...)."""
    js = os.path.join(SHARED, "data.js").replace("\\", "/")
    out = subprocess.run(["node", "-e", f"global.window=global;require({json.dumps(js)});"
                          "console.log(JSON.stringify({contact:EC.contact,services:EC.services,cats:EC.cats,steps:EC.steps,features:EC.features,brands:EC.brands,cities:EC.cities}))"],
                         capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


EC = ec_data()
TEL_INTL = "+44" + EC["contact"]["tel"].lstrip("0")
PHONE = EC["contact"]["phone"]

# Search-tuned titles (<= 60 chars) and descriptions (<= 160 chars), keyed by page slug.
# Targets the main UK search phrases: "mobile tyre fitting (near me / <city>)", "emergency tyre fitting",
# "24 hour mobile tyre fitting", "mobile puncture repair", "locking wheel nut removal", "tesla tyre fitting".
META = {
    "": ("Mobile Tyre Fitting Near You 24/7 | Call-Out | EliteCross",
         "24 hour mobile tyre fitting near you. Same day tyres fitted at home, work or roadside, puncture repair and emergency tyre replacement."),
    "our-services": ("Mobile Tyre Services UK | 24/7 Call-Out | EliteCross",
                     "16 mobile tyre services: emergency call-out, puncture repair, new tyres, locking wheel nut removal, EV and van tyres. Fitted where you are."),
    "areas-we-cover": ("Areas We Cover | Mobile Tyre Fitting Across the UK",
                       "EliteCross mobile tyre fitting covers cities, towns and motorways across England, Scotland, Wales and Northern Ireland, 24 hours a day."),
    "about-us": ("About EliteCross | Mobile Tyre Fitting Specialists",
                 "EliteCross brings tyres, tools and trained technicians to your home, workplace or roadside, 24/7. No garage visit, no waiting room."),
    "contact-us": ("Contact EliteCross | 24/7 Mobile Tyre Fitting",
                   "Call or WhatsApp EliteCross any time for mobile tyre fitting, puncture repair or emergency roadside tyre help."),
    "mobile-tyre-fitting": ("Car Tyres Fitted at Home | Mobile Tyre Fitting | EliteCross",
                            "New car tyres supplied and fitted at home, work or roadside, often same day. Budget to premium brands. 24/7 mobile tyre fitting."),
    "mobile-tyre-fitter": ("Mobile Tyre Fitter Near Me | 24 Hour Call-Out | EliteCross",
                           "A local mobile tyre fitter and fully kitted van sent to your home, workplace or roadside, day or night. 24 hour tyre service."),
    "mobile-puncture-repair": ("Mobile Puncture Repair Near Me | Flat Tyre | EliteCross",
                               "Puncture repaired at your home, work or roadside. We inspect first, repair to BS AU 159 where safe, or replace the tyre on the spot."),
    "mobile-tyre-replacement": ("Emergency Tyre Replacement 24/7 | Roadside | EliteCross",
                                "Blowout or flat you can't drive on? Mobile tyre replacement at the roadside or at home, day or night. 24 hour emergency call-out."),
    "locking-wheel-nut-removal": ("Locking Wheel Nut Removal Near Me | Lost Key | EliteCross",
                                  "Lost or broken locking wheel nut key? We remove locking nuts at your location with specialist tools, then fit your tyre."),
    "tesla-and-electric-vehicle-tyre-fitting": ("Tesla & Electric Car Tyres Fitted at Home | EliteCross",
                                                "Electric car tyres and Tesla tyre fitting at home or work. EV-rated tyres, correct jacking points and careful mobile fitting."),
    "privacy-policy": ("Privacy Policy | EliteCross", "How EliteCross Ltd collects, uses and protects your personal information."),
    "terms-and-conditions": ("Terms & Conditions | EliteCross", "The terms that apply when you book mobile tyre fitting or roadside help from EliteCross Ltd."),
    "cookie-policy": ("Cookie Policy | EliteCross", "Which cookies the EliteCross website uses and how to control them."),
}


def city_meta(name):
    return (f"Mobile Tyre Fitting {name} | 24/7 Call-Out | EliteCross",
            f"24/7 mobile tyre fitting in {name}. A local mobile tyre fitter for puncture repair, emergency tyre replacement and tyres fitted at home.")


def with_phone(desc):
    d = desc.rstrip() + f" Call {PHONE}."
    return d if len(d) <= 160 else desc


def url(slug):
    return SITE + "/" + (slug + "/" if slug else "")


def plain(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s)).strip()


BUSINESS_ID = SITE + "/#business"


def business(cities):
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    return {
        "@type": ["AutoRepair", "LocalBusiness"], "@id": BUSINESS_ID,
        "name": "EliteCross Mobile Tyre Fitting", "legalName": "EliteCross Ltd", "alternateName": "EliteCross",
        "url": url(""), "telephone": TEL_INTL, "email": EC["contact"]["email"],
        "logo": SITE + "/shared/logo-480.webp", "image": SITE + "/shared/og.jpg",
        "description": "24/7 mobile tyre fitting and emergency roadside tyre help across the UK. Tyres fitted at your home, work or roadside.",
        "slogan": "Quality tyres. Expert fitting. Wherever you are.",
        "priceRange": "££", "currenciesAccepted": "GBP",
        "address": {"@type": "PostalAddress", "addressCountry": "GB"},
        "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": days, "opens": "00:00", "closes": "23:59"}],
        "areaServed": [{"@type": "Country", "name": "United Kingdom"}] + [{"@type": "City", "name": c} for c in cities],
        "knowsAbout": ["Mobile tyre fitting", "Puncture repair", "Emergency tyre replacement", "Locking wheel nut removal", "Wheel balancing", "EV tyres", "Run-flat tyres"],
        "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Mobile tyre services",
                            "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": s["title"], "description": s["long"]}} for s in EC["services"]]},
    }


def graph(slug, title, desc, crumbs=None, faqs=None, service=None, area=None, home=False, cities=()):
    u = url(slug)
    g = [
        {"@type": "WebSite", "@id": SITE + "/#website", "url": url(""), "name": "EliteCross Mobile Tyre Fitting", "inLanguage": "en-GB", "publisher": {"@id": BUSINESS_ID}},
        {"@type": "WebPage", "@id": u + "#webpage", "url": u, "name": title, "description": desc, "inLanguage": "en-GB",
         "isPartOf": {"@id": SITE + "/#website"}, "about": {"@id": BUSINESS_ID}, "primaryImageOfPage": SITE + "/shared/og.jpg"},
    ]
    if home or slug in ("contact-us", "about-us"):
        g.append(business(cities))
    if crumbs:
        items = [{"name": "Home", "item": url("")}] + [{"name": t, "item": (url(h.strip("./").rstrip("/")) if h else u)} for t, h in crumbs]
        g.append({"@type": "BreadcrumbList", "@id": u + "#breadcrumb",
                  "itemListElement": [dict(i, **{"@type": "ListItem", "position": n + 1}) for n, i in enumerate(items)]})
        g[1]["breadcrumb"] = {"@id": u + "#breadcrumb"}
    if service:
        sv = {"@type": "Service", "@id": u + "#service", "name": service["name"], "serviceType": service["type"],
              "description": desc, "provider": {"@id": BUSINESS_ID}, "url": u,
              "areaServed": {"@type": "City", "name": area} if area else {"@type": "Country", "name": "United Kingdom"},
              "availableChannel": {"@type": "ServiceChannel", "servicePhone": {"@type": "ContactPoint", "telephone": TEL_INTL, "contactType": "customer service", "hoursAvailable": "Mo-Su 00:00-23:59"}}}
        g.append(sv)
    if faqs:
        g.append({"@type": "FAQPage", "@id": u + "#faq",
                  "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in faqs]})
    return {"@context": "https://schema.org", "@graph": g}


def head_tags(slug, title, desc, p, schema, noindex=False):
    u = url(slug)
    img = SITE + "/shared/og.jpg"
    robots = "noindex, follow" if noindex else "index, follow, max-image-preview:large, max-snippet:-1"
    ld = json.dumps(schema, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'''<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="{robots}">
{"" if noindex else f'<link rel="canonical" href="{u}">'}
<meta name="theme-color" content="#090909">
<meta name="format-detection" content="telephone=yes">
<meta name="geo.region" content="GB">
<meta property="og:type" content="website">
<meta property="og:site_name" content="EliteCross Mobile Tyre Fitting">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{u}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="EliteCross Mobile Tyre Fitting, 24/7 call-out">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{img}">
<link rel="icon" href="{p}../shared/favicon.png">
<link rel="apple-touch-icon" href="{p}../shared/logo-180.png">
<script type="application/ld+json">{ld}</script>'''


# ---------- site files ----------
def sitemap(slugs):
    pri = lambda s: "1.0" if s == "" else "0.9" if s.startswith("mobile-") or s in ("our-services", "locking-wheel-nut-removal", "tesla-and-electric-vehicle-tyre-fitting") else "0.3" if s.endswith(("policy", "conditions")) else "0.7"
    rows = "".join(f"  <url><loc>{url(s)}</loc><lastmod>{LASTMOD}</lastmod><priority>{pri(s)}</priority></url>\n" for s in slugs)
    return f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{rows}</urlset>\n'


def llms(cities):
    """llms.txt (llmstxt.org): a plain map of the site for AI assistants and answer engines."""
    c = EC["contact"]
    link = lambda slug, name: f"- [{name}]({url(slug)}): {META[slug][1]}"
    svc = [("mobile-tyre-fitting", "Mobile tyre fitting"), ("mobile-tyre-fitter", "Mobile tyre fitter"),
           ("mobile-puncture-repair", "Mobile puncture repair"), ("mobile-tyre-replacement", "Emergency tyre replacement"),
           ("locking-wheel-nut-removal", "Locking wheel nut removal"), ("tesla-and-electric-vehicle-tyre-fitting", "Tesla and electric vehicle tyre fitting")]
    out = ["# EliteCross Mobile Tyre Fitting", "",
           "> 24/7 mobile tyre fitting and emergency roadside tyre help across the UK. A technician and fully kitted van come to the customer's home, workplace or roadside to repair punctures, replace tyres and fit new tyres. No garage visit needed.", "",
           "Key facts:", "",
           "- Business: EliteCross Ltd, trading as EliteCross Mobile Tyre Fitting",
           "- Open: 24 hours a day, 7 days a week, including weekends and bank holidays",
           "- Coverage: nationwide across England, Scotland, Wales and Northern Ireland, with local pages for " + ", ".join(cities),
           f"- Phone and WhatsApp: {c['phone']} (call or message any time)",
           f"- Email: {c['email']}",
           "- Services (" + str(len(EC["services"])) + "): " + "; ".join(s["title"] for s in EC["services"]),
           "- Tyre brands: " + ", ".join(EC["brands"]) + " and more, budget to premium",
           "- Vehicles: cars, vans, SUVs, 4x4s, run-flats, electric vehicles including Tesla",
           "- Puncture repairs follow British Standard BS AU 159; tyres that cannot be safely repaired are replaced on the spot",
           "- How to book: call or WhatsApp with the tyre size (or say you don't know it) and postcode, or use the form on any page", "",
           "## Main pages", "",
           link("", "Home"), link("our-services", "Our services"), link("areas-we-cover", "Areas we cover"),
           link("about-us", "About us"), link("contact-us", "Contact us"), "",
           "## Services", ""] + [link(s, n) for s, n in svc] + ["", "## Local areas", ""]
    out += [f"- [Mobile tyre fitting in {n}]({url('mobile-tyre-fitting-in-' + n.lower())}): {city_meta(n)[1]}" for n in cities]
    out += ["", "## Optional", "", link("privacy-policy", "Privacy policy"), link("terms-and-conditions", "Terms and conditions"),
            link("cookie-policy", "Cookie policy"), f"- [Sitemap]({SITE}/sitemap.xml): every page on the site", ""]
    return "\n".join(out)


ROBOTS = f"User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: {SITE}/sitemap.xml\n"

# IONOS runs Apache: https + one host name, real 404s, compression and browser caching.
HTACCESS = r"""Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On
# force https and the bare domain (www -> elitecrossmobiletyre.co.uk)
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://elitecrossmobiletyre.co.uk%{REQUEST_URI} [L,R=301]
# /about-us -> /about-us/
RewriteCond %{REQUEST_FILENAME} -d
RewriteCond %{REQUEST_URI} !/$
RewriteRule ^(.*)$ /$1/ [L,R=301]
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript application/json image/svg+xml text/xml application/xml text/plain
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresDefault "access plus 1 week"
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Strict-Transport-Security "max-age=31536000"
</IfModule>
"""


def social_image(path, logo_path):
    """1200x630 share image for WhatsApp, Facebook and Google."""
    from PIL import Image, ImageDraw, ImageFont
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (9, 9, 9))
    d = ImageDraw.Draw(im)
    for x in range(W):  # gold band at the bottom
        t = x / W
        c = (int(243 - 90 * t), int(212 - 97 * t), int(131 - 97 * t))
        d.line([(x, H - 70), (x, H)], fill=c)
    logo = Image.open(logo_path).convert("RGBA").resize((380, 380), Image.LANCZOS)
    im.paste(logo, (60, 95), logo)
    F = lambda n, s: ImageFont.truetype(os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts", n), s)
    d.text((480, 120), "ELITECROSS", font=F("impact.ttf", 96), fill=(212, 165, 55))
    d.text((484, 238), "MOBILE TYRE FITTING", font=F("arialbd.ttf", 44), fill=(236, 232, 223))
    d.text((484, 300), "24/7 emergency call-out  ·  UK-wide", font=F("arialbd.ttf", 32), fill=(157, 151, 138))
    d.text((484, 380), PHONE, font=F("impact.ttf", 84), fill=(243, 212, 131))
    d.text((60, H - 56), "Quality tyres. Expert fitting. Wherever you are.", font=F("arialbd.ttf", 34), fill=(11, 11, 11))
    im.save(path, quality=86, optimize=True)
