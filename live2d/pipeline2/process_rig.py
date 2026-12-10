# Python port of LangCore's scripts/process_rig.mjs (AGPL-3.0, Misakago/langcore-live2d-studio)
# adapted for 小克: orange iris, half-body, ChatGPT layer sheets.  Phase 1 of the nb3-live2d-studio workflow:
#   load sheets -> verify alpha / canvas alignment -> split micro-parts -> crop pad 8 -> rig.json -> verify composite
import json, os, sys
import numpy as np
from PIL import Image
import scipy.ndimage as nd

SRC = '/home/claude/l2d/sheets/'
OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/l2d/v3/pack'
W, H = 864, 1152
os.makedirs(OUT + '/parts', exist_ok=True)
for f in os.listdir(OUT + '/parts'):
    os.remove(OUT + '/parts/' + f)
TPL = {p['id']: p for p in json.load(open('/home/claude/l2d/v3/template_rig.json'))['parts']}
report = []

def load(name, required=True):
    p = SRC + name + '.webp'
    if not os.path.exists(p):
        if required: raise SystemExit('missing sheet ' + name)
        return None
    im = Image.open(p).convert('RGBA')
    if im.size != (W, H): im = im.resize((W, H), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    # gate 1: native alpha (exterior must be transparent)
    border = np.concatenate([a[:4, :, 3].ravel(), a[-4:, :, 3].ravel(), a[:, :4, 3].ravel(), a[:, -4:, 3].ravel()])
    if (border > 10).mean() > 0.5: report.append(f'{name}: NO NATIVE ALPHA')
    return a

M = load('front')
mvis = M[..., 3] > 128
lum = lambda a: 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]

def align(a, name, region=None, search=40):
    """gate 3: the sheet must sit on the master canvas. Measure a similarity offset (scale+shift) against the
    master where both are opaque; <=2px is accepted as-is, larger offsets are corrected and reported."""
    if a is None: return a
    sa = a[..., 3] > 200
    if region is not None: sa &= region
    if sa.sum() < 300: return a
    ys, xs = np.where(sa)
    sel = np.random.RandomState(0).choice(len(ys), min(5000, len(ys)), replace=False)
    ys, xs = ys[sel].astype(np.float32), xs[sel].astype(np.float32)
    sv = a[ys.astype(int), xs.astype(int), :3]
    cx, cy = W / 2, H / 2
    def cost(s, dx, dy):
        X = np.round((xs - cx) * s + cx + dx).astype(int); Y = np.round((ys - cy) * s + cy + dy).astype(int)
        ok = (Y >= 0) & (Y < H) & (X >= 0) & (X < W)
        mv = M[Y[ok], X[ok]]; m2 = mv[:, 3] > 200
        if m2.sum() < 0.3 * len(xs): return 1e9
        return np.abs(mv[m2, :3] - sv[ok][m2]).mean()
    best = (cost(1, 0, 0), 1.0, 0, 0)
    for s_ in np.arange(0.88, 1.121, 0.02):
        for dy in range(-search, search + 1, 4):
            for dx in range(-search, search + 1, 4):
                c = cost(s_, dx, dy)
                if c < best[0]: best = (c, s_, dx, dy)
    c0, bs, bx, by = best
    for s_ in np.arange(bs - 0.02, bs + 0.021, 0.005):
        for dy in range(by - 4, by + 5):
            for dx in range(bx - 4, bx + 5):
                c = cost(s_, dx, dy)
                if c < best[0]: best = (c, s_, dx, dy)
    c, bs, bx, by = best
    c_id = cost(1, 0, 0)
    if c > c_id * 0.85:  # not clearly better than identity -> trust the canvas lock
        bs, bx, by, c = 1.0, 0, 0, c_id
    shift = max(abs(bx), abs(by), abs(bs - 1) * 500)
    flag = '  (ok <=2px)' if shift <= 2 else '  (realigned)'
    report.append(f'{name}: scale={bs:.3f} dx={bx} dy={by} err={c:.1f}{flag}')
    if shift > 2:
        im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGBA')
        # forward map p' = (p-c)*s + c + d  -> inverse for PIL
        im = im.transform((W, H), Image.AFFINE, (1 / bs, 0, cx - (cx + bx) / bs, 0, 1 / bs, cy - (cy + by) / bs), Image.BICUBIC)
        a = np.asarray(im).astype(np.float32)
    return a

def match_comp(a, comp_mask, ref, scales, win=110):
    """masked template match of one component of sheet `a` inside `ref` (both RGBA float). returns (cost, s, cx, cy)
    = best scale and the reference position of the component's centroid."""
    ys, xs = np.where(comp_mask & (a[..., 3] > 200))
    if len(ys) < 30: return None
    cy0, cx0 = ys.mean(), xs.mean()
    sel = np.random.RandomState(1).choice(len(ys), min(1500, len(ys)), replace=False)
    ys, xs = ys[sel], xs[sel]; sv = a[ys, xs, :3]
    best = None
    for s_ in scales:
        X0 = (xs - cx0) * s_; Y0 = (ys - cy0) * s_
        for dy in range(-win, win + 1, 3):
            for dx in range(-win, win + 1, 3):
                X = np.round(X0 + cx0 + dx).astype(int); Y = np.round(Y0 + cy0 + dy).astype(int)
                ok = (Y >= 0) & (Y < H) & (X >= 0) & (X < W)
                if ok.mean() < 0.9: continue
                d = np.abs(ref[Y[ok], X[ok], :3] - sv[ok]).sum(1)
                c = np.median(d)  # robust to hair strands crossing the eye
                if best is None or c < best[0]: best = (c, s_, cx0 + dx, cy0 + dy)
    c, s_, bx, by = best
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            X = np.round((xs - cx0) * s_ + bx + dx).astype(int); Y = np.round((ys - cy0) * s_ + by + dy).astype(int)
            ok = (Y >= 0) & (Y < H) & (X >= 0) & (X < W)
            d = np.median(np.abs(ref[Y[ok], X[ok], :3] - sv[ok]).sum(1))
            if d < best[0]: best = (d, s_, bx + dx, by + dy)
    return best, (cx0, cy0)

def similarity_apply(a, s_, tx, ty):
    """p' = p*s + t"""
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGBA')
    im = im.transform((W, H), Image.AFFINE, (1 / s_, 0, -tx / s_, 0, 1 / s_, -ty / s_), Image.BICUBIC)
    return np.asarray(im).astype(np.float32)

def align_landmarks(a, name, ref, comps_sel, scales=np.arange(0.80, 1.21, 0.04)):
    """landmark/centroid alignment (process_rig step 2): template-match chosen components, fit scale+shift."""
    src, dst, ss = [], [], []
    for cm in comps_sel:
        r = match_comp(a, cm, ref, scales)
        if r is None: continue
        (c, s_, bx, by), (cx0, cy0) = r
        src.append((cx0, cy0)); dst.append((bx, by)); ss.append(s_)
    src, dst = np.array(src), np.array(dst)
    if len(src) >= 2:
        sc = np.linalg.norm(dst[0] - dst[-1]) / max(1e-3, np.linalg.norm(src[0] - src[-1]))
    else:
        sc = ss[0]
    t = (dst - src * sc).mean(0)
    report.append(f'{name}: landmark fit scale={sc:.3f} t=({t[0]:.0f},{t[1]:.0f}) from {len(src)} landmarks')
    return similarity_apply(a, sc, t[0], t[1])

def empty(): return np.zeros((H, W, 4), np.float32)
def keep(a, mask):
    b = a.copy(); b[..., 3] *= mask; return b

parts = {}
def emit(pid, a, pivot=None, opacity=None):
    if a is None: return
    if 'MOLE_CUT' in globals():
        if pid.startswith('eye_'):
            a = a.copy(); a[..., 3] *= ~(MOLE_WIDE if pid.endswith('_closed') else MOLE_CUT)
        elif pid.startswith('hair_') or pid == 'ahoge':
            notorange = ~((a[..., 0] > 170) & (a[..., 2] < 150) & ((a[..., 0] - a[..., 2]) > 70))
            a = a.copy(); a[..., 3] *= ~(MOLE_WIDE & notorange & (lum(a) < 120))
    m = a[..., 3] > 8
    if not m.any(): report.append(f'{pid}: EMPTY'); return
    ys, xs = np.where(m); pad = 8
    x0, y0 = max(0, xs.min() - pad), max(0, ys.min() - pad); x1, y1 = min(W, xs.max() + 1 + pad), min(H, ys.max() + 1 + pad)
    Image.fromarray(np.clip(a[y0:y1, x0:x1], 0, 255).astype(np.uint8), 'RGBA').save(f'{OUT}/parts/{pid}.png')
    t = TPL[pid]
    piv = pivot if pivot is not None else ((x0 + x1) / 2 / W, (y0 + y1) / 2 / H)
    parts[pid] = dict(id=pid, name=t['name'], nameZh=t['nameZh'], group=t['group'], zIndex=t['zIndex'], pivot=[piv[0], piv[1]],
                      meshCols=t['meshCols'], meshRows=t['meshRows'], src=f'./characters/xiaoke/parts/{pid}.png',
                      bounds=dict(x=int(x0), y=int(y0), w=int(x1 - x0), h=int(y1 - y0)), visible=True,
                      opacity=t.get('opacity', 1) if opacity is None else opacity)

yy, xx = np.mgrid[0:H, 0:W]
MID = W // 2

# ---------- sheets ----------
SKINM = (M[...,0]>225)&(M[...,1]>190)&(M[...,2]>170)&((M[...,0]-M[...,2])<70)
face_s = align(load('face'), 'face', region=SKINM)
feat0 = load('features')
_fa = feat0[..., 3] > 60; _lab, _n = nd.label(nd.binary_dilation(_fa, iterations=3))
_sz = nd.sum(_fa, _lab, range(1, _n + 1)); _big = np.argsort(_sz)[::-1][:2] + 1
_eyes = sorted([_lab == k for k in _big], key=lambda m: xx[m].mean())
feat = align_landmarks(feat0, 'features', M, _eyes)
expr = load('expr_alt', False)
if expr is not None:
    _ea = expr[..., 3] > 60; _lab, _n = nd.label(nd.binary_dilation(_ea, iterations=3))
    _cs = [(_lab == k) for k in range(1, _n + 1) if (_ea & (_lab == k)).sum() > 15]
    _cs = sorted(_cs, key=lambda m: yy[m].mean())
    _brows = sorted(_cs[:2], key=lambda m: xx[m].mean())  # topmost two = brows (unchanged between sheets)
    expr = align_landmarks(expr, 'expr_alt', feat, _brows)
back = align(load('back_hair'), 'back_hair')
body = align(load('body'), 'body', region=yy > 700)
ears = align(load('ears'), 'ears')
bangs = align(load('bangs2') if os.path.exists(SRC+'bangs2.webp') else load('bangs'), 'bangs')
sides = align(load('sides2') if os.path.exists(SRC+'sides2.webp') else load('sides'), 'sides')
flower = load('flower', False)
flower = align(flower, 'flower') if flower is not None else None

# ---------- landmarks from the features sheet ----------
fa = feat[..., 3] > 60
lab, n = nd.label(nd.binary_dilation(fa, iterations=3))
comps = []
for i in range(1, n + 1):
    c = lab == i; s = int((c & fa).sum())
    if s < 15: continue
    cy, cx = yy[c].mean(), xx[c].mean(); ys_, xs_ = np.where(c)
    comps.append(dict(mask=c & fa, cx=cx, cy=cy, size=s, box=(xs_.min(), ys_.min(), xs_.max(), ys_.max())))
comps.sort(key=lambda c: -c['size'])
eyes = sorted(comps[:2], key=lambda c: c['cx'])  # screen-left = character right (R)
eyeR, eyeL = eyes
eye_y = (eyeR['cy'] + eyeL['cy']) / 2
rest = comps[2:]
brows = [c for c in rest if c['cy'] < eye_y - 15]
lower = [c for c in rest if c['cy'] > eye_y + 15]
mouth = max([c for c in lower if abs(c['cx'] - MID) < 60], key=lambda c: c['cy'], default=None)
nose = [c for c in lower if c is not mouth and abs(c['cx'] - MID) < 30]
mole = [c for c in lower if c is not mouth and abs(c['cx'] - MID) >= 30]
report.append(f"landmarks eyeR=({eyeR['cx']:.0f},{eyeR['cy']:.0f}) eyeL=({eyeL['cx']:.0f},{eyeL['cy']:.0f}) brows={len(brows)} mouth={'y' if mouth else 'n'} nose={len(nose)} mole={len(mole)}")

# master mole (belongs to the face base only; strip it from every eye layer)
MOLE = np.zeros((H, W), bool)
for c in mole:
    win = nd.binary_dilation(c['mask'], iterations=22)
    dk = win & (lum(M) < 110) & (M[..., 3] > 200)
    if dk.any():
        l4, n4 = nd.label(dk); z4 = nd.sum(dk, l4, range(1, n4 + 1)); MOLE |= l4 == (np.argmax(z4) + 1)
    MOLE |= c['mask']
MOLE_CUT = nd.binary_dilation(MOLE, iterations=4)
MOLE_WIDE = nd.binary_dilation(MOLE, iterations=14)
# master mouth line (visible in the master; used for the neutral closed mouth and removed from the face base)
mmask = None
if mouth is not None:
    win = (np.abs(yy - mouth['cy']) < 30) & (np.abs(xx - mouth['cx']) < 60)
    line = win & (M[..., 3] > 200) & (lum(M) < 185) & ((M[..., 0] - M[..., 2]) > 15)
    lab3, n3 = nd.label(nd.binary_dilation(line, iterations=2))
    if n3:
        szs = nd.sum(line, lab3, range(1, n3 + 1)); mmask = (lab3 == (np.argmax(szs) + 1)) & line
        mcy, mcx = yy[mmask].mean(), xx[mmask].mean()
        report.append(f'master mouth at ({mcx:.0f},{mcy:.0f}) vs sheet ({mouth["cx"]:.0f},{mouth["cy"]:.0f})')
# ---------- 7-layer eye split (port of splitCommercialEye, warm-iris thresholds) ----------
def split_eye(png, box):
    x0, y0, x1, y1 = box; x0 -= 4; y0 -= 4; x1 += 4; y1 += 4
    reg = np.zeros((H, W), bool); reg[y0:y1 + 1, x0:x1 + 1] = True
    r, g, b, a = [png[..., i] for i in range(4)]
    L = lum(png); sat = png[..., :3].max(-1) - png[..., :3].min(-1)
    irisPix = reg & (a > 120) & (r - b > 60) & (L > 70) & (sat > 70)
    ys, xs = np.where(irisPix)
    cx, cy = xs.mean(), ys.mean()
    rx = max(14, (np.percentile(xs, 98) - np.percentile(xs, 2)) * 0.52)
    ry = max(15, (np.percentile(ys, 98) - np.percentile(ys, 2)) * 0.54)
    d = np.hypot((xx - cx) / rx, (yy - cy) / ry)
    on = reg & (a >= 15)
    dark = L < 95
    crease = on & (yy <= cy - ry * 0.95) & (L > 62) & (L < 210) & (r >= b - 8) & ~dark
    lash = on & ~crease & ((dark & (d > 1.0)) | ((yy < cy - ry * 0.72) & (L < 150) & (sat < 120)) |
                           ((d > 1.05) & (L < 175)) | ((yy > cy + ry * 0.88) & (L < 170)))
    skinlike = (r - b > 14) & (L > 185) & (d > 1.0)
    hairish = (r > 170) & (b < 150) & ((r - b) > 70) & (d > 1.05)
    lash &= ~hairish; crease &= ~hairish
    interior = on & ~crease & ~lash & ~skinlike & ~hairish
    # sclera synthesized from interior column spans, lid shadow on top 40%
    sc = empty()
    for x in range(x0, x1 + 1):
        col = np.where(interior[y0:y1 + 1, x])[0]
        if not len(col): continue
        t0, t1 = y0 + col.min() - 2, y0 + col.max() + 1
        span = max(1, t1 - t0)
        for y in range(t0, t1 + 1):
            t = (y - t0) / span; sh = max(0, 1 - t / 0.40)
            sc[y, x] = [252 - sh * 30, 248 - sh * 34, 247 - sh * 26, 205 if y == t0 else 215 if y == t1 else 255]
    sc[..., 3] *= nd.binary_closing(sc[..., 3] > 0, iterations=2) | (sc[..., 3] > 0)
    # keep the sclera inside the drawn eye opening (no white fringe past the liner); use the drawn colour where visible
    inside = nd.binary_fill_holes(nd.binary_closing(interior, iterations=2))
    sc[..., 3] *= nd.gaussian_filter(inside.astype(np.float32), 0.5)
    vis = interior & (d > 1.08)
    sc[vis, :3] = png[vis, :3]
    inIris = interior & (d <= 1.04 * 1.05)
    fade = np.where(d < 0.92, 1, np.clip((1.04 - d) / 0.12, 0, 1))
    hl_main = inIris & (d < 0.86) & (L > 224) & (sat < 55) & (yy < cy + ry * 0.45)
    hl_sub = inIris & ~hl_main & (d < 0.85) & (yy >= cy + ry * 0.22) & (L > 205) & (sat < 90)
    iris = keep(png, inIris * fade)
    # fill highlight holes in iris with local iris colour so the iris layer is solid under moving highlights
    hole = hl_main | hl_sub
    if hole.any():
        known = inIris & ~nd.binary_dilation(hole, iterations=1)
        idx = nd.distance_transform_edt(~known, return_distances=False, return_indices=True)
        iris[hole, :3] = png[idx[0], idx[1], :3][hole]
    # extend iris upward under the upper lid (hidden part) so gaze-down never shows a cut iris
    up = (d <= 1.0) & (yy < cy) & ~inIris & reg
    if up.any():
        known = inIris & (d < 0.95)
        idx = nd.distance_transform_edt(~known, return_distances=False, return_indices=True)
        iris[up, :3] = png[idx[0], idx[1], :3][up] * 0.85; iris[up, 3] = 255
    out = dict(sclera=sc, iris=iris, highlight_main=keep(png, hl_main * fade), highlight_sub=keep(png, hl_sub * fade * 0.82),
               lashes_upper=keep(png, lash & (yy < cy + ry * 0.65)), lashes_lower=keep(png, lash & (yy >= cy + ry * 0.65)),
               crease=keep(png, crease))
    return out, (cx, cy)

eye_c = {}
hairM = (M[..., 0] > 170) & (M[..., 2] < 150) & ((M[..., 0] - M[..., 2]) > 70)
def eye_source(c):
    em = nd.binary_dilation(c['mask'], iterations=2)
    em = nd.binary_fill_holes(nd.binary_closing(em, iterations=3))
    # iris ellipse from the sheet so orange iris pixels are not mistaken for hair
    r, g, b, a = [feat[..., i] for i in range(4)]
    ip = c['mask'] & (a > 120) & (r - b > 60) & (lum(feat) > 70)
    iy, ix = np.where(ip); icx, icy = ix.mean(), iy.mean()
    irx = (np.percentile(ix, 98) - np.percentile(ix, 2)) * 0.55; iry = (np.percentile(iy, 98) - np.percentile(iy, 2)) * 0.6
    inIr = np.hypot((xx - icx) / max(irx, 1), (yy - icy) / max(iry, 1)) < 1.0
    src = M.copy()
    strand = em & hairM & ~inIr & (feat[..., 3] > 40)
    src[strand] = feat[strand]
    src[..., 3] = M[..., 3] * nd.gaussian_filter(em.astype(np.float32), 0.6)
    return src
for side, c in (('R', eyeR), ('L', eyeL)):
    ps, ctr = split_eye(eye_source(c), c['box']); eye_c[side] = ctr
    pv = (ctr[0] / W, ctr[1] / H)
    for k in ('sclera', 'iris', 'highlight_sub', 'highlight_main', 'lashes_lower', 'lashes_upper', 'crease'):
        emit(f'eye_{side}_{k}', ps[k], pv)

# ---------- closed eyes + open mouth (expr_alt sheet) ----------
if expr is not None:
    ea = expr[..., 3] > 60
    for side in ('R', 'L'):
        cx, cy = eye_c[side]
        m = ea & (np.abs(yy - cy) < 40) & (np.abs(xx - cx) < 75)
        emit(f'eye_{side}_closed', keep(expr, m), (cx / W, cy / H), opacity=1)
    if mouth is not None:
        mx0, my0, mx1, my1 = mouth['box']
        mreg = ea & (yy > my0 - 25) & (yy < my1 + 45) & (np.abs(xx - mouth['cx']) < 60)
        L = lum(expr); r, g, b = expr[..., 0], expr[..., 1], expr[..., 2]
        outline = mreg & ((L < 112))
        teeth = mreg & ~outline & (L > 205) & (r - b < 36)
        tongue = mreg & ~outline & ~teeth & (r > 172) & (g > 92) & (yy > mouth['cy'])
        cav = empty(); cav[mreg] = expr[mreg]
        cav[teeth | tongue, :3] = [148, 56, 72]
        cav[outline, :3] = [135, 52, 66]; cav[..., 3] = mreg * expr[..., 3]
        mpv = (mouth['cx'] / W, mouth['cy'] / H)
        emit('mouth_cavity', cav, mpv); emit('mouth_tongue', keep(expr, tongue), mpv)
        emit('mouth_teeth', keep(expr, teeth), mpv); emit('mouth_lip_open', keep(expr, outline), mpv)

if mouth is not None:
    # neutral closed mouth: the master's own line (visible), keyed against the surrounding skin
    my = int(mcy) if mmask is not None else int(mouth['cy']); mx_ = mcx if mmask is not None else mouth['cx']
    box = nd.binary_dilation(mmask, iterations=4) if mmask is not None else ((yy > my - 28) & (yy < my + 22) & (np.abs(xx - mx_) < 55))
    ring = box & ~nd.binary_erosion(box, iterations=4)
    skin = np.median(M[ring, :3], 0)
    dd = np.sqrt(((M[..., :3] - skin) ** 2).sum(-1))
    ring = nd.binary_dilation(box, iterations=3) & ~box
    skin = np.median(M[ring, :3], 0); dd = np.sqrt(((M[..., :3] - skin) ** 2).sum(-1))
    al = np.clip((dd - 18) / 30, 0, 1) * box * (M[..., 3] / 255)
    mc = M.copy(); mc[..., 3] = al * 255
    emit('mouth_closed', mc, (mouth['cx'] / W, mouth['cy'] / H))
for c in brows:
    side = 'R' if c['cx'] < MID else 'L'
    emit(f'brow_{side}', keep(feat, nd.binary_dilation(c['mask'], iterations=1)), (c['cx'] / W, c['cy'] / H))
nose_m = np.zeros((H, W), bool)
for c in nose: nose_m |= c['mask']
nmask = None
if nose_m.any():
    nb = nd.binary_dilation(nose_m, iterations=8)
    ring = nd.binary_dilation(nb, iterations=3) & ~nb
    skin = np.median(M[ring, :3], 0); dd = np.sqrt(((M[..., :3] - skin) ** 2).sum(-1))
    al = np.clip((dd - 14) / 26, 0, 1) * nb * (M[..., 3] / 255)
    nmask = al > 0.25
    nm = M.copy(); nm[..., 3] = al * 255
    emit('nose', nm)

# ---------- face base (+ mole baked in, like the reference) ----------
face = face_s.copy()
# lower face silhouette must match the master (it is fully visible there): take the master's skin region below the
# eye line (flood-filled from the nose), keep the sheet's clean colours for the feature spots (mouth/nose/mole/eyes).
mr, mg, mb = M[..., 0], M[..., 1], M[..., 2]
skinish = (M[..., 3] > 200) & (mr > 200) & (mg > 160) & (mb > 140) & ((mr - mb) < 80) & ~((mr - mb) > 70)
seed_y = int(nose[0]['cy']) if nose else int(eye_y + 60)
labm, _ = nd.label(skinish & (yy > eye_y - 5))
k = labm[seed_y, MID] or labm[seed_y + 6, MID]
if k:
    fr = nd.binary_fill_holes(labm == k)
    fr = nd.binary_dilation(fr, iterations=3) & (M[..., 3] > 200) & (yy > eye_y + 8)  # include the jaw lineart
    feat_spots = nd.binary_dilation(feat[..., 3] > 30, iterations=4)
    if mmask is not None: feat_spots |= nd.binary_dilation(mmask, iterations=5)
    if nmask is not None: feat_spots |= nd.binary_dilation(nmask, iterations=4)
    sel = fr & ~feat_spots
    # colour from master where clean, from the (colour-matched) sheet under features
    d = M[sel, :3].mean(0) - face_s[sel & (face_s[..., 3] > 200), :3].mean(0) if (sel & (face_s[..., 3] > 200)).any() else 0
    fs = face_s.copy(); fs[..., :3] = np.clip(fs[..., :3] + d, 0, 255)
    low = (yy > eye_y + 8)
    face = np.where(low[..., None] & ~fr[..., None], 0, fs)  # drop sheet jaw outside the master jaw
    face[sel] = M[sel]
    under = fr & feat_spots
    known = sel
    idx = nd.distance_transform_edt(~known, return_distances=False, return_indices=True)
    face[under, :3] = M[idx[0], idx[1], :3][under]; face[under, 3] = 255
    for c in mole:
        win = nd.binary_dilation(c['mask'], iterations=22)
        dark = win & (lum(M) < 110) & (M[..., 3] > 200) & ((M[..., 0] - M[..., 2]) < 60)
        if dark.any():
            lab2, n2 = nd.label(dark); szs = nd.sum(dark, lab2, range(1, n2 + 1)); mm = lab2 == (np.argmax(szs) + 1)
            mm = nd.binary_dilation(mm, iterations=2); face[mm] = M[mm]
    report.append('face_base: lower-face silhouette locked to master')
chin = yy[face[..., 3] > 128].max()
headPivot = (0.5, (chin - 10) / H)
emit('face_base', face, headPivot)
emit('ear_R', keep(ears, xx < MID), (eyeR['cx'] / W - 0.06, eye_y / H))
emit('ear_L', keep(ears, xx >= MID), (eyeL['cx'] / W + 0.06, eye_y / H))

# ---------- body + neck shadow ----------
emit('body_inner', body, (0.5, (chin + 40) / H))
ns = empty(); ncx, ncy = MID, chin + 12
d = np.hypot((xx - ncx) / 46, (yy - ncy) / 22)
okb = (body[..., 3] > 120) & (d < 1)
ns[okb] = [140, 92, 100, 0]; ns[..., 3] = okb * np.power(np.clip(1 - d, 0, 1), 1.55) * 118
emit('neck_shadow', ns, (0.5, ncy / H))

# ---------- hair ----------
# the master is the ground truth for the front view: a front hair layer may not cover what the master shows as face
mr_, mg_, mb_ = M[..., 0], M[..., 1], M[..., 2]
hairc = (mr_ > 170) & (mb_ < 150) & ((mr_ - mb_) > 70)
nonhair = (M[..., 3] > 200) & ~hairc & (mr_ > 215) & (mg_ > 170) & (mb_ > 150) & ((mr_ - mb_) > 12) & ((mr_ - mb_) < 70) & (yy > eye_y + 22) & (yy < 720) & (xx > 240) & (xx < 630)
nonhair = nd.binary_opening(nonhair, iterations=1)
cutm = 1 - nd.gaussian_filter(nonhair.astype(np.float32), 0.8)
bangs = bangs.copy(); bangs[..., 3] *= cutm
sides = sides.copy(); sides[..., 3] *= cutm
emit('back_hair', back, (0.5, 0.12))
top_hair = yy[bangs[..., 3] > 128].min()
# ahoge: the thin strand sticking above the crown (topmost ~10% of the bangs sheet)
ah_reg = (yy < top_hair + 0.09 * H)
crown = bangs[..., 3] > 128
rows = crown.sum(1)
cut = top_hair
for y in range(top_hair, top_hair + int(0.12 * H)):
    if rows[y] > 70: cut = y; break
ah = keep(bangs, (yy < cut + 6) * np.clip(1 - (yy - (cut - 4)) / 10, 0, 1))
emit('ahoge', ah, (0.5, cut / H))
bg = keep(bangs, 1 - (yy < cut + 6) * np.clip(1 - (yy - (cut - 4)) / 10, 0, 1))
emit('hair_bangs', bg, (0.5, (top_hair + 40) / H))
emit('hair_side_R', keep(sides, xx < MID), (0.40, (top_hair + 120) / H))
emit('hair_side_L', keep(sides, xx >= MID), (0.60, (top_hair + 120) / H))
if flower is not None:
    fm = flower[..., 3] > 8
    fy, fx = yy[fm].mean(), xx[fm].mean()
    TPL['bow_head_L'] = dict(name='Flower & Ribbon', nameZh='雏菊与蝴蝶结', group='accessory', zIndex=47, meshCols=8, meshRows=10)
    emit('bow_head_L', flower, (fx / W, fy / H))

# ---------- manifest ----------
mc = parts.get('mouth_closed', {}).get('pivot', [0.5, (eye_y + 120) / H])
rig = dict(modelName='小克 Xiaoke · NB3-workflow v3 (ChatGPT layers)', version='3.0.0-xiaoke', canvasWidth=W, canvasHeight=H,
           headPivot=list(headPivot), neckPivot=[0.5, (chin + 40) / H],
           eyeLCenter=[eye_c['L'][0] / W, eye_c['L'][1] / H], eyeRCenter=[eye_c['R'][0] / W, eye_c['R'][1] / H],
           mouthCenter=mc, parts=sorted(parts.values(), key=lambda p: p['zIndex']))
json.dump(rig, open(OUT + '/rig.json', 'w'), ensure_ascii=False, indent=1)

# ---------- verify composite: neutral | master ----------
comp = Image.new('RGBA', (W * 2, H), (236, 240, 246, 255))
skip = ('eye_R_closed', 'eye_L_closed', 'mouth_cavity', 'mouth_tongue', 'mouth_teeth', 'mouth_lip_open', 'starry', 'neck_shadow')
P = {p['id']: p for p in rig['parts']}
for p in rig['parts']:
    if any(s in p['id'] for s in skip): continue
    im = Image.open(OUT + '/parts/' + p['id'] + '.png')
    if '_iris' in p['id'] or '_highlight' in p['id']:
        S = P[p['id'][:6] + 'sclera']; sc = Image.open(OUT + '/parts/' + S['id'] + '.png')
        mask = Image.new('L', (W, H), 0); mask.paste(sc.split()[3], (S['bounds']['x'], S['bounds']['y']))
        layer = Image.new('RGBA', (W, H), (0, 0, 0, 0)); layer.paste(im, (p['bounds']['x'], p['bounds']['y']))
        arr = np.asarray(layer).copy(); arr[..., 3] = np.minimum(arr[..., 3], np.asarray(mask)); comp.alpha_composite(Image.fromarray(arr)); continue
    comp.alpha_composite(im, (p['bounds']['x'], p['bounds']['y']))
mm = Image.fromarray(M.astype(np.uint8), 'RGBA'); comp.alpha_composite(mm, (W, 0))
comp.save(OUT + '/verify.png')
print('\n'.join(report)); print('parts', len(parts))
