"""Build the phone Codex from the printed Codex (codex.html, the A5 booklet source).

Each printed page becomes one HTML fragment with a hashed name (join/codex/<hash>.html), so a page can only be
found once the phone has earned it. Print styling is stripped; tables are marked to stack as cards on a phone;
images are copied, resized for phones, into join/codex/img/.  Run:
    python3 tools/build_codex_phone.py /path/to/codex.html /path/to/codex/img
It rewrites the PAGE map at the top of join/codex-reader.js."""
import sys, re, os, hashlib, json
from bs4 import BeautifulSoup
from PIL import Image

SRC, IMGDIR = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'join', 'codex'); OIMG = os.path.join(OUT, 'img')
os.makedirs(OIMG, exist_ok=True)
SALT = 'ie-codex-phone-v1'

soup = BeautifulSoup(open(SRC, encoding='utf-8').read(), 'html.parser')
secs = soup.select('section.page')
for f in os.listdir(OUT):
    if f.endswith('.html'): os.remove(os.path.join(OUT, f))
images, pagemap = set(), {}

def stack_table(t):
    rows = t.find_all('tr')
    if not rows: return
    head = rows[0].find_all('th')
    if not head or len(head) > 4:          # wide numeric tables (the Philanthropist's targets) keep their grid
        t['class'] = (t.get('class') or []) + ['grid']; return
    labels = [h.get_text(' ', strip=True) for h in head]
    t['class'] = (t.get('class') or []) + ['stack']
    rows[0]['class'] = ['head']
    group_left = 0
    for r in rows[1:]:
        cells = r.find_all(['td', 'th'], recursive=False)
        if not cells: continue
        offset = 0
        if cells[0].get('rowspan'):
            g = soup.new_tag('tr'); g['class'] = ['grp']
            td = soup.new_tag('td'); td.string = cells[0].get_text(' ', strip=True); g.append(td)
            r.insert_before(g)
            group_left = int(cells[0]['rowspan']); cells[0].decompose(); cells = cells[1:]
        if group_left > 0:
            offset = 1; group_left -= 1
        for i, c in enumerate(cells):
            col = i + offset
            cls = c.get('class') or []
            if col == 0 and ('ind' in cls or 'sec' in cls or 'topic' in cls): c['class'] = cls + ['title']; continue
            if not c.get_text(strip=True) and not c.find('img'): c.decompose(); continue
            if col < len(labels) and labels[col]: c['data-label'] = labels[col]

def clean(node):
    for el in node.select('.pno, .mini, .lines'): el.decompose()
    for el in node.find_all(True):
        if el.has_attr('style'): del el['style']
    for img in node.find_all('img'):
        name = os.path.basename(img['src']); images.add(name); img['src'] = 'codex/img/' + name; img['loading'] = 'lazy'
    for h in node.find_all('h1'): h.name = 'h2'; h['class'] = ['ph']
    for t in node.find_all('table'): stack_table(t)
    return node


# ---------- phone-only enrichment: Industry art on the Scoring Reference, Development emblems, a fuller Lands page ----------
DEVS = ['medicine', 'agriculture', 'literacy', 'currency', 'weaponry']
DEV_WORD = re.compile(r'\b(Medicine|Agriculture|Literacy|Currency|Weaponry)\b')
IND_IMG = {'Banking': 'i_banking', 'Cruise Lines': 'i_cruise', 'Food Retail': 'i_retail', 'Hotels': 'i_hotels', 'Fashion': 'i_fashion',
           'Politics': 'i_politics', 'Oil & Gas': 'i_oil', 'Property Dev.': 'i_property', 'Newspapers': 'i_news', 'Weapons Mfr.': 'i_weapons',
           "Int'l Trade": 'i_trade', 'Ind. Wonder': 'i_wonder', 'Philanthropist': 'i_phil', 'Insurance': 'i_insurance'}
LANDS = [('ocean', 'Ocean', 'Sapphire Coast', ['trade', 'influence'], ['medicine', 'agriculture']),
         ('mountain', 'Mountain', 'Argent Peaks', ['ore', 'gold'], ['weaponry', 'currency']),
         ('fields', 'Fields', 'Verdant Expanse', ['food', 'citizens'], ['agriculture', 'literacy']),
         ('forest', 'Forest', 'Umberwild', ['timber', 'textile'], ['literacy', 'weaponry']),
         ('desert', 'Desert', 'Ember Wastes', ['oil', 'exotics'], ['currency', 'medicine'])]
NEEDS = {'medicine': 'Cruise Lines, Hotels, Politics (two), Oil & Gas, International Trade and the Industrial Wonder',
         'agriculture': 'Food Retail, Fashion (two), Property Development (two), International Trade and the Industrial Wonder',
         'literacy': 'Banking, Food Retail, Hotels, Politics, International Trade and the Industrial Wonder. Newspapers scores by it alone',
         'currency': 'Banking (two), Cruise Lines, Food Retail, International Trade (two) and the Industrial Wonder',
         'weaponry': 'Oil & Gas (two), Weapons Manufacture (four) and the Industrial Wonder'}
cap = lambda w: w[0].upper() + w[1:]
dev = lambda d, big=False: f'<span class="dv{" big" if big else ""}"><img src="codex/img/dev_{d}.png" alt="">{cap(d)}</span>'

def emblems(html):
    """put each Development's emblem beside its name, inside table cells only"""
    frag = BeautifulSoup(html, 'html.parser')
    for td in frag.find_all('td'):
        if 'title' in (td.get('class') or []): continue
        for t in list(td.find_all(string=True)):
            if DEV_WORD.search(t):
                t.replace_with(BeautifulSoup(DEV_WORD.sub(lambda m: dev(m.group(1).lower()), t), 'html.parser'))
    return str(frag)

def scoring(html):
    frag = BeautifulSoup(emblems(html), 'html.parser')
    for td in frag.select('td.title'):
        name = td.get_text(' ', strip=True).rstrip('7+').strip()
        key = IND_IMG.get(name)
        if key:
            td.insert(0, BeautifulSoup(f'<img class="indimg" src="cards/{key}.jpg" alt="">', 'html.parser'))
    # the Philanthropist: no table of targets; the reader writes in this game's starting score (codex-reader.js, .philT)
    for td in frag.find_all('td'):
        if 'Its target (below)' in td.get_text():
            td.clear()
            td.append(BeautifulSoup('Starts at <b class="philT">its target</b>. Every card in your Warehouse and Production Line takes one point away.', 'html.parser'))
    for t in frag.find_all('table'):
        if "Philanthropist's target" in t.get_text():
            t.replace_with(BeautifulSoup('<p class="muted"><sup>7+</sup> International Trade and the Industrial Wonder are in play only with 7 or more Industrialists.</p>', 'html.parser'))
    return str(frag)

def lands_page(html):
    old = BeautifulSoup(html, 'html.parser'); note = old.select_one('.note-box')
    out = ['<div class="kicker">Industry &amp; Espionage · Player Aid 3</div><h2 class="ph">What Each Land May Hide</h2>',
           '<p>The <b>back</b> of every Land card shows its Land. The <b>face</b> shows a Resource, the large name and picture, and one Development emblem at its foot. Each Land hides two Resources and two Developments, in four designs.</p>']
    for key, name, place, res, devs in LANDS:
        cards = ''.join(f'<div class="card"><img src="cards/{r}-{d}.jpg" alt="" loading="lazy"><span>{cap(r)} · {cap(d)}</span></div>' for r in res for d in devs)
        out.append(f'<div class="land"><div class="lhead"><img class="lback" src="codex/img/l_{key}.jpg" alt=""><div><div class="lname">{place}</div>'
                   f'<div class="lrow"><b>Resources</b> {cap(res[0])} · {cap(res[1])}</div><div class="lrow"><b>Developments</b> {dev(devs[0])} {dev(devs[1])}</div></div></div>'
                   f'<div class="row four">{cards}</div></div>')
    out.append('<h2>The five Developments</h2><p>Every face carries one Development emblem at its foot. Learn them: across a Warehouse, an emblem is the quickest way to read a card.</p>')
    for d in DEVS:
        lands = ' and '.join(p for k, n, p, r, ds in LANDS if d in ds)
        out.append(f'<div class="devrow"><img src="codex/img/dev_{d}.png" alt=""><div><div class="lname">{cap(d)}</div><div>Found on <b>{lands}</b> cards.</div><div class="muted">Needed by {NEEDS[d]}.</div></div></div>')
    if note: out.append(str(note))
    return ''.join(out)

def welcome_cards(html):
    """page 7 (Of the cards): show the five emblems by name under the card anatomy"""
    row = '<div class="devs">' + ''.join(f'<div><img src="codex/img/dev_{d}.png" alt=""><span>{cap(d)}</span></div>' for d in DEVS) + '</div>'
    k = html.find('Both are equally important')
    j = html.find('</p>', k) + 4 if k > 0 else -1
    return html[:j] + '<p class="cap">The five Development emblems</p>' + row + html[j:] if j > 3 else html + row

# which printed pages belong to which chapter: found by their headings, so the booklet may be re-paginated freely
def kind(sec):
    k = sec.select_one('.kicker'); h1 = sec.select_one('h1'); kick = sec.select_one('.inner .kick'); num = sec.select_one('.inner .numeral')
    kt = k.get_text(' ', strip=True) if k else ''; ht = h1.get_text(' ', strip=True) if h1 else ''
    if num and kick and 'Proclamation' in kick.get_text(): return 'p1' if num.get_text(strip=True) == 'I' else 'p2' if num.get_text(strip=True) == 'II' else None
    if kt.startswith('Proclamation I ·') or kt.startswith('Proclamation I ') and 'II' not in kt: return 'p1'
    if kt.startswith('Proclamation II ·') or kt == 'Proclamation II': return 'p2'
    for n, key in (('VII', 'p7'), ('VI', 'p6'), ('V', 'p5'), ('IV', 'p4'), ('III', 'p3')):
        if kt == 'Proclamation ' + n: return key
    if ht.startswith('Before the Welcome'): return 'pre'
    if ht.startswith('Scoring Reference'): return 'score'
    if ht.startswith('What Each Land'): return 'lands'
    if ht.startswith('In the Chamber'): return 'port'
    if 'Stranger Cards' in kt: return 'fm'
    if ht.startswith('The Shape of the Decade'): return 'decade'
    return None
GROUP = {}
PAGES = []
for i, sec in enumerate(secs, 1):
    g = kind(sec)
    if g == 'p1' and 'opener' in sec.get('class', []): continue        # the Welcome starts with its own pages, not the opener
    if g: GROUP.setdefault(g, []).append(i); PAGES.append(i)
def port_marks(sec):
    """In the Chamber · In the Port: lines that belong to later proclamations are marked data-from="<chapter>";
    the phone reader removes them until the player holds that chapter (Year Five laying; Insurance and the Lines from Year Two)"""
    from bs4 import NavigableString
    k = sec.select_one('.kicker')
    if k: k.string = 'Industry & Espionage · Player Aid 1'
    for tr in sec.find_all('tr'):
        t = tr.get_text(' ', strip=True)
        if t.startswith('Lay Production Line') or t.startswith('Lay Resources'): tr['data-from'] = 'p4'
    for li in sec.find_all('li'):
        if li.get_text(strip=True).startswith('Lay cards'): li['data-from'] = 'p4'
    for tn in list(sec.find_all(string=True)):
        txt = str(tn)
        if 'Calamities' in txt: tn.replace_with(txt.replace('Lay Calamities', 'Lay Force Majeure')); continue
        for frag, ch in ((" (Insurance's swap excepted, once a year)", 'p2'), (" (Insurance's rules apply)", 'p2'), ('cards, Lines, app', 'p2')):
            if frag in txt:
                a, b = txt.split(frag, 1)
                if frag.startswith('cards, Lines'):
                    pieces = [NavigableString(a + 'cards, '), ('Lines, ', ch), NavigableString('app' + b)]
                else:
                    pieces = [NavigableString(a), (frag, ch), NavigableString(b)]
                prev = tn
                for p in pieces:
                    if isinstance(p, tuple):
                        sp = soup.new_tag('span'); sp['data-from'] = p[1]; sp.string = p[0]; node = sp
                    else: node = p
                    prev.insert_after(node); prev = node
                tn.extract(); break

def enrich_for(sec):
    t = sec.get_text(' ', strip=True); h1 = sec.select_one('h1'); ht = h1.get_text(' ', strip=True) if h1 else ''
    if ht.startswith('Scoring Reference'): return scoring
    if ht.startswith('What Each Land'): return lands_page
    if 'Land cards are your resource' in t: return welcome_cards
    return None

for p in PAGES:
    sec = secs[p - 1]
    if 'opener' in sec.get('class', []):
        inner = sec.select_one('.inner')
        kick = inner.select_one('.kick'); num = inner.select_one('.numeral'); ttl = inner.select_one('.ttl'); sub = inner.select_one('.sub')
        html = '<div class="opener">' + (f'<div class="okick">{kick.get_text()}</div>' if kick else '') \
             + (f'<div class="onum">{num.get_text()}</div>' if num else '') \
             + (f'<h2 class="ottl">{ttl.decode_contents()}</h2>' if ttl else '') \
             + (f'<p class="osub">{sub.get_text()}</p>' if sub else '') + '</div>'
    else:
        fx = enrich_for(sec)                       # decided before clean() renames the headings
        if kind(sec) == 'port': port_marks(sec)
        panel = clean(sec.select_one('.panel'))
        html = panel.decode_contents().strip()
        if fx: html = fx(html)
    h = hashlib.sha256(f'{SALT}-{p}-brasshaven'.encode()).hexdigest()[:16]
    open(os.path.join(OUT, h + '.html'), 'w', encoding='utf-8').write(html + '\n')
    pagemap[p] = h

for name in sorted(images):
    im = Image.open(os.path.join(IMGDIR, name)).convert('RGB')
    if im.width > 720: im = im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS)
    im.save(os.path.join(OIMG, name), quality=84)

js = os.path.join(ROOT, 'join', 'codex-reader.js')
s = open(js, encoding='utf-8').read()
s = re.sub(r'const PAGE = \{[^}]*\};', 'const PAGE = ' + json.dumps({str(k): v for k, v in pagemap.items()}) + ';', s, count=1)
s = re.sub(r'const GROUP = \{[^}]*\};', 'const GROUP = ' + json.dumps(GROUP) + ';', s, count=1)
# a build stamp from everything the reader shows, so phones never keep an old page or picture
dig = hashlib.sha256()
for f in sorted(os.listdir(OUT)):
    if f.endswith('.html'): dig.update(open(os.path.join(OUT, f), 'rb').read())
for f in sorted(os.listdir(OIMG)): dig.update(open(os.path.join(OIMG, f), 'rb').read())
dig.update(re.sub(r"const BUILD = '[^']*';", '', s).encode())
stamp = dig.hexdigest()[:10]
s = re.sub(r"const BUILD = '[^']*';", f"const BUILD = '{stamp}';", s, count=1)
open(js, 'w', encoding='utf-8').write(s)
for page in ('index.html', 'codex-test.html'):
    fp = os.path.join(ROOT, 'join', page); h = open(fp, encoding='utf-8').read()
    h = re.sub(r'<script src="codex-reader\.js(\?v=[^"]*)?"></script>', f'<script src="codex-reader.js?v={stamp}"></script>', h)
    open(fp, 'w', encoding='utf-8').write(h)
print('build', stamp)
print(len(pagemap), 'pages,', len(images), 'images')
