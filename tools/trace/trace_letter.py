from PIL import Image
import numpy as np, re, io
from collections import deque

a = np.array(Image.open('/downloads/cairo-waw-glyph.png').convert('L'))
ink = a < 128
H, W = ink.shape

DIRS = [(-1,0),(-1,1),(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1)]

def moore(mask):
    ys, xs = np.where(mask)
    start = (ys[0], xs[0])
    cur = start; back = (start[0], start[1]-1)
    contour = [start]
    for _ in range(300000):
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
        cur = found
        contour.append(cur)
        if cur == start and len(contour) > 3: break
    return contour

def rdp(pts, eps=1.2):
    if len(pts) < 3: return pts
    def dist(p, a, b):
        ax, ay = a; bx, by = b; px, py = p
        dx, dy = bx-ax, by-ay
        if dx == 0 and dy == 0: return ((px-ax)**2+(py-ay)**2)**.5
        t = max(0, min(1, ((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)))
        cx, cy = ax+t*dx, ay+t*dy
        return ((px-cx)**2+(py-cy)**2)**.5
    dmax = 0; idx = 0
    for i in range(1, len(pts)-1):
        dd = dist(pts[i], pts[0], pts[-1])
        if dd > dmax: dmax = dd; idx = i
    if dmax > eps:
        return rdp(pts[:idx+1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]

outer = moore(ink)

bg = ~ink
seen = np.zeros_like(bg); dq = deque()
for x in range(W):
    for y in (0, H-1):
        if bg[y, x] and not seen[y, x]: seen[y, x] = True; dq.append((y, x))
for y in range(H):
    for x in (0, W-1):
        if bg[y, x] and not seen[y, x]: seen[y, x] = True; dq.append((y, x))
while dq:
    y, x = dq.popleft()
    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
        ny, nx = y+dy, x+dx
        if 0 <= ny < H and 0 <= nx < W and bg[ny, nx] and not seen[ny, nx]:
            seen[ny, nx] = True; dq.append((ny, nx))
hole = bg & ~seen
holes = []
if hole.any():
    lab = np.zeros_like(hole, dtype=int); cur = 0
    for y in range(H):
        for x in range(W):
            if hole[y, x] and not lab[y, x]:
                cur += 1; q = deque([(y, x)]); lab[y, x] = cur
                while q:
                    cy, cx = q.popleft()
                    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        ny, nx = cy+dy, cx+dx
                        if 0 <= ny < H and 0 <= nx < W and hole[ny, nx] and not lab[ny, nx]:
                            lab[ny, nx] = cur; q.append((ny, nx))
    for k in range(1, cur+1):
        m = lab == k
        if m.sum() > 50: holes.append(moore(m))
print('outer pts', len(outer), 'holes', [len(h) for h in holes])

ys, xs = np.where(ink)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
gw, gh = x1-x0, y1-y0

def to_path(contour, box_cx, box_top, box_h):
    s = box_h/gh; w = gw*s; left = box_cx-w/2
    pts = rdp(contour, 1.2)
    d = 'M ' + ' L '.join('%.1f %.1f' % (left+(x-x0)*s, box_top+(y-y0)*s) for y, x in pts) + ' Z'
    return d, w

d_letter, wl = to_path(outer, 500, 30, 170)
dh = [to_path(h, 500, 30, 170)[0] for h in holes]
d_word, ww = to_path(outer, 636, 1054, 154)
dwh = [to_path(h, 636, 1054, 154)[0] for h in holes]
full_letter = ' '.join([d_letter] + dh)
full_word = ' '.join([d_word] + dwh)
print('letter w', round(wl, 1), 'word w', round(ww, 1), 'nodes', full_letter.count('L'))

hp = '/home/sandbox/mols/coloring/color-waw.html'
h = io.open(hp, encoding='utf-8').read()
def repl(html, region, newd):
    pat = re.compile(r'(<path[^>]*data-region="%s"[^>]*?)d="[^"]*"' % re.escape(region))
    m = pat.search(html); assert m, region
    return html[:m.start()] + m.group(1) + 'd="' + newd + '" fill-rule="evenodd"' + html[m.end():]
h = repl(h, 'letter', full_letter)
h = repl(h, 'word-4', full_word)
io.open(hp, 'w', encoding='utf-8').write(h)
print('patched')
