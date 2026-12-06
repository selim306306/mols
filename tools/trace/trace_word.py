from PIL import Image
import numpy as np, re, io, sys
from collections import deque

SRC = sys.argv[1] if len(sys.argv) > 1 else '/downloads/word-glyph.png'
HTML = '/home/sandbox/mols/coloring/color-waw.html'
# target local box of the word group in the SVG (measured from the existing paths)
TX0, TY0, TX1, TY1 = 331.0, 990.0, 678.0, 1210.0

a = np.array(Image.open(SRC).convert('L'))
ink = a < 128
H, W = ink.shape
DIRS = [(-1,0),(-1,1),(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1)]

def moore(mask):
    ys, xs = np.where(mask)
    start = (ys[0], xs[0]); cur = start; back = (start[0], start[1]-1); contour = [start]
    for _ in range(400000):
        dy = back[0]-cur[0]; dx = back[1]-cur[1]
        try: di = DIRS.index((dy, dx))
        except ValueError: di = 6
        found = None
        for k in range(1, 9):
            d = DIRS[(di+k) % 8]
            ny, nx = cur[0]+d[0], cur[1]+d[1]
            if 0 <= ny < mask.shape[0] and 0 <= nx < mask.shape[1] and mask[ny, nx]:
                found = (ny, nx); back = cur; break
        if not found: break
        cur = found; contour.append(cur)
        if cur == start and len(contour) > 3: break
    return contour

def rdp(pts, eps=1.1):
    if len(pts) < 3: return pts
    def dist(p, a_, b_):
        ax, ay = a_; bx, by = b_; px, py = p
        dx, dy = bx-ax, by-ay
        if dx == 0 and dy == 0: return ((px-ax)**2+(py-ay)**2)**.5
        t = max(0, min(1, ((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)))
        return ((px-(ax+t*dx))**2+(py-(ay+t*dy))**2)**.5
    dmax = 0; idx = 0
    for i in range(1, len(pts)-1):
        dd = dist(pts[i], pts[0], pts[-1])
        if dd > dmax: dmax = dd; idx = i
    if dmax > eps:
        return rdp(pts[:idx+1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]

# connected components of ink
lab = np.zeros((H, W), int); n = 0
for y in range(H):
    for x in range(W):
        if ink[y, x] and not lab[y, x]:
            n += 1; q = deque([(y, x)]); lab[y, x] = n
            while q:
                cy, cx = q.popleft()
                for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
                    ny, nx = cy+dy, cx+dx
                    if 0 <= ny < H and 0 <= nx < W and ink[ny, nx] and not lab[ny, nx]:
                        lab[ny, nx] = n; q.append((ny, nx))
comps = []
for k in range(1, n+1):
    m = lab == k
    if m.sum() < 60: continue
    ys, xs = np.where(m)
    # holes inside this component
    sub = m
    bg = ~sub
    seen = np.zeros_like(bg); dq = deque()
    hh, ww = sub.shape
    for x in range(ww):
        for y in (0, hh-1):
            if bg[y, x] and not seen[y, x]: seen[y, x] = True; dq.append((y, x))
    for y in range(hh):
        for x in (0, ww-1):
            if bg[y, x] and not seen[y, x]: seen[y, x] = True; dq.append((y, x))
    while dq:
        y, x = dq.popleft()
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
            ny, nx = y+dy, x+dx
            if 0 <= ny < hh and 0 <= nx < ww and bg[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True; dq.append((ny, nx))
    hole = bg & ~seen
    holes = []
    if hole.sum() > 40:
        holes.append(moore(hole))
    comps.append({'mask': m, 'area': int(m.sum()), 'cx': float(xs.mean()), 'cy': float(ys.mean()),
                  'outer': moore(m), 'holes': holes})
comps.sort(key=lambda c: -c['area'])
print('components:', [(c['area'], round(c['cx'])) for c in comps])
big = [c for c in comps if c['area'] > comps[0]['area'] * 0.10]
small = [c for c in comps if c['area'] <= comps[0]['area'] * 0.10]
big.sort(key=lambda c: -c['cx'])          # right to left
print('letters (right to left):', len(big), 'small parts:', len(small))

# overall bbox of all ink
ys, xs = np.where(ink)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
gw, gh = x1-x0, y1-y0
s = min((TX1-TX0)/gw, (TY1-TY0)/gh)
offx = TX0 + ((TX1-TX0) - gw*s)/2
offy = TY0 + ((TY1-TY0) - gh*s)/2

def path_of(contours):
    parts = []
    for c in contours:
        pts = rdp(c, 1.1)
        parts.append('M ' + ' L '.join('%.1f %.1f' % (offx+(x-x0)*s, offy+(y-y0)*s) for y, x in pts) + ' Z')
    return ' '.join(parts)

letters = []
for c in big:
    letters.append(path_of([c['outer']] + c['holes']))
# attach dots to the nearest letter
for c in small:
    best = min(range(len(big)), key=lambda i: abs(big[i]['cx'] - c['cx']))
    letters[best] = letters[best] + ' ' + path_of([c['outer']] + c['holes'])

REGIONS = ['word-4', 'word-3', 'word-2', 'word-1']   # rightmost .. leftmost
h = io.open(HTML, encoding='utf-8').read()
for reg, d in zip(REGIONS, letters):
    pat = re.compile(r'(<path[^>]*data-region="%s"[^>]*?)d="[^"]*"' % re.escape(reg))
    m = pat.search(h)
    assert m, reg
    h = h[:m.start()] + m.group(1) + 'd="' + d + '" fill-rule="evenodd"' + h[m.end():]
io.open(HTML, 'w', encoding='utf-8').write(h)
print('patched', len(letters), 'letters into', REGIONS[:len(letters)])
