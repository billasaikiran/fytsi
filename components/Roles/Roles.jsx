'use client';
/* ==========================================================================
   ROLES section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Roles.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED, ico, onceVisible, pexels, splitWords, waLink, winScroll } from '@/lib/base';

export default function Roles() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               3. FOUR ROLES  (photo cards; "Explore" opens that role in #platform below)
               ===================================================== */}
            <section id="roles" className="rl" aria-labelledby="rolesTitle">
                <div className="wrap rl-wide">
                    <div className="rl-head">
                        <span className="rl-label"><i />Built for every role in your gym</span>
                        <h2 className="rl-title" id="rolesTitle">One connected platform. <em>Four role-based experiences.</em></h2>
                        <p className="rl-sub">
                            FYTSI gives owners, trainers, reception teams and members their own role-based access on one connected platform.
                        </p>
                    </div>
                    <div className="rl-grid" id="rlGrid">
                        <article className="rl-card" data-role="owner" style={{ "--c": "#FF6A00" }}>
                            <div className="rl-media">
                                <img src={"/images/gym-owner.webp"} alt="Gym owner smiling at the front desk with a tablet" style={{ objectPosition: "center 20%" }} width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For gym owners</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Gym Owner</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Your Gym. Your Numbers. Your Control.</p>
                                        <ul className="rl-chips">
                                            <li>Revenue overview</li>
                                            <li>Attendance reports</li>
                                            <li>Upcoming renewals</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore more{' '}
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M5 12h14M13 6l6 6-6 6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                        <article className="rl-card" data-role="trainer" style={{ "--c": "#E11D48" }}>
                            <div className="rl-media">
                                <img src={"/images/gym-trainer.webp"} alt="Trainer guiding a member through a dumbbell curl" width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For personal trainers</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Trainer</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Coach with Clarity. Track Every Step Forward.</p>
                                        <ul className="rl-chips">
                                            <li>Assigned members</li>
                                            <li>Workout plans</li>
                                            <li>Progress tracking</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore more{' '}
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M5 12h14M13 6l6 6-6 6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                        <article className="rl-card" data-role="reception" style={{ "--c": "#F59E0B" }}>
                            <div className="rl-media">
                                <img src={"/images/gym-reception.webp"} alt="Receptionist showing the FYTSI QR check-in screen at the front desk" width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For the front desk</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Reception</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Your Front Desk. Simplified.</p>
                                        <ul className="rl-chips">
                                            <li>Member registration</li>
                                            <li>QR check-in</li>
                                            <li>Payment records</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore more{' '}
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M5 12h14M13 6l6 6-6 6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                        <article className="rl-card" data-role="member" style={{ "--c": "#84CC16" }}>
                            <div className="rl-media">
                                <img src={"/images/gym-member.webp"} alt="Smiling gym member riding an exercise bike" width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For gym members</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Member</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Your Fitness Journey. In Your Hands.</p>
                                        <ul className="rl-chips">
                                            <li>Digital membership</li>
                                            <li>QR attendance</li>
                                            <li>Assigned workouts</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore more{' '}
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M5 12h14M13 6l6 6-6 6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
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
    safely(initRolesAndPlatform);
}

/* Content for the ecosystem panel and the role details (opened from the role cards).
   Each feature = [icon, title, text]. img = Pexels photo id (free licence). */
export const ROLES = {
    owner: {
        eco: { img: '/images/eco-owner.webp?w=', pos: '65% center', alt: "Gym owner reviewing a rising revenue chart on a laptop",
            quote: 'Your Gym. Your Numbers. Your Control.',
            desc: 'See what is happening in your business without waiting for end-of-day updates. FYTSI brings key gym information into one owner dashboard, helping you monitor collections, memberships, attendance and business performance.',
            sum: 'Collections, memberships and attendance in one owner dashboard.',
            feats: [['chart', 'Revenue overview', 'Revenue'], ['users', 'Active memberships', 'Memberships'], ['trend', 'Attendance reports', 'Attendance'], ['calendar', 'Upcoming renewals', 'Renewals']] },
        c: ['#FF6A00', '#FF9A3D'], tag: 'Owner dashboard', label: 'Gym Owner · Business control & reports', short: 'Owner',
        title: 'Your Gym. Your Numbers. Your Control.',
        quote: 'See what is happening in your business without waiting for end-of-day updates.',
        desc: 'FYTSI brings key gym information into one owner dashboard, helping you monitor collections, memberships, attendance and business performance.',
        sum: 'Collections, memberships and attendance in one owner dashboard.',
        img: '/images/gym-owner.webp?w=', pos: 'center 20%', alt: 'Gym owner smiling at the front desk with a tablet',
        feats: [
            ['chart', 'Revenue Overview', 'Review recorded collections for your gym in one place.'],
            ['users', 'Active Memberships', 'See which memberships are active at a glance.'],
            ['trend', 'Attendance Reports', 'Review QR-based attendance records for your members.'],
            ['receipt', 'Pending Payments', 'Keep track of dues that are still to be collected.'],
            ['calendar', 'Upcoming Renewals', 'See which memberships are coming up for renewal.']
        ]
    },
    trainer: {
        eco: { img: '/images/eco-trainer.webp?w=', pos: '60% center', alt: "Coach correcting a member's form during a resistance band exercise",
            quote: 'Coach with Clarity. Track Every Step Forward.',
            desc: 'Give trainers the tools to organise member workouts, guide training and follow progress. Keep plans and member activity accessible, so coaching can be more consistent and personal.',
            sum: 'Organise workouts and follow member progress.',
            feats: [['users', 'Assigned members', 'Members'], ['list', 'Workout plans', 'Workouts'], ['trend', 'Progress tracking', 'Progress'], ['message', 'Coaching records', 'Records']] },
        c: ['#E11D48', '#FF5A6E'], tag: 'Trainer tools', label: 'Trainer · Workouts & member progress', short: 'Trainer',
        title: 'Coach with Clarity. Track Every Step Forward.',
        quote: 'Give trainers the tools to organise member workouts, guide training and follow progress.',
        desc: 'Keep plans and member activity accessible, so coaching can be more consistent and personal.',
        sum: 'Organise workouts and follow member progress.',
        img: '/images/gym-trainer.webp?w=', pos: 'center 25%', alt: 'Trainer guiding a member through a dumbbell curl',
        feats: [
            ['users', 'Assigned Members', 'See the members assigned to you.'],
            ['list', 'Workout Plans', 'Organise and assign workout plans to members.'],
            ['trend', 'Progress Tracking', 'Follow member progress over time.'],
            ['message', 'Coaching Records', 'Keep coaching notes and member activity in one place.']
        ]
    },
    reception: {
        eco: { img: '/images/eco-reception.webp?w=', pos: '55% center', alt: "Receptionist helping a member check in with a QR code at the front desk",
            quote: 'Your Front Desk. Simplified.',
            desc: 'Make daily reception tasks easier. Register members, check membership details, record payments and manage QR-based attendance from a simple workflow.',
            sum: 'Registration, QR check-in and payment records in one workflow.',
            feats: [['userplus', 'Member registration', 'Registration'], ['qr', 'QR check-in', 'QR check-in'], ['calendar', 'Membership status', 'Membership'], ['receipt', 'Payment records', 'Payments']] },
        c: ['#F59E0B', '#FFC24D'], tag: 'Reception desk', label: 'Reception · Memberships & check-ins', short: 'Reception',
        title: 'Your Front Desk. Simplified.',
        quote: 'Make daily reception tasks easier.',
        desc: 'Register members, check membership details, record payments and manage QR-based attendance from a simple workflow.',
        sum: 'Registration, QR check-in and payment records in one workflow.',
        img: '/images/gym-reception.webp?w=', pos: 'center 25%', alt: 'Receptionist showing the FYTSI QR check-in screen at the front desk',
        feats: [
            ['userplus', 'Member Registration', 'Register new members at the counter.'],
            ['qr', 'QR Check-In', 'Manage QR-based attendance for members.'],
            ['calendar', 'Membership Status', 'Check a member’s membership details.'],
            ['receipt', 'Payment Records', 'Record cash and UPI payments and review payment history.']
        ]
    },
    member: {
        eco: { img: '/images/eco-member.webp?w=', pos: '60% center', alt: "Gym member smiling at her phone between sets",
            quote: 'Your Fitness Journey. In Your Hands.',
            desc: 'Give members a simple place to stay connected with their gym. Access membership details, check in with QR, view assigned workouts and follow fitness progress — based on the features enabled by their gym.',
            sum: 'Membership, QR check-in and workouts, based on their gym’s plan.',
            feats: [['calendar', 'Digital membership', 'Membership'], ['qr', 'QR attendance', 'QR check-in'], ['dumbbell', 'Assigned workouts', 'Workouts'], ['trend', 'Progress history', 'Progress']] },
        c: ['#84CC16', '#A3E635'], tag: 'Member experience', label: 'Member · Fitness journey & account', short: 'Member',
        title: 'Your Fitness Journey. In Your Hands.',
        quote: 'Give members a simple place to stay connected with their gym.',
        desc: 'Access membership details, check in with QR, view assigned workouts and follow fitness progress — based on the features enabled by their gym.',
        sum: 'Membership, QR check-in and workouts, based on their gym’s plan.',
        img: '/images/gym-member.webp?w=', pos: 'center 25%', alt: 'Smiling gym member riding an exercise bike',
        feats: [
            ['calendar', 'Digital Membership', 'View membership details anytime.'],
            ['qr', 'QR Attendance', 'Check in at the gym with a QR code.'],
            ['dumbbell', 'Assigned Workouts', 'See the workouts assigned by the trainer.'],
            ['trend', 'Progress History', 'Follow fitness progress over time.']
        ]
    }
};

export const ROLE_ORDER = ['owner', 'trainer', 'reception', 'member'];

/* Role cards + role details.
   The details (#platform) stay closed until a visitor clicks a card or its
   "Explore … app" button; then they slide open below the cards. */
export function initRolesAndPlatform() {
    const roles = document.getElementById('roles');
    const root = document.getElementById('platform');
    const cards = [...document.querySelectorAll('.rl-card')];
    if (!roles || !root || !cards.length) return;

    const $ = id => document.getElementById(id);
    const el = { label: $('pfLabel'), title: $('pfTitle'), quote: $('pfQuote'), desc: $('pfDesc'), feats: $('pfFeats'), img: $('pfImg'), tag: $('pfTag'), chips: $('pfChips'), demo: $('pfDemo'), next: $('pfNext'), more: $('pfMore'), nodes: $('pfNodes'), fill: $('pfNodesFill') };
    let current = null;
    const smooth = REDUCED ? 'auto' : 'smooth';

    splitWords(roles.querySelector('.rl-title'));
    cards.forEach((c, i) => c.style.setProperty('--i', i));
    onceVisible(roles, r => r.classList.add('is-in'), 0.12);

    /* Role switcher nodes above the photo + text */
    const NODE_ICON = { owner: 'chart', trainer: 'dumbbell', reception: 'qr', member: 'trend' };
    const NODE_NAME = { owner: 'Owner', trainer: 'Trainer', reception: 'Reception', member: 'Member' };
    if (el.nodes) {
        ROLE_ORDER.forEach((k, i) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'pf-node'; b.dataset.role = k; b.setAttribute('role', 'tab');
            b.style.setProperty('--nc', ROLES[k].c[0]); b.style.setProperty('--nc2', ROLES[k].c[1]); b.style.setProperty('--i', i);
            b.innerHTML = `<span class="pf-node-dot">${ico(NODE_ICON[k])}</span><span class="pf-node-txt">${NODE_NAME[k]}</span>`;
            b.addEventListener('click', () => { if (k !== current) { current = k; render(k); reveal(cardOf(k)); } });
            el.nodes.appendChild(b);
        });
    }

    const shownFeats = () => (window.matchMedia('(max-width: 600px), (orientation: portrait) and (max-width: 1024px)').matches ? 2 : 3);
    function render(key) {
        const r = ROLES[key];
        if (window.fytsiSetEco) window.fytsiSetEco(key);      // orbit section follows the chosen role
        if (el.nodes) {
            const idx = ROLE_ORDER.indexOf(key);
            el.nodes.querySelectorAll('.pf-node').forEach((n, i) => {
                const on = n.dataset.role === key;
                n.classList.toggle('is-on', on);
                n.classList.toggle('is-past', i < idx);
                n.setAttribute('aria-selected', String(on));
            });
            el.fill.style.width = `${(idx / (ROLE_ORDER.length - 1)) * 100}%`;
        }
        root.style.setProperty('--p1', r.c[0]);
        root.style.setProperty('--p2', r.c[1]);
        el.label.textContent = r.label;
        el.title.textContent = r.title;
        el.quote.textContent = r.quote;
        el.desc.innerHTML = `<span class="d-full">${r.desc}</span><span class="d-short">${r.sum || r.desc}</span>`;
        el.tag.textContent = r.tag;
        el.img.src = pexels(r.img, 1100);
        el.img.alt = r.alt;
        el.img.style.objectPosition = r.pos || '';
        el.feats.innerHTML = r.feats.map(f => `<li class="pf-feat"><span class="fi">${ico(f[0])}</span><div><h4>${f[1]}</h4><p>${f[2]}</p></div></li>`).join('');
        root.classList.remove('feats-open');
        el.more?.setAttribute('aria-expanded', 'false');
        if (el.more) el.more.querySelector('span').textContent = `Show more (${Math.max(r.feats.length - shownFeats(), 0)})`;
        el.chips.innerHTML = r.feats.slice(0, 3).map(f => `<span class="pf-chip"><i>${ico(f[0])}</i>${f[1]}</span>`).join('');
        el.demo.href = waLink(`Hi FYTSI! I'd like a free demo of the ${r.tag.toLowerCase()} for my gym.`);
        const next = ROLE_ORDER[(ROLE_ORDER.indexOf(key) + 1) % ROLE_ORDER.length];
        el.next.dataset.role = next;
        el.next.innerHTML = `Next: ${ROLES[next].short} <span aria-hidden="true">→</span>`;
        cards.forEach(c => {
            const on = c.dataset.role === key;
            c.classList.toggle('is-active', on);
            c.querySelector('.rl-cta')?.setAttribute('aria-expanded', String(on));
        });
        if (window.gsap && !REDUCED) {
            const clear = 'transform,opacity';
            gsap.fromTo('#pfImg', { scale: 1.12, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out', clearProps: clear });
            gsap.fromTo('.pf-meta > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .7, stagger: .08, ease: 'power3.out', clearProps: clear });
            gsap.fromTo('#pfFeats .pf-feat', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, stagger: .06, delay: .15, ease: 'power3.out', clearProps: clear });
            gsap.fromTo('.pf-chip', { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: .6, stagger: .1, delay: .35, ease: 'power3.out', clearProps: clear });
        }
    }

    function open(key) {
        if (!ROLES[key]) return;
        const wasOpen = root.classList.contains('is-open');
        if (key !== current || !wasOpen) { current = key; render(key); }
        reveal(cardOf(key));
        root.classList.add('is-open');
        root.removeAttribute('inert');
        root.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => winScroll(root, 'start'));
    }

    window.fytsiOpenRole = key => open(key);
    /* #role-owner, #role-trainer, #role-reception, #role-member (Platform menu links, also from other pages)
       open that role's details page straight away; the address then goes back to #roles so the same link works again */
    const openFromHash = () => {
        const m = location.hash.match(/^#role-(owner|trainer|reception|member)$/);
        if (!m) return;
        history.replaceState(null, '', location.pathname + location.search + '#roles');
        open(m[1]);
    };
    setTimeout(openFromHash, 0);   // after the rest of this setup has run (coming from another page)
    window.addEventListener('hashchange', openFromHash);
    window.fytsiPlatformSwitch = key => {
        if (!root.classList.contains('is-open') || key === current || !ROLES[key]) return;
        current = key; render(key); reveal(cardOf(key));
    };

    function close() {
        const card = cards.find(c => c.dataset.role === current);
        root.classList.remove('is-open');
        root.setAttribute('inert', '');
        root.setAttribute('aria-hidden', 'true');
        cards.forEach(c => c.classList.remove('is-active'));
        current = null;
        reveal(null);
        if (card) winScroll(card, 'center');
    }

    /* Photo cards: the glass details panel slides up on hover (laptop),
       automatically when the card is on screen (phones), or on tap.
       Cards no longer jump down the page. */
    /* Only ONE card shows its glass panel at a time. At rest that is the card
       whose app is open below (or none); hovering / tapping / scrolling to a
       card shows that one instead and closes all the others. */
    const touch = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cardOf = key => cards.find(c => c.dataset.role === key) || null;
    const reveal = card => cards.forEach(c => c.classList.toggle('is-reveal', c === card));
    const rest = () => reveal(cardOf(current));

    /* phones: compact 2x2 photo tiles; a tap opens that role's full panel directly */
    const compact = window.matchMedia('(max-width: 600px), (orientation: portrait) and (max-width: 1024px)');
    if (touch && 'IntersectionObserver' in window) {
        const seen = new Map();
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => seen.set(e.target, e.intersectionRatio));
            if (root.classList.contains('is-open')) return;      // the opened role stays shown
            let best = null, top = 0.6;
            seen.forEach((r, c) => { if (r >= top) { top = r; best = c; } });
            if (!compact.matches) reveal(best);
        }, { threshold: [0, 0.25, 0.6, 0.8, 1] });
        cards.forEach(c => io.observe(c));
    }
    cards.forEach(card => {
        card.tabIndex = 0;
        card.querySelector('.rl-cta')?.addEventListener('click', e => { e.stopPropagation(); open(card.dataset.role); });
        if (!touch) {
            card.addEventListener('mouseenter', () => reveal(card));
            card.addEventListener('mouseleave', rest);
        } else {
            card.addEventListener('click', () => (compact.matches ? open(card.dataset.role) : reveal(card)));
        }
        card.addEventListener('focus', () => reveal(card));
        card.addEventListener('blur', () => { if (!touch) rest(); });
    });
    el.more?.addEventListener('click', () => {
        const on = root.classList.toggle('feats-open');
        el.more.setAttribute('aria-expanded', String(on));
        el.more.querySelector('span').textContent = on ? 'Show less' : `Show more (${Math.max(ROLES[current].feats.length - shownFeats(), 0)})`;
        if (on && window.gsap && !REDUCED) gsap.fromTo(`#pfFeats .pf-feat:nth-child(n+${shownFeats() + 1})`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, stagger: .07, ease: 'power3.out', clearProps: 'transform,opacity' });
        if (!on) winScroll(el.feats, 'nearest');
    });
    $('pfClose').addEventListener('click', close);
    el.next.addEventListener('click', () => open(el.next.dataset.role));
    root.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
