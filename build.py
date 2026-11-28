#!/usr/bin/env python3
"""Build Kala Kendra site into ./site (what Cloudflare Pages serves).
   OS  = src/01-shell.html + src/*.js  ->  site/os.html
   Website / App / Demo hub come from pages/."""
import re, pathlib
R = pathlib.Path(__file__).parent
DEMO = True  # set False when going live with real data (removes the "Demo preview" ribbon)
rib = '''<div style="position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:9999;background:#2a1a12;color:#f3e2c4;font:600 11px 'DM Sans',sans-serif;padding:3px 12px;border-radius:0 0 10px 10px;opacity:.85;pointer-events:none">Demo preview · sample data</div>'''
order = ['00-qr.js','00-art.js','news.js','02-core.js','03-seed.js','04-academy.js','05-finance.js','06-team.js','07-outreach.js','08-content.js','10-ops.js','11-extras.js','12-release.js','13-media.js','14-pnl.js','15-growth.js','09-i18n-boot.js']
os_html = (R/'src/01-shell.html').read_text() + ''.join((R/'src'/f).read_text() for f in order) + '\n</script>\n</body>\n</html>\n'
out = {'os.html': os_html, 'index.html': (R/'pages/website.html').read_text(), 'app.html': (R/'pages/app.html').read_text(), 'demo.html': (R/'pages/demo.html').read_text(), 'live.html': (R/'pages/live.html').read_text(), 'verify.html': (R/'pages/verify.html').read_text()}
for name, s in out.items():
    s = s.replace('kala-kendra-app.html','app.html').replace('kala-kendra-os.html','os.html')
    if 'name="robots"' not in s: s = s.replace('<meta charset="UTF-8">','<meta charset="UTF-8">\n<meta name="robots" content="noindex,nofollow">',1)
    s = s.replace('/*@QR@*/', (R/'src/00-qr.js').read_text())
    if DEMO and name not in ('demo.html','live.html') and 'Demo preview · sample data' not in s: s = re.sub(r'(<body[^>]*>)', r'\1\n'+rib, s, count=1)
    if name == 'index.html' and 'Staff login (OS)' not in s:
        s = s.replace('<a href="#events">Events</a></div>','<a href="#events">Events</a><a href="os.html">🔐 Staff login (OS)</a><a href="app.html">📱 Student / Teacher app</a></div>',1)
    if name == 'app.html':
        s = s.replace("Loading demo data… if this stays, open Kala Kendra OS once on this website.","Loading demo data… if this stays, <a href=\"os.html\" style=\"color:#7a1f1f;font-weight:700\">open Kala Kendra OS once</a> (Admin PIN 1234).")
    (R/'site'/name).write_text(s)
import shutil
for f in (R/'pages/static').iterdir(): shutil.copy(f, R/'site'/f.name)
print('built:', ', '.join(out))
