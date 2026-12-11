'use client';
/* ==========================================================================
   ECOSYSTEM section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Ecosystem.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED, ico, initStarfield, onceVisible, orbitEngine, pexels, splitWords, whileVisible } from '@/lib/base';
import { ROLES } from '@/components/Roles/Roles';

export default function Ecosystem() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               1b. FYTSI ECOSYSTEM — "solar system" (prefix sx-)
               FYTSI is the sun; the four roles are planets orbiting it.
               Planet positions are animated by initEcosystem() in script.js.
               Click / hover a planet to see what that role gets (text comes from ROLES).
               ===================================================== */}
            <section className="sx" id="ecosystem" aria-labelledby="sxTitle">
                <canvas className="sx-stars" id="sxStars" aria-hidden="true" />
                <div className="sx-nebula n1" aria-hidden="true" />
                <div className="sx-nebula n2" aria-hidden="true" />
                <div className="sx-wrap">
                    <div className="sx-head">
                        <span className="sx-label"><i />The FYTSI Ecosystem</span>
                        <h2 className="sx-title" id="sxTitle">One Gym. Four Roles. <em>One Connected Platform.</em></h2>
                        <p className="sx-sub">Your gym works best when everyone works together. FYTSI connects owners, trainers, reception teams and members through role-based access — so everyday gym operations stay organised and everyone knows what they need to do.</p>
                    </div>
                    <div className="sx-grid">
                        <div className="sx-system" id="sxSystem">
                            {/* orbit paths (sizes set by script.js) */}
                            <svg className="sx-orbits" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
                                <defs>
                                    <radialGradient id="sxPlane" cx=".5" cy=".5" r=".5">
                                        <stop offset="0" stopColor="#FF6A00" stopOpacity=".2" />
                                        <stop offset=".55" stopColor="#E11D48" stopOpacity=".05" />
                                        <stop offset="1" stopColor="#000" stopOpacity="0" />
                                    </radialGradient>
                                </defs>
                                <ellipse cx="500" cy="500" rx="490" ry="490" fill="url(#sxPlane)" className="sx-plane" />
                                <ellipse className="sx-orbit faint" data-orbit="1" cx="500" cy="500" rx="0" ry="0" />
                                <ellipse className="sx-orbit faint" data-orbit="2" cx="500" cy="500" rx="0" ry="0" />
                                <ellipse className="sx-orbit main" data-orbit="0" cx="500" cy="500" rx="0" ry="0" />
                                <ellipse className="sx-orbit comet" data-orbit="0" cx="500" cy="500" rx="0" ry="0" pathLength="1000" />
                                <ellipse className="sx-orbit comet c2" data-orbit="2" cx="500" cy="500" rx="0" ry="0" pathLength="1000" />
                                <ellipse className="sx-orbit comet c3" data-orbit="1" cx="500" cy="500" rx="0" ry="0" pathLength="1000" />
                                <ellipse className="sx-orbit comet c4" data-orbit="0" cx="500" cy="500" rx="0" ry="0" pathLength="1000" />
                                <ellipse className="sx-orbit comet c5" data-orbit="2" cx="500" cy="500" rx="0" ry="0" pathLength="1000" />
                            </svg>
                            {/* the core */}
                            <div className="sx-sun" aria-hidden="true">
                                <span className="sx-corona" />
                                {' '}
                                <span className="sx-flare" />
                                {' '}
                                <span className="sx-wave" />
                                <span className="sx-wave w2" />
                                <span className="sx-wave w3" />
                                {' '}
                                <span className="sx-core">
                                    <svg className="sx-core-logo">
                                        <use href="#fy-logo" />
                                    </svg>
                                    {' '}
                                    <b>FYTSI</b>
                                    {' '}
                                    <small>One platform</small>
                                </span>
                            </div>
                            {/* small moons: four on each outer/inner orbit, rotating in opposite directions */}
                            <span className="sx-moon sm" data-orbit="1" data-speed="26" data-start="45" style={{ "--m": "#FF6A00" }} aria-hidden="true" />
                            {' '}
                            <span className="sx-moon sm" data-orbit="1" data-speed="26" data-start="135" style={{ "--m": "#FFD08A" }} aria-hidden="true" />
                            {' '}
                            <span className="sx-moon sm" data-orbit="1" data-speed="26" data-start="225" style={{ "--m": "#E11D48" }} aria-hidden="true" />
                            {' '}
                            <span className="sx-moon sm" data-orbit="1" data-speed="26" data-start="315" style={{ "--m": "#FFB020" }} aria-hidden="true" />
                            {' '}
                            <span className="sx-moon" data-orbit="2" data-speed="-70" data-start="20" style={{ "--m": "#FFD08A" }} aria-hidden="true" />
                            {' '}
                            <span className="sx-moon" data-orbit="2" data-speed="-70" data-start="110" style={{ "--m": "#E11D48" }} aria-hidden="true" />
                            {' '}
                            <span className="sx-moon" data-orbit="2" data-speed="-70" data-start="200" style={{ "--m": "#FFB020" }} aria-hidden="true" />
                            {' '}
                            <span className="sx-moon" data-orbit="2" data-speed="-70" data-start="290" style={{ "--m": "#FF6A00" }} aria-hidden="true" />
                            {/* four planets share one orbit, 90° apart, so they never overlap */}
                            <button className="sx-planet" type="button" data-role="owner" data-orbit="0" data-speed="48" data-start="90" style={{ "--c": "#FF6A00" }} aria-pressed="false" aria-label="Owner: Business control and reports">
                                <span className="sx-ball">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M3 3v18h18M7 14l4-4 3 3 5-6" />
                                    </svg>
                                </span>
                                {' '}
                                <span className="sx-name">Owner<small>Business control &amp; reports</small></span>
                            </button>
                            {' '}
                            <button className="sx-planet" type="button" data-role="trainer" data-orbit="0" data-speed="48" data-start="180" style={{ "--c": "#E11D48" }} aria-pressed="false" aria-label="Trainer: Workouts and member progress">
                                <span className="sx-ball">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />
                                    </svg>
                                </span>
                                {' '}
                                <span className="sx-name">Trainer<small>Workouts &amp; member progress</small></span>
                            </button>
                            {' '}
                            <button className="sx-planet" type="button" data-role="reception" data-orbit="0" data-speed="48" data-start="270" style={{ "--c": "#F59E0B" }} aria-pressed="false" aria-label="Reception: Memberships and check-ins">
                                <span className="sx-ball">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1" />
                                    </svg>
                                </span>
                                {' '}
                                <span className="sx-name">Reception<small>Memberships &amp; check-ins</small></span>
                            </button>
                            {' '}
                            <button className="sx-planet" type="button" data-role="member" data-orbit="0" data-speed="48" data-start="0" style={{ "--c": "#84CC16" }} aria-pressed="false" aria-label="Member: Fitness journey and account">
                                <span className="sx-ball">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" />
                                    </svg>
                                </span>
                                {' '}
                                <span className="sx-name">Member<small>Fitness journey &amp; account</small></span>
                            </button>
                        </div>
                        {/* Live role console: tabs (synced with the planets), headline, a mini app screen and feature chips.
                           Filled by initEcosystem() from ROLES + SCREENS below. */}
                        <div className="sx-panel" id="ecoPanel" aria-live="polite">
                            <div className="sx-tabs" role="tablist" aria-label="Choose a role">
                                {[['owner', 'Owner', '#FF6A00'], ['trainer', 'Trainer', '#E11D48'], ['reception', 'Reception', '#F59E0B'], ['member', 'Member', '#84CC16']].map(([k, n, c]) => (
                                    <button key={k} className="sx-tab" type="button" role="tab" data-role={k} style={{ '--c': c }} aria-selected="false">
                                        <i aria-hidden="true" />{n}<span className="sx-tab-bar" aria-hidden="true" />
                                    </button>
                                ))}
                            </div>
                            <div className="sx-stage">
                                <span className="sx-tag" id="ecoTag">Owner dashboard</span>
                                <h3 className="sx-quote" id="ecoQuote" />
                                <p className="sx-desc" id="ecoDesc" />
                                <div className="sx-device" aria-hidden="true">
                                    <div className="sx-dev-bar">
                                        <img className="sx-avatar" id="ecoAvatar" src="/images/gym-owner.webp" alt="" width="40" height="40" loading="lazy" />
                                        <div className="sx-dev-who"><b id="ecoWho">Owner</b><small id="ecoApp">FYTSI owner app</small></div>
                                        <span className="sx-live"><i />Live</span>
                                    </div>
                                    <div className="sx-toast" id="ecoToast" />
                                    <div className="sx-screen" id="ecoScreen" />
                                </div>
                                <ul className="sx-feats" id="ecoFeats" />
                                <div className="sx-panel-foot">
                                    <a className="sx-cta" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                        Book a free demo <span aria-hidden="true">→</span>
                                    </a>
                                    <span className="sx-hint"><i />Sample preview · tap a planet or tab</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where most of it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(initEcosystem);
}

export function initEcosystem() {
    const root = document.getElementById('ecosystem');
    const box = document.getElementById('sxSystem');
    if (!root || !box) return;

    const ORDER = ['owner', 'trainer', 'reception', 'member'];
    const CYCLE_MS = 6000;
    const planets = [...box.querySelectorAll('.sx-planet')];
    const tabs = [...root.querySelectorAll('.sx-tab')];
    const panel = document.getElementById('ecoPanel');
    const tagEl = document.getElementById('ecoTag');
    const quoteEl = document.getElementById('ecoQuote');
    const descEl = document.getElementById('ecoDesc');
    const featsEl = document.getElementById('ecoFeats');
    const screenEl = document.getElementById('ecoScreen');
    const avatarEl = document.getElementById('ecoAvatar');
    const whoEl = document.getElementById('ecoWho');
    const appEl = document.getElementById('ecoApp');
    const toastEl = document.getElementById('ecoToast');
    let current = null, timer = 0, userPicked = false, inView = false;

    const engine = orbitEngine(box, [...planets, ...box.querySelectorAll('.sx-moon')], {
        radii: [0.76, 0.48, 0.94],
        tilt: (w) => (w < 560 ? 0.84 : 0.7),
        ellipses: [...box.querySelectorAll('.sx-orbit')]
    });
    initStarfield(document.getElementById('sxStars'));
    splitWords(root.querySelector('.sx-title'));

    function fill(r, key) {
        const e = r.eco;
        tagEl.textContent = r.tag;
        quoteEl.textContent = e.quote;
        descEl.textContent = e.sum || e.desc;
        avatarEl.src = pexels(r.img, 160);
        whoEl.textContent = SCREENS[key].who;
        appEl.textContent = SCREENS[key].app;
        screenEl.innerHTML = SCREENS[key].html;
        screenEl.dataset.role = key;
        featsEl.innerHTML = e.feats.slice(0, 3).map((f, i) =>
            `<li style="--i:${i}"><span class="fi">${ico(f[0])}</span>${f[1]}</li>`).join('');
        toastEl.innerHTML = `<span class="fi">${ico(SCREENS[key].toast[0])}</span><div><b>${SCREENS[key].toast[1]}</b><small>${SCREENS[key].toast[2]}</small></div>`;
        toastEl.classList.remove('pop'); void toastEl.offsetWidth; toastEl.classList.add('pop');
        countUp(screenEl);
    }

    document.getElementById('ecoExplore')?.addEventListener('click', () => {
        if (window.fytsiOpenRole) window.fytsiOpenRole(root.dataset.role || 'owner');
    });

    function set(key, byUser) {
        const r = ROLES[key];
        if (!r) return;
        if (byUser) { userPicked = true; clearTimeout(timer); }
        if (key === current) return;

        const planet = planets.find(p => p.dataset.role === key);
        root.style.setProperty('--eco-c', planet.style.getPropertyValue('--c').trim());
        root.style.setProperty('--eco-c2', r.c[1]);
        root.dataset.role = key;
        const exp = document.getElementById('ecoExplore');
        if (exp) exp.querySelector('.sx-explore-txt').textContent = `Explore ${r.short.toLowerCase()}`;
        planets.forEach(p => { const on = p === planet; p.classList.toggle('is-active', on); p.setAttribute('aria-pressed', String(on)); });
        tabs.forEach(t => { const on = t.dataset.role === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });

        if (current === null || REDUCED) fill(r, key);
        else {
            panel.classList.add('is-swapping');
            setTimeout(() => { fill(r, key); panel.classList.remove('is-swapping'); }, 280);
        }
        current = key;
        schedule();
        if (byUser && window.fytsiPlatformSwitch) window.fytsiPlatformSwitch(key);   // keep the open role panel in sync
    }
    window.fytsiSetEco = k => set(k, true);

    function schedule() {
        clearTimeout(timer);
        const cycling = !userPicked && inView && !REDUCED;
        panel.classList.toggle('is-cycling', cycling);
        if (cycling) { panel.classList.remove('restart'); void panel.offsetWidth; panel.classList.add('restart'); }
        if (!cycling) return;
        timer = setTimeout(() => set(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length], false), CYCLE_MS);
    }

    tabs.forEach(t => t.addEventListener('click', () => set(t.dataset.role, true)));
    planets.forEach(p => {
        p.addEventListener('click', () => set(p.dataset.role, true));
        p.addEventListener('pointerenter', e => { engine.hold = true; if (e.pointerType === 'mouse') set(p.dataset.role, true); });
        p.addEventListener('pointerleave', () => { engine.hold = false; });
        p.addEventListener('focus', () => { engine.hold = true; });
        p.addEventListener('blur', () => { engine.hold = false; });
    });

    // warm the cache so switching roles never shows an empty avatar
    onceVisible(root, el => {
        el.classList.add('is-in');
        ORDER.forEach(k => { new Image().src = pexels(ROLES[k].img, 160); });
    }, 0.15);
    whileVisible(root, v => { inView = v; schedule(); }, '0px');
    set('owner', false);
}

/* Counts every [data-count] number up from 0 (keeps Indian digit grouping) */
function countUp(el) {
    el.querySelectorAll('[data-count]').forEach(n => {
        const end = +n.dataset.count, pre = n.dataset.pre || '', t0 = performance.now(), dur = 1100;
        const fmt = v => pre + Math.round(v).toLocaleString('en-IN');
        if (REDUCED) { n.textContent = fmt(end); return; }
        const step = t => {
            const k = Math.min(1, (t - t0) / dur);
            n.textContent = fmt(end * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

/* Mini app screens shown inside the console (illustrative sample data) */
const SCREENS = {
    owner: {
        who: 'Owner dashboard', app: 'Today · all branches',
        toast: ['receipt', '₹1,500 received', 'UPI · just now'],
        html: `
<div class="xq-kpi"><small>Collections this month</small><b data-count="248500" data-pre="₹">₹0</b><em>▲ 12%</em></div>
<div class="xq-bars">${[38, 52, 45, 64, 58, 76, 92].map((h, i) => `<span style="--h:${h}%;--i:${i}"><i>${'MTWTFSS'[i]}</i></span>`).join('')}</div>
<div class="xq-mini"><div><b data-count="312">0</b><small>Active members</small></div><div><b data-count="18">0</b><small>Renewals this week</small></div><div><b data-count="86">0</b><small>Check-ins today</small></div></div>`
    },
    trainer: {
        who: 'Coach Arjun', app: '3 assigned members',
        toast: ['trend', 'Ananya hit a new PR', 'Deadlift · 2 min ago'],
        html: `
<ul class="xq-list">${[['Ananya', 'Upper body · Day 3', 82], ['Riya', 'Cardio & core', 64], ['Kavya', 'Leg day · Day 5', 45]].map(([n, w, p], i) =>
            `<li style="--i:${i}"><span class="xq-av">${n[0]}</span><div><b>${n}</b><small>${w}</small><span class="xq-prog"><i style="--p:${p}%"></i></span></div><em>${p}%</em></li>`).join('')}</ul>`
    },
    reception: {
        who: 'Front desk', app: 'QR check-in open',
        toast: ['qr', 'Rahul checked in', 'QR scan · just now'],
        html: `
<div class="xq-desk">
  <div class="xq-qr"><svg viewBox="0 0 21 21">${qrCells()}</svg><span class="xq-scan"></span></div>
  <ul class="xq-feed">${[['Rahul S.', 'Checked in', '6:42 AM'], ['Meera K.', 'Paid · UPI', '6:38 AM'], ['Vikram P.', 'Checked in', '6:31 AM']].map(([n, s, t], i) =>
            `<li style="--i:${i}"><i></i><div><b>${n}</b><small>${s}</small></div><em>${t}</em></li>`).join('')}</ul>
</div>
<div class="xq-mini"><div><b data-count="86">0</b><small>Check-ins</small></div><div><b data-count="4">0</b><small>New sign-ups</small></div></div>`
    },
    member: {
        who: 'Ananya', app: 'Member app',
        toast: ['dumbbell', 'Workout assigned', 'From Coach Arjun'],
        html: `
<div class="xq-card"><small>FYTSI · Membership</small><b>Quarterly plan</b><span>Active · 48 days left</span><i class="xq-chip"></i></div>
<div class="xq-row">
  <div class="xq-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5"/><circle class="on" cx="18" cy="18" r="15.5" pathLength="100" style="--p:80"/></svg><b>4/5</b></div>
  <div><small>This week</small><b>4 workouts done</b><span>Today: Upper body · 45 min</span></div>
</div>`
    }
};

/* a small fixed QR-like pattern: three finder squares + scattered cells */
function qrCells() {
    let out = '';
    const finder = (x, y) => `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z" fill-rule="evenodd"/>`;
    out += finder(0, 0) + finder(14, 0) + finder(0, 14);
    let seed = 7;
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
        seed = (seed * 9301 + 49297) % 233280;
        if (seed / 233280 > .55) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return out;
}
