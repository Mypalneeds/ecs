import json, os, sys, html, csv, datetime
sys.path.insert(0, os.path.dirname(__file__))
from content import *
OUT=sys.argv[1]; E=html.escape
BY={b["key"]:b for b in BIZ}
TODAY="2026-12-08"
ORG={"@type":"Organization","@id":SITE+"/#org","name":"ECS Group","legalName":"Emel Corporate Solutions Limited",
 "alternateName":["ECS","Emel Corporate Solutions","Emel Group"],"url":SITE+"/","logo":SITE+"/assets/logo.png","foundingDate":"2009",
 "email":EMAIL,"telephone":PHONE,"address":{"@type":"PostalAddress","streetAddress":ADDR[0],"addressLocality":ADDR[1],"addressRegion":ADDR[2],"addressCountry":ADDR[3]},
 "areaServed":{"@type":"Country","name":"Nigeria"},"sameAs":SOCIAL,
 "contactPoint":[{"@type":"ContactPoint","telephone":PHONE,"email":EMAIL,"contactType":"sales","areaServed":"NG","availableLanguage":"English"}],
 "subOrganization":[{"@type":"Organization","name":b["name"] if b["key"]!="fers" else b["full"]+" (FERS)","alternateName":[b["former"]]+([b["name"]] if b["key"]=="fers" else []),"url":b["url"],"foundingDate":b["since"] if b["key"]!="eps-nigeria" else None} for b in BIZ]}
for s in ORG["subOrganization"]:
    if s["foundingDate"] is None: del s["foundingDate"]
NAV=[("About","/about/"),("Businesses","/businesses/"),("Industries","/industries/"),("Projects","/projects/"),("CSR","/csr/"),("FAQ","/faq/")]
PAGES=[]
def logo():
    return '<a class="logo" href="/" aria-label="ECS Group home"><svg viewBox="0 0 74 40" width="60" height="32" aria-hidden="true"><rect x="0" y="6" width="8" height="28" fill="var(--red)"/><text x="14" y="31" font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="29" letter-spacing="-1" fill="currentColor">ECS</text></svg><span>Group</span></a>'
IMGDIR=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","images")
ALT=json.load(open(os.path.join(IMGDIR,"alt-text.json"))) if os.path.exists(os.path.join(IMGDIR,"alt-text.json")) else {}
def img(name,alt,cls="ph",eager=False):
    alt=ALT.get(name,alt)
    big=os.path.join(IMGDIR,name+".webp")
    if not os.path.exists(big):
        return f'<div class="{cls}" data-l="{E(alt)}"></div>'
    from PIL import Image
    w,h=Image.open(big).size
    small=[f for f in os.listdir(IMGDIR) if f.startswith(name+"-") and f.endswith(".webp")]
    srcset=""
    if small:
        sw=Image.open(os.path.join(IMGDIR,small[0])).size[0]
        srcset=f' srcset="/assets/img/{small[0]} {sw}w, /assets/img/{name}.webp {w}w" sizes="(max-width:900px) 100vw, 50vw"'
    return f'<div class="{cls} has" data-l=""><img src="/assets/img/{name}.webp"{srcset} width="{w}" height="{h}" alt="{E(alt)}" {"fetchpriority=high" if eager else "loading=lazy"} decoding="async"></div>'
def page(path,title,desc,body,crumbs=None,extra_ld=None,h1=None,noindex=False,prio="0.7"):
    url=SITE+path
    graph=[ORG,{"@type":"WebPage","@id":url+"#page","url":url,"name":title,"description":desc,"isPartOf":{"@type":"WebSite","@id":SITE+"/#site","url":SITE+"/","name":"ECS Group","publisher":{"@id":SITE+"/#org"}},"about":{"@id":SITE+"/#org"},"inLanguage":"en-NG","dateModified":TODAY}]
    if crumbs:
        graph.append({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":SITE+u} for i,(n,u) in enumerate([("Home","/")]+crumbs)]})
    if extra_ld: graph+=extra_ld
    ld=json.dumps({"@context":"https://schema.org","@graph":graph},ensure_ascii=False).replace("</","<\\/")
    nav="".join(f'<a href="{u}"{" aria-current=page" if path.startswith(u) else ""}>{n}</a>' for n,u in NAV)
    bc=""
    if crumbs:
        bc='<nav class="crumbs band" aria-label="Breadcrumb"><a href="/">Home</a>'+"".join(f' / <a href="{u}">{E(n)}</a>' for n,u in crumbs[:-1])+f' / <span>{E(crumbs[-1][0])}</span></nav>'
    doc=f'''<!DOCTYPE html>
<html lang="en-NG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}">
{'<meta name="robots" content="noindex">' if noindex else '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="ECS Group"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/assets/img/og-default.webp"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a2a6b">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;800&display=swap">
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">{ld}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="band bar">{logo()}<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" class="nav" aria-label="Main">{nav}<a class="btn" href="/contact/">Contact</a></nav></div></header>
{bc}
<main id="main">
{body.replace("<H1>",f"<h1>{E(h1 or title)}</h1>")}
</main>
{footer()}
<script src="/assets/site.js" defer></script>
</body>
</html>
'''
    fp=os.path.join(OUT,path.lstrip("/")) if path.endswith(".html") else os.path.join(OUT,path.lstrip("/"),"index.html")
    os.makedirs(os.path.dirname(fp),exist_ok=True); open(fp,"w").write(doc)
    if not noindex: PAGES.append((path,prio))
def footer():
    bl="".join(f'<li><a href="{b["url"]}">{E(b["name"])}</a> <small>formerly {E(b["former"])}</small></li>' for b in BIZ)
    return f'''<footer class="foot band">
<div class="fgrid">
<div><p class="flogo">{logo()}</p><p>Emel Corporate Solutions Limited. B2B solutions for Nigerian businesses since 2009.</p><address>{E(ADDR[0])},<br>{E(ADDR[1])}, {E(ADDR[2])}, Nigeria<br><a href="tel:{TEL}">{PHONE}</a><br><a href="mailto:{EMAIL}">{EMAIL}</a></address></div>
<div><h2>Our businesses</h2><ul>{bl}</ul></div>
<div><h2>Group</h2><ul><li><a href="/about/">About ECS</a></li><li><a href="/leadership/">Leadership</a></li><li><a href="/industries/">Solutions by industry</a></li><li><a href="/projects/">Projects</a></li><li><a href="/certifications/">Certifications and partners</a></li><li><a href="/csr/">CSR and foundation</a></li><li><a href="/faq/">FAQ</a></li><li><a href="/contact/">Contact</a></li></ul></div>
</div>
<p class="legal">© 2009–2026 Emel Corporate Solutions Limited. <a href="/privacy-policy/">Privacy Policy</a> · <a href="/terms-conditions/">Terms and Conditions</a> · <a href="{SOCIAL[0]}" rel="me">Facebook</a> · <a href="{SOCIAL[1]}" rel="me">LinkedIn</a></p>
</footer>'''
def tag(b): return f'<span class="tag" style="--c:{b["color"]}">{E(b["name"])}</span>'
def faq_ld(items): return {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in items]}
def faq_html(items): return '<div class="faq">'+"".join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in items)+'</div>'
def cta(t="Planning a store, kitchen, warehouse or campaign?",s="Tell us what you need. We will route it to the right ECS business and reply within one working day."):
    return f'<section class="band cta"><div><h2>{t}</h2><p>{s}</p></div><p><a class="btn big" href="mailto:{EMAIL}?subject=Enquiry%20from%20ecs.com.ng">Email {EMAIL}</a> <a class="btn ghost big" href="tel:{TEL}">Call {PHONE}</a></p></section>'
def map_svg():
    # Group structure: ECS on top, four businesses beneath
    nodes="".join(f'<a class="node" href="/businesses/{b["key"]}/" style="--c:{b["color"]}"><b>{E(b["name"])}</b><span>{E(b["short"])}</span><small>Formerly {E(b["former"])}</small></a>' for b in BIZ)
    return f'<div class="tree" aria-label="ECS Group structure"><div class="root"><b>ECS Group</b><span>Emel Corporate Solutions Limited · Lagos · since 2009</span></div><div class="kids">{nodes}</div></div>'

# ---------- HOME ----------
figs=[("2009","founded in Lagos"),("4","B2B businesses"),("1,000+","customers served"),("500+","warehouse projects"),("36","states reached")]
fig_html="".join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in figs)
biz_cards="".join(f'''<article class="biz" style="--c:{b["color"]}">{img("business-"+b["key"].split("-")[0]+"-card" if b["key"]!="creative-branding-solutions" else "business-cbs-card",b["short"],"ph r169c")}<div><p class="former">Formerly {E(b["former"])}</p><h3><a href="/businesses/{b["key"]}/">{E(b["name"])}</a></h3><p>{E(b["lede"])}</p><ul class="links">{"".join(f'<li><a href="{u}">{E(n)}</a></li>' for n,u in b["links"][:3])}</ul><p><a class="btn" href="{b["url"]}">Visit {E(b["name"])}</a></p></div></article>''' for b in BIZ)
ind_rows="".join(f'<a class="ind" href="/industries/{i["key"]}/"><b>{E(i["name"])}</b><span>{" ".join(tag(BY[r[0]]) for r in i["rows"])}</span></a>' for i in IND)
testis="".join(f'<blockquote style="--c:{BY[k]["color"]}"><p>“{E(q)}”</p><cite>{E(w)} · client of {E(BY[k]["name"])}</cite></blockquote>' for q,w,k in TESTI[:3])
home=f'''<section class="hero band"><div class="hgrid"><div class="htext"><H1><p class="lead">ECS Group is the Lagos parent company behind FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions. Since 2009 we have equipped stores, kitchens, warehouses and brands across Nigeria.</p><p><a class="btn big" href="/businesses/">Find the right business</a> <a class="btn ghost big" href="/contact/">Talk to the group</a></p></div>{map_svg()}</div></section>
<section class="band figs" aria-label="ECS Group in figures">{fig_html}</section>
<section class="band"><div class="shead"><h2>Four businesses, one group</h2><p>Each business has its own specialist team and website. The ECS name stays as the group that stands behind them.</p></div><div class="bizgrid">{biz_cards}</div></section>
<section class="band tint"><div class="split"><div><h2>Solutions by industry</h2><p>Most projects need more than one business. A new supermarket needs shelving and chillers from FERS, stockroom racking from EPS, packaging from Foodpack and in-store branding from CBS. Start with your industry and we show you every part.</p><p><a href="/industries/">See all industries</a></p></div><div class="inds">{ind_rows}</div></div></section>
<section class="band"><div class="shead"><h2>Trusted by Nigerian and international businesses</h2><p>Clients include Kellogg's, Nestlé, KFC, Cold Stone Creamery, CFAO Group, Cummins West Africa, May and Baker, DAG Industries, Jendol, Justrite and Hartleys.</p></div><div class="quotes">{testis}</div><p><a href="/projects/">See projects and more client feedback</a></p></section>
<section class="band tint"><div class="split"><div><h2>Common questions</h2>{faq_html(FAQ[:4])}<p><a href="/faq/">All questions</a></p></div><div class="csrbox">{img("home-csr","School supplies donated by the Mulchand Emel Asnani Foundation","ph r43")}<h3>Mulchand Emel Asnani Foundation</h3><p>Since April 2022 our foundation has supported the 1,000+ pupils of Ijora Oloye Nursery and Primary School with monthly donations of books and supplies.</p><p><a href="/csr/">Read about our CSR work</a></p></div></div></section>
{cta()}'''
page("/","ECS Group | Retail, Warehouse, Packaging and Branding Solutions in Nigeria",
 "ECS Group (Emel Corporate Solutions Limited) is the Lagos parent of FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions, serving Nigerian businesses since 2009.",
 home,extra_ld=[faq_ld(FAQ[:4])],h1="One Nigerian group behind your store, warehouse, packaging and brand",prio="1.0")

# ---------- ABOUT ----------
vals=[("Conscientious","We keep every commitment and timeline and aim for precise, high-quality results."),("Customer-centric","We aim for complete customer satisfaction and act on client feedback."),("Integrity","We are honest, transparent and trustworthy with every stakeholder."),("Result-oriented","We stay focused on goals and treat challenges as problems to solve."),("Teamwork","We are respectful and supportive, and we encourage ownership."),("Growth","We coach and develop our people, and we recognise and reward success.")]
tl=[("2009","Emel Corporate Solutions Limited founded in Lagos; warehousing and promotions divisions start trading."),("2015","ECS Retail opens to furnish supermarkets, kitchens and bakeries."),("2019","ECS Foodpack begins manufacturing paper cups in Lagos."),("2022","The Mulchand Emel Asnani Foundation is created in honour of the company's original CEO."),("Today","The four divisions trade as FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions.")]
about=f'''<section class="band phead"><div class="split"><div><H1><p class="lead">Emel Corporate Solutions Limited (ECS), established in 2009, provides purpose-built B2B solutions to businesses in Nigeria and West Africa. Our founders bring over fifty years of experience running businesses in the country.</p></div>{img("about-hero","ECS Group offices in Isolo Industrial Estate, Lagos","ph r169",True)}</div></section>
<section class="band"><div class="split"><div><h2>Vision and mission</h2><p><strong>Vision:</strong> to be the most sought-after B2B solutions provider in sub-Saharan Africa.</p><p><strong>Mission:</strong> we provide optimal, innovative and timely B2B solutions that help our clients grow.</p><h2>How the group is organised</h2><p>ECS Group is the parent company. Each of its four businesses trades under its own name, with its own specialists, website and contact lines, while sharing the group's finance, standards and Isolo base.</p></div>{map_svg()}</div></section>
<section class="band tint"><h2>Our history</h2><ol class="timeline">{"".join(f"<li><b>{y}</b><span>{E(t)}</span></li>" for y,t in tl)}</ol></section>
<section class="band"><h2>Our core values</h2><div class="vals">{"".join(f"<div><h3>{n}</h3><p>{E(t)}</p></div>" for n,t in vals)}</div></section>
<section class="band tint"><h2>Former names</h2><p>Many clients still know our businesses by their earlier ECS names. They are the same teams.</p><div class="scroll"><table><thead><tr><th>Former name</th><th>Business today</th><th>Website</th></tr></thead><tbody>{"".join(f'<tr><td>{E(b["former"])}</td><td>{E(b["full"])}</td><td><a href="{b["url"]}">{b["url"].split("//")[1].rstrip("/")}</a></td></tr>' for b in BIZ)}</tbody></table></div></section>
{cta()}'''
page("/about/","About ECS Group | Emel Corporate Solutions Limited, Lagos","ECS Group was founded in Lagos in 2009. Learn its history, vision, values and how FERS, EPS Nigeria, Foodpack Solutions and CBS fit together.",about,[("About","/about/")],h1="About ECS Group")

# ---------- LEADERSHIP ----------
lead=f'''<section class="band phead"><div class="split"><div><H1><p class="lead">ECS Group is a family-founded Nigerian business. Its founders have run diverse businesses in Nigeria for over fifty years, and each of the four businesses is led by its own management team.</p></div>{img("leadership-hero","ECS Group boardroom","ph r169",True)}</div></section>
<section class="band"><div class="split"><div><h2>In memory of our founder</h2><p>Mulchand Emel Asnani was the original CEO of Emel. In April 2022 the group created the <a href="/csr/">Mulchand Emel Asnani Foundation</a> to honour his life and continue his commitment to the Lagos community.</p></div><div><h2>Business leadership</h2><ul class="plain">{"".join(f'<li><b>{E(b["name"])}</b>: <a href="{b["url"]}">{b["url"].split("//")[1].rstrip("/")}</a> · <a href="tel:{b["tel"].replace(" ","")}">{b["tel"]}</a></li>' for b in BIZ)}</ul></div></div>
<!-- LEADERSHIP PROFILES: add one <article class="person"> per leader once ECS supplies names, roles, photos and bios. Do not publish invented profiles. -->
</section>
{cta("Want to speak to the group's management?","Write to us and your message will reach the right director.")}'''
page("/leadership/","Leadership | ECS Group","The people and founding story behind ECS Group and its four businesses: FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions.",lead,[("About","/about/"),("Leadership","/leadership/")],h1="Leadership")

# ---------- BUSINESSES ----------
hub=f'''<section class="band phead"><H1><p class="lead">ECS Group runs four specialist businesses. Pick the one that matches your project, or <a href="/contact/">contact the group</a> and we will route you.</p></section><section class="band"><div class="bizgrid">{biz_cards}</div></section>{cta()}'''
page("/businesses/","Our Businesses | FERS, EPS Nigeria, Foodpack Solutions, CBS | ECS Group","The four businesses of ECS Group: FERS (formerly ECS Retail), EPS Nigeria (formerly ECS Warehousing), Foodpack Solutions (formerly ECS Foodpack) and CBS (formerly ECS Promo).",hub,[("Businesses","/businesses/")],h1="Our businesses")
for b in BIZ:
    imgkey={"fers":"fers","eps-nigeria":"eps","foodpack-solutions":"foodpack","creative-branding-solutions":"cbs"}[b["key"]]
    inds=[i for i in IND if any(r[0]==b["key"] for r in i["rows"])]
    others="".join(f'<li><a href="/businesses/{o["key"]}/">{E(o["name"])}</a>: {E(o["short"])}</li>' for o in BIZ if o is not b)
    body=f'''<section class="band phead" style="--c:{b["color"]}"><div class="split"><div><p class="former">Part of ECS Group · formerly {E(b["former"])}</p><H1><p class="lead">{E(b["lede"])}</p><p><a class="btn big" href="{b["url"]}">Visit {b["url"].split("//")[1].rstrip("/")}</a></p></div>{img("business-"+imgkey+"-hero",b["short"],"ph r169",True)}</div></section>
<section class="band"><div class="split"><div><h2>What {E(b["name"])} does</h2><ul class="ticks">{"".join(f"<li>{E(p)}</li>" for p in b["points"])}</ul></div><div><h2>Go straight to</h2><ul class="links big">{"".join(f'<li><a href="{u}">{E(n)}</a></li>' for n,u in b["links"])}</ul><p class="contact">Sales: <a href="tel:{b["tel"].replace(" ","")}">{b["tel"]}</a> · <a href="mailto:{b["email"]}">{b["email"]}</a></p></div></div></section>
<section class="band tint"><h2>Industries {E(b["name"])} serves</h2><div class="inds">{"".join(f'<a class="ind" href="/industries/{i["key"]}/"><b>{E(i["name"])}</b><span>{E(next(r[1] for r in i["rows"] if r[0]==b["key"]))}</span></a>' for i in inds)}</div></section>
<section class="band"><h2>Also part of ECS Group</h2><ul class="plain">{others}</ul></section>
{cta()}'''
    q=[f for f in FAQ if b["name"].split()[0] in f[1] or b["former"] in f[1]][:3]
    ld=[{"@type":"Organization","@id":b["url"]+"#org","name":b["full"],"alternateName":[b["name"],b["former"]],"url":b["url"],"parentOrganization":{"@id":SITE+"/#org"},"telephone":b["tel"],"email":b["email"]}]
    page(f'/businesses/{b["key"]}/',f'{b["name"]} (formerly {b["former"]}) | ECS Group',f'{b["name"]}, formerly {b["former"]}, is part of ECS Group. {b["short"]}',body,[("Businesses","/businesses/"),(b["name"],f'/businesses/{b["key"]}/')],extra_ld=ld,h1=b["full"] if b["key"]!="creative-branding-solutions" else "Creative Branding Solutions")

# ---------- INDUSTRIES ----------
ihub="".join(f'<article class="biz">{img(i["img"],i["name"],"ph r169c")}<div><h3><a href="/industries/{i["key"]}/">{E(i["name"])}</a></h3><p>{E(i["intro"])}</p><p>{" ".join(tag(BY[r[0]]) for r in i["rows"])}</p></div></article>' for i in IND)
page("/industries/","Solutions by Industry | ECS Group Nigeria","How ECS Group's four businesses work together for supermarkets, bakeries and QSRs, warehouses and manufacturers, and FMCG brands in Nigeria.",
 f'<section class="band phead"><H1><p class="lead">Start with your industry. Each page shows which ECS businesses cover which part of your project, with direct links to the products.</p></section><section class="band"><div class="bizgrid">{ihub}</div></section>{cta()}',[("Industries","/industries/")],h1="Solutions by industry")
for i in IND:
    rows="".join(f'<li class="irow" style="--c:{BY[k]["color"]}"><div><b>{E(BY[k]["name"])}</b><small>formerly {E(BY[k]["former"])}</small></div><p>{E(t)}</p><a href="{u}">See on {u.split("//")[1].split("/")[0]}</a></li>' for k,t,u in i["rows"])
    body=f'''<section class="band phead"><div class="split"><div><H1><p class="lead">{E(i["intro"])}</p></div>{img(i["img"],i["name"],"ph r43",True)}</div></section>
<section class="band"><h2>What each ECS business covers</h2><ol class="irows">{rows}</ol></section>{cta()}'''
    page(f'/industries/{i["key"]}/',f'{i["name"]}: Equipment, Storage, Packaging and Branding | ECS Group',f'ECS Group solutions for {i["name"].lower()} in Nigeria: '+"; ".join(r[1] for r in i["rows"][:2])+".",body,[("Industries","/industries/"),(i["name"],f'/industries/{i["key"]}/')],h1=f'Solutions for {i["name"].lower()}')

# ---------- PROJECTS ----------
retail=["Hartleys Supermarket, Lagos","Market Square Supermarket, Lagos","Ponitec Supermarket","Blenco Supermarket","Jendol Supermarket, Lagos","Winnie Supermarket, Lagos","Spices Bakery, Delta","Abbys Bakery, Abuja"]
wh=["DAG Industries (Bajaj), Lagos","CFAO Group, Côte d'Ivoire and Cameroon","May and Baker Nigeria Plc, Lagos","SKG Pharma, Lagos","Cummins West Africa, Lagos"]
fp=["Kellogg Tolaram Nigeria","Nestlé","KFC","Cold Stone Creamery","Pinkberry"]
pr=["Nestlé","Unilever","Cadbury","Diageo","Procter & Gamble","Promasidor","Pepsi (Lagos City Marathon promotions)"]
def plist(t,k,items,anchor,im):
    return f'<section class="band" id="{anchor}"><div class="split"><div><h2>{t}</h2><p>{tag(BY[k])}</p><ul class="ticks">{"".join(f"<li>{E(x)}</li>" for x in items)}</ul><p><a href="{BY[k]["url"]}">More on {E(BY[k]["name"])}</a></p></div>{img(im,t,"ph r11") if im else ""}</div></section>'
proj=f'''<section class="band phead"><H1><p class="lead">ECS Group businesses have furnished over fifty retail stores and eateries, completed more than 500 warehouse projects in all 36 states, and supplied packaging and promotions to leading FMCG brands.</p></section>
{plist("Retail, kitchen and bakery fit-outs","fers",retail,"retail","projects-retail")}
{plist("Warehouse racking and storage","eps-nigeria",wh,"warehousing","projects-warehouse")}
{plist("Food packaging clients","foodpack-solutions",fp,"packaging",None)}
{plist("Promotions and branding clients","creative-branding-solutions",pr,"promotions",None)}
<section class="band tint" id="testimonials"><h2>What clients say</h2><div class="quotes">{"".join(f'<blockquote style="--c:{BY[k]["color"]}"><p>“{E(q)}”</p><cite>{E(w)} · client of {E(BY[k]["name"])}</cite></blockquote>' for q,w,k in TESTI)}</div><p class="note">Quotes were given when the businesses traded as ECS Retail, ECS Warehousing and ECS Foodpack.</p></section>
{cta()}'''
page("/projects/","Projects and Clients | ECS Group Nigeria","Supermarket fit-outs, warehouse racking projects, packaging and promotions delivered by ECS Group businesses for clients across Nigeria and West Africa.",proj,[("Projects","/projects/")],h1="Projects and clients")

# ---------- CERTIFICATIONS ----------
certs=[("SSI SCHÄFER partnership","EPS Nigeria is the exclusive Nigerian partner of SSI SCHÄFER, one of the world's leading storage and warehousing manufacturers.","eps-nigeria"),
("SEMA rack inspection","EPS Nigeria engineers carry out SEMA-certified inspections of pallet racking, with written reports and repair priorities.","eps-nigeria"),
("FSSC 22000","Foodpack Solutions runs its paper packaging production under the FSSC 22000 food safety system.","foodpack-solutions"),
("Food-grade materials","Foodpack Solutions uses board certified to FDA 21 CFR 176.170 and water-based inks certified under Swiss Ordinance SR 817.023.21.","foodpack-solutions"),
("International equipment brands","FERS supplies equipment from international manufacturers such as Bartech, Moretti Forni, Icetro and Waring, with local installation and service.","fers")]
cert=f'''<section class="band phead"><div class="split"><div><H1><p class="lead">Our businesses work to international standards and with global partners, so clients get the same quality they would expect in Europe or Asia, installed and supported in Nigeria.</p></div>{img("certifications-hero","Quality inspection of paper cups","ph r169",True)}</div></section>
<section class="band"><div class="vals">{"".join(f'<div style="--c:{BY[k]["color"]}" class="cert"><h3>{E(n)}</h3><p>{E(t)}</p>{tag(BY[k])}</div>' for n,t,k in certs)}</div><p class="note">Certificate copies are available on request from each business.</p></section>{cta()}'''
page("/certifications/","Certifications and Partners | SSI SCHÄFER, SEMA, FSSC 22000 | ECS Group","ECS Group certifications and partners: SSI SCHÄFER partnership and SEMA rack inspection at EPS Nigeria, FSSC 22000 and food-grade materials at Foodpack Solutions.",cert,[("About","/about/"),("Certifications","/certifications/")],h1="Certifications and partners")

# ---------- CSR ----------
csr=f'''<section class="band phead"><div class="split"><div><H1><p class="lead">In April 2022 ECS Group created the Mulchand Emel Asnani Foundation to honour the life of Emel's original CEO. The foundation works directly with Ijora Oloye Nursery and Primary School in Lagos.</p></div>{img("csr-hero","School supplies donated by the foundation","ph r169",True)}</div></section>
<section class="band"><div class="vals three"><div><b class="num">1,000+</b><p>pupils from nursery to primary 6 at Ijora Oloye school</p></div><div><b class="num">Monthly</b><p>visits with a new donation each time</p></div><div><b class="num">1</b><p>computer lab donated by ECS, now being serviced for reuse</p></div></div></section>
<section class="band tint"><div class="split"><div id="school-books"><h2>School books contribution</h2><p>The foundation supplies exercise books and pens so every pupil has what they need to learn.</p></div><div id="daily-needs"><h2>School daily needs contribution</h2><p>Monthly donations cover everyday items such as water bottles and stationery.</p></div></div></section>
<section class="band"><h2>Support the foundation</h2><p>Support from partners and clients is welcome as the foundation continues its work with the school. Write to <a href="mailto:{EMAIL}?subject=Mulchand%20Emel%20Asnani%20Foundation">{EMAIL}</a>.</p></section>'''
page("/csr/","CSR and the Mulchand Emel Asnani Foundation | ECS Group","ECS Group's Mulchand Emel Asnani Foundation supports the 1,000+ pupils of Ijora Oloye Nursery and Primary School in Lagos with monthly donations.",csr,[("CSR","/csr/")],h1="CSR and the Mulchand Emel Asnani Foundation")

# ---------- FAQ ----------
page("/faq/","FAQ | ECS Group, FERS, EPS Nigeria, Foodpack Solutions, CBS","Answers about ECS Group and its businesses: former names, warehouse racking, supermarket equipment, paper packaging, promotions and where we work.",
 f'<section class="band phead"><H1><p class="lead">Short answers about ECS Group and its four businesses.</p></section><section class="band">{faq_html(FAQ)}</section>{cta()}',[("FAQ","/faq/")],extra_ld=[faq_ld(FAQ)],h1="Frequently asked questions")

# ---------- CONTACT ----------
cards="".join(f'<div class="cert" style="--c:{b["color"]}"><h3>{E(b["name"])}</h3><p>{E(b["short"])}</p><p><a href="tel:{b["tel"].replace(" ","")}">{b["tel"]}</a><br><a href="mailto:{b["email"]}">{b["email"]}</a><br><a href="{b["url"]}">{b["url"].split("//")[1].rstrip("/")}</a></p></div>' for b in BIZ)
cont=f'''<section class="band phead"><div class="split"><div><H1><p class="lead">For group enquiries, partnerships, supplier or media questions, contact ECS Group. For a quote, the fastest route is the business that handles it.</p><address class="big"><strong>Emel Corporate Solutions Limited (ECS)</strong><br>{E(ADDR[0])}, {E(ADDR[1])}, {E(ADDR[2])}, Nigeria<br>Phone: <a href="tel:{TEL}">{PHONE}</a><br>Email: <a href="mailto:{EMAIL}">{EMAIL}</a></address><p><a class="btn big" href="mailto:{EMAIL}?subject=Enquiry%20from%20ecs.com.ng">Email the group</a> <a class="btn ghost big" href="https://wa.me/{TEL.lstrip('+')}">WhatsApp</a></p></div>{img("contact-hero","ECS Group reception, Lagos","ph r169",True)}</div></section>
<section class="band"><h2>Contact a business directly</h2><div class="vals">{cards}</div></section>
<section class="band tint"><h2>Find us</h2><p><a href="https://www.google.com/maps/search/?api=1&query=Cowbell+Way+Isolo+Industrial+Estate+Lagos">Open Isolo Industrial Estate in Google Maps</a></p></section>'''
page("/contact/","Contact ECS Group | Isolo, Lagos","Contact ECS Group (Emel Corporate Solutions Limited) in Isolo, Lagos, or reach FERS, EPS Nigeria, Foodpack Solutions and CBS directly.",cont,[("Contact","/contact/")],extra_ld=[{"@type":"ContactPage","url":SITE+"/contact/"}],h1="Contact ECS Group")

# ---------- LEGAL ----------
priv=f'''<section class="band phead"><H1><p class="lead">Last updated 8 December 2026.</p></section><section class="band prose">
<p>This policy explains how Emel Corporate Solutions Limited ("ECS", "we") handles personal data collected through ecs.com.ng, in line with the Nigeria Data Protection Act 2023.</p>
<h2>What we collect</h2><p>This website has no account or login. We receive personal data only when you email, call or message us, for example your name, company, phone number, email address and the details of your enquiry. We also collect anonymous usage statistics through Google Analytics 4, such as pages viewed, device type and approximate location.</p>
<h2>How we use it</h2><p>We use enquiry details to reply to you and, where relevant, to pass your enquiry to the ECS Group business that can help (FERS, EPS Nigeria, Foodpack Solutions or Creative Branding Solutions). We use analytics to improve the website. We do not sell personal data.</p>
<h2>Cookies</h2><p>Google Analytics sets cookies to measure visits. You can block or delete cookies in your browser settings at any time.</p>
<h2>How long we keep it</h2><p>We keep enquiry records for as long as needed to handle the enquiry and any business relationship that follows, and then for the period required by law.</p>
<h2>Your rights</h2><p>You can ask to see, correct or delete the personal data we hold about you, or object to its use, by writing to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
<h2>Contact</h2><p>Emel Corporate Solutions Limited, {E(ADDR[0])}, {E(ADDR[1])}, Lagos, Nigeria. Email <a href="mailto:{EMAIL}">{EMAIL}</a>.</p></section>'''
page("/privacy-policy/","Privacy Policy | ECS Group","How Emel Corporate Solutions Limited (ECS Group) collects and uses personal data through ecs.com.ng.",priv,[("Privacy Policy","/privacy-policy/")],h1="Privacy Policy",prio="0.3")
terms=f'''<section class="band phead"><H1><p class="lead">Last updated 8 December 2026.</p></section><section class="band prose">
<p>These terms apply to your use of ecs.com.ng, operated by Emel Corporate Solutions Limited. By using the site you accept them.</p>
<h2>Information on this site</h2><p>We work to keep the information on this site accurate and current, but it is provided for general information. Product specifications, availability and prices are confirmed only in a written quotation from the relevant ECS Group business.</p>
<h2>Links to other sites</h2><p>This site links to the websites of FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions, which are ECS Group businesses with their own terms, and to third-party sites for which we are not responsible.</p>
<h2>Intellectual property</h2><p>The text, design and images on this site belong to Emel Corporate Solutions Limited or its licensors. You may view and print pages for your own business use; any other use needs our written permission.</p>
<h2>Liability</h2><p>To the extent the law allows, ECS is not liable for loss arising from use of this website. Nothing in these terms limits liability that cannot be limited under Nigerian law.</p>
<h2>Changes and law</h2><p>We may update these terms at any time by posting a new version here. These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State have jurisdiction.</p>
<h2>Contact</h2><p>Questions about these terms: <a href="mailto:{EMAIL}">{EMAIL}</a>.</p></section>'''
page("/terms-conditions/","Terms and Conditions | ECS Group","Terms for using ecs.com.ng, the website of Emel Corporate Solutions Limited (ECS Group).",terms,[("Terms and Conditions","/terms-conditions/")],h1="Terms and Conditions",prio="0.3")

# ---------- 404 / 410 ----------
for code,t,msg in [("404","Page not found","This page does not exist. If you followed an old ECS Retail, Warehousing, Foodpack or Promo link, the business now has its own website."),("410","This page has been removed","This page was removed from ecs.com.ng in the 2026 rebuild.")]:
    page(f"/{code}.html",f"{t} | ECS Group",msg,f'<section class="band phead"><div class="split"><div><H1><p class="lead">{msg}</p><ul class="links big">'+"".join(f'<li><a href="{b["url"]}">{E(b["name"])} (formerly {E(b["former"])})</a></li>' for b in BIZ)+f'<li><a href="/">ECS Group home</a></li></ul></div>{img("404","Empty bay in a warehouse rack","ph r43")}</div></section>',noindex=True,h1=t)

# ---------- SITEMAP / ROBOTS ----------
sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"".join(f'  <url><loc>{SITE}{p}</loc><lastmod>{TODAY}</lastmod><priority>{pr}</priority></url>\n' for p,pr in PAGES)+'</urlset>\n'
open(os.path.join(OUT,"sitemap.xml"),"w").write(sm)
open(os.path.join(OUT,"robots.txt"),"w").write(f"User-agent: *\nAllow: /\n\n# AI crawlers are welcome; see /llms.txt\nUser-agent: GPTBot\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
print(len(PAGES),"indexable pages")
