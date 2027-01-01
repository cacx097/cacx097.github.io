"""Build en-pack/guides from the reviewed copy in _tests/guides. Run from Pages.

python -B -X utf8 _tests/guides.py          write the seven pages
python -B -X utf8 _tests/guides.py --check  fail if a page differs from its source
"""
import json
import re
import sys
from base64 import b64encode
from hashlib import sha256
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / '_tests' / 'guides'
OUT = ROOT / 'en-pack' / 'guides'
SITE = 'https://cacx097.github.io/en-pack/'
GUMROAD = 'https://cacx.gumroad.com/l/'
IMAGE = SITE + 'og-en-pack.png'
IMAGE_ALT = ('Freelance Desks: three free demos. Sample cards show a $360 extra revision, '
             'a $500 invoice balance and $300 still to set aside.')

CHANGE = ('change-order-demo.html', 'Open the change request demo',
          'client-scope-change-order-desk', 'Client Scope & Change-Order Desk', 19)
INVOICE = ('invoice-demo.html', 'Open the invoice demo', 'invoice-to-paid-desk', 'Invoice to Paid Desk', 19)
TAX = ('tax-profit-demo.html', 'Open the tax and profit demo',
       'freelance-tax-profit-desk', 'Freelance Tax & Profit Desk', 19)
HUB = ('index.html', 'Open the three demos', 'solo-business-os-bundle', 'Solo Business OS Bundle', 39)

# The hash is the exact reviewed file. Changed copy needs a new review before it is listed here.
GUIDES = [
    ('change-request-before-free-work', '3f5279f8a1af10ee998b4770d5456b241d05869ec751e6b61f4e47143cd21c43', CHANGE,
     'The client used both revision rounds, then asked for more. Copy a short change request with a price, a delivery date and a clear way to say yes.'),
    ('real-hourly-rate-after-revisions', 'e951e985c17dfbcc0f7303f3e274e467ffcfbd1884f5d510fc1a64c24c16c213', CHANGE,
     'A $1,200 job budgeted at 20 hours looks like $60 an hour. Three unpaid revision rounds at four hours each bring it down to $37.50.'),
    ('overdue-invoice-triage-order', 'f949e682b655aac8e7e7652e8a2f2e7542eaca531258c6fdb67b01eeffabea57', INVOICE,
     'Start with the missed payment promise, then confirm the balance and copy a message for an invoice that is 3, 14 or 30 days late.'),
    ('partial-invoice-payment-record', '1842d4ef6049682d615168581a76b091f48b6ab1becdfe6aadb96c7717bd9141', INVOICE,
     'When a $550 deposit clears against a $1,850 invoice, keep the invoice total and give every payment its own dated row.'),
    ('revenue-expenses-tax-reserve-split', 'f0f4c08aebcb13aa821a613de664dc71a7e99ffc62890f7adeb230971cfa61e9', TAX,
     'Clients paid $7,800 this quarter and costs were $1,550. Work out a reserve target at your own rate and how much is still to set aside.'),
    ('three-tools-one-freelance-workflow', '88cb9b0ecfcb898a823506a2c0bd6504e7c0571101cc7d258b36697f6b9c997e', HUB,
     'A $1,480 quote becomes a $1,720 invoice. See why counting the unpaid $520 as cash would put $104 too much in your reserve.'),
]

# Three next reads per guide, by position in GUIDES.
RELATED = [(1, 2, 5), (0, 4, 5), (3, 0, 5), (2, 5, 1), (1, 5, 2), (0, 3, 4)]

CSS = """
*{box-sizing:border-box}
:root{color-scheme:light;--ink:#17212b;--sub:#4a5762;--accent:#146559;--deep:#0e4d42;--line:#d0ded8;--tint:#eaf2ef;--focus:#b86e00}
body{margin:0;background:#fff;color:var(--ink);font:18px/1.65 "Segoe UI",system-ui,sans-serif;overflow-wrap:anywhere}
.wrap{width:min(680px,100% - 40px);margin:auto}
h1,h2,p,ul{margin:0;padding:0}
h1,h2{line-height:1.18;letter-spacing:-.03em;text-wrap:balance}
h1{font-size:clamp(31px,5.4vw,46px);margin:38px 0 22px}
h2{font-size:25px;margin:44px 0 12px}
p+p,.say+p,.scroll+p,p+.say,p+.scroll{margin-top:18px}
h1+p{font-size:20px;line-height:1.55}
a{color:var(--deep);text-underline-offset:4px}
:focus-visible{outline:3px solid var(--focus);outline-offset:4px}
.skip{position:absolute;left:12px;top:-120px;padding:12px 18px;background:#fff;z-index:5}.skip:focus{top:10px}
main:focus{outline:none}
.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0 20px;min-height:72px;border-bottom:1px solid var(--line)}
.top a{display:inline-flex;align-items:center;gap:9px;min-height:44px;font-size:16px;font-weight:600;text-decoration:none}
.top .brand{color:var(--ink);font-size:20px;font-weight:700;letter-spacing:-.04em}
.say{margin:0;padding:20px 22px;background:var(--tint);border-radius:12px;font-size:17px}
.say b{font-weight:650}
.record{font-variant-numeric:tabular-nums;font-weight:600}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:16px;line-height:1.4;font-variant-numeric:tabular-nums}
th,td{padding:11px 14px 11px 0;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;overflow-wrap:normal}
th{font-size:14px;font-weight:650;color:var(--sub);vertical-align:bottom}
tbody th{font-size:inherit;color:var(--ink);font-weight:600;vertical-align:top}
.num{text-align:right;padding-right:0;padding-left:10px}
.next{margin-top:34px}
.primary{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:13px 22px;border-radius:11px;background:var(--accent);color:#fff;font-size:17px;font-weight:650;line-height:1.3;text-align:center;text-decoration:none}
.primary:hover{background:var(--deep)}
.next p{margin-top:16px;font-size:16px;color:var(--sub)}
.buy{display:inline-flex;align-items:center;min-height:44px;font-size:16px;font-weight:600}
.more ul{list-style:none}p+.more,.next+.more{margin-top:32px}
.more li{border-top:1px solid var(--line)}
.more a{display:flex;flex-direction:column;justify-content:center;min-height:44px;padding:13px 0;font-weight:600;line-height:1.4;text-decoration:none}
.more a:hover span:first-child{text-decoration:underline}
.more .about{margin-top:5px;font-size:16px;font-weight:400;color:var(--sub)}
footer.wrap{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0 20px;margin-top:52px;padding:14px 0 30px;border-top:1px solid var(--line);font-size:15px;color:var(--sub)}
footer a{display:inline-flex;align-items:center;min-height:44px}
@media(max-width:480px){body{font-size:17px}h1{margin-top:28px}h1+p{font-size:18px}h2{font-size:23px;margin-top:36px}.say{padding:16px 17px;font-size:16px}table{font-size:14px}th{font-size:13px}th,td{padding:10px 8px 10px 0}.num{padding-left:4px;padding-right:0}.primary{width:100%}}
@media(forced-colors:active){.primary,.say{border:1px solid ButtonText}}
@media print{.skip,.top a+a,.next,.more,footer a{display:none}body{font-size:11pt}}
"""
LOGO = ('<svg width="30" height="30" viewBox="0 0 36 36" aria-hidden="true">'
        '<path fill="#8fc7b4" d="m2 22 15-8q1-1 3 0l14 7q2 1 0 3l-14 8q-2 1-4 0L2 25q-2-1 0-3Z"/>'
        '<path fill="#3d8e77" stroke="white" stroke-width="1.5" d="m2 15 15-8q1-1 3 0l14 7q2 1 0 3l-14 8q-2 1-4 0L2 18q-2-1 0-3Z"/>'
        '<path fill="#146559" stroke="white" stroke-width="1.5" d="M2 9 17 1q1-1 3 0l14 7q2 1 0 3l-14 8q-2 1-4 0L2 12Q0 11 2 9Z"/></svg>')


def text(value):
    return escape(value, quote=False)


def table(block, label):
    rows = [[cell.strip() for cell in line.strip().strip('|').split('|')] for line in block.split('\n')]
    head, body = rows[0], rows[2:]
    assert all(len(row) == len(head) for row in rows), block
    numeric = [all(re.match(r'^\$?[\d.,]+(/hr| per hour)?$', row[i]) for row in body) for i in range(len(head))]
    css = [' class="num"' if n else '' for n in numeric]
    out = ['<div class="scroll" role="region" tabindex="0" aria-label="' + escape(label) + '"><table>', '<thead><tr>']
    out += [f'<th scope="col"{c}>{text(h)}</th>' for h, c in zip(head, css)]
    out.append('</tr></thead><tbody>')
    for row in body:
        cells = [f'<th scope="row">{text(row[0])}</th>'] + [f'<td{c}>{text(v)}</td>' for v, c in zip(row[1:], css[1:])]
        out.append('<tr>' + ''.join(cells) + '</tr>')
    return '\n'.join(out) + '\n</tbody></table></div>'


def article(slug, source):
    """Return title and body. Every word of the reviewed copy is kept except the closing demo address."""
    lines = source.replace('\r\n', '\n').strip().split('\n')
    assert lines.pop().startswith(SITE), slug
    blocks = re.split(r'\n\s*\n', '\n'.join(lines).strip())
    title, out, letter, heading = blocks[0], [], None, None
    for block in blocks[1:]:
        if block.startswith('Subject\n'):
            subject = block.split('\n', 1)[1]
            letter = ['<p><b>Subject</b><br>' + text(subject) + '</p>']
        elif letter is not None:
            letter.append('<p>' + text(block).replace('\n', '<br>') + '</p>')
            if block.startswith('Thanks,\n'):
                out.append('<div class="say">\n' + '\n'.join(letter) + '\n</div>')
                letter = None
        elif block.startswith('|'):
            out.append(table(block, heading or block.split('|')[1].strip()))
        elif ' | ' in block:
            out.append('<div class="say"><p class="record">' + text(block) + '</p></div>')
        elif block.startswith('\u201c'):
            out.append('<div class="say"><p>' + text(block) + '</p></div>')
        elif out and '\n' not in block and len(block) < 80 and not re.search(r'[.?!:\u201d"]$', block):
            heading = block
            out.append('<h2>' + text(block) + '</h2>')
        else:
            out.append('<p>' + text(block).replace('\n', '<br>') + '</p>')
    assert letter is None, slug
    return title, '\n'.join(out)


def document(path, title, description, schema, main, back):
    url = SITE + 'guides/' + path
    data = json.dumps({'@context': 'https://schema.org', **schema, 'name': title, 'url': url, 'inLanguage': 'en',
                       'description': description}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    pin = lambda body: "'sha256-" + b64encode(sha256(body.encode()).digest()).decode() + "'"
    attr = lambda value: escape(value, quote=True)
    kind = 'article' if schema['@type'] == 'Article' else 'website'
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; connect-src 'none'; img-src data:; style-src {pin(CSS)}; script-src {pin(data)}">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{text(title)}</title>
<meta name="description" content="{attr(description)}">
<link rel="icon" href="data:,">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{kind}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="{attr(title)}">
<meta property="og:description" content="{attr(description)}">
<meta property="og:url" content="{url}">
<meta property="og:site_name" content="Freelance Desks">
<meta property="og:image" content="{IMAGE}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{attr(IMAGE_ALT)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{data}</script>
<style>{CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="wrap top"><a class="brand" href="../index.html">{LOGO}Freelance Desks</a>{back}</header>
<main class="wrap" id="main" tabindex="-1">
{main}
</main>
<footer class="wrap"><span>Freelance Desks &nbsp; / &nbsp; Prices in USD</span><a href="../index.html">See all demos</a></footer>
</body>
</html>
"""


def offer(demo, name):
    if demo == 'index.html':
        return (f'The demos are free, with no sign-in. We also sell the {name}, with the invoicing and tax desks plus two Pro kits. '
                'The kits need a spreadsheet app and a text editor. The Change-Order Desk is sold separately.')
    return f'The demo is free, with no sign-in. We also sell the full {name} as an offline download.'


def listing(items, heading, about=False):
    rows = []
    for slug, title, description in items:
        extra = f'<span class="about">{text(description)}</span>' if about else ''
        rows.append(f'<li><a href="{slug}.html"><span>{text(title)}</span>{extra}</a></li>')
    return f'<section class="more">{heading}<ul>\n' + '\n'.join(rows) + '\n</ul></section>'


def build():
    made, items = {}, []
    for slug, digest, _, description in GUIDES:
        raw = (SOURCE / (slug + '.txt')).read_bytes().replace(b'\r\n', b'\n')
        assert sha256(raw).hexdigest() == digest, slug + ' is not the reviewed copy'
        title, body = article(slug, raw.decode('utf-8'))
        items.append((slug, title, description, body))
    brand = {'@type': 'Organization', 'name': 'Freelance Desks', 'url': SITE}
    for (slug, title, description, body), (_, _, (demo, action, product, name, price), _), related in zip(items, GUIDES, RELATED):
        main = f"""<article>
<h1>{text(title)}</h1>
{body}
</article>
<div class="next"><a class="primary" href="../{demo}">{action}</a>
<p>{text(offer(demo, name))}</p>
<a class="buy" href="{GUMROAD}{product}" target="_blank" rel="noopener noreferrer">See the ${price} {'bundle' if demo == 'index.html' else 'version'} on Gumroad</a></div>
""" + listing([items[i][:3] for i in related], '<h2>More freelance guides</h2>')
        schema = {'@type': 'Article', 'headline': title, 'image': IMAGE, 'author': brand, 'publisher': brand,
                  'mainEntityOfPage': SITE + 'guides/' + slug + '.html',
                  'isPartOf': {'@type': 'CollectionPage', 'url': SITE + 'guides/'}}
        made[slug + '.html'] = document(slug + '.html', title, description, schema, main,
                                        '<a href="index.html">All guides</a>')
    title = 'Freelance guides with worked examples'
    description = ('Six short guides to change requests, late invoices, partial payments and quarterly reserves. '
                   'Try the same figures in a free demo.')
    main = f'<h1>{title}</h1>\n<p>{text(description)}</p>\n' + listing([i[:3] for i in items], '', about=True)
    schema = {'@type': 'CollectionPage', 'hasPart': [
        {'@type': 'Article', 'headline': t, 'url': SITE + 'guides/' + s + '.html'} for s, t, _, _ in items]}
    made['index.html'] = document('', title, description, schema, main, '<a href="../index.html">All demos</a>')
    return made


if __name__ == '__main__':
    pages = build()
    if '--check' in sys.argv:
        for name, page in pages.items():
            assert (OUT / name).read_bytes().replace(b'\r\n', b'\n') == page.encode(), name + ' needs a rebuild'
    else:
        OUT.mkdir(parents=True, exist_ok=True)
        for name, page in pages.items():
            (OUT / name).write_bytes(page.encode())
    print(len(pages), 'guide pages match the reviewed copy')
