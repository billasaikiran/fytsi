/* Shared helpers and settings used by many sections (was shared/base.js). */


/* Runs one start-up step; if it fails, the error is logged and the rest of the page keeps working */
export function safely(fn) {
    try { fn(); } catch (e) { console.error(e); }
}

export const REDUCED = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const FINE_POINTER = typeof window !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

/* App store links. Paste the real URLs when the app is published.
   While a link is empty, clicking the button shows a "coming soon" message. */
export const FYTSI_APP = {
    android: '', // e.g. 'https://play.google.com/store/apps/details?id=com.fytsi.app'
    ios: '',     // e.g. 'https://apps.apple.com/app/idXXXXXXXXX'
    qr: 'https://www.fytsi.com/?get-app' // address the QR code points to until android link exists
};

/* Small stroke icons (24x24) used in the platform showcase */
export const ICON = {
    chart: 'M3 3v18h18M7 14l4-4 3 3 5-6',
    users: 'M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    calendar: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
    qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1',
    dumbbell: 'M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11',
    receipt: 'M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2zM8 8h8M8 12h8M8 16h5',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 6v6l4 2',
    building: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6',
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10M9 12l2 2 4-4',
    trend: 'M3 17l6-6 4 4 8-8M14 7h7v7',
    message: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6.1',
    userplus: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M22 11h-6',
    refresh: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
    list: 'M11 6h10M11 12h10M11 18h10M3 6l2 2 4-4M3 12l2 2 4-4M3 18l2 2 4-4',
    megaphone: 'M3 11l18-5v12L3 14v-4zM11.6 16.8a3 3 0 1 1-5.8-1.6',
    card: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20M6 15h4'
};

export const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;

/* Small helpers for links and photos */
/* number = Pexels photo id; a string = any other image URL ending in "w=" (width is appended) */
export const pexels = (id, w) => (typeof id === 'string' ? id + w : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`);

export const waLink = text => `https://wa.me/917794064866?text=${encodeURIComponent(text)}`;

/* Small message at the bottom of the screen */
export function showToast(message) {
    const box = document.getElementById('toastContainer');
    if (!box) return;
    const t = document.createElement('div');
    t.className = 'toast-msg';
    t.textContent = message;
    box.appendChild(t);
    setTimeout(() => {
        t.style.cssText = 'opacity:0;transform:translateY(10px);transition:opacity .3s ease,transform .3s ease';
        setTimeout(() => t.remove(), 320);
    }, 3200);
}

/* Adds class "is-live" to elements while they are on screen.
   The CSS only plays SVG loops under .is-live, which saves battery/CPU. */
export function liveWhenVisible(els) {
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-live')); return; }
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => e.target.classList.toggle('is-live', e.isIntersecting));
    }, { rootMargin: '80px 0px' });
    els.forEach(e => io.observe(e));
}

/* 3D tilt + cursor spotlight for cards (mouse only). layerSel = element that rotates. */
export function tiltCards(cards, layerSel) {
    cards.forEach(card => {
        const layer = card.querySelector(layerSel);
        let raf = 0;
        card.addEventListener('pointermove', e => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                layer.style.setProperty('--ry', ((px - 0.5) * 16).toFixed(2) + 'deg');
                layer.style.setProperty('--rx', ((0.5 - py) * 14).toFixed(2) + 'deg');
                layer.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
                layer.style.setProperty('--my', (py * 100).toFixed(1) + '%');
            });
        });
        card.addEventListener('pointerleave', () => {
            cancelAnimationFrame(raf);
            layer.style.setProperty('--rx', '0deg');
            layer.style.setProperty('--ry', '0deg');
        });
    });
}

/* Rainbow progress bar at the very top + darker header after scrolling */
export function initScrollEffects() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar) bar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
        if (header) header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
}

/* Fades elements in (class "in-view") the first time they scroll into view */
export function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal, .reveal-stagger');
    if (!('IntersectionObserver' in window)) { targets.forEach(el => el.classList.add('in-view')); return; }
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => io.observe(el));
}

/* Any button with data-scroll-to="sectionId" scrolls smoothly to that section */
export function initScrollButtons() {
    document.querySelectorAll('[data-scroll-to]').forEach(btn => {
        btn.addEventListener('click', () => {
            const el = document.getElementById(btn.getAttribute('data-scroll-to'));
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

/* Confetti burst when a store button is clicked */
export function initConfetti() {
    if (REDUCED) return;
    const colors = ['#FF6A00', '#FF3D81', '#7C4DFF', '#00B8F0', '#19B36B', '#FFB300'];
    document.querySelectorAll('[data-store]').forEach(el => {
        el.addEventListener('click', e => {
            for (let i = 0; i < 28; i++) {
                const p = document.createElement('i');
                p.className = 'confetti';
                p.style.left = e.clientX + 'px';
                p.style.top = e.clientY + 'px';
                p.style.background = colors[i % colors.length];
                document.body.appendChild(p);
                const angle = Math.random() * Math.PI * 2;
                const dist = 70 + Math.random() * 130;
                p.animate([
                    { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
                    { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist + 80}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
                ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => p.remove();
            }
        });
    });
}

/* Wraps every word of a heading in a mask so the words slide up one after
   another when a parent gets the class "is-in". */
export function splitWords(el) {
    if (!el || el.classList.contains('split')) return;
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(part => {
                if (!part) return;
                if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
                const outer = document.createElement('span');
                const inner = document.createElement('span');
                outer.className = 'rv';
                inner.textContent = part;
                inner.style.setProperty('--wi', i++);
                outer.appendChild(inner);
                frag.appendChild(outer);
            });
            n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
    });
    walk(el);
    el.classList.add('split');
}

/* Scroll the WINDOW to an element. Unlike el.scrollIntoView(), this never scrolls a parent that has
   overflow:hidden (which would shift that section's content out of place). */
export function winScroll(el, block = 'start', smooth = !REDUCED) {
    if (!el) return;
    const bar = el.matches('section') && document.getElementById('mainHeader');
    const r = el.getBoundingClientRect(), head = bar ? bar.offsetHeight : 84;   // sections sit right under the header
    let top = r.top + window.scrollY - head;
    if (block === 'center') top = r.top + window.scrollY - (window.innerHeight - r.height) / 2;
    if (block === 'nearest') { if (r.top >= head && r.bottom <= window.innerHeight) return; }
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
}

/* Calls fn(el) the first time el is on screen */
export function onceVisible(el, fn, threshold = 0.2) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(el); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(el); } }, { threshold });
    io.observe(el);
}

/* Calls fn(true/false) whenever el enters / leaves the screen */
export function whileVisible(el, fn, rootMargin = '100px 0px') {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver(([e]) => fn(e.isIntersecting), { rootMargin }).observe(el);
}

/* Draggable, self-moving row. rail = .rail element, track = .rail-track inside it.
   The cards are copied twice so the loop never shows a gap. */
export function makeRail(rail, { speed = 34, snapBelow = 0, stepMs = 3200 } = {}) {
    const track = rail && rail.querySelector('.rail-track');
    if (!track || rail.dataset.ready) return;
    rail.dataset.ready = '1';

    const originals = [...track.children];
    for (let k = 0; k < 2; k++) {
        originals.forEach(card => {
            const copy = card.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            copy.querySelectorAll('a, button, [tabindex]').forEach(n => n.setAttribute('tabindex', '-1'));
            track.appendChild(copy);
        });
    }

    let period = 0, pos = 0, inView = false, hover = false, dragging = false, pauseUntil = 0, last = 0;
    const measure = () => {
        period = track.children[originals.length].offsetLeft - track.children[0].offsetLeft;
        if (period > 0 && (rail.scrollLeft < period * 0.5 || rail.scrollLeft > period * 1.5)) rail.scrollLeft = period;
        pos = rail.scrollLeft;
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    // keep the visitor in the middle copy so the loop works in both directions
    rail.addEventListener('scroll', () => {
        if (!period) return;
        let sl = rail.scrollLeft;
        if (sl < period * 0.5) { sl += period; rail.scrollLeft = sl; }
        else if (sl > period * 1.5) { sl -= period; rail.scrollLeft = sl; }
        if (!rail.classList.contains('is-snap') && Math.abs(sl - pos) > 2) pauseUntil = performance.now() + 2500; // visitor moved it
        pos = sl;
    }, { passive: true });

    // mouse drag
    let startX = 0, startSL = 0, moved = 0;
    rail.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        dragging = true; moved = 0; startX = e.clientX; startSL = rail.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        moved = Math.max(moved, Math.abs(dx));
        if (moved > 5) rail.classList.add('is-dragging');
        rail.scrollLeft = startSL - dx;
    });
    window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        pauseUntil = performance.now() + 1500;
        setTimeout(() => { rail.classList.remove('is-dragging'); moved = 0; }, 0);
    });
    rail.addEventListener('click', e => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    rail.addEventListener('dragstart', e => e.preventDefault());

    rail.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    rail.addEventListener('pointerleave', () => { hover = false; });
    rail.addEventListener('touchstart', () => { pauseUntil = performance.now() + 4000; }, { passive: true });
    rail.addEventListener('focusin', () => { pauseUntil = performance.now() + 6000; });

    // arrow keys + arrow buttons move one card
    const step = () => (track.children[1].offsetLeft - track.children[0].offsetLeft);
    /* phones show several cards at once: move a whole "page" of them at a time */
    const padL = () => parseFloat(getComputedStyle(rail).scrollPaddingLeft) || 0;
    const perPage = () => (rail.classList.contains('is-snap') ? Math.max(1, Math.round(rail.clientWidth / step())) : 1);
    const firstIdx = () => {
        const x = rail.scrollLeft + padL();
        let best = 0, bestD = Infinity;
        [...track.children].forEach((c, i) => { const d = Math.abs(c.offsetLeft - x); if (d < bestD) { bestD = d; best = i; } });
        return best;
    };
    const goTo = (i, smooth = true) => {
        const c = track.children[Math.max(0, Math.min(track.children.length - 1, i))];
        if (c) rail.scrollTo({ left: c.offsetLeft - padL(), behavior: smooth && !REDUCED ? 'smooth' : 'auto' });
    };
    const nextPage = dir => { const pp = perPage(), f = firstIdx(); goTo((Math.round(f / pp) + dir) * pp); };
    const nudge = dir => { pauseUntil = performance.now() + 4000; rail.scrollBy({ left: dir * step(), behavior: REDUCED ? 'auto' : 'smooth' }); };
    rail.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); nudge(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); nudge(-1); }
    });
    document.querySelectorAll(`[data-rail-prev="${rail.id}"]`).forEach(b => b.addEventListener('click', () => nudge(-1)));
    document.querySelectorAll(`[data-rail-next="${rail.id}"]`).forEach(b => b.addEventListener('click', () => nudge(1)));

    /* Phones (snapBelow): a centred carousel instead of a drifting row.
       One card in the middle, neighbours peek in, it moves one card every stepMs,
       and dots show / pick the current card. */
    const snapMQ = snapBelow ? window.matchMedia(`(max-width: ${snapBelow}px), (orientation: portrait) and (max-width: 1024px)`) : null;
    let snap = false, nextStep = 0, centerIdx = -1, dots = [];
    if (snapMQ) {
        const bar = document.createElement('div');
        bar.className = 'rail-dots';
        bar.setAttribute('aria-hidden', 'true');
        dots = originals.map((_, i) => {
            const d = document.createElement('button');
            d.type = 'button'; d.tabIndex = -1;
            d.addEventListener('click', () => {
                pauseUntil = performance.now() + 5000;
                const f = firstIdx(), base = f - (f % originals.length);
                goTo(base + i);
            });
            bar.appendChild(d);
            return d;
        });
        rail.after(bar);
        const apply = () => {
            snap = snapMQ.matches;
            rail.classList.toggle('is-snap', snap);
            bar.hidden = !snap;
            requestAnimationFrame(() => { measure(); markCenter(); });
        };
        snapMQ.addEventListener('change', apply);
        apply();
    }
    function markCenter() {
        if (!snap) return;
        const pp = perPage(), f = firstIdx();
        if (f === centerIdx) return;
        [...track.children].forEach((c, i) => c.classList.toggle('is-center', i >= f && i < f + pp));
        centerIdx = f;
        const page = Math.floor((f % originals.length) / pp);
        dots.forEach((d, i) => {
            d.hidden = i % pp !== 0;                       // one dot per page
            d.classList.toggle('on', Math.floor(i / pp) === page);
        });
    }
    let markQueued = false;
    rail.addEventListener('scroll', () => {
        if (!snap || markQueued) return;
        markQueued = true;
        requestAnimationFrame(() => { markQueued = false; markCenter(); });
    }, { passive: true });

    // auto movement (only while on screen, not hovered / dragged / just touched)
    whileVisible(rail, v => { inView = v; if (v) { last = 0; requestAnimationFrame(tick); } });
    function tick(now) {
        if (!inView) return;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        last = now;
        const free = !REDUCED && !hover && !dragging && now > pauseUntil && period;
        if (snap) {
            if (!nextStep || !free) nextStep = Math.max(nextStep, now + stepMs);
            else if (now > nextStep) {
                nextStep = now + stepMs;
                nextPage(1);
            }
            pos = rail.scrollLeft;
        } else if (free) {
            pos += speed * dt;
            rail.scrollLeft = pos;
        }
        requestAnimationFrame(tick);
    }
}

/* Moves bodies around the centre of `box` on tilted ellipses.
   bodies: elements with data-orbit (index into radii), data-speed (seconds per lap), data-start (degrees).
   radii: orbit sizes as a fraction of half the box width. tilt: how flat the ellipses are (0..1).
   ellipses: SVG <ellipse data-orbit="n"> to draw the paths (viewBox 0 0 1000 1000). */
export function orbitEngine(box, bodies, { radii, tilt = 0.45, ellipses = [], frontZ = 6, backZ = 2 }) {
    let w = 0, h = 0, t = 0, last = 0, inView = false;
    const api = { hold: false };
    const tiltNow = () => (typeof tilt === 'function' ? tilt(w, h) : tilt);

    function layout() {
        w = box.clientWidth; h = box.clientHeight;
        ellipses.forEach(el => {
            const o = +el.dataset.orbit || 0;
            const rx = (radii[o] * w) / 2, ry = Math.min(rx * tiltNow(), h * 0.48);
            el.setAttribute('rx', (rx / w * 1000).toFixed(1));
            el.setAttribute('ry', (ry / h * 1000).toFixed(1));
        });
        place();
    }
    function place() {
        const k = tiltNow();
        bodies.forEach(b => {
            const o = +b.dataset.orbit || 0;
            const period = +b.dataset.speed || 30;
            const a = ((+b.dataset.start || 0) * Math.PI) / 180 + (t / period) * Math.PI * 2;
            const rx = (radii[o] * w) / 2, ry = Math.min(rx * k, h * 0.48);
            const x = w / 2 + rx * Math.cos(a), y = h / 2 + ry * Math.sin(a);
            const depth = Math.sin(a); // -1 = behind the centre, +1 = in front
            b.style.setProperty('--x', x.toFixed(1) + 'px');
            b.style.setProperty('--y', y.toFixed(1) + 'px');
            b.style.setProperty('--s', (0.8 + 0.2 * (depth + 1) / 2).toFixed(3));
            b.style.setProperty('--o', (0.72 + 0.28 * (depth + 1) / 2).toFixed(3));
            b.style.zIndex = depth > 0 ? frontZ : backZ;
        });
    }
    function tick(now) {
        if (!inView) return;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        last = now;
        if (!api.hold && !REDUCED) { t += dt; place(); }
        requestAnimationFrame(tick);
    }
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(box); else window.addEventListener('resize', layout);
    layout();
    whileVisible(box, v => { inView = v; if (v) { last = 0; requestAnimationFrame(tick); } });
    return api;
}

/* Counts every [data-count] inside root from 0 up to its value the first time root is seen */
export function countUp(root) {
    const els = root ? root.querySelectorAll('[data-count]') : [];
    els.forEach(el => {
        const end = +el.dataset.count;
        if (REDUCED || !end) { el.textContent = end.toLocaleString('en-IN'); return; }
        const t0 = performance.now(), dur = 1400;
        const step = now => {
            const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(end * e).toLocaleString('en-IN');
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

/* Twinkling star field + an occasional shooting star (ecosystem background) */
export function initStarfield(canvas) {
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, stars = [], inView = false, shoot = null, nextShoot = 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
        w = canvas.clientWidth; h = canvas.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round((w * h) / 5200);
        stars = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.2, p: Math.random() * 6.28, s: Math.random() * 1.6 + 0.4, warm: Math.random() < 0.18 }));
        draw(0);
    }
    function draw(time) {
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
            const a = REDUCED ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(s.p + time * s.s));
            ctx.globalAlpha = a;
            ctx.fillStyle = s.warm ? '#FFC58A' : '#FFFFFF';
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
        }
        if (shoot) {
            const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 0.12, shoot.y - shoot.vy * 0.12);
            g.addColorStop(0, 'rgba(255,230,200,' + shoot.life + ')'); g.addColorStop(1, 'rgba(255,230,200,0)');
            ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x - shoot.vx * 0.12, shoot.y - shoot.vy * 0.12); ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }
    let last = 0;
    function tick(now) {
        if (!inView) return;
        const time = now / 1000, dt = last ? Math.min(0.05, time - last) : 0;
        last = time;
        nextShoot -= dt;
        if (!shoot && nextShoot <= 0) { shoot = { x: Math.random() * w * 0.6, y: Math.random() * h * 0.4, vx: 700, vy: 260, life: 1 }; nextShoot = 5 + Math.random() * 6; }
        if (shoot) { shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt; shoot.life -= dt * 0.9; if (shoot.life <= 0) shoot = null; }
        draw(time);
        requestAnimationFrame(tick);
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas); else window.addEventListener('resize', resize);
    resize();
    if (!REDUCED) whileVisible(canvas, v => { inView = v; if (v) { last = 0; requestAnimationFrame(tick); } }, '0px');
}

/* Site-wide behaviours, started once on every page by components/SiteScripts.jsx */
export function startBase() {
    safely(initScrollEffects);
    safely(initScrollReveals);
    safely(initScrollButtons);
    safely(initConfetti);
}
