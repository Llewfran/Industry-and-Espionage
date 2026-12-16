"""Builds the virtual-play edition of the Device's Player Aids (join/codex/v_*.html).
Hand-written pages live beside this file; the Trade Blocks and The Industries are made from the physical pages
with the few lines that differ replaced. Run from the repository root:  python3 tools/virtual_aids/build.py"""
import re, pathlib, sys
R = pathlib.Path(__file__).resolve().parents[2]; SRC = pathlib.Path(__file__).parent; OUT = R / 'join/codex'
pagemap = dict(re.findall(r'"(\d+)": "([0-9a-f]+)"', re.search(r'const PAGE = (\{[^}]*\})', (R / 'join/codex-reader.js').read_text()).group(1)))
phys = lambda n: (OUT / (pagemap[str(n)] + '.html')).read_text()
def sub(s, a, b):
    if a not in s: sys.exit('not found: ' + a[:80])
    return s.replace(a, b)
for f in ['v_start', 'v_port', 'v_fm1', 'v_fm2', 'v_decade', 'v_pl']:
    (OUT / (f + '.html')).write_text((SRC / (f + '.html')).read_text())
tb = phys(28); tb = tb[:tb.index('<h2>The Iron Pact</h2>')] + (SRC / 'v_tb_tail.html').read_text()
tb = sub(tb, 'Industry &amp; Espionage · Player Aids</div>', 'Industry &amp; Espionage · Player Aids · Virtual play</div>')
(OUT / 'v_tb.html').write_text(tb)
ix = phys(25)   # (the physical page already carries the swap's showing rule of 15 Dec)
ix = ix.replace('An Advanced Industry: the Chairman’s choice', 'An Advanced Industry')
ix = sub(ix, 'Advanced Industries: the Chairman’s choice, at most one with 6 or fewer Industrialists, two with 7 or more',
         'Advanced Industries: chosen at Game Setup, one with 6 Industrialists, two with 7 or 8, three with 9 or 10')
ix = sub(ix, ', after receiving its In-Hand card, it records privately with the Chairman whether each of positions 1 to 10 in its Production Line counts as its Source or its face',
         ', on its Device, it records whether each of positions 1 to 10 in its Production Line counts as its Source or its face (it may change the record at its Year Ten Call, and must set it before that Call ends: if its time runs out first, every place not set as a Source is turned face up and counts by its face)')
ix = sub(ix, 'The Chairman scores by that record', 'The app scores by that record')
ix = sub(ix, 'It then holds a Force Majeure it can never trade on. At the In-Hand check it may show the card it was handed or any Force Majeure, which goes into its Warehouse and is never shipped, and it tells the Chairman privately which Warehouse gave it. If that Warehouse never shows Insurance’s old card at its Call, the Force Majeure is withdrawn from Insurance’s Warehouse and leaves the game.',
         'It is done Device to Device: Insurance taps <b>Insurance: offer a swap</b> and shows the swap code; the other taps <b>Scan a swap code</b>; Insurance’s Device shows the Force Majeure, the other’s shows nothing of Insurance’s card; both accept, and each sees its new card as it spins in. Insurance may then use that card like any Force Majeure (ship it, place it, play it), but never swap it again.')
ix = ix.replace('named to the Chairman', 'named on its Device')
ix = sub(ix, 'In its Year Ten Call it names, privately to the Chairman, the Industry', 'In its Year Ten Call it names on its Device, in private, the Industry')
if 'Chairman' in re.sub(r'<[^>]+>', ' ', ix): print('note: The Industries still says Chairman:', re.findall(r'[^.>]*Chairman[^.<]*', ix))
(OUT / 'v_ix.html').write_text(ix)
print('built', sorted(p.name for p in OUT.glob('v_*.html')))
