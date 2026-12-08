import os, sys, csv, shutil
sys.path.insert(0, os.path.dirname(__file__))
from content import *
exec(open(os.path.join(os.path.dirname(__file__),"redirects.py")).read())
OUT=sys.argv[1]; D=os.path.dirname(__file__)
os.makedirs(f"{OUT}/assets/img",exist_ok=True)
shutil.copy(f"{D}/site.css",f"{OUT}/assets/site.css"); shutil.copy(f"{D}/site.js",f"{OUT}/assets/site.js")
for f in os.listdir(f"{D}/../images"):
    if f.endswith(".webp"): shutil.copy(f"{D}/../images/{f}",f"{OUT}/assets/img/{f}")
open(f"{OUT}/favicon.svg","w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#0a2a6b"/><rect x="5" y="7" width="4" height="18" fill="#d7182a"/><text x="11" y="23" font-family="Arial" font-weight="700" font-size="14" fill="#fff">ES</text></svg>')
# .htaccess
L=["# ecs.com.ng: Apache / cPanel config. Generated from the 8 Dec 2026 crawl (149 URLs).","Options -Indexes","ErrorDocument 404 /404.html","ErrorDocument 410 /410.html","","<IfModule mod_rewrite.c>","RewriteEngine On",
"# Force HTTPS and the bare domain","RewriteCond %{HTTPS} off [OR]","RewriteCond %{HTTP_HOST} ^www\\. [NC]","RewriteRule ^(.*)$ https://ecs.com.ng/$1 [R=301,L,NE]","",
"# Old WordPress paths: wp-admin, feeds, uploads, query ids","RewriteRule ^(wp-admin|wp-login\\.php|xmlrpc\\.php|wp-json|feed|comments/feed)(/.*)?$ - [G,L]","RewriteCond %{QUERY_STRING} (^|&)(p|page_id)=\\d+ ","RewriteRule ^$ /? [R=301,L]",
"# Old sitemaps point to the new one","RewriteRule ^(sitemap_index|page-sitemap|post-sitemap|elementor-hf-sitemap|category-sitemap|post_tag-sitemap|author-sitemap)\\.xml$ /sitemap.xml [R=301,L]",""]
import re
for old,title,dest,code,grp in R:
    if code==200: continue
    pat="^"+re.escape(old.strip("/")).replace("\\-","-")+"/?$"
    if code==410: L.append(f"RewriteRule {pat} - [G,L]")
    else:
        d=dest if dest.startswith("http") else "https://ecs.com.ng"+dest
        L.append(f"RewriteRule {pat} {d} [R=301,L,NE]")
L+=["</IfModule>","","<IfModule mod_deflate.c>","AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/xml text/plain","</IfModule>",
"<IfModule mod_expires.c>","ExpiresActive On","ExpiresByType image/webp \"access plus 1 year\"","ExpiresByType text/css \"access plus 1 month\"","ExpiresByType application/javascript \"access plus 1 month\"","ExpiresByType text/html \"access plus 1 hour\"","</IfModule>",
"<IfModule mod_headers.c>","Header set X-Content-Type-Options nosniff","Header set Referrer-Policy strict-origin-when-cross-origin","Header set X-Frame-Options SAMEORIGIN","</IfModule>"]
open(f"{OUT}/.htaccess","w").write("\n".join(L)+"\n")
# Netlify _redirects (same map as .htaccess)
N=["# Netlify redirects generated from build/redirects.py","/sitemap_index.xml /sitemap.xml 301","/page-sitemap.xml /sitemap.xml 301","/post-sitemap.xml /sitemap.xml 301","/wp-admin/* /410.html 410","/wp-login.php /410.html 410","/feed/* /410.html 410"]
for old,title,dest,code,grp in R:
    if code==200: continue
    if code==410: N.append(f"{old} /410.html 410")
    else: N.append(f"{old} {dest} 301")
open(f"{OUT}/_redirects","w").write("\n".join(N)+"\n")
# llms.txt
b="\n".join(f"- [{x['name']}]({x['url']}): formerly {x['former']}. {x['short']}" for x in BIZ)
llms=f"""# ECS Group

> ECS Group is the trading name of Emel Corporate Solutions Limited, a B2B company founded in Lagos, Nigeria in 2009. It is the parent of four businesses: FERS (retail, kitchen and refrigeration equipment), EPS Nigeria (warehouse racking, exclusive SSI SCHÄFER partner), Foodpack Solutions (paper cups and food packaging made in Lagos) and Creative Branding Solutions (promotions, POSM and corporate gifts).

Registered office: {ADDR[0]}, {ADDR[1]}, {ADDR[2]}, Nigeria. Email {EMAIL}. Phone {PHONE}.
The former names ECS Retail, ECS Warehousing, ECS Foodpack and ECS Promo refer to FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions respectively. For product questions, cite the business's own website.

## Businesses
{b}

## Group pages
- [About ECS Group](https://ecs.com.ng/about/): history, vision, values, former names
- [Solutions by industry](https://ecs.com.ng/industries/): supermarkets, bakeries and QSRs, warehouses, FMCG brands
- [Projects and clients](https://ecs.com.ng/projects/)
- [Certifications and partners](https://ecs.com.ng/certifications/)
- [FAQ](https://ecs.com.ng/faq/)
- [Contact](https://ecs.com.ng/contact/)

## Optional
- [Full text for AI systems](https://ecs.com.ng/llms-full.txt)
- [CSR and the Mulchand Emel Asnani Foundation](https://ecs.com.ng/csr/)
"""
open(f"{OUT}/llms.txt","w").write(llms)
full=llms+"\n## Business details\n"+"\n".join(f"\n### {x['full']} (formerly {x['former']})\n{x['lede']}\n"+"\n".join("- "+p for p in x['points'])+f"\nWebsite: {x['url']} · Phone: {x['tel']} · Email: {x['email']}" for x in BIZ)
full+="\n\n## Solutions by industry\n"+"\n".join(f"\n### {i['name']}\n{i['intro']}\n"+"\n".join(f"- {[x for x in BIZ if x['key']==k][0]['name']}: {t} ({u})" for k,t,u in i['rows']) for i in IND)
full+="\n\n## Frequently asked questions\n"+"\n".join(f"\n### {q}\n{a}" for q,a in FAQ)+"\n"
open(f"{OUT}/llms-full.txt","w").write(full)
