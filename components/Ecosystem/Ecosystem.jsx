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
                        {/* Details of the selected role (filled by script.js from ROLES) */}
                        <div className="sx-panel" id="ecoPanel" aria-live="polite">
                            <div className="sx-photo">
                                <img id="ecoImg" src={"https://images.pexels.com/photos/8933584/pexels-photo-8933584.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="Clean, modern gym floor managed with the FYTSI owner dashboard" width="900" height="600" loading="lazy" />
                                {' '}
                                <span className="sx-tag" id="ecoTag">Owner dashboard</span>
                            </div>
                            <div className="sx-panel-body">
                                <h3 className="sx-quote" id="ecoQuote" />
                                <p className="sx-desc" id="ecoDesc" />
                                <div className="sx-feats-row">
                                    <ul className="sx-feats" id="ecoFeats" />
                                    <button className="sx-more" id="ecoMore" type="button" aria-expanded="false" aria-label="Show more features">
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="sx-panel-foot">
                                    <div className="sx-btns">
                                        <a className="sx-cta" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                            Book a free demo{' '}
                                            <span aria-hidden="true">→</span>
                                        </a>
                                    </div>
                                    <span className="sx-hint"><i />Tap a role to see what it includes</span>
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
    const panel = document.getElementById('ecoPanel');
    const imgEl = document.getElementById('ecoImg');
    const tagEl = document.getElementById('ecoTag');
    const quoteEl = document.getElementById('ecoQuote');
    const descEl = document.getElementById('ecoDesc');
    const featsEl = document.getElementById('ecoFeats');
    let current = null, timer = 0, userPicked = false, inView = false;

    const engine = orbitEngine(box, [...planets, ...box.querySelectorAll('.sx-moon')], {
        radii: [0.76, 0.48, 0.94],
        tilt: (w) => (w < 560 ? 0.84 : 0.7),
        ellipses: [...box.querySelectorAll('.sx-orbit')]
    });
    initStarfield(document.getElementById('sxStars'));
    splitWords(root.querySelector('.sx-title'));

    function fill(r) {
        const e = r.eco;
        tagEl.textContent = r.tag;
        quoteEl.textContent = e.quote;
        descEl.innerHTML = `<span class="d-full">${e.desc}</span><span class="d-short">${e.sum || e.desc}</span>`;
        imgEl.src = pexels(e.img, 1100);
        imgEl.alt = e.alt;
        imgEl.style.objectPosition = e.pos || 'center 30%';
        featsEl.innerHTML = e.feats.map((f, i) =>
            `<li style="--i:${i}"><span class="fi">${ico(f[0])}</span><h4><span class="d-full">${f[1]}</span><span class="d-short">${f[2] || f[1]}</span></h4></li>`).join('');
        panel.classList.remove('feats-open');
        if (moreBtn) { moreBtn.setAttribute('aria-expanded', 'false'); moreBtn.setAttribute('aria-label', 'Show more features'); }
    }

    /* phones: 2 features first; the arrow button shows the other 2 */
    const moreBtn = document.getElementById('ecoMore');
    moreBtn?.addEventListener('click', () => {
        const on = panel.classList.toggle('feats-open');
        moreBtn.setAttribute('aria-expanded', String(on));
        moreBtn.setAttribute('aria-label', on ? 'Show fewer features' : 'Show more features');
    });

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
        root.dataset.role = key;
        const exp = document.getElementById('ecoExplore');
        if (exp) exp.querySelector('.sx-explore-txt').textContent = `Explore ${r.short.toLowerCase()}`;
        planets.forEach(p => { const on = p === planet; p.classList.toggle('is-active', on); p.setAttribute('aria-pressed', String(on)); });

        if (current === null || REDUCED) fill(r);
        else {
            panel.classList.add('is-swapping');
            setTimeout(() => { fill(r); panel.classList.remove('is-swapping'); }, 300);
        }
        current = key;
        schedule();
        if (byUser && window.fytsiPlatformSwitch) window.fytsiPlatformSwitch(key);   // keep the open role panel in sync
    }
    window.fytsiSetEco = k => set(k, true);

    function schedule() {
        clearTimeout(timer);
        if (userPicked || !inView || REDUCED) return;
        timer = setTimeout(() => set(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length], false), CYCLE_MS);
    }

    planets.forEach(p => {
        p.addEventListener('click', () => set(p.dataset.role, true));
        p.addEventListener('pointerenter', e => { engine.hold = true; if (e.pointerType === 'mouse') set(p.dataset.role, true); });
        p.addEventListener('pointerleave', () => { engine.hold = false; });
        p.addEventListener('focus', () => { engine.hold = true; });
        p.addEventListener('blur', () => { engine.hold = false; });
    });

    // warm the cache so switching roles never shows an empty photo
    onceVisible(root, el => {
        el.classList.add('is-in');
        ORDER.forEach(k => { new Image().src = pexels(ROLES[k].eco.img, 1100); });
    }, 0.15);
    whileVisible(root, v => { inView = v; schedule(); }, '0px');
    set('owner', false);
}
