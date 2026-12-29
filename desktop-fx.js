/* desktop-fx.js — desktop-only motion for the PUC 2 Portal home page.
   Loaded ONLY through a guarded dynamic import when this media query matches:
     (min-width: 1024px) and (hover: hover) and (pointer: fine)
   Phones and tablets never request this file.

   Modes (new key "pucFx"): "full" (default) or "lite".
   Reduced motion (system setting or the site's own "Reduce motion") always wins: no loops, no intro.
   Nothing here touches the labs: the Physics transition ends by clicking the original
   Physics button, so the existing openLab('physics') runs exactly as before. */

const KEY = 'pucFx';            // effects preference (new key; nothing else is overwritten)
const INTRO_KEY = 'pucFxIntro'; // set once the opening sequence has been seen or skipped
const html = document.documentElement;
const sysRM = matchMedia('(prefers-reduced-motion: reduce)');

let running = false;
let cleanups = [];
let loopId = 0;
const animators = new Set();
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const on = (t, ev, fn, opt) => { t.addEventListener(ev, fn, opt); cleanups.push(() => t.removeEventListener(ev, fn, opt)); };
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

export function mode() { return store.get(KEY) === 'lite' ? 'lite' : 'full'; }
function still() { return sysRM.matches || html.classList.contains('rm'); }
function level() { return still() ? 'still' : mode(); }   // 'full' | 'lite' | 'still'
const DPR = () => Math.min(1.5, window.devicePixelRatio || 1);

/* ---------- one shared animation loop: only visible things, only when the tab is visible ---------- */
function tick(t) {
  loopId = 0;
  if (!running || document.hidden || html.classList.contains('inlab')) { loopId = 0; return; }
  let any = false;
  for (const a of animators) { if (a.visible && a.live) { a.draw(t); any = true; } }
  if (any) loopId = requestAnimationFrame(tick);
}
function kick() { if (!loopId && running && !document.hidden && !html.classList.contains('inlab')) loopId = requestAnimationFrame(tick); }
window.addEventListener('puc-lab-closed', () => kick());
function addAnimator(a) {
  animators.add(a);
  const io = new IntersectionObserver(es => { es.forEach(e => { a.visible = e.isIntersecting; }); if (a.visible) kick(); }, { rootMargin: '80px' });
  io.observe(a.watch || a.el);
  cleanups.push(() => { io.disconnect(); animators.delete(a); });
  return a;
}
function fitCanvas(cv) {
  const r = cv.getBoundingClientRect(), d = DPR();
  const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  return { w, h, d };
}

/* ---------- subject environments (drawn behind each world's own illustration) ---------- */
const WORLD = {
  // Physics: two coherent sources, interference fringes, a sweeping ray
  phy(g, w, h, t, d, hot) {
    g.clearRect(0, 0, w, h);
    const s1 = { x: w * .18, y: h * .38 }, s2 = { x: w * .18, y: h * .62 }, k = 22 * d, sp = (hot ? .09 : .045) * t;
    g.lineWidth = 1 * d;
    for (const s of [s1, s2]) for (let i = 0; i < 16; i++) {
      const r = ((i * k + sp) % (16 * k));
      g.strokeStyle = `rgba(56,214,192,${(0.22 * (1 - r / (16 * k))).toFixed(3)})`;
      g.beginPath(); g.arc(s.x, s.y, r, -1.1, 1.1); g.stroke();
    }
    const a = Math.sin(t / 2200) * .18;
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,178,63,0)'); gr.addColorStop(.5, 'rgba(255,178,63,.28)'); gr.addColorStop(1, 'rgba(255,178,63,0)');
    g.strokeStyle = gr; g.lineWidth = 1.4 * d; g.beginPath(); g.moveTo(0, h * .5); g.lineTo(w, h * .5 + Math.tan(a) * w); g.stroke();
  },
  // Chemistry: rising bubbles and a slowly turning molecule
  chem(g, w, h, t, d, hot, st) {
    g.clearRect(0, 0, w, h);
    if (!st.b) st.b = Array.from({ length: 22 }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.8, v: .3 + Math.random() * .7 }));
    for (const b of st.b) {
      b.y -= b.v * (hot ? .0032 : .0016); if (b.y < -.05) { b.y = 1.05; b.x = Math.random(); }
      g.strokeStyle = 'rgba(255,122,198,.35)'; g.lineWidth = 1 * d; g.beginPath(); g.arc(b.x * w, b.y * h, b.r * 2 * d, 0, 6.283); g.stroke();
    }
    const cx = w * .82, cy = h * .32, R = 18 * d, a = t / (hot ? 1400 : 2600);
    const at = [0, 2.094, 4.189].map(o => ({ x: cx + Math.cos(a + o) * R, y: cy + Math.sin(a + o) * R * .55 }));
    g.strokeStyle = 'rgba(255,122,198,.45)'; g.lineWidth = 1.2 * d; g.beginPath(); at.forEach((p, i) => { g.moveTo(cx, cy); g.lineTo(p.x, p.y); }); g.stroke();
    g.fillStyle = 'rgba(255,178,63,.8)'; g.beginPath(); g.arc(cx, cy, 3.4 * d, 0, 6.283); g.fill();
    g.fillStyle = 'rgba(255,122,198,.75)'; at.forEach(p => { g.beginPath(); g.arc(p.x, p.y, 2.4 * d, 0, 6.283); g.fill(); });
  },
  // Computer Science: circuit traces with data packets
  cs(g, w, h, t, d, hot, st) {
    g.clearRect(0, 0, w, h);
    if (!st.p) { st.p = []; for (let i = 0; i < 7; i++) { const y = (0.12 + i * 0.13) * h, pts = [[0, y]]; let x = 0; while (x < w) { x += (30 + Math.random() * 60) * d; pts.push([x, pts[pts.length - 1][1]]); if (Math.random() < .5) pts.push([x, pts[pts.length - 1][1] + (Math.random() < .5 ? -1 : 1) * 12 * d]); } st.p.push(pts); } }
    g.lineWidth = 1 * d; g.strokeStyle = 'rgba(154,167,255,.16)';
    for (const pts of st.p) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
    const sp = hot ? .00028 : .00012;
    st.p.forEach((pts, i) => {
      const f = ((t * sp + i * .37) % 1), n = pts.length - 1, k = Math.min(n - 1, Math.floor(f * n)), u = f * n - k;
      const [x1, y1] = pts[k], [x2, y2] = pts[k + 1] || pts[k];
      g.fillStyle = 'rgba(255,178,63,.85)'; g.fillRect(x1 + (x2 - x1) * u - 2 * d, y1 + (y2 - y1) * u - 2 * d, 4 * d, 4 * d);
    });
  },
  // Biology: a turning double helix
  bio(g, w, h, t, d, hot) {
    g.clearRect(0, 0, w, h);
    const cx = w * .5, A = w * .16, ph = t / (hot ? 700 : 1500);
    for (let y = -10; y < h + 10; y += 9 * d) {
      const a = y / (26 * d) + ph, x1 = cx + Math.sin(a) * A, x2 = cx + Math.sin(a + Math.PI) * A, z = (Math.cos(a) + 1) / 2;
      g.strokeStyle = `rgba(180,232,92,${(.08 + .14 * z).toFixed(3)})`; g.lineWidth = 1 * d; g.beginPath(); g.moveTo(x1, y); g.lineTo(x2, y); g.stroke();
      g.fillStyle = `rgba(180,232,92,${(.25 + .5 * z).toFixed(3)})`; g.beginPath(); g.arc(x1, y, 1.8 * d, 0, 6.283); g.fill();
      g.fillStyle = `rgba(255,178,63,${(.2 + .45 * (1 - z)).toFixed(3)})`; g.beginPath(); g.arc(x2, y, 1.8 * d, 0, 6.283); g.fill();
    }
  }
};

function setupWorlds(lv) {
  $$('section.labs .sub').forEach(btn => {
    const kind = ['phy', 'chem', 'cs', 'bio'].find(k => btn.classList.contains(k)); if (!kind) return;
    const stage = $('.stage', btn); if (!stage) return;
    const cv = document.createElement('canvas'); cv.className = 'fxw'; cv.setAttribute('aria-hidden', 'true');
    stage.prepend(cv); cleanups.push(() => cv.remove());
    const g = cv.getContext('2d'), st = {};
    const a = { el: cv, watch: btn, visible: false, live: lv === 'full', hot: false,
      draw(t) { const { w, h, d } = fitCanvas(cv); WORLD[kind](g, w, h, t, d, a.hot, st); } };
    addAnimator(a);
    // Lite / still: one calm frame, no loop
    requestAnimationFrame(() => { a.draw(4000); });
    on(btn, 'pointerenter', () => { a.hot = true; });
    on(btn, 'pointerleave', () => { a.hot = false; });
  });
}

/* ---------- ambient field behind the stage ---------- */
function setupAmbient() {
  const host = $('section.labs'); if (!host) return;
  const cv = document.createElement('canvas'); cv.className = 'fx-ambient'; cv.setAttribute('aria-hidden', 'true');
  host.prepend(cv); cleanups.push(() => cv.remove());
  const g = cv.getContext('2d');
  const P = Array.from({ length: 70 }, () => ({ a: Math.random() * 6.283, r: .15 + Math.random() * .85, s: (Math.random() < .5 ? -1 : 1) * (.00002 + Math.random() * .00005), z: Math.random() }));
  addAnimator({ el: cv, visible: false, live: true, draw(t) {
    const { w, h, d } = fitCanvas(cv); g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, light = html.classList.contains('lm');
    for (const p of P) { const a = p.a + t * p.s, x = cx + Math.cos(a) * p.r * w * .5, y = cy + Math.sin(a) * p.r * h * .48;
      g.fillStyle = light ? `rgba(11,22,52,${(.08 + p.z * .12).toFixed(3)})` : `rgba(200,215,255,${(.10 + p.z * .30).toFixed(3)})`;
      g.fillRect(x, y, (1 + p.z) * d, (1 + p.z) * d); }
  } });
}

/* ---------- pointer: cursor light, depth, magnetic buttons ---------- */
function setupPointer(lv) {
  const stage = $('section.labs'); if (!stage) return;
  const wraps = $$('section.labs > .subw');
  let raf = 0, ev = null;
  const apply = () => {
    raf = 0; if (!ev) return;
    const t = ev.target.closest && ev.target.closest('.sub');
    if (t) { const r = t.getBoundingClientRect(); t.style.setProperty('--lx', (ev.clientX - r.left) + 'px'); t.style.setProperty('--ly', (ev.clientY - r.top) + 'px'); }
    if (lv === 'full') {
      const r = stage.getBoundingClientRect(), nx = (ev.clientX - r.left) / r.width - .5, ny = (ev.clientY - r.top) / r.height - .5;
      wraps.forEach((w, i) => { const k = 5 + i % 2 * 3; w.style.transform = `translate3d(${(-nx * k).toFixed(1)}px,${(-ny * k).toFixed(1)}px,0)`; });
      const core = $('.core .nucleus'); if (core) core.style.transform = `translate(calc(-50% + ${(nx * 10).toFixed(1)}px),calc(-50% + ${(ny * 10).toFixed(1)}px))`;
    }
  };
  on(stage, 'pointermove', e => { ev = e; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
  on(stage, 'pointerleave', () => { wraps.forEach(w => { w.style.transform = ''; }); const c = $('.core .nucleus'); if (c) c.style.transform = ''; });
  wraps.forEach(w => w.classList.add('pl'));
  cleanups.push(() => { cancelAnimationFrame(raf); wraps.forEach(w => { w.classList.remove('pl'); w.style.transform = ''; }); const c = $('.core .nucleus'); if (c) c.style.transform = ''; $$('section.labs .sub').forEach(s => { s.style.removeProperty('--lx'); s.style.removeProperty('--ly'); }); });

  if (lv !== 'full') return;
  // magnetic: the main buttons lean toward the pointer (max 6 px)
  $$('#viewHome .ecban, #viewHome .sub .go').forEach(b => {
    const move = e => { const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      b.style.transform = `translate(${Math.max(-6, Math.min(6, dx * .12)).toFixed(1)}px,${Math.max(-6, Math.min(6, dy * .2)).toFixed(1)}px)`; };
    const out = () => { b.style.transform = ''; };
    on(b, 'pointermove', move, { passive: true }); on(b, 'pointerleave', out);
    cleanups.push(out);
  });
}

/* ---------- counting numbers (keeps the final text exactly as written) ---------- */
function setupCounts() {
  const els = $$('section.labs .sub .meta');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, orig = el.textContent, nums = orig.match(/\d+/g); if (!nums) return;
    const t0 = performance.now(), dur = 700;
    const step = t => { const f = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - f, 3); let i = 0;
      el.textContent = orig.replace(/\d+/g, n => String(Math.round(+n * k)));
      if (f < 1 && running) requestAnimationFrame(step); else el.textContent = orig; };
    requestAnimationFrame(step);
    cleanups.push(() => { el.textContent = orig; });
  }), { threshold: .6 });
  els.forEach(e => io.observe(e)); cleanups.push(() => io.disconnect());
}

/* ---------- keyboard: 1–4 jump to a lab ---------- */
function setupKeys() {
  const head = $('.ch-head'); if (head && !$('.kbhint', head)) {
    const p = document.createElement('p'); p.className = 'kbhint'; p.innerHTML = 'Press <kbd>1</kbd> to <kbd>4</kbd> to jump to a lab, then <kbd>Enter</kbd>.';
    (head.querySelector('h2') || head).insertAdjacentElement('afterend', p); cleanups.push(() => p.remove());
  }
  on(document, 'keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-4]$/.test(e.key)) return;
    if (e.target.closest('input,textarea,select,[contenteditable],dialog,[role=dialog]')) return;
    const home = $('#viewHome'); if (!home || home.hidden) return;
    if ($('.menu:not([hidden]), .sheet:not([hidden]), #cmdk:not([hidden])')) return;
    const b = $$('section.labs .sub')[+e.key - 1]; if (b) { e.preventDefault(); b.focus(); b.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); }
  });
}

/* ---------- opening sequence (first visit): a short "PUC OS" boot, then the windows appear ---------- */
function intro() {
  const home = $('#viewHome');
  if (!home || home.hidden || store.get(INTRO_KEY)) return;
  if (html.dataset.theme === 'notion') return;   // the calm theme has no start-up screen
  store.set(INTRO_KEY, '1');   // remembered even if the tab closes mid-way
  const ov = document.createElement('div'); ov.className = 'fx-boot'; ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = '<div class="fb-win"><div class="fb-tb"><span>PUC OS</span></div><div class="fb-body">' +
    '<svg class="fb-atom" viewBox="-50 -50 100 100" shape-rendering="crispEdges"><g fill="none" stroke="currentColor" stroke-width="4"><ellipse rx="40" ry="14"/><ellipse rx="40" ry="14" transform="rotate(60)"/><ellipse rx="40" ry="14" transform="rotate(120)"/></g><rect x="-8" y="-8" width="16" height="16" fill="#FFB830"/></svg>' +
    '<b>PUC 2 Portal</b><span class="fb-msg">Starting up…</span><div class="fb-bar"><i></i></div></div></div>';
  document.body.appendChild(ov);
  const skip = document.createElement('button'); skip.type = 'button'; skip.className = 'btn fx-skip'; skip.textContent = 'Skip intro';
  document.body.appendChild(skip);
  html.classList.add('fx-emerge');
  const msgs = ['Starting up…', 'Loading Physics, Chemistry, CS, Biology…', 'Ready'];
  const msg = ov.querySelector('.fb-msg'), bar = ov.querySelector('.fb-bar i');
  let done = false; const timers = [];
  const finish = () => { if (done) return; done = true; timers.forEach(clearTimeout); html.classList.remove('fx-emerge');
    const a = ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards', easing: 'steps(4)' }); a.onfinish = () => ov.remove(); skip.remove();
    document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') finish(); };
  document.addEventListener('keydown', esc); skip.addEventListener('click', finish); cleanups.push(finish);
  bar.animate([{ width: '0%' }, { width: '35%' }, { width: '70%' }, { width: '100%' }], { duration: 1500, fill: 'forwards', easing: 'steps(12)' });
  timers.push(setTimeout(() => { msg.textContent = msgs[1]; }, 550));
  timers.push(setTimeout(() => { msg.textContent = msgs[2]; html.classList.remove('fx-emerge'); }, 1350));
  timers.push(setTimeout(finish, 2000));
}

/* ---------- Subject transitions: the world takes over the screen, then the real lab opens ----------
   Each ends by clicking the original lab button, so the existing openLab() runs exactly as before. */
const TRANS = {
  phy:  { name: 'Physics', bg: ['#0E5C55', '#07332F', '#041A1C'], fg: '#DFFBF6', sub: '#9FE9DD', ax: .26 },
  chem: { name: 'Chemistry', bg: ['#6A1F52', '#3A0F2D', '#1C0716'], fg: '#FFE6F4', sub: '#FFB3DC', ax: .5 },
  cs:   { name: 'Computer Science', bg: ['#27307A', '#141A4A', '#0A0D26'], fg: '#E6E9FF', sub: '#B9C1FF', ax: .74 },
  bio:  { name: 'Biology', bg: ['#35561A', '#1C300C', '#0D1806'], fg: '#F0FFDD', sub: '#CBEFA0', ax: .2 }
};
const DRAW = {
  // light through a prism: rays fan out into a spectrum
  phy(g, w, h, f, px, py, d) {
    const cols = ['#ff6b6b', '#ffb23f', '#ffe066', '#6ee7a8', '#38d6c0', '#5b8cff', '#a78bfa'];
    g.lineWidth = 1.4 * d; g.strokeStyle = `rgba(255,255,255,${(.6 * f).toFixed(3)})`; g.beginPath(); g.moveTo(0, py); g.lineTo(px, py); g.stroke();
    cols.forEach((c, i) => { const a = (i - 3) * .06 * f; g.strokeStyle = c; g.globalAlpha = .55 * f; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a) * w, py + Math.sin(a) * w); g.stroke(); });
    g.globalAlpha = 1;
  },
  // liquid rises up the screen with bubbles
  chem(g, w, h, f, px, py, d, st) {
    const lvl = h * (1 - .62 * f), t = f * 9;
    g.fillStyle = 'rgba(255,122,198,.20)'; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 16 * d) g.lineTo(x, lvl + Math.sin(x / (60 * d) + t) * 8 * d);
    g.lineTo(w, h); g.closePath(); g.fill();
    if (!st.b) st.b = Array.from({ length: 40 }, () => ({ x: Math.random(), s: Math.random(), r: 2 + Math.random() * 5 }));
    g.strokeStyle = 'rgba(255,200,230,.55)'; g.lineWidth = 1.2 * d;
    st.b.forEach(b => { const y = h - (h - lvl) * ((b.s + f * 1.6) % 1); if (y < lvl) return; g.beginPath(); g.arc(b.x * w, y, b.r * d, 0, 6.283); g.stroke(); });
  },
  // a code screen boots: columns of program lines type in
  cs(g, w, h, f, px, py, d, st) {
    if (!st.l) st.l = Array.from({ length: 34 }, (_, i) => ({ x: (i % 4) * .25 + .02, y: Math.floor(i / 4) * .11 + .05, n: 6 + Math.floor(Math.random() * 22) }));
    g.font = `${13 * d}px ui-monospace, monospace`;
    st.l.forEach((l, i) => { const k = Math.max(0, Math.min(1, f * 2.2 - i * .03)); if (!k) return;
      g.fillStyle = i % 5 === 0 ? 'rgba(255,178,63,.75)' : 'rgba(185,193,255,.45)';
      g.fillText('▍'.padEnd(1) + ['def ', 'for ', 'print(', 'if ', 'SELECT ', 'return '][i % 6] + '·'.repeat(Math.round(l.n * k)), l.x * w, l.y * h); });
  },
  // a microscope field comes into focus
  bio(g, w, h, f, px, py, d, st) {
    const R = Math.min(w, h) * (.18 + .22 * f), blur = (1 - f) * 18 * d;
    if (!st.c) st.c = Array.from({ length: 26 }, () => ({ a: Math.random() * 6.283, r: Math.random(), s: 6 + Math.random() * 10 }));
    g.save(); g.beginPath(); g.arc(px, py, R, 0, 6.283); g.clip();
    g.fillStyle = 'rgba(240,255,221,.10)'; g.fillRect(px - R, py - R, 2 * R, 2 * R);
    g.filter = `blur(${blur.toFixed(1)}px)`;
    st.c.forEach(c => { const x = px + Math.cos(c.a) * c.r * R, y = py + Math.sin(c.a) * c.r * R;
      g.strokeStyle = 'rgba(203,239,160,.7)'; g.lineWidth = 1.4 * d; g.strokeRect(x - c.s * d, y - c.s * .7 * d, c.s * 2 * d, c.s * 1.4 * d);
      g.fillStyle = 'rgba(255,178,63,.8)'; g.beginPath(); g.arc(x, y, 2 * d, 0, 6.283); g.fill(); });
    g.restore(); g.filter = 'none';
    g.strokeStyle = 'rgba(203,239,160,.5)'; g.lineWidth = 2 * d; g.beginPath(); g.arc(px, py, R, 0, 6.283); g.stroke();
  }
};
const FILES = { phy: 'physics.exe', chem: 'chemistry.lab', cs: 'computer_science.py', bio: 'biology.slide' };
function setupTransitions() {
  Object.keys(TRANS).forEach(kind => {
    const btn = $(`section.labs .sub.${kind}`); if (!btn) return;
    let pass = false;
    on(btn, 'click', e => {
      if (pass) { pass = false; return; }               // second, real click: let openLab run
      const lv = level();
      if (lv === 'still') return;                         // reduced motion: open immediately
      e.preventDefault(); e.stopImmediatePropagation();
      const r = btn.getBoundingClientRect();
      const col = getComputedStyle(btn).getPropertyValue('--c').trim() || '#FFB830';
      const ov = document.createElement('div'); ov.className = 'fx-zoom'; ov.setAttribute('role', 'status'); ov.style.setProperty('--zc', col);
      document.body.appendChild(ov);
      const steps = lv === 'full' ? 7 : 3, stepMs = lv === 'full' ? 55 : 45;
      const W = innerWidth, H = innerHeight;
      for (let k = 1; k <= steps; k++) {   // classic zoom: outlines step from the window out to the screen
        const f = k / steps, x = r.left * (1 - f), y = r.top * (1 - f), w = r.width + (W - r.width) * f, h = r.height + (H - r.height) * f;
        const box = document.createElement('i'); box.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;animation-delay:${(k - 1) * stepMs}ms`;
        ov.appendChild(box);
      }
      const win = document.createElement('div'); win.className = 'fz-win';
      win.innerHTML = `<div class="fz-tb"><span>${FILES[kind]}</span></div><div class="fz-body"><b>${TRANS[kind].name}</b><span>Opening the laboratory…</span><div class="fb-bar"><i></i></div></div>`;
      win.style.animationDelay = (steps * stepMs) + 'ms';
      ov.appendChild(win);
      const total = steps * stepMs + (lv === 'full' ? 520 : 200);
      win.querySelector('.fb-bar i').animate([{ width: '0%' }, { width: '100%' }], { duration: Math.max(200, total - steps * stepMs), delay: steps * stepMs, fill: 'forwards', easing: 'steps(8)' });
      setTimeout(() => { pass = true; btn.click(); setTimeout(() => ov.remove(), 1500); }, total);   // the original openLab()
    }, true);
  });
}

/* ---------- Effects: Full / Lite switch (inside the Aa display menu) ---------- */
function setupSwitch() {
  const pop = $('#a11yPop'); if (!pop || $('.fxrow', pop)) return;
  const row = document.createElement('div'); row.className = 'fxrow';
  row.innerHTML = '<span><b id="fxLbl">Effects</b><span>Desktop only. Lite keeps the look but turns off background animation.</span></span>' +
    '<span class="fxseg" role="radiogroup" aria-labelledby="fxLbl"><button type="button" role="radio" data-fx="full">Full</button><button type="button" role="radio" data-fx="lite">Lite</button></span>';
  const ft = $('.ft', pop); pop.insertBefore(row, ft || null);
  const paint = () => $$('[data-fx]', row).forEach(b => { const onb = b.dataset.fx === mode(); b.setAttribute('aria-checked', String(onb)); b.tabIndex = onb ? 0 : -1; });
  paint();
  row.addEventListener('click', e => { const b = e.target.closest('[data-fx]'); if (!b) return; store.set(KEY, b.dataset.fx); paint(); restart(); });
  row.addEventListener('keydown', e => { if (!/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault(); const next = mode() === 'full' ? 'lite' : 'full'; store.set(KEY, next); paint(); $(`[data-fx=${next}]`, row).focus(); restart(); });
  // kept across restarts; removed only by stop()
  switchRow = row;
}
let switchRow = null;

/* ---------- lifecycle ---------- */
function build() {
  const lv = level();
  html.classList.add('fx', 'fx-' + lv);
  setupWorlds(lv);
  setupPointer(lv);
  setupKeys();
  setupTransitions();
  if (lv === 'full') { setupCounts(); intro(); }
  on(document, 'visibilitychange', () => { if (!document.hidden) kick(); });
  kick();
}
function teardown() {
  cancelAnimationFrame(loopId); loopId = 0;
  cleanups.splice(0).reverse().forEach(f => { try { f(); } catch (e) {} });
  animators.clear();
  html.classList.remove('fx', 'fx-full', 'fx-lite', 'fx-still', 'fx-emerge');
}
function restart() { if (!running) return; teardown(); build(); }

let mo = null;
const onRM = () => restart();
export function start() {
  if (running) return; running = true;
  setupSwitch(); build();
  sysRM.addEventListener('change', onRM);
  mo = new MutationObserver(() => { const s = still(); if (s !== html.classList.contains('fx-still')) restart(); });
  mo.observe(html, { attributes: true, attributeFilter: ['class'] });
}
export function stop() {
  if (!running) return; running = false;
  teardown();
  sysRM.removeEventListener('change', onRM);
  if (mo) { mo.disconnect(); mo = null; }
  if (switchRow) { switchRow.remove(); switchRow = null; }
}
