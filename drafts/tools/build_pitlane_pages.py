"""Builds the inner pages of the Pit Lane draft and keeps the shared header/footer in step.

Run:  python tools/build_pitlane_pages.py   (from the drafts folder)
Writes drafts/pitlane/<slug>/index.html for every page below and rewrites the
header, mobile menu and footer of drafts/pitlane/index.html.
Page text lives in tools/pitlane_content.py.
"""
import html, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from pitlane_content import SERVICES, CITIES, REGIONS, LEGAL, ABOUT, PAGES_META  # noqa: E402
import seo  # noqa: E402

# facts collected while a page is built (breadcrumb, FAQ, service) for its structured data
_CTX = {}

ROOT = os.path.join(HERE, "..", "pitlane")
e = html.escape


# ---------- shared chrome ----------
def nav_html(p):
    home = p or "./"
    svc = "".join(f'<a href="{p}{s["slug"]}/" style="--i:{i}">{e(s["nav"])}</a>' for i, s in enumerate(SERVICES))
    cty = "".join(f'<a href="{p}{c["slug"]}/" style="--i:{i}">{e(c["name"])}</a>' for i, c in enumerate(CITIES))
    return f'''<header class="hdr" id="hdr">
  <div class="wrap">
    <a href="{home}" class="brand" aria-label="EliteCross home"><img src="{p}../shared/logo-128.webp" alt="EliteCross Mobile Tyre Fitting logo" width="62" height="62"><span class="bt"><b>Elite<i>Cross</i></b><small>Mobile Tyre Fitting</small></span></a>
    <nav class="nav" aria-label="Main">
      <a href="{home}">Home</a>
      <div class="dd"><a href="{p}our-services/">Services</a><div class="dd-menu">{svc}<a class="all" href="{p}our-services/">All 16 services</a></div></div>
      <div class="dd"><a href="{p}areas-we-cover/">Areas</a><div class="dd-menu cols">{cty}<a class="all" href="{p}areas-we-cover/">Every area we cover</a></div></div>
      <a href="{p}about-us/">About</a><a href="{p}contact-us/">Contact</a>
    </nav>
    <a class="pill pill-call hdr-pill" data-tel href="#"><span class="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><b><span data-phone></span></b></a>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><i></i><i></i><i></i></button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="Mobile">
  <a href="{home}">Home</a>
  <details><summary>Services</summary>{svc}<a href="{p}our-services/">All services</a></details>
  <details><summary>Areas</summary>{cty}<a href="{p}areas-we-cover/">Every area</a></details>
  <a href="{p}about-us/">About</a><a href="{p}contact-us/">Contact</a>
  <a class="pill pill-call menu-pill" data-tel href="#"><span class="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><b><small>Call 24/7</small><span data-phone></span></b></a>
</nav>'''


def footer_html(p):
    home = p or "./"
    svc = "".join(f'<li><a href="{p}{s["slug"]}/">{e(s["nav"])}</a></li>' for s in SERVICES)
    cty = "".join(f'<li><a href="{p}{c["slug"]}/">{e(c["name"])}</a></li>' for c in CITIES)
    return f'''<footer>
  <div class="wrap">
    <div class="fgrid">
      <div>
        <a href="{home}" class="brand"><img src="{p}../shared/logo-128.webp" alt="EliteCross" width="56" height="56" loading="lazy"><span class="bt"><b>Elite<i>Cross</i></b><small>Mobile Tyre Fitting</small></span></a>
        <p style="color:var(--mut);font-size:15px;max-width:320px">Nationwide mobile tyre fitting and emergency roadside tyre help, 24 hours a day, 7 days a week.</p>
        <ul style="margin-top:18px"><li><a data-tel href="#" data-phone></a></li><li><a data-wa href="#">WhatsApp</a></li><li><a data-email href="#"></a></li></ul>
      </div>
      <div><h4>Services</h4><ul>{svc}<li><a href="{p}our-services/">All services</a></li></ul></div>
      <div><h4>Areas</h4><ul class="fcols">{cty}<li><a href="{p}areas-we-cover/">All areas</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="{p}about-us/">About us</a></li><li><a href="{p}contact-us/">Contact us</a></li><li><a href="{p}areas-we-cover/">Areas we cover</a></li><li>Open 24/7, 365 days</li></ul></div>
    </div>
    <div class="legal"><span>&copy; <span data-year></span> EliteCross Mobile Tyre Fitting. All rights reserved.</span><span><a href="{p}privacy-policy/">Privacy</a> · <a href="{p}cookie-policy/">Cookies</a> · <a href="{p}terms-and-conditions/">Terms</a></span></div>
  </div>
</footer>'''


TICKER = '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + "".join(
    f"<span>{t}</span>" for t in ["24/7 emergency call-out", "Mobile tyre fitting", "Puncture repair", "Nationwide UK cover", "Home · Work · Roadside", "No garage visit"] * 2) + "</div></div>"

FAB = '''<div class="fab"><a class="fab-wa" data-wa href="#" aria-label="WhatsApp us"><span class="wi"><span data-wa-ic></span></span><b><small>WhatsApp 24/7</small><span data-phone></span></b></a><a class="fab-call" data-tel href="#" aria-label="Call us, open 24/7"><span class="ph" id="fabPh"></span><b><small>Call 24/7</small><span data-phone></span></b></a></div>

<div class="cookie" id="cookie" hidden role="dialog" aria-label="Cookie consent">
  <h4>Cookies</h4>
  <p>We use essential cookies to run this site. With your permission we'd also use analytics cookies to improve it. <a href="../cookie-policy/" style="text-decoration:underline">Cookie policy</a></p>
  <div><button class="btn btn-gold" data-consent="all">Accept</button><button class="btn btn-ghost" data-consent="essential">Essential only</button></div>
</div>'''


def page(slug, title, desc, body, scripts=(), p="../", noindex=False):
    ctx, _CTX_copy = dict(_CTX), _CTX.clear()
    if slug in seo.META:
        title, desc = seo.META[slug]
    elif ctx.get("area"):
        title, desc = seo.city_meta(ctx["area"])
    desc = seo.with_phone(desc)
    schema = seo.graph(slug, title, desc, crumbs=ctx.get("crumbs"), faqs=ctx.get("faq"), service=ctx.get("service"),
                       area=ctx.get("area"), cities=[c["name"] for c in CITIES])
    extra = "".join(f'<script src="{p}assets/{s}"></script>\n' for s in scripts)
    return f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{seo.head_tags(slug, title, desc, p, schema, noindex)}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=DotGothic16&family=Saira+Condensed:wght@600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{p}assets/site.css">
</head>
<body data-shared="{p}../shared/">
{TICKER}
{nav_html(p)}

<main id="top">
{body}
</main>

{footer_html(p)}

{FAB}

<script src="{p}../shared/data.js"></script>
<script src="{p}assets/svc-art.js"></script>
<script src="{p}assets/tyresize.js"></script>
{extra}<script src="{p}assets/page.js"></script>
</body>
</html>
'''


# ---------- section helpers ----------
def ic(name):
    if name == "wa":
        return '<span data-wa-ic></span>'
    return f'<span data-ic="{name}"></span>'


def hero(crumbs, lines, lede, card=None, pills=(), gold=1, kicker=None):
    _CTX["crumbs"] = crumbs
    cr = '<a href="../">Home</a>' + "".join(f'<span><a href="{h}">{e(t)}</a></span>' if h else f"<span>{e(t)}</span>" for t, h in crumbs)
    h1 = (f'<span class="kick">{e(kicker)}</span>' if kicker else "") + "".join(f'<span class="ln"><span{" class=\"gold\"" if i == gold else ""}>{e(l)}</span></span>' for i, l in enumerate(lines))
    pl = f'<div class="pills">{"".join(f"<span>{ic(i)}{e(t)}</span>" for i, t in pills)}</div>' if pills else ""
    right = card or ""
    return f'''<section class="hero phero">
  <div class="sky"></div><div class="stars"></div>
  <div class="roadbox" aria-hidden="true">
    <div class="road" id="road"><div class="lane a"></div><div class="lane b"></div><div class="eyes l"></div><div class="eyes r"></div></div>
    <div class="fog"></div><div class="beams"></div>
  </div>
  <div class="wrap{"" if card else " solo"}">
    <div>
      <nav class="crumbs" aria-label="Breadcrumb">{cr}</nav>
      <h1>{h1}</h1>
      <p class="lede">{lede}</p>
      <div class="ctas">
        <a class="pill pill-call" data-tel href="#"><span class="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><b><small>Call 24/7</small><span data-phone></span></b></a>
        <a class="pill pill-wa" data-wa href="#"><span class="pi"><span data-wa-ic></span></span><b><small>WhatsApp 24/7</small><span data-phone></span></b></a>
      </div>
      {pl}
    </div>
    {right}
  </div>
</section>'''


def lead_card(page_name, issue="", title="Get a fitter out", sub="Tell us what's wrong. We'll confirm on WhatsApp.", anchor="book"):
    return f'''<div class="jcard-wrap" id="{anchor}">
      <div class="jcard">
        <h2>{e(title)}</h2>
        <p class="sub">{e(sub)}</p>
        <form data-lead="{e(page_name)}" data-issue="{e(issue)}" novalidate>
          <div class="field" data-field style="--i:0"><label>Full name<input name="Name" autocomplete="name" data-rule="required"></label><span class="err">Enter your name.</span></div>
          <div class="field" data-field style="--i:1"><label>Phone<input name="Phone" type="tel" autocomplete="tel" data-rule="required|phone"></label><span class="err">Enter a UK phone number.</span></div>
          <div class="field full" data-field style="--i:2"><label>What's the issue?<select name="Problem" data-rule="required"></select></label><span class="err">Pick the issue.</span></div>
          <div class="field full" style="--i:3"><label>Tyre size<span class="ts"><input name="TyreSize" data-tyre placeholder="Start typing, e.g. 205" inputmode="numeric" autocomplete="off" spellcheck="false"><ul class="ts-list" role="listbox" hidden></ul></span></label><label class="check"><input type="checkbox" data-unsure> I don't know my tyre size</label></div>
          <div class="field full" data-field style="--i:4"><label>Postcode<input name="Postcode" autocomplete="postal-code" data-rule="required|postcode"></label><span class="err">Enter a full UK postcode.</span></div>
          <button class="btn btn-gold">Send my details</button>
        </form>
        <div class="done" hidden>
          <div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17 19 7"/></svg></div>
          <h2>Nearly there</h2>
          <p>Tap below to send your details on WhatsApp. Or call us now on <span data-phone></span>.</p>
          <a class="pill pill-wa" data-send href="#" target="_blank" rel="noopener"><span class="pi"><span data-wa-ic></span></span><b><small>Tap to send</small>Send on WhatsApp</b></a>
        </div>
      </div>
      <div class="badge-247" aria-hidden="true">24/7<small>Call-out</small></div>
    </div>'''


def head(eyebrow, h2, lede="", center=False, em=None):
    if em:
        h2 = e(h2).replace(e(em), f"<em>{e(em)}</em>", 1)
    else:
        h2 = e(h2)
    if center:
        return f'<div class="sec-head c" data-reveal><span class="eyebrow">{e(eyebrow)}</span><h2 style="margin-top:14px">{h2}</h2>{f"<p class=lede>{lede}</p>" if lede else ""}</div>'
    return f'<div class="sec-head" data-reveal><div><span class="eyebrow">{e(eyebrow)}</span><h2>{h2}</h2></div>{f"<p class=lede>{lede}</p>" if lede else ""}</div>'


def sec(inner, cls="", sid=""):
    return f'<section class="sec{" " + cls if cls else ""}"{f" id={sid!r}" if sid else ""}><div class="wrap">{inner}</div></section>'


def plate(title, points, extra=""):
    li = "".join(f'<li style="--i:{i}">{ic("check")}<span><b>{e(a)}</b>{f"<small>{e(b)}</small>" if b else ""}</span></li>' for i, (a, b) in enumerate(points))
    return f'<div class="plate" data-reveal><h3>{e(title)}</h3><ul>{li}</ul>{extra}</div>'


def split(eyebrow, h2, paras, right, rev=False, em=None):
    t = e(h2).replace(e(em), f"<em>{e(em)}</em>", 1) if em else e(h2)
    ps = "".join(f"<p>{x}</p>" for x in paras)
    return f'<div class="split{" rev" if rev else ""}"><div data-reveal><span class="eyebrow">{e(eyebrow)}</span><h2>{t}</h2>{ps}</div>{right}</div>'


def steps(items):
    cps = "".join(f'<div class="cp"><div class="dot"></div><span class="n">STEP 0{i + 1}</span><h3>{e(a)}</h3><p>{e(b)}</p></div>' for i, (a, b) in enumerate(items))
    return f'<div class="checkpoints">{cps}</div>'


DEFAULT_STEPS = [("Get in touch", "Call or WhatsApp with your location and tyre size. A photo of the tyre wall works too."),
                 ("Technician dispatched", "A fully-equipped van heads to your home, workplace or roadside."),
                 ("Fitted on site", "Your tyre is repaired or replaced and balanced where you're parked."),
                 ("Drive away", "Final safety check and pressures set, then you're on your way.")]


def tiles(items, four=False):
    out = []
    for t in items:
        tag = f'<span class="tag">{e(t["tag"])}</span>' if t.get("tag") else ""
        attrs = t.get("attrs", "")
        go = f'<span class="go">{e(t.get("go", "Find out more"))} {ic("arrow")}</span>'
        top = f'<div class="art" aria-hidden="true" data-art="{t["art"]}"></div>' if t.get("art") else f'<div class="ico">{ic(t["icon"])}</div>'
        extra = f'<span class="big-num" data-phone></span>' if t.get("number") else ""
        out.append(f'<a class="tile spot{" hot" if t.get("hot") else ""}{" flash" if t.get("number") else ""}" href="{t["href"]}"{attrs}>{top}{tag}<h3>{e(t["title"])}</h3>{extra}<p>{e(t["text"])}</p>{go}</a>')
    return f'<div class="tiles{" four" if four else ""}">{"".join(out)}</div>'


def faq(items):
    _CTX["faq"] = list(items)
    return '<div class="faq" data-reveal>' + "".join(f'<details><summary>{e(q)}<i aria-hidden="true"></i></summary><div class="a"><p>{a}</p></div></details>' for q, a in items) + "</div>"


def mways(roads):
    return '<div class="mways" data-reveal>' + "".join(f'<span class="mway{" a" if r.startswith("A") and "(M)" not in r else ""}" style="--i:{i}">{e(r)}</span>' for i, r in enumerate(roads)) + "</div>"


def chips(items, left=True):
    out = []
    for it in items:
        if isinstance(it, tuple):
            out.append(f'<a href="{it[1]}">{e(it[0])}</a>')
        else:
            out.append(f"<span>{e(it)}</span>")
    return f'<div class="cities{" l" if left else ""}">{"".join(out)}</div>'


def tiers():
    return '''<div class="tiers">
  <div class="tier" data-reveal style="--i:0"><span class="p">£<i>££</i></span><h3>Budget</h3><p>Good value tyres for everyday driving and lower annual mileage.</p></div>
  <div class="tier" data-reveal style="--i:1"><span class="p">££<i>£</i></span><h3>Mid-range</h3><p>A strong balance of grip, wear and price for most drivers.</p></div>
  <div class="tier" data-reveal style="--i:2"><span class="p">£££</span><h3>Premium</h3><p>Top-tier grip, braking and comfort from the leading brands.</p></div>
</div>'''


BRANDS = '''<section class="brands" aria-label="Tyre brands">
  <h2 data-reveal>Premium, mid-range &amp; budget brands fitted</h2>
  <div class="row" id="rowA"></div>
  <div class="row rev" id="rowB"></div>
</section>'''


def final(h="Stuck", em="right now?", p="Call or message us any hour of the day. We'll get a technician on the way."):
    return f'''<section class="final">
  <div class="flag t" aria-hidden="true"></div>
  <div class="wrap" data-reveal>
    <h2>{e(h)} <em>{e(em)}</em></h2>
    <p>{e(p)}</p>
    <div class="ctas">
      <a class="pill pill-call" data-tel href="#"><span class="pi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><b><small>Call 24/7</small><span data-phone></span></b></a>
      <a class="pill pill-wa" data-wa href="#"><span class="pi"><span data-wa-ic></span></span><b><small>WhatsApp 24/7</small><span data-phone></span></b></a>
    </div>
  </div>
  <div class="flag b" aria-hidden="true"></div>
</section>'''


def svc_tiles(exclude=None, city=None):
    items = []
    for s in SERVICES:
        if s["slug"] == exclude:
            continue
        text = s["tile"] if not city else s["city_tile"].format(city=city)
        items.append({"href": f'../{s["slug"]}/', "icon": s["icon"], "art": s["art"], "title": s["nav"] + (f" in {city}" if city else ""), "text": text, "tag": s["tag"]})
    if exclude:  # keeps the grid at a full 2 rows of 3
        items.append({"href": "../our-services/", "icon": "tyre", "art": "balance", "title": "All 16 services", "text": "Balancing, valves, run-flats, vans, SUVs and more.", "tag": "Everything", "hot": True, "go": "See them all"})
    return tiles(items)


def safety_block():
    return f'''<div class="safety">
  <svg class="tri" viewBox="0 0 300 270" data-reveal aria-hidden="true"><path d="M150 18 L284 252 L16 252 Z"/><text x="150" y="222" text-anchor="middle">!</text></svg>
  <div data-reveal style="--i:1">
    <span class="eyebrow">Stuck on a motorway?</span>
    <h2 style="margin:14px 0 22px">Safety <em>first</em>, tyres second</h2>
    <ol class="slist">
      <li>Pull onto the hard shoulder or into an emergency area and switch your hazard lights on.</li>
      <li>Leave by the left-hand doors, away from traffic, and wait behind the barrier if it's safe to do so.</li>
      <li>Call us with your location. The nearest marker post or junction number helps us find you fast.</li>
    </ol>
    <p class="alert999">If you or anyone else is in danger, call 999 first.</p>
  </div>
</div>'''


# ---------- pages ----------
def service_page(s):
    body = hero([("Services", "../our-services/"), (s["nav"], None)], s["h1"], s["lede"],
                lead_card(s["nav"], s["issue"]), pills=[("check", x) for x in s["pills"]], kicker=s["kicker"])
    _CTX["service"] = {"name": s["nav"], "type": s["kicker"]}
    body += sec(split(s["intro"]["eyebrow"], s["intro"]["h2"], s["intro"]["paras"], plate(s["intro"]["plate"], s["intro"]["points"]), em=s["intro"].get("em")))
    if s.get("special") == "tsize":
        body += sec(f'''{head("Read your tyre", "Find your tyre size in 10 seconds", "It's printed on the side of every tyre. Hover or tap each part of the code to see what it means.", em="10 seconds")}
<div class="tsize"><div class="wall" data-reveal aria-label="Example tyre code 205/55 R16 91V">
<span class="seg" data-k="Width" data-t="Tyre width in millimetres, from sidewall to sidewall.">205</span>/<span class="seg" data-k="Profile" data-t="Sidewall height as a percentage of the width. Lower numbers mean a slimmer sidewall.">55</span> <span class="seg" data-k="Construction" data-t="R means radial construction, used on almost every modern car tyre.">R</span><span class="seg" data-k="Rim size" data-t="The wheel diameter the tyre fits, in inches.">16</span> <span class="seg" data-k="Load index" data-t="How much weight each tyre can carry. 91 means 615 kg per tyre.">91</span><span class="seg" data-k="Speed rating" data-t="The highest speed the tyre is rated for. V means up to 149 mph.">V</span></div>
<div class="exp" aria-live="polite"></div></div>''', "carbon")
    if s.get("special") == "zone":
        body += sec(f'''{head("Repair or replace?", "Position is everything", "Repairs follow the British Standard for tyre repairs (BS AU 159). Damage in the central part of the tread can usually be repaired. Damage near the shoulder or sidewall means a new tyre.", center=True, em="everything")}
<div class="zone" data-reveal aria-hidden="true"><div class="tread"><div class="no l"></div><div class="ok"></div><div class="no r"></div></div><div class="nail"></div></div>
<div class="zone-l"><span>Shoulder: replace</span><span>Repair zone: central three-quarters of the tread</span><span>Shoulder: replace</span></div>''', "carbon")
    body += sec(head("How it works", "Sorted in four steps", em="four steps") + steps(s.get("steps", DEFAULT_STEPS)))
    for blk in s["blocks"]:
        right = plate(blk["plate"], blk["points"], mways(blk["roads"]) if blk.get("roads") else "")
        body += sec(split(blk["eyebrow"], blk["h2"], blk["paras"], right, rev=blk.get("rev", False), em=blk.get("em")), blk.get("cls", ""))
    if s.get("tiers"):
        body += sec(head("Choose your tyres", "A tyre for every budget", "Tell us what you drive and how you use it. We'll suggest options across all three ranges.", em="every budget") + tiers())
    body += BRANDS
    body += sec(head("Related services", "More ways we can help", em="help") + svc_tiles(exclude=s["slug"]))
    body += sec(head("Questions", "Good to know", center=True, em="know") + faq(s["faq"]), "carbon")
    body += final()
    return page(s["slug"], s["title"], s["desc"], body)


def city_page(c):
    name = c["name"]
    _CTX["area"] = name
    _CTX["service"] = {"name": f"Mobile tyre fitting in {name}", "type": "Mobile tyre fitting"}
    body = hero([("Areas", "../areas-we-cover/"), (name, None)], ["Mobile tyre fitting", f"in {name}"], c["lede"],
                lead_card(f"{name} page", title=f"Fitter to you in {name}", sub="Send your details and we'll confirm on WhatsApp."),
                pills=[("clock", "Open 24/7"), ("pin", f"All of {name}"), ("home", "Home, work or roadside")], kicker=f"24/7 mobile tyre fitter near you in {name}")
    body += sec(split(f"Local to {name}", c["h2"], c["paras"],
                      plate(f"Roads we cover around {name}", [(x, y) for x, y in c["road_notes"]], mways(c["roads"])), em=c.get("em")))
    body += sec(head(f"Services in {name}", f"Every tyre job, done in {name}", "Each service is carried out at your location by our mobile technicians.", em=f"done in {name}") + svc_tiles(city=name), "carbon")
    body += sec(head("How it works", "Back on the road in four steps", em="four steps") + steps(DEFAULT_STEPS))
    body += sec(f'''<div class="split"><div data-reveal><span class="eyebrow">Areas covered</span><h2>All over <em>{e(name)}</em></h2><p>We cover {e(name)} and the towns and villages around it. If your area isn't listed, call us. There's a good chance we still reach you.</p>{chips(c["areas"])}</div>
<div data-reveal style="--i:1"><span class="eyebrow">Nearby</span><h2 style="margin:14px 0 24px">Also <em>close by</em></h2>{chips([(o["name"], f"../{o['slug']}/") for o in CITIES if o["slug"] in c["nearby"]] + [("All areas", "../areas-we-cover/")])}</div></div>''', "carbon")
    body += BRANDS
    body += sec(safety_block())
    body += sec(head("Questions", f"Mobile tyres in {name}", center=True, em=name) + faq(c["faq"]), "carbon")
    body += final("Flat in", f"{name}?", f"Call or WhatsApp now and we'll get a technician moving towards you in {name}.")
    return page(c["slug"], f"Mobile Tyre Fitting in {name} | 24/7 | EliteCross", c["desc"], body)


def our_services():
    m = PAGES_META["our-services"]
    body = hero([("Services", None)], ["Every tyre service,", "delivered to you"], m["lede"], kicker="Mobile tyre services across the UK", pills=[("check", "16 mobile services"), ("clock", "Open 24/7"), ("pin", "Nationwide"), ("tag", "No hidden charges")])
    body += sec(f'''{head("Find your service", "Sixteen ways we keep you moving", "Filter by type or search for what you need. Hover a card to flip it for the details.", em="keep you moving")}
<div class="tools" data-reveal style="--i:1"><div id="fchips" style="display:flex;gap:8px;flex-wrap:wrap"></div><label class="find"><span id="findIc" style="display:contents"></span><input id="q" type="search" placeholder="Search services…" aria-label="Search services"></label></div>
<div class="sgrid" id="sgrid"></div><p class="empty" id="empty">No service matches that. Call us and we'll sort it anyway.</p>''', sid="services")
    body += sec(head("In depth", "Our main services, explained", "Each has its own page with what's included, how it works and answers to common questions.", em="explained") +
                tiles([{"href": f'../{s["slug"]}/', "icon": s["icon"], "art": s["art"], "title": s["nav"], "text": s["tile"], "tag": s["tag"]} for s in SERVICES]), "carbon")
    body += sec(head("How it works", "Sorted in four steps", em="four steps") + steps(DEFAULT_STEPS))
    body += sec(head("Why EliteCross", "Built around you", em="you") + '<div class="why" data-why></div>', "carbon")
    body += BRANDS + final()
    return page("our-services", m["title"], m["desc"], body, scripts=("finder.js",))


def areas():
    m = PAGES_META["areas-we-cover"]
    city_links = {c["name"]: f'../{c["slug"]}/' for c in CITIES}
    regs = "".join(f'<div class="region" data-reveal style="--i:{i % 3}"><h3>{e(r)} <em>{len(towns)} areas</em></h3>{chips([(t, city_links[t]) if t in city_links else t for t in towns])}</div>' for i, (r, towns) in enumerate(REGIONS))
    body = hero([("Areas we cover", None)], ["Mobile tyre fitting", "nationwide"], m["lede"], kicker="Areas we cover", pills=[("pin", "Cities, towns & motorways"), ("clock", "24/7 emergency cover")])
    body += sec(f'''{head("Our fleet", "Vans out across the UK", "Drag and zoom to explore. Click a city to see it up close.", em="the UK")}
<div class="fleet-grid" data-reveal style="--i:1"><div class="fleet-box"><div id="fleetMap" role="region" aria-label="Map of UK cities we cover"></div><button type="button" class="fleet-reset" id="fleetReset">&#8634; Whole UK</button><div class="legend" aria-hidden="true"><span><i></i>Cities</span><span><i class="v"></i>Vans</span><span><i class="m"></i>Motorways</span></div></div><p class="map-credit">Map data &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p>
<aside class="feed"><span class="eyebrow">Dispatch</span><h3>On the road</h3><ul id="feed" aria-live="off"></ul><div class="count"><span id="feedN">163</span><small>Stops</small></div></aside></div>''', sid="fleet")
    body += sec(head("Cities & towns", "Where we work", "Gold names have their own local page. We also cover the towns and villages around every area listed.", em="work") + f'<div class="regions">{regs}</div>', "carbon")
    body += sec(f'''<div class="cov-head" data-reveal><span class="eyebrow">Coverage check</span><h2 style="margin-top:14px">Are we near <em>you?</em></h2><p class="lede">Pop in your postcode, then call for an arrival time.</p></div>
<div class="gantry" data-reveal><div class="led" id="led" aria-live="off"></div></div>
<form class="pcf" id="pcf" novalidate><input id="pcIn" placeholder="YOUR POSTCODE" aria-label="Postcode" autocomplete="postal-code"><button class="btn btn-gold">Check</button></form>
<p class="pc-out" id="pcOut" aria-live="polite"></p>''')
    body += sec(safety_block(), "carbon")
    body += final("Not on", "the list?", "We cover far more than we can fit on one page. Call or message us to check your area.")
    return page("areas-we-cover", m["title"], m["desc"], body, scripts=("fleet.js",))


def about():
    a = ABOUT
    body = hero([("About us", None)], a["h1"], a["lede"], kicker="About EliteCross mobile tyre fitting", pills=[("pin", "Nationwide UK"), ("clock", "Open 24/7"), ("tag", "No hidden charges")])
    body += sec(f'''<div class="about"><div data-reveal><span class="eyebrow">Our story</span><h2 style="margin:14px 0 26px">No garage. <em>No waiting.</em></h2>{"".join(f"<p>{x}</p>" for x in a["story"])}</div>
<div class="about-visual" data-reveal style="--i:2"><img src="../../shared/logo-480.webp" alt="" width="460" height="460" loading="lazy"></div></div>''')
    body += sec(split("Our promise", "Every job, every time", a["promise_intro"], plate("What you can count on", a["promise"]), rev=True, em="every time"), "carbon")
    body += sec(head("Tyres we fit", "For every vehicle and budget", "From everyday car tyres to vans, SUVs and EVs. Supplied and fitted wherever you are, subject to availability.", em="every vehicle") +
                tiles([{"href": "../contact-us/#quote", "icon": i, "title": t, "text": d, "go": "Get a quote"} for i, t, d in a["ranges"]], four=True))
    body += sec(head("Choose your range", "Budget, mid-range or premium", em="premium") + tiers(), "carbon")
    body += sec(head("Why EliteCross", "Built around you", em="you") + '<div class="why" data-why></div>')
    body += BRANDS + final()
    return page("about-us", ABOUT["title"], ABOUT["desc"], body)


def contact():
    m = PAGES_META["contact-us"]
    cards = [{"href": "#", "attrs": " data-tel", "icon": "phone", "title": "Call us", "number": True, "text": "The fastest way to get help. Answered 24 hours a day.", "go": "Call now", "hot": True},
             {"href": "#", "attrs": " data-wa", "icon": "wa", "title": "WhatsApp", "number": True, "text": "Send your location, tyre size or a photo of the tyre.", "go": "Open WhatsApp"},
             {"href": "#", "attrs": " data-mail", "icon": "mail", "title": "Email", "text": "For quotes, fleet accounts and anything that isn't urgent.", "go": "Send an email"},
             {"href": "../areas-we-cover/", "icon": "pin", "title": "Where we work", "text": "Nationwide cover across cities, towns and motorways.", "go": "See our areas"}]
    form = f'''<div class="jcard-wrap" id="quote"><div class="jcard">
  <h2>Get a quick quote</h2><p class="sub">Leave your details and we'll come back to you fast. Your details are only used to contact you.</p>
  <form data-lead="Contact page" novalidate>
    <div class="field" data-field><label>Full name<input name="Name" autocomplete="name" data-rule="required"></label><span class="err">Enter your name.</span></div>
    <div class="field" data-field><label>Phone<input name="Phone" type="tel" autocomplete="tel" data-rule="required|phone"></label><span class="err">Enter a UK phone number.</span></div>
    <div class="field" data-field><label>Email (optional)<input name="Email" type="email" autocomplete="email" data-rule="email"></label><span class="err">Check your email address.</span></div>
    <div class="field" data-field><label>Postcode<input name="Postcode" autocomplete="postal-code" data-rule="required|postcode"></label><span class="err">Enter a full UK postcode.</span></div>
    <div class="field full" data-field><label>What do you need?<select name="Problem" data-rule="required"></select></label><span class="err">Pick an option.</span></div>
    <div class="field full"><label>Tyre size<span class="ts"><input name="TyreSize" data-tyre placeholder="Start typing, e.g. 205" inputmode="numeric" autocomplete="off" spellcheck="false"><ul class="ts-list" role="listbox" hidden></ul></span></label><label class="check"><input type="checkbox" data-unsure> I don't know my tyre size</label></div>
    <div class="field full"><label>Anything else?<textarea name="Message" rows="4" placeholder="Vehicle, location details, best time to call…"></textarea></label></div>
    <button class="btn btn-gold">Send my details</button>
  </form>
  <div class="done" hidden><div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17 19 7"/></svg></div><h2>Nearly there</h2><p>Tap below to send your details on WhatsApp. Need us right now? Call <span data-phone></span>.</p><a class="pill pill-wa" data-send href="#" target="_blank" rel="noopener"><span class="pi"><span data-wa-ic></span></span><b><small>Tap to send</small>Send on WhatsApp</b></a></div>
</div></div>'''
    body = hero([("Contact", None)], ["Get in touch.", "We're here 24/7"], m["lede"], kicker="Contact EliteCross", pills=[("clock", "Open 24 hours, 7 days"), ("pin", "Nationwide cover"), ("tag", "No hidden charges")])
    body += sec(head("Talk to a real person", "Any time, any way", "For the fastest help, call. For quotes and bookings, WhatsApp, email or the form below work just as well.", em="any way") + tiles(cards, four=True))
    body += sec(f'''<div class="cform-wrap"><div data-reveal><span class="eyebrow">What happens next</span><h2 style="margin:14px 0 30px">Three steps to <em>sorted</em></h2>
{steps([("We get your message", "Your details arrive with our team straight away."), ("We call you back", "We confirm the tyre, the price and an arrival time."), ("A fitter comes to you", "Home, work or roadside. You don't need to move the car.")]).replace('class="checkpoints"', 'class="checkpoints" style="grid-template-columns:1fr;gap:26px"')}
<p class="alert999" style="margin-top:30px">Stuck somewhere unsafe? Don't wait for a reply. Call us now, or 999 if anyone is in danger.</p></div>
{form}</div>''', "carbon")
    body += final()
    return page("contact-us", m["title"], m["desc"], body)


def legal(key):
    L = LEGAL[key]
    toc = "".join(f'<a href="#s{i}">{e(h)}</a>' for i, (h, _) in enumerate(L["sections"]))
    prose = "".join(f'<h2 id="s{i}">{e(h)}</h2>{b}' for i, (h, b) in enumerate(L["sections"]))
    body = hero([(L["crumb"], None)], L["h1"], L["lede"])
    body += sec(f'''<div class="legal-grid"><nav class="toc" aria-label="On this page">{toc}</nav>
<article class="prose"><p class="legal-note">Last updated: {L["updated"]}. EliteCross Ltd · <a data-email href="#"></a> · <a data-tel href="#" data-phone></a></p>{prose}</article></div>''')
    return page(key, L["title"], L["desc"], body)


# contact details come from shared/data.js so there is one place to change them
_DATA = open(os.path.join(HERE, "..", "shared", "data.js"), encoding="utf-8").read()
C = {k: re.search(k + r': "([^"]+)"', _DATA).group(1) for k in ("phone", "tel", "whatsapp", "email")}
WA_URL = "https://wa.me/" + C["whatsapp"] + "?text=" + "Hi%20EliteCross%2C%20I%20need%20a%20mobile%20tyre%20fitter."


def _fallbacks():
    """Plain HTML for sections the scripts build, so search engines and page readers see the content.
    The scripts replace these with the animated versions."""
    D = seo.EC
    slug = {"emergency": "mobile-tyre-replacement", "flat": "mobile-puncture-repair", "roadside": "mobile-tyre-replacement",
            "puncture": "mobile-puncture-repair", "doorstep": "mobile-tyre-fitting", "sameday": "mobile-tyre-fitting",
            "work": "mobile-tyre-fitting", "nationwide": "mobile-tyre-fitting", "tech": "mobile-tyre-fitter",
            "locknut": "locking-wheel-nut-removal", "ev": "tesla-and-electric-vehicle-tyre-fitting"}
    svc = "".join(f'<article class="svc"><div class="flip"><div class="face front"><span class="tag">{e(D["cats"][x["cat"]])}</span><h3>{e(x["title"])}</h3><p>{e(x["long"])}</p>'
                  + (f'<a class="hint" href="{{P}}{slug[x["id"]]}/">More about {e(x["title"].lower())}</a>' if x["id"] in slug else "") + "</div></div></article>" for x in D["services"])
    why = "".join(f'<article class="wcard"><span class="n">0{i + 1}</span><h3>{e(f["title"])}</h3><p>{e(f["text"])}</p></article>' for i, f in enumerate(D["features"]))
    stp = "".join(f'<div class="cp"><div class="dot"></div><span class="n">STEP 0{i + 1}</span><h3>{e(x["title"])}</h3><p>{e(x["text"])}</p></div>' for i, x in enumerate(D["steps"]))
    half = (len(D["brands"]) + 1) // 2
    row = lambda a: "".join(f'<span class="bt"><img src="{{P}}../shared/brands/{b.lower().replace(" ", "-")}.webp" alt="{e(b)} tyres" width="180" height="60" loading="lazy" decoding="async"></span>' for b in a)
    cit = "".join(f"<span>{e(c)}</span>" for c in D["cities"])
    return {"sgrid": svc, "whyGrid": why, "why": why, "cps": stp, "rowA": row(D["brands"][:half]), "rowB": row(D["brands"][half:]), "cities": cit}


FALLBACK = _fallbacks()


def _asset_version():
    import hashlib
    h = hashlib.md5()
    for d in (os.path.join(ROOT, "assets"), os.path.join(ROOT, "..", "shared")):
        for f in sorted(os.listdir(d)):
            if f.endswith((".css", ".js")):
                h.update(open(os.path.join(d, f), "rb").read())
    return h.hexdigest()[:8]


ASSET_V = _asset_version()


def bake(html_text, p="../"):
    """Write the phone number, email, call/WhatsApp links, counters and the script-built sections into the HTML,
    so they show without JavaScript (search engines, link previews, page readers)."""
    # cache-busting: ?v=<hash of all css/js> so browsers fetch new files after every change
    html_text = re.sub(r'((?:href|src)="(?!https?:)[^"]+\.(?:css|js))(?:\?v=\w+)?"', lambda m: f'{m.group(1)}?v={ASSET_V}"', html_text)
    def tag(m):
        t = m.group(0)
        if "data-tel" in t:
            t = re.sub(r'href="[^"]*"', f'href="tel:{C["tel"]}"', t)
        if re.search(r"\bdata-wa\b", t):
            t = re.sub(r'href="[^"]*"', f'href="{WA_URL}"', t)
            if "target=" not in t:
                t = t[:-1] + ' target="_blank" rel="noopener">'
        if "data-mail" in t or ("data-email" in t and t.startswith("<a")):
            t = re.sub(r'href="[^"]*"', f'href="mailto:{C["email"]}"', t)
        return t
    html_text = re.sub(r"<a\b[^>]*>", tag, html_text)
    html_text = re.sub(r"(<[a-z]+\b[^>]*\bdata-phone\b[^>]*>)[^<]*(</)", lambda m: m.group(1) + C["phone"] + m.group(2), html_text)
    html_text = re.sub(r"(<[a-z]+\b[^>]*\bdata-email\b[^>]*>)[^<]*(</)", lambda m: m.group(1) + C["email"] + m.group(2), html_text)
    html_text = re.sub(r'(data-count="(\d+)">)0<', lambda m: m.group(1) + m.group(2) + "<", html_text)
    pre = "" if p == "" else p
    for key, inner in FALLBACK.items():
        attr = "data-why" if key == "why" else f'id="{key}"'
        html_text = re.sub(r"(<div\b[^>]*" + attr + r"[^>]*>)(?:<!--fb-->.*?<!--/fb-->)?(</div>)",
                           lambda m: m.group(1) + "<!--fb-->" + inner.replace("{P}", pre) + "<!--/fb-->" + m.group(2), html_text, flags=re.S)
    return html_text


def write(slug, content):
    d = os.path.join(ROOT, slug)
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "index.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(bake(content, "../" if slug != "404" else "/"))


def patch_home():
    path = os.path.join(ROOT, "index.html")
    s = open(path, encoding="utf-8").read()
    title, desc = seo.META[""]
    desc = seo.with_phone(desc)
    FAQ_HOME = [("Do you offer 24 hour mobile tyre fitting?", "Yes. We answer 24 hours a day, 7 days a week, including weekends and bank holidays, and send a mobile technician to your home, workplace or roadside."),
                ("Which areas do you cover?", "We cover cities, towns and motorways across England, Scotland, Wales and Northern Ireland, including London, Birmingham, Manchester, Leeds, Glasgow and Bristol."),
                ("Can you repair a puncture instead of replacing the tyre?", "Often, yes. We inspect the tyre first and repair it to the British Standard BS AU 159 when the damage is in the repairable area. If not, we replace it on the spot."),
                ("Do you fit tyres on electric cars and vans?", "Yes. We fit tyres on cars, vans, SUVs, 4x4s, run-flats and electric vehicles including Tesla."),
                ("Can you fit tyres at my home today?", "Usually, yes. Same day tyre fitting is available in most areas. Call with your tyre size and postcode and we confirm a time, then fit the tyres at your home or work."),
                ("Can you remove a locking wheel nut without the key?", "Yes. If the locking wheel nut key is lost or broken, our fitter removes the nut with specialist tools at your location, then fits a standard nut and your tyre.")]
    schema = seo.graph("", title, desc, faqs=FAQ_HOME, home=True, cities=[c["name"] for c in CITIES])
    s = re.sub(r"<title>.*?(?=<link rel=\"preconnect\")", lambda m: seo.head_tags("", title, desc, "", schema) + "\n", s, count=1, flags=re.S)
    s = re.sub(r'<h1>(?:<span class="kick">[^<]*</span>)?<span class="ln">', '<h1><span class="kick">24/7 mobile tyre fitting near you</span><span class="ln">', s, count=1)
    s = re.sub(r'<section class="sec carbon" id="homeFaq">.*?</section>\n\n', "", s, count=1, flags=re.S)
    if True:
        s = s.replace('<section class="final">', '<section class="sec carbon" id="homeFaq"><div class="wrap">' + head("Questions", "Mobile tyre fitting, answered", center=True, em="answered") + faq(FAQ_HOME) + "</div></section>\n\n<section class=\"final\">", 1)
    _CTX.clear()
    s = re.sub(r'<header class="hdr".*?</nav>\n(?=\n<main)', lambda m: nav_html("") + "\n", s, count=1, flags=re.S)
    s = re.sub(r"<footer>.*?</footer>", lambda m: footer_html(""), s, count=1, flags=re.S)
    open(path, "w", encoding="utf-8", newline="\n").write(bake(s, ""))


if __name__ == "__main__":
    for s in SERVICES:
        write(s["slug"], service_page(s))
    for c in CITIES:
        write(c["slug"], city_page(c))
    write("our-services", our_services())
    write("areas-we-cover", areas())
    write("about-us", about())
    write("contact-us", contact())
    for k in LEGAL:
        write(k, legal(k))
    patch_home()
    _CTX.clear()
    nf = hero([("Page not found", None)], ["Wrong turn.", "Let's get you back"], "That page doesn't exist or has moved. Use the menu, or call us and we'll sort your tyres anyway.", kicker="Page not found")
    nf = nf.replace('href="../"', 'href="/"')
    _CTX.clear()
    write("404", page("404", "Page not found | EliteCross", "Page not found.", nf + final(), p="/", noindex=True))
    os.replace(os.path.join(ROOT, "404", "index.html"), os.path.join(ROOT, "404.html"))
    os.rmdir(os.path.join(ROOT, "404"))
    slugs = [""] + [x["slug"] for x in SERVICES] + ["our-services", "areas-we-cover", "about-us", "contact-us"] + [c["slug"] for c in CITIES] + list(LEGAL)
    open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n").write(seo.sitemap(slugs))
    open(os.path.join(ROOT, "robots.txt"), "w", encoding="utf-8", newline="\n").write(seo.ROBOTS)
    open(os.path.join(ROOT, "llms.txt"), "w", encoding="utf-8", newline="\n").write(seo.llms([c["name"] for c in CITIES]))
    open(os.path.join(ROOT, ".htaccess"), "w", encoding="utf-8", newline="\n").write(seo.HTACCESS)
    sh = os.path.join(HERE, "..", "shared")
    seo.social_image(os.path.join(sh, "og.jpg"), os.path.join(sh, "logo-480.webp"))
    from PIL import Image
    Image.open(os.path.join(sh, "logo-480.webp")).convert("RGBA").resize((180, 180), Image.LANCZOS).save(os.path.join(sh, "logo-180.png"), optimize=True)
    print("built", len(SERVICES) + len(CITIES) + 4 + len(LEGAL), "pages")
