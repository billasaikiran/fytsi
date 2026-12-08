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
                        <h2 className="rl-title" id="rolesTitle">One gym management app. <em>Four roles. Zero chaos.</em></h2>
                        <p className="rl-sub">
                            Gym management software with a dedicated app for owners, personal trainers, front desk staff and members, all synced in real time.
                        </p>
                    </div>
                    <div className="rl-grid" id="rlGrid">
                        <article className="rl-card" data-role="owner" style={{ "--c": "#FF6A00" }}>
                            <div className="rl-media">
                                <img src={"https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000"} srcSet={"https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000 1000w"} sizes="(max-width: 767px) 100vw, 1000px" alt="Smiling gym owner standing confidently on his gym floor" style={{ objectPosition: "center 20%" }} width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For gym owners</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Gym Owner App</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Revenue, live attendance and upcoming renewals in one dashboard, wherever you are.</p>
                                        <ul className="rl-chips">
                                            <li>Revenue</li>
                                            <li>Attendance</li>
                                            <li>Renewals</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore owner app{' '}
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
                                <img src={"https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000"} srcSet={"https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000 1000w"} sizes="(max-width: 767px) 100vw, 1000px" alt="Personal trainer coaching a client through a dumbbell workout with the Fytsi trainer app" width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For personal trainers</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Personal Trainer App</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Build plans in a minute and follow every set, metric and missed session from the floor.</p>
                                        <ul className="rl-chips">
                                            <li>Workout plans</li>
                                            <li>Diet targets</li>
                                            <li>Progress</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore trainer app{' '}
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
                                <img src={"https://images.pexels.com/photos/3757941/pexels-photo-3757941.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000"} srcSet={"https://images.pexels.com/photos/3757941/pexels-photo-3757941.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/3757941/pexels-photo-3757941.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/3757941/pexels-photo-3757941.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000 1000w"} sizes="(max-width: 767px) 100vw, 1000px" alt="Gym member at the reception desk, checked in with the Fytsi gym reception software" width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For the front desk</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Reception App</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Onboard walk-ins in two minutes, verify with one QR scan and send instant digital receipts.</p>
                                        <ul className="rl-chips">
                                            <li>QR check-in</li>
                                            <li>Memberships</li>
                                            <li>Payments</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore reception app{' '}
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
                                <img src={"https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000"} srcSet={"https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1000 1000w"} sizes="(max-width: 767px) 100vw, 1000px" alt="Gym member checking her workout plan on the Fytsi gym member app between sets" width="800" height="620" loading="lazy" />
                                {' '}
                                <span className="rl-for">For gym members</span>
                            </div>
                            <div className="rl-body">
                                <h3 className="rl-sr">Gym Member App</h3>
                                <div className="rl-more">
                                    <div>
                                        <p>Today’s workout, one-tap logging, QR entry and progress, all in the member’s pocket.</p>
                                        <ul className="rl-chips">
                                            <li>Workouts</li>
                                            <li>Progress</li>
                                            <li>Membership</li>
                                        </ul>
                                        <button className="rl-cta" type="button" aria-controls="platform" aria-expanded="false">
                                            Explore member app{' '}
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
        eco: { img: 8933584, pos: 'center 55%', alt: 'Clean, modern gym floor run with the Fytsi owner app',
            quote: 'See your entire business in real time.',
            desc: 'Track revenue, pending dues, live attendance and upcoming renewals — from anywhere, the moment they happen.',
            sum: 'Revenue, dues and attendance, live on your phone.',
            feats: [['chart', 'Real-time revenue', 'Live revenue'], ['bell', 'Dues & auto reminders', 'Auto reminders'], ['users', 'Live attendance', 'Attendance'], ['calendar', 'Renewal forecasts', 'Renewals']] },
        c: ['#FF6A00', '#FF9A3D'], tag: 'Gym owner app', label: 'Gym Owner App · 6 tools', short: 'Owner app',
        title: 'Your whole gym, on one screen.',
        quote: '“Fytsi is more than an app. It’s the digital heart of your gym.”',
        desc: 'Track revenue, pending dues, live attendance and membership renewals from one gym owner app, at the gym or anywhere else.',
        sum: 'Revenue, dues, attendance and renewals, live on your phone.',
        img: 29526382, pos: 'center 20%', alt: 'Smiling gym owner standing confidently on his gym floor',
        feats: [
            ['chart', 'Real-Time Revenue Tracking', 'Track collections, pending dues and monthly growth instantly.'],
            ['users', 'Live Floor Occupancy', 'Know exactly how many members are training right now.'],
            ['calendar', 'Renewal Forecasting', 'Spot expiring memberships before revenue slips away.'],
            ['shield', 'Staff & Trainer Oversight', 'Monitor trainer assignments and reception activity effortlessly.'],
            ['bell', 'Automated Payment Reminders', 'Reduce awkward follow-ups with timely digital alerts.'],
            ['building', 'Multi-Branch Ready', 'Switch between gym locations from a single owner login.']
        ]
    },
    trainer: {
        eco: { img: 3912468, pos: 'center 30%', alt: 'Personal trainer showing clients their workout stats on a phone',
            quote: 'Coach every client, not paperwork.',
            desc: 'Build workout plans in minutes, share diet targets and track every client’s progress straight from your phone.',
            sum: 'Plan workouts and track every client’s progress.',
            feats: [['list', 'Custom workout plans', 'Workout plans'], ['trend', 'Client progress tracking', 'Client progress'], ['leaf', 'Diet & nutrition targets', 'Diet targets'], ['bell', 'Missed-session alerts', 'Missed sessions']] },
        c: ['#E11D48', '#FF5A6E'], tag: 'Personal trainer app', label: 'Trainer App · 6 tools', short: 'Trainer app',
        title: 'Coach more. Write less.',
        quote: '“Spend less time on paper charts and more time coaching on the floor.”',
        desc: 'Build structured workout plans, share diet targets and watch every client improve, all from your phone.',
        sum: 'Build workout plans and track every client’s progress.',
        img: 33846716, alt: 'Personal trainer coaching a client through a dumbbell workout with the Fytsi trainer app',
        feats: [
            ['list', 'Custom Workout Plans', 'Create and assign tailored routines in under 60 seconds.'],
            ['dumbbell', 'Exercise Library', 'Clear sets, reps, rest timers and form cues on mobile.'],
            ['leaf', 'Diet & Macro Guidance', 'Share simple daily nutrition targets alongside workouts.'],
            ['trend', 'Body Metrics & Measurements', 'Log weight, BMI and progress milestones over time.'],
            ['bell', 'Attendance Streak Alerts', 'Know immediately when a client misses scheduled sessions.'],
            ['message', 'Direct Coach Feedback', 'Keep members accountable between training days.']
        ]
    },
    reception: {
        eco: { img: 8555324, pos: 'center 25%', alt: 'Gym front desk staff member helping a member check in on his phone',
            quote: 'A front desk that runs in seconds.',
            desc: 'Check members in with one QR scan, register walk-ins and collect fees with instant digital receipts — no PC needed.',
            sum: 'QR check-ins, walk-ins and fees in seconds.',
            feats: [['qr', 'One-scan QR check-in', 'QR check-in'], ['userplus', '2-minute onboarding', 'Fast onboarding'], ['receipt', 'Instant fee receipts', 'Fee receipts'], ['clock', 'Daily collection summary', 'Daily summary']] },
        c: ['#F59E0B', '#FFC24D'], tag: 'Gym reception software', label: 'Reception App · 6 tools', short: 'Reception app',
        title: 'A front desk that runs itself.',
        quote: '“Run the entire front desk from one smartphone, with zero desktop clutter.”',
        desc: 'Fast member onboarding, instant QR code check-ins, digital receipts and a clean daily summary, with no paperwork and no computer.',
        sum: 'QR check-ins, onboarding and receipts, all from one phone.',
        img: 3757941, alt: 'Gym member at the reception desk, checked in with the Fytsi gym reception software',
        feats: [
            ['userplus', '2-Minute Member Onboarding', 'Register walk-ins and activate plans right at the counter.'],
            ['qr', 'Instant QR Check-In', 'Verify active memberships and attendance in one scan.'],
            ['list', 'Enquiry & Trial Lead Log', 'Capture walk-in visitors and follow up before they cool off.'],
            ['receipt', 'Digital Receipts', 'Send instant payment confirmations directly to members.'],
            ['refresh', 'Plan Upgrades & Freezes', 'Handle membership pauses and extensions without spreadsheets.'],
            ['clock', 'Daily Shift Summary', 'Close the day with crystal-clear collection totals.']
        ]
    },
    member: {
        eco: { img: 3930996, pos: 'center 30%', alt: 'Gym member checking her workout in the Fytsi member app between sets',
            quote: 'Your training, always in your pocket.',
            desc: 'Today’s workout, progress, attendance streaks and membership status — everything members need to stay on track.',
            sum: 'Workouts, progress and membership in one app.',
            feats: [['dumbbell', 'Today’s workout', 'Workout'], ['qr', 'QR gym entry', 'QR entry'], ['trend', 'Progress & streaks', 'Progress'], ['calendar', 'Membership & renewals', 'Membership']] },
        c: ['#84CC16', '#A3E635'], tag: 'Gym member app', label: 'Member App · 6 tools', short: 'Member app',
        title: 'Every workout. Every win. In their pocket.',
        quote: '“Every drop of sweat recorded. Every milestone visible in your pocket.”',
        desc: 'Today’s workout, set logging, QR check-in, progress and membership status in one gym member app that keeps members coming back.',
        sum: 'Today’s workout, progress and membership in one app.',
        img: 31913731, alt: 'Gym member checking her workout plan on the Fytsi gym member app between sets',
        feats: [
            ['dumbbell', 'Today’s Assigned Workout', 'Open the app and know your exact exercises immediately.'],
            ['list', 'One-Tap Set & Weight Logging', 'Track personal records and progressive overload easily.'],
            ['qr', 'QR Door Check-In', 'Seamless entry and automatic workout streak tracking.'],
            ['trend', 'Visual Progress Timeline', 'Compare your strength and body consistency week by week.'],
            ['calendar', 'Membership & Renewal Status', 'View active plan days, receipts and trainer details anytime.'],
            ['megaphone', 'Gym Announcements & Shop', 'Stay updated on gym events and curated essentials.']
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

    const shownFeats = () => (window.matchMedia('(max-width: 600px)').matches ? 2 : 3);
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
        if (el.more) el.more.querySelector('span').textContent = `Show ${Math.max(r.feats.length - shownFeats(), 0)} more features`;
        el.chips.innerHTML = r.feats.slice(0, 3).map(f => `<span class="pf-chip"><i>${ico(f[0])}</i>${f[1]}</span>`).join('');
        el.demo.href = waLink(`Hi Fytsi! I'd like a free demo of the ${r.tag.toLowerCase()} for my gym.`);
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
    const compact = window.matchMedia('(max-width: 600px)');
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
        el.more.querySelector('span').textContent = on ? 'Show less' : `Show ${Math.max(ROLES[current].feats.length - shownFeats(), 0)} more features`;
        if (on && window.gsap && !REDUCED) gsap.fromTo(`#pfFeats .pf-feat:nth-child(n+${shownFeats() + 1})`, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, stagger: .07, ease: 'power3.out', clearProps: 'transform,opacity' });
        if (!on) winScroll(el.feats, 'nearest');
    });
    $('pfClose').addEventListener('click', close);
    el.next.addEventListener('click', () => open(el.next.dataset.role));
    root.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
