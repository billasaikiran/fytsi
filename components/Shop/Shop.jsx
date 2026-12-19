'use client';
/* ==========================================================================
   SHOP section — the FYTSI Store (coming soon)  (prefix sd- = "store dais")
   Ten product cards stand around a glowing podium and turn slowly. Click a card: the podium
   turns it to the front, the card spins, and a product window opens with the
   description and a "Notify me" button (buying is not open yet; no prices are shown).
   Styles: ./Shop.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely, REDUCED } from '@/lib/base';

/* product photos are saved in public/images/store/<id>.webp (600×750, from Pexels, free licence) */
const photo = id => `/images/store/${id}.webp`;
const ext = { target: '_blank', rel: 'noopener noreferrer' };
const WA = 'https://wa.me/917794064866?text=';
const LAUNCH = WA + encodeURIComponent('Hi FYTSI! Please tell me when the FYTSI Store launches.');
const notifyLink = (p) => WA + encodeURIComponent(`Hi FYTSI! Please notify me when the ${p.name} launches in the FYTSI Store.`);

/* The ten products, in order round the podium. START = the one at the front when the page opens.
   img = photo in public/images/store/<img>.webp. To use your own picture: put it in public/images/ and set  src: '/images/x.jpg'.
   pos = optional crop point for the photo on the card (e.g. 'center 10%' shows more of the top). */
export const PRODUCTS = [
    { name: 'FYTSI Pro Shaker', description: 'Leak-proof shaker for protein and pre-workout, easy to clean.', tag: 'Nutrition', img: 28455336, color: '#FF6A00' },
    { name: 'Training Towel', description: 'Quick-dry microfibre towel that keeps the bench clean.', tag: 'Gym essential', img: 3928137, color: '#F59E0B' },
    { name: 'FYTSI Training Hoodie', description: 'Heavyweight, soft-lined layer for early gym sessions.', tag: 'Apparel', img: 17883716, color: '#8B5CF6' },
    { name: 'Resistance Bands', description: 'Multi-level bands for warm-ups, mobility and travel.', tag: 'Training', img: 6339607, color: '#E11D48' },
    { name: 'Sports Bottle', description: 'Durable flip-top bottle to stay hydrated all workout.', tag: 'Hydration', img: 7690201, color: '#06B6D4' },
    { name: 'Protein Bars', description: 'High-protein nut bar for a quick post-workout refuel.', tag: 'Nutrition', img: 17763560, color: '#D97706' },
    { name: 'Hex Dumbbells', description: 'Rubber-coated, firm-grip dumbbells built for daily use.', tag: 'Strength', img: 4162451, color: '#EF4444' },
    { name: 'Kettlebells', description: 'Colour-coded weights for swings, carries and conditioning.', tag: 'Strength', img: 14502821, color: '#10B981' },
    { name: 'Lifting Gloves', description: 'Padded gloves that protect palms on heavy pulling days.', tag: 'Accessories', img: 669585, pos: 'center 8%', color: '#6366F1' },
    { name: 'Speed Jump Rope', description: 'Adjustable rope for cardio finishers and footwork drills.', tag: 'Cardio', img: 6339678, color: '#EC4899' }
];
const START = 7;

const POINTS = [
    { name: 'Premium Quality', d: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z' },
    { name: 'Gym-Ready & Durable', d: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5' },
    { name: 'Built for Your Training', d: 'M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11' },
    { name: 'Shop Inside the FYTSI App', d: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2' },
];

const Icon = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
const BAG = 'M6 7h12l1 14H5L6 7zM9 7a3 3 0 0 1 6 0';
const BELL = 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0';
const LEFT = 'M15 5l-7 7 7 7';
const RIGHT = 'M9 5l7 7-7 7';
const CLOSE = 'M6 6l12 12M18 6L6 18';

export default function Shop() {
    useEffect(start, []);
    const first = PRODUCTS[START];
    return (
        <>
            {/* =====================================================
               6. FYTSI STORE — COMING SOON  (prefix sd-)
               Heading, the podium with ten product cards (PRODUCTS above), four promises,
               and the product window (#sdModal) that opens when a card is clicked.
               ===================================================== */}
            <section className="shp sd" id="shop" aria-labelledby="shpTitle">
                <div className="wrap">
                    <div className="sd-head">
                        <div className="sd-brand">
                            <span className="sd-bag"><Icon d={BAG} /></span>
                            <span className="sd-brand-name">FYTSI <b>Store</b></span>
                            <span className="sd-soon">Coming soon</span>
                        </div>
                        <h2 className="sd-title" id="shpTitle">Premium Gym Essentials, <em>Apparel &amp; Nutrition</em></h2>
                        <p className="sd-sub">Branded gear, training accessories and member essentials — soon inside FYTSI.</p>
                        <p className="sd-sub-m">Soon in the FYTSI app</p>
                    </div>

                    <div className="sd-stage" id="sdStage" role="group" aria-roledescription="carousel" aria-label="FYTSI Store products. Use the arrow keys to turn the podium.">
                        <div className="sd-dais" aria-hidden="true">
                            <i className="sd-glow" /><i className="sd-step" /><i className="sd-side" />
                            {/* text running around the front edge of the podium (the back half hides behind .sd-top) */}
                            <svg className="sd-ticker" viewBox="0 0 1000 170" preserveAspectRatio="none">
                                {/* same amber → orange → red as the "Book a free demo" buttons */}
                                <defs>
                                    <linearGradient id="sdFire" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
                                        <stop offset="0" stopColor="#FFB020" />
                                        <stop offset=".5" stopColor="#FF6A00" />
                                        <stop offset="1" stopColor="#E11D48" />
                                    </linearGradient>
                                </defs>
                                <path id="sdTrack" d="M 0 102 A 500 87 0 0 0 1000 102 A 500 87 0 0 0 0 102" fill="none" />
                                <text className="t-wide"><textPath href="#sdTrack" textLength="5344" lengthAdjust="spacing">{'FYTSI STORE\u00A0\u00A0\u00A0\u00A0•\u00A0\u00A0\u00A0\u00A0YOUR GYM STORE\u00A0\u00A0\u00A0\u00A0•\u00A0\u00A0\u00A0\u00A0'.repeat(16)}<animate attributeName="startOffset" from="0" to="-2672" dur="36s" repeatCount="indefinite" /></textPath></text>
                                <text className="t-narrow"><textPath href="#sdTrack" textLength="6609" lengthAdjust="spacing">{'FYTSI STORE\u00A0\u00A0\u00A0\u00A0•\u00A0\u00A0\u00A0\u00A0YOUR GYM STORE\u00A0\u00A0\u00A0\u00A0•\u00A0\u00A0\u00A0\u00A0'.repeat(8)}<animate attributeName="startOffset" from="0" to="-3304" dur="38s" repeatCount="indefinite" /></textPath></text>
                            </svg>
                            <i className="sd-top" /><i className="sd-ring" />
                        </div>
                        {PRODUCTS.map((p, i) => (
                            <button type="button" className="sd-card" key={p.name} data-i={i} aria-label={`${p.name}, coming soon: open details`}>
                                <span className="sd-card-in">
                                    <span className="sd-face">
                                        <img src={p.src || photo(p.img)} alt="" loading="lazy" decoding="async" draggable="false" style={p.pos ? { objectPosition: p.pos } : undefined} />
                                        <span className="sd-card-soon">Coming soon</span>
                                        <span className="sd-card-body">
                                            <span className="sd-card-name">{p.name}</span>
                                            <span className="sd-card-text">{p.description}</span>
                                            <span className="sd-card-tag">{p.tag}</span>
                                        </span>
                                    </span>
                                    <span className="sd-back" aria-hidden="true"><Icon d={BAG} /><b>FYTSI Store</b><small>Coming soon</small></span>
                                </span>
                            </button>
                        ))}
                        {/* two stage spotlights aimed at the product in front (aimed by aimLights() in initStore) */}
                        <div className="sp" aria-hidden="true">
                            {['l', 'r'].map(k => (
                                <span className={`sp-beam ${k}`} key={'b' + k}>
                                    {Array.from({ length: 12 }, (_, n) => <i key={n} style={{ '--n': n }} />)}
                                </span>
                            ))}
                            <span className="sp-pool" />
                            <span className="sp-rig"><i /><i /></span>
                            {['l', 'r'].map(k => (
                                <span className={`sp-lamp ${k}`} key={'l' + k}><span className="sp-yoke" /><span className="sp-can"><span className="sp-lens" /></span></span>
                            ))}
                        </div>
                    </div>

                    <div className="sd-info">
                        <button type="button" className="sd-arrow" id="sdPrev" aria-label="Previous product"><Icon d={LEFT} /></button>
                        <p className="sd-now" aria-live="polite"><b id="sdName">{first.name}</b><span id="sdLine">{first.description}</span></p>
                        <button type="button" className="sd-arrow" id="sdNext" aria-label="Next product"><Icon d={RIGHT} /></button>
                    </div>
                    <p className="sd-hint"><span className="sd-hint-txt">Product photos are for preview only. Products are not yet available to order.<span className="sd-hint-sep"> · </span></span><a href={LAUNCH} {...ext} data-wa-direct><Icon d={BELL} />Notify me at launch</a></p>

                    <ul className="sd-points">
                        {POINTS.map(p => <li key={p.name}><Icon d={p.d} />{p.name}</li>)}
                    </ul>
                </div>

                {/* Product window: filled in by initStore() for the clicked product */}
                <div className="sd-modal" id="sdModal" hidden>
                    <div className="sd-modal-bg" data-close />
                    <div className="sd-modal-card" role="dialog" aria-modal="true" aria-labelledby="sdmTitle">
                        <button type="button" className="sd-modal-x" data-close aria-label="Close"><Icon d={CLOSE} /></button>
                        <div className="sd-modal-pic">
                            <img id="sdmImg" src={first.src || photo(first.img)} alt="" />
                            <span className="sd-card-soon">Coming soon</span>
                        </div>
                        <div className="sd-modal-body">
                            <span className="sd-modal-cat" id="sdmCat">{first.tag}</span>
                            <h3 className="sd-modal-title" id="sdmTitle">{first.name}</h3>
                            <p className="sd-modal-desc" id="sdmDesc">{first.description}</p>
                            <div className="sd-modal-btns">
                                <a className="sd-notify" id="sdmNotify" href={notifyLink(first)} {...ext} data-wa-direct><Icon d={BELL} />Notify me</a>
                                <button type="button" className="sd-buy" disabled><Icon d={BAG} />Buy · Soon</button>
                            </div>
                            <div className="sd-modal-nav">
                                <button type="button" className="sd-arrow" id="sdmPrev" aria-label="Previous product"><Icon d={LEFT} /></button>
                                <span id="sdmCount">{START + 1} / {PRODUCTS.length}</span>
                                <button type="button" className="sd-arrow" id="sdmNext" aria-label="Next product"><Icon d={RIGHT} /></button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(initStore);
}

/* The podium carousel + the product window.
   rot = which product is at the front, as a float. Product i sits at angle (i - rot) * 36°
   on an ellipse around the podium; JS eases rot toward target, so the cards travel around the podium. */
export function initStore() {
    const root = document.getElementById('shop');
    const stage = document.getElementById('sdStage');
    if (!root || !stage) return;
    const cards = [...stage.querySelectorAll('.sd-card')];
    const N = cards.length;
    const VIEW = (Math.PI * 2) / 10, VIEW_MAX = 4.5;     // ten places round the podium are visible; the rest wait out of sight
    const $ = (id) => document.getElementById(id);
    const nameEl = $('sdName'), lineEl = $('sdLine');
    const wrapI = (i) => ((i % N) + N) % N;
    const P = (i) => PRODUCTS[wrapI(i)];

    let rot = START, target = START, shown = START, raf = 0, rx = 300, ry = 50, base = 300, boost = 0.42;
    let visible = false, hover = false, drag = null, lastMove = 0, openTimer = 0;
    const sp = stage.querySelector('.sp');
    let wasMoving = false;

    const measure = () => {
        const w = stage.clientWidth, h = stage.clientHeight;
        rx = Math.min(400, w * (w < 600 ? 0.31 : 0.37));    // side cards sit close to the front card
        boost = w < 600 ? 0.24 : 0.42;                    // front card grows a little more than its neighbours
        const dw = rx * 2 + (w < 600 ? 90 : 170);         // podium width; its height is dw * .17 (see Shop.css)
        ry = rx * 0.15;
        base = h - dw * 0.17 * 0.95;                      // centre of the podium top, leaving room for its lower step
        stage.style.setProperty('--dw', `${dw}px`);
        stage.style.setProperty('--base', `${base}px`);
    };

    const place = () => {
        cards.forEach((c, i) => {
            let d = (((i - rot) % N) + N) % N;           // places away from the front, -N/2..N/2
            if (d > N / 2) d -= N;
            const a = d * VIEW;                           // same spacing however many products there are
            const z = Math.cos(a);                        // 1 = front, -1 = back
            const k = Math.abs(d) > VIEW_MAX ? 0 : (z + 1) / 2;   // products further round are hidden
            const x = Math.sin(a) * rx;
            const f = Math.max(0, (k - 0.9) / 0.1);           // 0 for side cards, 1 at the front
            const s = 0.62 + 0.38 * k ** 1.5 + boost * f * f; // gentle size steps: front biggest, neighbours close behind
            c.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${(base + z * ry).toFixed(1)}px) scale(${s.toFixed(3)}) rotateY(${(-Math.sin(a) * 22).toFixed(1)}deg)`;
            c.style.zIndex = String(Math.round(k * 100) + 2);
            c.style.opacity = k < 0.12 ? '0' : (0.45 + 0.55 * k).toFixed(2);
            c.style.pointerEvents = k < 0.12 ? 'none' : '';
            c.classList.toggle('is-front', k > 0.985);
            c.classList.toggle('is-lit', k > 0.985 && rot === target && !drag);
            c.tabIndex = k > 0.985 ? 0 : -1;
        });
        const front = Math.round(rot);
        if (front !== shown) { shown = front; nameEl.textContent = P(front).name; lineEl.textContent = P(front).description; }
    };

    const tick = () => {
        raf = 0;
        if (!drag) rot += (target - rot) * (REDUCED ? 1 : 0.15);   // quick turn, so most of the time is spent at the centre
        if (Math.abs(target - rot) < 0.005) rot = target;   // close enough: snap to the centre (too small to see)
        const moving = rot !== target || !!drag;
        sp?.classList.toggle('is-dim', moving);        // lights dip while the podium turns, come back up on the new product
        place();
        if (!moving) aimLights();
        if (wasMoving && !moving && sp && !REDUCED) {   // arrived on a new product: lights blink twice on it
            sp.classList.remove('is-flash'); void sp.offsetWidth; sp.classList.add('is-flash');
        }
        if (wasMoving && !moving) queueNext();          // stay at the centre for HOLD, then turn
        wasMoving = moving;
        if (moving) raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const turn = (d) => { target = Math.round(target) + d; go(); };
    const bring = (i) => {                               // shortest way round to product i
        let d = wrapI(i - target);
        if (d > N / 2) d -= N;
        target = Math.round(target) + d; go();
    };
    const spin = (c) => { if (REDUCED) return; c.classList.remove('is-spin'); void c.offsetWidth; c.classList.add('is-spin'); };
    const pick = (i) => cards.forEach((o, j) => o.classList.toggle('is-picked', j === wrapI(i)));

    /* ---------- the product window ---------- */
    const modal = $('sdModal');
    document.body.appendChild(modal);                  // out of the section, so nothing on the page can cover it
    let current = START, lastFocus = null;
    const fill = (i) => {
        current = wrapI(i);
        const p = PRODUCTS[current];
        $('sdmImg').src = p.src || photo(p.img);
        $('sdmImg').alt = p.name;
        $('sdmCat').textContent = p.tag;
        $('sdmTitle').textContent = p.name;
        $('sdmDesc').textContent = p.description;
        $('sdmNotify').href = notifyLink(p);
        $('sdmCount').textContent = `${current + 1} / ${N}`;
    };
    const open = (i) => {
        fill(i);
        lastFocus = document.activeElement;
        modal.hidden = false;
        place2();
        document.documentElement.classList.add('sd-lock');
        requestAnimationFrame(() => modal.classList.add('is-open'));
        modal.querySelector('.sd-modal-x').focus({ preventScroll: true });
    };
    const close = () => {
        if (modal.hidden) return;
        modal.classList.remove('is-open');
        document.documentElement.classList.remove('sd-lock');
        setTimeout(() => { modal.hidden = true; }, REDUCED ? 0 : 250);
        lastFocus?.focus?.({ preventScroll: true });
    };
    /* the window opens over the front card (a little bigger than it), kept inside the screen */
    const box = modal.querySelector('.sd-modal-card');
    const place2 = () => {
        const c = cards[current].getBoundingClientRect();
        const w = box.offsetWidth, h = box.offsetHeight, m = 12;
        const x = Math.min(Math.max(c.left + c.width / 2, w / 2 + m), innerWidth - w / 2 - m);
        const y = Math.min(Math.max(c.top + c.height / 2, h / 2 + m + 70), innerHeight - h / 2 - m);
        box.style.left = `${x}px`; box.style.top = `${y}px`;
    };
    window.addEventListener('resize', () => { if (!modal.hidden) place2(); }, { passive: true });
    const step = (d) => { const i = current + d; fill(i); pick(i); bring(i); };
    modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', close));
    $('sdmPrev').addEventListener('click', () => step(-1));
    $('sdmNext').addEventListener('click', () => step(1));
    document.addEventListener('keydown', (e) => {
        if (modal.hidden) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'Tab') {                           // keep focus inside the window
            const f = [...modal.querySelectorAll('a[href], button:not([disabled])')];
            const first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    /* ---------- the podium ---------- */
    cards.forEach((c, i) => {
        c.addEventListener('click', () => {
            if (Date.now() - lastMove < 250) return;      // the end of a drag, not a click
            const atFront = c.classList.contains('is-front');
            pick(i); bring(i); spin(c);
            clearTimeout(openTimer);
            openTimer = setTimeout(() => open(i), atFront || REDUCED ? 250 : 650);   // after it reaches the front
        });
        c.addEventListener('animationend', () => c.classList.remove('is-spin'));
    });
    $('sdPrev').addEventListener('click', () => turn(-1));
    $('sdNext').addEventListener('click', () => turn(1));
    stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); stage.querySelector('.sd-card.is-front')?.focus(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); stage.querySelector('.sd-card.is-front')?.focus(); }
    });

    /* drag (mouse or finger) to turn the podium */
    stage.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        drag = { x: e.clientX, rot, moved: false, id: e.pointerId };
        go();
    });
    stage.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; stage.setPointerCapture?.(drag.id); stage.classList.add('is-drag'); }
        if (drag.moved) rot = drag.rot - dx / (rx * 0.45);
    });
    const end = () => {
        if (!drag) return;
        if (drag.moved) { lastMove = Date.now(); target = Math.round(rot); }
        drag = null; stage.classList.remove('is-drag'); go();
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);

    /* turns by itself every few seconds while on screen, unless the visitor is using it */
    stage.addEventListener('pointerenter', () => { hover = true; });
    stage.addEventListener('pointerleave', () => { hover = false; });
    // auto-turn while on screen, round and round without stopping
    if (REDUCED) document.querySelectorAll('.sd-ticker animate').forEach(a => a.remove());
    // spotlights: turn each lamp toward the front card and shape its light cone to cover that card
    function aimLights() {
        const f = stage.querySelector('.sd-card.is-front') || stage.querySelector('.sd-card');
        if (!f || !sp) return;
        const box = sp.getBoundingClientRect(), c = f.getBoundingClientRect();
        const tx = c.left + c.width / 2 - box.left, ty = c.top + c.height * .55 - box.top;
        sp.style.setProperty('--pb', (c.bottom - box.top) + 'px');
        sp.style.setProperty('--pw', c.width + 'px');
        ['l', 'r'].forEach(k => {
            const lamp = sp.querySelector('.sp-lamp.' + k), beam = sp.querySelector('.sp-beam.' + k);
            if (!lamp.offsetParent) return;                                // phones show one lamp only
            const mx = lamp.offsetLeft + lamp.offsetWidth / 2, my = lamp.offsetTop;
            const a = Math.atan2(tx - mx, -(ty - my)) * 180 / Math.PI;      // 0° = up, clockwise
            lamp.style.transform = `rotate(${a - 180}deg)`;
            const len = lamp.offsetHeight - 6, r = a * Math.PI / 180;
            const lx = mx + Math.sin(r) * len, ly = my - Math.cos(r) * len;  // centre of the lens
            const d = Math.hypot(tx - lx, ty - ly);
            const spread = Math.atan((c.width / 2 + 16) / d) * 180 / Math.PI;
            beam.style.cssText = `--x:${lx}px;--y:${ly}px;--a:${a}deg;--sp:${spread}deg;--d:${d * 1.25}px`;
        });
    }
    requestAnimationFrame(aimLights);
    setTimeout(aimLights, 900);
    window.addEventListener('resize', aimLights);
    /* auto-turn: each product stays at the centre for HOLD ms after it arrives, then the next one comes;
       round and round without stopping. Waits while the visitor hovers, drags or has a product open. */
    const HOLD = 1750;
    let autoT = 0;
    function queueNext(wait = HOLD) {
        clearTimeout(autoT);
        if (REDUCED) return;
        autoT = setTimeout(() => {
            if (!visible || hover || drag || !modal.hidden || document.hidden) { queueNext(300); return; }
            turn(1);
        }, wait);
    }
    queueNext();

    measure(); place();
    window.addEventListener('resize', () => { measure(); place(); }, { passive: true });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) root.classList.add('is-in'); }, { threshold: 0.3 }).observe(stage);
    } else root.classList.add('is-in');
}
