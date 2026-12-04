/* ==========================================================================
   FYTSI — SCRIPT (script.js)
   Needs GSAP + ScrollTrigger loaded before this file (see index.html).
   If GSAP fails to load, the page still works, just without scroll animations.

   Table of contents
     0. Settings you may edit (store links, shop products, role content)
     1. Helpers (toast, live-on-screen, 3D tilt)
     2. Header, nav & scroll
     3. Hero (headline animation + background video)
     4. Download links, QR code, install bar, confetti
     5. Shop carousel & story modal
     6. Why Gyms Choose Fytsi (GSAP reveals)
     7. Roles + role details
     8. Start everything
   ========================================================================== */

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ==========================================================================
   0. SETTINGS YOU MAY EDIT
   ========================================================================== */

/* App store links. Paste the real URLs when the app is published.
   While a link is empty, clicking the button shows a "coming soon" message. */
const FYTSI_APP = {
    android: '', // e.g. 'https://play.google.com/store/apps/details?id=com.fytsi.app'
    ios: '',     // e.g. 'https://apps.apple.com/app/idXXXXXXXXX'
    qr: 'https://www.fytsi.com/?get-app' // address the QR code points to until android link exists
};

/* Fytsi Shop (coming soon). img = Pexels photo id (free licence, loaded from images.pexels.com).
   To use your own photo: put it in images/ and set  photo: 'images/my-photo.jpg'  instead of img. */
const PRODUCTS = [
    { name: 'Fytsi Pro Shaker', description: 'Leak-proof shaker for protein and pre-workout, easy to clean.', tag: 'Nutrition', img: 28455336, color: '#FF6A00' },
    { name: 'Training Towel', description: 'Quick-dry microfibre towel that keeps the bench clean.', tag: 'Gym essential', img: 3928137, color: '#F59E0B' },
    { name: 'Fytsi Training Hoodie', description: 'Heavyweight, soft-lined layer for early gym sessions.', tag: 'Apparel', img: 17883716, color: '#8B5CF6' },
    { name: 'Resistance Bands', description: 'Multi-level bands for warm-ups, mobility and travel.', tag: 'Training', img: 6339607, color: '#E11D48' },
    { name: 'Sports Bottle', description: 'Durable flip-top bottle to stay hydrated all workout.', tag: 'Hydration', img: 7690201, color: '#06B6D4' },
    { name: 'Protein Bars', description: 'High-protein nut bar for a quick post-workout refuel.', tag: 'Nutrition', img: 17763560, color: '#D97706' },
    { name: 'Hex Dumbbells', description: 'Rubber-coated, firm-grip dumbbells built for daily use.', tag: 'Strength', img: 4162451, color: '#EF4444' },
    { name: 'Kettlebells', description: 'Colour-coded weights for swings, carries and conditioning.', tag: 'Strength', img: 14502821, color: '#10B981' },
    { name: 'Lifting Gloves', description: 'Padded gloves that protect palms on heavy pulling days.', tag: 'Accessories', img: 669585, color: '#6366F1' },
    { name: 'Speed Jump Rope', description: 'Adjustable rope for cardio finishers and footwork drills.', tag: 'Cardio', img: 6339678, color: '#EC4899' }
];

/* Small stroke icons (24x24) used in the platform showcase */
const ICON = {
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
    megaphone: 'M3 11l18-5v12L3 14v-4zM11.6 16.8a3 3 0 1 1-5.8-1.6'
};
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;

/* Content for the ecosystem panel and the role details (opened from the role cards).
   Each feature = [icon, title, text]. img = Pexels photo id (free licence). */
const ROLES = {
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
const ROLE_ORDER = ['owner', 'trainer', 'reception', 'member'];

/* Small helpers for links and photos */
/* number = Pexels photo id; a string = any other image URL ending in "w=" (width is appended) */
const pexels = (id, w) => (typeof id === 'string' ? id + w : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`);
const waLink = text => `https://wa.me/917794064866?text=${encodeURIComponent(text)}`;

/* Videos for the "Watch Fytsi in Action" section (top to bottom = playlist order).
   >>> To use your own app videos later, change this list only <<<
   - Your own file:  put it in videos/ and set  src: 'videos/my-video.mp4', youtube: ''
   - A YouTube video: set  youtube: 'VIDEO_ID'  (the part after "v=" in the link), src: ''
   color = colour of the small role tag (same role colours as the rest of the site).
   The current 4 are free sample clips from Pexels (free licence) until your app videos are ready. */
const APP_VIDEOS = [
    {
        role: 'Reception', color: '#00B8F0',
        title: 'Check members in with one QR scan',
        desc: 'Members scan at the door, the front desk sees it live and attendance records itself — no registers.',
        src: '', youtube: '8rHk1YobTKc'
    },
    {
        role: 'Owner', color: '#FF6A00',
        title: 'Your whole gym on one live dashboard',
        desc: 'Revenue, attendance and renewals update in real time, so you know how your gym is doing from anywhere.',
        src: '', youtube: 'nqmzykfr4OY'
    },
    {
        role: 'Trainer', color: '#7C4DFF',
        title: 'Coach every client with a clear plan',
        desc: 'Assign workouts and diet targets in under a minute and follow every client’s progress over time.',
        src: '', youtube: 'Ih3NZ_IO8RA'
    },
    {
        role: 'Member', color: '#19B36B',
        title: 'Today’s workout, ready on your phone',
        desc: 'Members open the app, follow their plan and log every set, weight and personal record.',
        src: '', youtube: 'dGMtPamxxJQ'
    },
];

/* ==========================================================================
   1. HELPERS
   ========================================================================== */

/* Small message at the bottom of the screen */
function showToast(message) {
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
function liveWhenVisible(els) {
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-live')); return; }
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => e.target.classList.toggle('is-live', e.isIntersecting));
    }, { rootMargin: '80px 0px' });
    els.forEach(e => io.observe(e));
}

/* 3D tilt + cursor spotlight for cards (mouse only). layerSel = element that rotates. */
function tiltCards(cards, layerSel) {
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

/* ==========================================================================
   2. HEADER, NAV & SCROLL
   ========================================================================== */

/* Rainbow progress bar at the very top + darker header after scrolling */
function initScrollEffects() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar) bar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
        if (header) header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
}

/* Fades elements in (class "in-view") the first time they scroll into view */
function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal, .reveal-stagger');
    if (!('IntersectionObserver' in window)) { targets.forEach(el => el.classList.add('in-view')); return; }
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => io.observe(el));
}

/* Mobile hamburger menu + highlight of the current section in the desktop nav */
function initNavigation() {
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('mobileMenu');
    if (toggle && menu) {
        const close = () => { menu.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
        toggle.addEventListener('click', () => {
            const open = menu.classList.toggle('open');
            toggle.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', String(open));
        });
        menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    }

    const pairs = [...document.querySelectorAll('#navLinks a')]
        .map(a => [a, document.querySelector(a.getAttribute('href'))]).filter(([, s]) => s);
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) pairs.forEach(([a, s]) => a.classList.toggle('active', s === e.target));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        pairs.forEach(([, s]) => io.observe(s));
    }
}

/* Any button with data-scroll-to="sectionId" scrolls smoothly to that section */
function initScrollButtons() {
    document.querySelectorAll('[data-scroll-to]').forEach(btn => {
        btn.addEventListener('click', () => {
            const el = document.getElementById(btn.getAttribute('data-scroll-to'));
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

/* ==========================================================================
   3. HERO (headline + background video #heroVideo)
   ========================================================================== */
/* Splits the hero headline into words so each one slides up in turn (CSS does the animation) */
function initHeroText() {
    const h = document.getElementById('heroTitle');
    if (!h || h.dataset.split) return;
    const text = h.textContent.trim();
    h.dataset.split = '1';
    h.setAttribute('aria-label', text);
    h.innerHTML = text.split(/\s+/).map((w, i) =>
        `<span class="hx-w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
}

/* Background video: plays muted on loop.
   Pauses when the hero is off screen or the tab is hidden (saves battery and data),
   when the visitor presses the pause button, or if they prefer reduced motion. */
function initHeroVideo() {
    const hero = document.getElementById('hero');
    const video = document.getElementById('heroVideo');
    const toggle = document.getElementById('heroToggle');
    if (!hero || !video) return;

    let userPaused = REDUCED, inView = true;

    /* The video file (4 MB) is only fetched after the page has finished loading,
       so text and images appear first. Skipped on data-saver / very slow networks. */
    const source = video.querySelector('source[data-src]');
    const net = navigator.connection || {};
    if (source && !net.saveData && !/2g/.test(net.effectiveType || '')) {
        const small = window.matchMedia('(max-width: 760px)').matches;
        const start = () => setTimeout(() => {
            source.src = (small && source.dataset.srcMobile) || source.dataset.src;
            source.addEventListener('error', () => {            // CDN unreachable: use the copy in /videos
                if (source.dataset.fallback && !source.src.endsWith(source.dataset.fallback)) { source.src = source.dataset.fallback; video.load(); update(); }
            }, { once: true });
            video.load(); update();
        }, 400);
        // Wait for page load AND for the intro to finish, so the phone is not downloading video during the animation.
        const afterIntro = (fn) => {
            const root = document.documentElement;
            if (!root.classList.contains('fy-intro')) return fn();
            const mo = new MutationObserver(() => { if (!root.classList.contains('fy-intro')) { mo.disconnect(); fn(); } });
            mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        };
        const kick = () => afterIntro(start);
        if (document.readyState === 'complete') kick(); else window.addEventListener('load', kick, { once: true });
    }

    function update() {
        const shouldPlay = !userPaused && inView && !document.hidden;
        if (shouldPlay) {
            const p = video.play();
            if (p && p.catch) p.catch(() => { /* autoplay blocked: poster photo stays visible */ });
        } else {
            video.pause();
        }
        hero.classList.toggle('is-paused', userPaused);
        if (toggle) toggle.setAttribute('aria-label', userPaused ? 'Play background video' : 'Pause background video');
    }

    if (toggle) toggle.addEventListener('click', () => { userPaused = !userPaused; update(); });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); }).observe(hero);
    }
    document.addEventListener('visibilitychange', update);

    // If the video file is missing or can't play, hide the controls; the poster photo remains
    video.addEventListener('error', () => { if (toggle) toggle.closest('.hx-controls').hidden = true; }, true);

    update();
}

/* Hero moving feature strip (#heroMarquee).
   Copies the pills once so the loop has no gap, and sets the speed from the
   strip's length so it moves at the same comfortable pace on every screen.
   The strip pauses on hover and when the hero pause button is pressed (CSS). */
function initHeroMarquee() {
    const track = document.getElementById('heroMarquee');
    if (!track || track.dataset.cloned) return;
    track.dataset.cloned = '1';

    [...track.children].forEach(pill => {
        const copy = pill.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true'); // screen readers read each feature only once
        track.appendChild(copy);
    });

    const PIXELS_PER_SECOND = 66; // raise to move faster, lower to move slower
    const setSpeed = () => {
        const seconds = (track.scrollWidth / 2) / PIXELS_PER_SECOND;
        track.style.setProperty('--hx-marquee-speed', seconds + 's');
    };
    setSpeed();
    window.addEventListener('resize', setSpeed);
}

/* ==========================================================================
   4. DOWNLOAD LINKS, QR CODE, INSTALL BAR, CONFETTI
   ========================================================================== */

/* Connects every [data-store] button to FYTSI_APP, and draws the QR code */
function initAppDownloadSection() {
    const NAMES = { android: 'Google Play', ios: 'the App Store' };

    document.querySelectorAll('[data-store]').forEach(el => {
        const key = el.getAttribute('data-store');
        if (FYTSI_APP[key]) {
            el.href = FYTSI_APP[key];
            el.target = '_blank';
            el.rel = 'noopener noreferrer';
        } else {
            el.addEventListener('click', e => {
                e.preventDefault();
                showToast(`🚀 The Fytsi app is coming soon to ${NAMES[key]}.`);
            });
        }
    });

    // QR code: tiny library is loaded only if a QR box exists
    const boxes = document.querySelectorAll('.js-qr');
    if (!boxes.length) return;
    const lib = document.createElement('script');
    lib.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
    lib.onload = () => {
        try {
            const qr = qrcode(0, 'M');
            qr.addData(FYTSI_APP.android || FYTSI_APP.qr);
            qr.make();
            const n = qr.getModuleCount();
            let d = '';
            for (let r = 0; r < n; r++)
                for (let c = 0; c < n; c++)
                    if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
            const svg = `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}" fill="#221A10"/></svg>`;
            boxes.forEach(b => {
                b.innerHTML = svg;
                const wrap = b.closest('.js-qr-wrap');
                if (wrap) wrap.hidden = false;
            });
        } catch (err) { /* offline: QR simply stays hidden */ }
    };
    document.head.appendChild(lib);
}

/* Sticky "Get the app" bar on phones: shows after scrolling, hides near #download */
function initDownloadBar() {
    const bar = document.getElementById('getBar');
    const closeBtn = document.getElementById('getBarClose');
    const dl = document.getElementById('download');
    if (!bar) return;
    let dismissed = false, nearDownload = false;
    const update = () => {
        const show = !dismissed && !nearDownload && window.scrollY > 600;
        bar.hidden = !show;
        document.body.classList.toggle('has-bar', show);
    };
    window.addEventListener('scroll', update, { passive: true });
    if (dl && 'IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => { nearDownload = e.isIntersecting; update(); }).observe(dl);
    }
    if (closeBtn) closeBtn.addEventListener('click', () => { dismissed = true; update(); });
}

/* Confetti burst when a store button is clicked */
function initConfetti() {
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

/* ==========================================================================
   5. SHOP CAROUSEL & STORY MODAL
   ========================================================================== */

function initStoreCarousel() {
    const grid = document.getElementById('storeGrid');
    if (!grid) return;
    const photo = p => p.photo || `https://images.pexels.com/photos/${p.img}/pexels-photo-${p.img}.jpeg?auto=compress&cs=tinysrgb&w=640&h=480&fit=crop`;
    const notify = p => `https://wa.me/917794064866?text=${encodeURIComponent(`Hi Fytsi! Please notify me when the ${p.name} launches in the Fytsi Shop.`)}`;

    grid.innerHTML = PRODUCTS.map(p => `
    <article class="shp-card">
      <div class="shp-photo">
        <img src="${photo(p)}" alt="${p.name}, coming soon to the Fytsi Shop" loading="lazy" decoding="async" draggable="false" width="640" height="480">
        <span class="shp-soon">Coming soon</span>
      </div>
      <div class="shp-body">
        <span class="shp-cat">${p.tag}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <a class="shp-btn" href="${notify(p)}" target="_blank" rel="noopener noreferrer">Notify me <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>
    </article>`).join('');

    makeRail(document.getElementById('shopRail'), { speed: 38 });
}

/* Founder story popup: opens from "Read the founder's story", closes with ✕, the dark backdrop or Esc */
function initStoryModal() {
    const open = document.getElementById('openStoryModal');
    const modal = document.getElementById('storyModal');
    if (!open || !modal) return;
    const closeBtn = document.getElementById('closeStoryModal');
    const show = () => { modal.hidden = false; document.body.style.overflow = 'hidden'; closeBtn.focus(); };
    const hide = () => { modal.hidden = true; document.body.style.overflow = ''; open.focus(); };
    open.addEventListener('click', show);
    closeBtn.addEventListener('click', hide);
    document.getElementById('closeStoryBackdrop').addEventListener('click', hide);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) hide(); });
}

/* ==========================================================================
   6. WHY GYMS CHOOSE FYTSI  (8 cards in one moving row)
   ========================================================================== */

function initWhySection() {
    const grid = document.getElementById('fxGrid');
    if (!grid) return;

    // Cards are visible right away and the row moves on its own;
    // visitors can drag it, swipe it, use the scrollbar or the arrow buttons.
    makeRail(document.getElementById('fxRail'), { speed: 96 });
    /* phones: 4 cards in a 2x2 grid, the arrow button shows the other 6 */
    const fxRailEl = document.getElementById('fxRail'), fxMore = document.getElementById('fxMore');
    fxMore?.addEventListener('click', () => {
        const on = fxRailEl.classList.toggle('fx-open');
        fxMore.setAttribute('aria-expanded', String(on));
        fxMore.setAttribute('aria-label', on ? 'Show fewer features' : 'Show all features');
        if (!on) winScroll(fxRailEl, 'start');
    });

    /* desktop: "View all features" lays every card out in 2 rows; "Close" goes back to the moving row */
    const fxAll = document.getElementById('fxAll');
    fxAll?.addEventListener('click', () => {
        const on = fxRailEl.classList.toggle('fx-open');
        fxAll.setAttribute('aria-expanded', String(on));
        fxAll.classList.toggle('is-on', on);
        fxAll.querySelector('span').textContent = on ? 'Close' : 'View all features';
        fxAll.querySelector('svg').innerHTML = on ? '<path d="M6 6l12 12M18 6 6 18"/>' : '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>';
        window.dispatchEvent(new Event('resize'));           // re-measure the moving row
        if (!on) document.getElementById('why')?.querySelector('.fx-head')?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    });

    /* phones: swap to the next 2 cards every 2 seconds while the section is on screen */
    const real = [...grid.querySelectorAll('.fx-card:not([aria-hidden="true"])')];
    const phone = window.matchMedia('(max-width: 640px)');
    let pair = 0, onScreen = false;
    const showPair = () => real.forEach((c, i) => c.classList.toggle('fx-pick', Math.floor(i / 2) === pair));
    showPair();
    fxRailEl?.classList.add('fx-auto');
    if (fxRailEl && 'IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0.3 }).observe(fxRailEl);
    }
    if (!REDUCED) setInterval(() => {
        if (!phone.matches || !onScreen || document.hidden || fxRailEl.classList.contains('fx-open')) return;
        pair = (pair + 1) % Math.ceil(real.length / 2);
        showPair();
    }, 2000);

    const cards = [...grid.querySelectorAll('.fx-card')];
    cards.forEach((c, i) => { c.style.animationDelay = (i % 8) * 0.06 + 's'; });
    liveWhenVisible(cards);                                  // SVG loops only while visible
    if (FINE_POINTER && !REDUCED) tiltCards(cards, '.fx-tilt');
    if (REDUCED || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.fx-head > *', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '.fx-head', start: 'top 88%', once: true } });
    gsap.from('#fxCta', { y: 50, opacity: 0, scale: 0.95, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '#fxCta', start: 'top 94%', once: true } });
    gsap.utils.toArray('#why .why-orb').forEach((orb, i) => {
        gsap.to(orb, { y: (i % 2 ? -1 : 1) * 120, ease: 'none', scrollTrigger: { trigger: '#why', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    });
}

/* ==========================================================================
   7. ROLES + PLATFORM SHOWCASE
   ========================================================================== */

/* Role cards + role details.
   The details (#platform) stay closed until a visitor clicks a card or its
   "Explore … app" button; then they slide open below the cards. */
function initRolesAndPlatform() {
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

/* Wraps every word of a heading in a mask so the words slide up one after
   another when a parent gets the class "is-in". */
function splitWords(el) {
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

/* ==========================================================================
   1b. FYTSI ECOSYSTEM (#ecosystem) — solar system
   Fytsi is the core; the four roles share one orbit, 90° apart, so they
   travel together and never overlap.
   - hovering a planet pauses the system so it is easy to click
   - the selected role is shown in the panel (text and photo from ROLES)
   - the selection moves to the next role every few seconds until the visitor picks one
   ========================================================================== */
function initEcosystem() {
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

/* ==========================================================================
   1c. VIDEO GALLERY (#videos)
   Builds the playlist from APP_VIDEOS, plays the chosen video in the big
   player, moves on to the next video when one ends, and shows a progress bar
   on the playing card. Works with local .mp4 files and YouTube videos.
   ========================================================================== */
function initVideoGallery() {
    const root = document.getElementById('videos');
    if (!root || !APP_VIDEOS.length) return;

    const video = document.getElementById('vgVideo');
    const yt = document.getElementById('vgYt');
    const playBtn = document.getElementById('vgPlay');
    const list = document.getElementById('vgList');
    const roleEl = document.getElementById('vgRole');
    const titleEl = document.getElementById('vgNowTitle');
    const descEl = document.getElementById('vgDesc');
    const nowEl = document.getElementById('vgNow');
    const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    let current = -1;
    const posters = []; // cover images taken from the playlist previews

    const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}` : '';

    // Playlist cards
    list.innerHTML = APP_VIDEOS.map((v, i) => {
        const thumb = v.youtube
            ? `<img src="https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg" alt="" loading="lazy">`
            : `<video src="${v.src}#t=1.5" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>`;
        return `<li style="--i:${i}">
            <button class="vg-item" type="button" data-i="${i}" style="--c:${v.color}">
                <span class="vg-thumb">${thumb}<span class="vg-thumb-play">${PLAY_ICON}</span><span class="vg-dur"></span></span>
                <span class="vg-meta">
                    <span class="vg-item-role">${String(i + 1).padStart(2, '0')} · ${v.role}</span>
                    <span class="vg-item-title">${v.title}</span>
                </span>
            </button>
        </li>`;
    }).join('');
    const items = [...list.querySelectorAll('.vg-item')];

    // Show each video's length on its card; preview it on mouse hover.
    // The preview frame is also copied as the big player's cover image.
    items.forEach((item, k) => {
        const tv = item.querySelector('.vg-thumb video');
        if (!tv) return;
        tv.addEventListener('loadedmetadata', () => { item.querySelector('.vg-dur').textContent = fmt(tv.duration); });
        tv.addEventListener('loadeddata', () => {
            if (posters[k]) return;
            try {
                const c = document.createElement('canvas');
                c.width = tv.videoWidth; c.height = tv.videoHeight;
                c.getContext('2d').drawImage(tv, 0, 0);
                posters[k] = c.toDataURL('image/jpeg', .82);
                if (k === current && !root.classList.contains('has-started')) video.poster = posters[k];
            } catch (err) { /* opened as a file:// page: no cover image, still works */ }
        });
        if (FINE_POINTER && !REDUCED) {
            item.addEventListener('mouseenter', () => { tv.play().catch(() => {}); });
            item.addEventListener('mouseleave', () => { tv.pause(); tv.currentTime = 1.5; });
        }
    });

    function show(i, autoplay) {
        i = (i + APP_VIDEOS.length) % APP_VIDEOS.length;
        const v = APP_VIDEOS[i];
        const first = current === -1;
        current = i;

        items.forEach((it, k) => {
            it.classList.toggle('is-active', k === i);
            it.setAttribute('aria-current', k === i ? 'true' : 'false');
            if (k !== i) it.style.setProperty('--p', '0%');
        });
        nowEl.textContent = `Now playing · ${i + 1} / ${APP_VIDEOS.length}`;

        const fill = () => {
            root.style.setProperty('--vg-c', v.color);
            roleEl.textContent = v.role;
            titleEl.textContent = v.title;
            descEl.textContent = v.desc;
        };
        if (first || REDUCED) fill();
        else { root.classList.add('is-swapping'); setTimeout(() => { fill(); root.classList.remove('is-swapping'); }, 250); }

        if (v.youtube) {
            video.pause();
            video.hidden = true;
            yt.hidden = false;
            // Light until clicked: only a cover image loads; the YouTube player
            // is added (and plays here on the page) when Play is pressed.
            yt.innerHTML = autoplay
                ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0&modestbranding=1&playsinline=1&autoplay=1" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
                : `<img class="vg-cover" src="https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg" alt="${v.title}" decoding="async">`;
            root.classList.toggle('has-started', autoplay);
        } else {
            yt.hidden = true;
            yt.innerHTML = '';
            video.hidden = false;
            if (autoplay) {
                video.src = v.src;
                video.controls = true;
                root.classList.add('has-started');
                video.play().catch(() => root.classList.remove('has-started'));
            } else {
                // Not playing yet: show the cover image only (the video loads when Play is pressed)
                video.pause();
                video.removeAttribute('src');
                video.load();
                video.poster = posters[i] || '';
                video.controls = false; // controls appear once the video starts
                root.classList.remove('has-started');
            }
        }
    }

    items.forEach(item => item.addEventListener('click', () => {
        show(+item.dataset.i, true);
        if (window.innerWidth < 960) winScroll(document.getElementById('vgPlayer'), 'start');
    }));
    playBtn.addEventListener('click', () => {
        if (APP_VIDEOS[current].youtube) { show(current, true); return; }
        video.src = APP_VIDEOS[current].src;
        video.controls = true;
        root.classList.add('has-started');
        video.play().catch(() => root.classList.remove('has-started'));
    });

    video.addEventListener('play', () => { video.controls = true; root.classList.add('is-playing', 'has-started'); });
    video.addEventListener('pause', () => root.classList.remove('is-playing'));
    video.addEventListener('ended', () => show(current + 1, true)); // auto-play the next video
    video.addEventListener('timeupdate', () => {
        if (video.duration) items[current].style.setProperty('--p', (video.currentTime / video.duration * 100).toFixed(1) + '%');
    });

    // Entrance animation; pause the video when the visitor scrolls away
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => {
            if (e.isIntersecting) root.classList.add('is-in');
            else if (!video.paused) video.pause();
        }, { threshold: 0.2 }).observe(root);
    } else {
        root.classList.add('is-in');
    }

    show(0, false);
}

/* ==========================================================================
   THE FYTSI TRANSFORMATION (#compare)
   Each card plays its photo and app-panel animation when it scrolls into view.
   Desktop stacking is CSS only. On phones the cards lie on top of each other:
   a bar per card fills up and then the next card slides over; touching pauses it.
   ========================================================================== */
function initCompare() {
    const cards = [...document.querySelectorAll('#compare .gx-card')];
    cards.forEach(card => onceVisible(card, el => el.classList.add('is-in'), 0.35));

    const stack = document.querySelector('#compare .gx-stack');
    if (!stack || cards.length < 2) return;
    const bar = document.createElement('div');
    bar.className = 'gx-bars';
    bar.innerHTML = cards.map(c => `<button type="button" aria-label="Show ${c.querySelector('.gx-step').lastChild.textContent.trim()}"><i></i></button>`).join('');
    stack.before(bar);
    const bars = [...bar.children];
    const phone = window.matchMedia('(max-width: 640px)');
    let current = 0;

    // x is the position in the deck: 2 = third card on top, 2.5 = fourth card half way over it
    const render = x => cards.forEach((card, i) => {
        if (!phone.matches) { card.style.transform = card.style.filter = card.style.opacity = card.style.visibility = ''; return; }
        const d = i - x;
        const under = Math.max(-1, Math.min(0, d));                    // 0 on top ... -1 fully covered
        card.style.transform = d > 0 ? `translateX(${Math.min(d, 1) * 106}%)` : `translateX(${under * 7}%) scale(${1 + under * .1})`;
        card.style.filter = under < 0 ? `brightness(${1 + under * .55}) blur(${-under * 3}px)` : '';
        card.style.opacity = d <= -1 ? '0' : '';
        card.style.visibility = d >= 1 || d <= -1 ? 'hidden' : '';
    });
    const mark = i => {
        current = i;
        bars.forEach((b, n) => { b.classList.toggle('is-done', n < i); b.classList.toggle('is-on', n === i); });
    };
    const go = i => {
        // cards skipped over (e.g. last back to first) move without animating, so they don't sweep across
        const lo = Math.min(i, current), hi = Math.max(i, current);
        cards.forEach((c, n) => c.classList.toggle('no-anim', n > lo && n < hi));
        mark(i);
        render(i);
    };
    mark(0);
    render(0);
    phone.addEventListener('change', () => render(current));
    bars.forEach((b, i) => b.addEventListener('click', () => go(i)));
    bar.addEventListener('animationend', () => go((current + 1) % cards.length));

    // swipe: the card follows the finger; vertical page scrolling still works
    let startX = 0, startY = 0, dx = 0, down = false, dragging = false;
    stack.addEventListener('pointerdown', e => {
        if (!phone.matches) return;
        down = true; dragging = false; dx = 0; startX = e.clientX; startY = e.clientY;
        bar.classList.add('is-held');
    });
    stack.addEventListener('pointermove', e => {
        if (!down) return;
        dx = e.clientX - startX;
        if (!dragging) {
            if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - startY)) return;
            dragging = true;
            stack.classList.add('is-dragging');
            cards.forEach(c => c.classList.remove('no-anim'));
            stack.setPointerCapture?.(e.pointerId);
        }
        const x = current - dx / stack.clientWidth;
        render(Math.max(-.08, Math.min(cards.length - 1 + .08, x)));
    });
    const release = e => {
        if (!down) return;
        down = false;
        bar.classList.remove('is-held');
        if (!dragging) return;
        stack.classList.remove('is-dragging');
        const dir = e.type === 'pointerup' && Math.abs(dx) > 45 ? (dx < 0 ? 1 : -1) : 0;
        go(Math.max(0, Math.min(cards.length - 1, current + dir)));
    };
    stack.addEventListener('pointerup', release);
    stack.addEventListener('pointercancel', release);
    stack.addEventListener('dragstart', e => e.preventDefault());
    if (!REDUCED) whileVisible(stack, on => bar.classList.toggle('is-playing', on), '-25% 0px');
}

/* ==========================================================================
   9. REDESIGN HELPERS
   - onceVisible / whileVisible: small IntersectionObserver wrappers
   - makeRail: a row that moves on its own and can be dragged, swiped,
     scrolled with the scrollbar or moved with the arrow buttons
   - orbitEngine: moves "planets" around a centre on tilted ellipses
   - countUp: numbers that count up when they appear
   ========================================================================== */


/* Scroll the WINDOW to an element. Unlike el.scrollIntoView(), this never scrolls a parent that has
   overflow:hidden (which would shift that section's content out of place). */
function winScroll(el, block = 'start', smooth = !REDUCED) {
    if (!el) return;
    const r = el.getBoundingClientRect(), head = 84;
    let top = r.top + window.scrollY - head;
    if (block === 'center') top = r.top + window.scrollY - (window.innerHeight - r.height) / 2;
    if (block === 'nearest') { if (r.top >= head && r.bottom <= window.innerHeight) return; }
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
}

/* Calls fn(el) the first time el is on screen */
function onceVisible(el, fn, threshold = 0.2) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(el); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(el); } }, { threshold });
    io.observe(el);
}

/* Calls fn(true/false) whenever el enters / leaves the screen */
function whileVisible(el, fn, rootMargin = '100px 0px') {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver(([e]) => fn(e.isIntersecting), { rootMargin }).observe(el);
}

/* Draggable, self-moving row. rail = .rail element, track = .rail-track inside it.
   The cards are copied twice so the loop never shows a gap. */
function makeRail(rail, { speed = 34, snapBelow = 0, stepMs = 3200 } = {}) {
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
    const snapMQ = snapBelow ? window.matchMedia(`(max-width: ${snapBelow}px)`) : null;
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
function orbitEngine(box, bodies, { radii, tilt = 0.45, ellipses = [], frontZ = 6, backZ = 2 }) {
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
function countUp(root) {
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
function initStarfield(canvas) {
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

/* ==========================================================================
   10. NEW SECTIONS: pricing, download phone, founder story, footer
   ========================================================================== */

function initPricing() {
    /* phones: the three info boxes show only their title; tapping one opens its description */
    document.querySelectorAll('.pr-info').forEach(box => {
        box.setAttribute('role', 'button');
        box.tabIndex = 0;
        box.setAttribute('aria-expanded', 'false');
        const toggle = () => {
            if (!window.matchMedia('(max-width: 600px)').matches) return;
            const on = box.classList.toggle('is-open');
            box.setAttribute('aria-expanded', String(on));
        };
        box.addEventListener('click', toggle);
        box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });

    const root = document.getElementById('pricing');
    onceVisible(root, el => { el.classList.add('is-in'); countUp(el); }, 0.15);
    // only one FAQ answer open at a time
    const items = root ? [...root.querySelectorAll('.pr-faq details')] : [];
    items.forEach(d => d.addEventListener('toggle', () => { if (d.open) items.forEach(o => { if (o !== d) o.open = false; }); }));
}

function initOrbitPhone() {
    const root = document.getElementById('download');
    const box = document.getElementById('apVisual');
    if (!root || !box) return;
    onceVisible(root, el => el.classList.add('is-in'), 0.15);
    // the "check-ins today" number ticks up now and then, like a live dashboard
    const tickEl = box.querySelector('[data-tick]');
    if (tickEl && !REDUCED) {
        let n = +tickEl.dataset.tick;
        whileVisible(box, v => {
            clearInterval(tickEl._t);
            if (v) tickEl._t = setInterval(() => { n += 1 + Math.floor(Math.random() * 2); tickEl.textContent = n; }, 2600);
        });
    }
}

function initFounder() {
    const root = document.getElementById('story');
    if (!root) return;
    splitWords(root.querySelector('.fs-title'));
    if (!('IntersectionObserver' in window)) { root.classList.add('is-in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { root.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(root);
}

function initFooter() {
    const y = document.getElementById('ftYear');
    if (y) y.textContent = new Date().getFullYear();
    const top = document.getElementById('toTop');
    if (top) top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }));
}

/* ==========================================================================
   8. START EVERYTHING
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initScrollEffects();
    initScrollReveals();
    initNavigation();
    initScrollButtons();
    initAppDownloadSection();
    initHeroText();
    initHeroVideo();
    initHeroMarquee();
    initEcosystem();
    initVideoGallery();
    initStoreCarousel();
    initStoryModal();
    initDownloadBar();
    initConfetti();
    initWhySection();
    initRolesAndPlatform();
    initCompare();
    initPricing();
    initOrbitPhone();
    initFounder();
    initFooter();

    // Recalculate scroll positions once images/fonts finish loading
    window.addEventListener('load', () => { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
});

/* Three-step block: play its animation when it scrolls into view */
(function () {
    const box = document.getElementById('fxCta');
    if (box) onceVisible(box, el => el.classList.add('is-live'), 0.35);
})();

/* Pricing on phones: a 1 / 6 / 12 month switch shows one plan card at a time */
(function () {
    const grid = document.querySelector('.pr-grid.pr-three');
    if (!grid) return;
    const cards = [...grid.querySelectorAll('.pr-card')];
    const bar = document.createElement('div');
    bar.className = 'pr-switch';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Choose plan length');
    bar.innerHTML = cards.map(c => `<button type="button">${c.querySelector('h3').textContent}</button>`).join('');
    grid.prepend(bar);
    const pick = i => {
        cards.forEach((c, n) => c.classList.toggle('is-picked', n === i));
        [...bar.children].forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    };
    [...bar.children].forEach((b, i) => b.addEventListener('click', () => pick(i)));
    pick(0);
})();

/* Phones: each plan card reads exactly like the original single card; only the plan changes.
   .m-only shows on phones, .d-only on larger screens. */
(function () {
    const cards = [...document.querySelectorAll('.pr-grid.pr-three .pr-card')];
    const price = ['₹999 / month', '₹2,499 / 6 months', '₹3,499 / year'];
    const day = ['₹33', '₹14', '₹10'];
    const demo = "https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym.";
    cards.forEach((card, i) => {
        const q = s => card.querySelector(s);
        let ribbon = q('.pr-ribbon');
        ribbon?.classList.add('d-only');
        card.insertAdjacentHTML('afterbegin', '<span class="pr-ribbon m-only">Everything included</span>');
        q('.pr-card-top').classList.add('d-only');
        q('.pr-card-top').insertAdjacentHTML('afterend',
            '<div class="pr-card-top m-only"><h3>Fytsi Gym Plan</h3><p>For independent gyms, studios and fitness centres.</p></div><span class="pr-from m-only">Starting from</span>');
        const daily = q('.pr-daily');
        daily.insertAdjacentHTML('beforebegin', `<p class="pr-daily m-only">That's about <b>${day[i]} a day</b> to run your entire gym from your phone.</p>`);
        daily.classList.add('d-only');
        const btn = q('.pr-btn');
        btn.classList.add('d-only');
        btn.insertAdjacentHTML('afterend',
            `<a class="pr-btn m-only" href="${btn.href}" target="_blank" rel="noopener noreferrer">Get started ${i ? 'with' : 'from'} ${price[i]}</a>`
            + `<a class="pr-btn ghost m-only" href="${demo}" target="_blank" rel="noopener noreferrer">Book a free demo first</a>`
            + '<p class="pr-fine m-only">Prices in Indian Rupees (INR).</p>');
    });
})();

/* Pricing: payment questions stay hidden until the button is clicked */
(function () {
    const faq = document.getElementById('prFaq');
    if (!faq) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pr-ask';
    btn.setAttribute('aria-controls', 'prFaq');
    btn.innerHTML = '<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    faq.before(btn);
    const set = open => {
        faq.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.firstChild.textContent = open ? 'Hide questions' : 'Have questions? Ask here';
    };
    btn.addEventListener('click', () => set(faq.hidden));
    set(false);
})();

/* ===== Lead popup → Google Sheets =====
   Paste your Apps Script Web App URL below (Deploy → Web app → URL ending in /exec). */
const LEAD_SHEET_URL = '';
(function initLeadPopup() {
    const pop = document.getElementById('leadPop');
    const form = document.getElementById('leadForm');
    if (!pop || !form) return;
    const KEY = 'fytsiLead';
    const store = { get: () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
                    set: v => { try { localStorage.setItem(KEY, v); } catch (e) {} } };
    const err = document.getElementById('leadErr');
    const wrap = pop.querySelector('.ld-form-wrap');
    const done = pop.querySelector('.ld-done');
    let source = 'auto', lastFocus = null;

    const open = src => {
        if (!pop.hidden) return;
        source = src; lastFocus = document.activeElement;
        pop.hidden = false; document.body.classList.add('ld-open');
        if (src !== 'auto' || window.innerWidth > 640) setTimeout(() => form.name.focus(), 350);
        const s = store.get();
        if (!s) store.set('shown');
        
    };
    const close = () => {
        pop.hidden = true; document.body.classList.remove('ld-open');
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    pop.addEventListener('click', e => { if (e.target.closest('[data-ld-close]')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) close(); });

    // Every demo / plan button opens the form, on desktop and phones, every time.
    // Only real WhatsApp buttons go straight to WhatsApp: the floating WhatsApp icon, "WhatsApp us",
    // the shop "Notify me" links, and "Chat now on WhatsApp" inside the form.
    const DIRECT_WA = '.whatsapp-float, .shp-btn, .shp-foot a, .ld-wa, [data-wa-direct]';
    document.addEventListener('click', e => {
        const a = e.target.closest('a[href*="wa.me"]');
        if (!a || pop.contains(a) || a.matches(DIRECT_WA)) return;
        if (/^\s*whatsapp us\s*$/i.test(a.textContent)) return;
        e.preventDefault();
        if (!done.hidden) { done.hidden = true; wrap.hidden = false; form.reset(); }   // fresh form if they submitted before
        open('demo-button');
    }, true);

    /* Auto prompt (homepage only). Shows 30 seconds after the visitor opens the site.
       Desktop: the popup. Phones: a small card slides up from the bottom; tapping it opens the form.
       Rules: once per visit; never after submitting or after tapping a "Book demo" button;
       if closed, wait 3 days before auto-showing again. */
    const ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
                 set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };
    const CLOSED = 'fytsiLeadClosed', DAYS3 = 3 * 864e5;
    const closedRecently = () => { try { return Date.now() - (+localStorage.getItem(CLOSED) || 0) < DAYS3; } catch (e) { return false; } };
    const markClosed = () => { try { localStorage.setItem(CLOSED, String(Date.now())); } catch (e) {} };
    const card = document.getElementById('leadCard');
    const hideCard = () => { if (card && !card.hidden) { card.classList.remove('is-in'); document.body.classList.remove('lc-on'); setTimeout(() => { card.hidden = true; }, 400); } };

    // closing the popup (or the card) counts as "not now"
    pop.addEventListener('click', e => { if (e.target.closest('[data-ld-close]') && source !== 'demo-button') markClosed(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden && source !== 'demo-button') markClosed(); });
    document.addEventListener('click', e => { const a = e.target.closest('a[href*="wa.me"]'); if (a && /demo/i.test(a.textContent)) { ss.set('fyLeadAuto', 'skip'); hideCard(); } }, true);
    if (card) {
        card.querySelector('[data-lc-open]').addEventListener('click', () => { hideCard(); open('auto-card'); });
        card.querySelector('[data-lc-close]').addEventListener('click', () => { hideCard(); markClosed(); });
    }

    if (store.get() !== 'done' && !document.body.classList.contains('is-subpage') && !ss.get('fyLeadAuto') && !closedRecently()) {
        const start = Date.now();
        let timer = 0;
        const tryShow = () => {
            if (Date.now() - start < 30000) return;
            if (store.get() === 'done' || ss.get('fyLeadAuto')) { clearInterval(timer); return; }
            if (!pop.hidden) return;                       // form already open: wait until it closes
            clearInterval(timer); ss.set('fyLeadAuto', 'shown');
            if (window.innerWidth <= 640 && card) { card.hidden = false; document.body.classList.add('lc-on'); requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('is-in'))); }
            else open('auto');
        };
        timer = setInterval(tryShow, 1000);
    }

    form.phone.addEventListener('input', () => { form.phone.value = form.phone.value.replace(/\D/g, '').slice(0, 10); });

    form.addEventListener('submit', e => {
        e.preventDefault();
        const d = {
            name: form.name.value.trim(), gym: form.gym.value.trim(),
            area: form.area.value.trim(), phone: form.phone.value.trim()
        };
        form.querySelectorAll('input').forEach(i => i.classList.remove('is-bad'));
        const bad = [];
        if (d.name.length < 2) bad.push('name');
        if (d.gym.length < 2) bad.push('gym');
        if (d.area.length < 2) bad.push('area');
        if (!/^[6-9]\d{9}$/.test(d.phone)) bad.push('phone');
        if (bad.length) {
            bad.forEach(n => form[n].classList.add('is-bad'));
            err.textContent = bad.includes('phone') && bad.length === 1 ? 'Please enter a valid 10-digit mobile number.' : 'Please fill in all details.';
            form[bad[0]].focus();
            return;
        }
        err.textContent = '';
        const btn = form.querySelector('.ld-send');
        btn.disabled = true; btn.textContent = 'Sending…';

        const payload = new URLSearchParams({ ...d, phone: '+91 ' + d.phone, source, page: location.href });
        const send = LEAD_SHEET_URL
            ? fetch(LEAD_SHEET_URL, { method: 'POST', mode: 'no-cors', body: payload }).catch(() => {})
            : Promise.resolve(console.warn('Fytsi lead popup: LEAD_SHEET_URL is empty, lead not saved.', d));

        send.then(() => {
            store.set('done');
            document.getElementById('leadWa').href = 'https://wa.me/917794064866?text=' + encodeURIComponent(
                `Hi Fytsi! I'd like to book a free demo.\nName: ${d.name}\nGym: ${d.gym}\nArea: ${d.area}\nPhone: +91 ${d.phone}`);
            wrap.hidden = true; done.hidden = false;
            btn.disabled = false; btn.textContent = 'Book my free demo';
        });
    });
})();

/* Floating "back to top" button: appears after scrolling down, takes the visitor to the top */
(function () {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'go-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(btn);
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }));
    const update = () => btn.classList.toggle('is-on', window.scrollY > 600);
    window.addEventListener('scroll', update, { passive: true });
    update();
})();

// Shop heading: play the word reveal when the section scrolls into view
(() => {
    const shop = document.getElementById('shop');
    if (!shop || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { shop.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(shop);
})();

// Security section: staggered reveal, cursor glow, and live mini-visuals (cipher, OTP)
(() => {
    const sec = document.getElementById('security');
    if (!sec) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    sec.querySelectorAll('.sc-card').forEach(card => card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));

    const cipher = sec.querySelector('[data-sc-cipher]');
    const otpWrap = sec.querySelector('.sc-otp');
    const otp = sec.querySelector('[data-sc-otp]');
    const boxes = otp ? [...otp.children] : [];
    const hex = '0123456789abcdef';
    const rnd = n => Array.from({ length: n }, () => hex[Math.random() * 16 | 0]).join('');

    let timers = [];
    const every = (fn, ms) => timers.push(setInterval(fn, ms));
    let digit = 0;

    function otpStep() {
        if (!otp) return;
        if (digit === 0) { otp.classList.remove('done'); otpWrap.classList.remove('done'); boxes.forEach(b => { b.textContent = ''; b.classList.remove('on'); }); }
        if (digit < boxes.length) { boxes[digit].textContent = Math.random() * 10 | 0; boxes[digit].classList.add('on'); digit++; }
        else if (digit === boxes.length) { otp.classList.add('done'); otpWrap.classList.add('done'); digit++; }
        else if (digit > boxes.length + 4) { digit = 0; }
        else { digit++; }
    }
    function start() {
        if (reduce || timers.length) return;
        if (cipher) every(() => { cipher.textContent = `${rnd(4)}·${rnd(4)}·${rnd(4)}·${rnd(2)}`; }, 140);
        every(otpStep, 380);
    }
    function stop() { timers.forEach(clearInterval); timers = []; }

    if (!('IntersectionObserver' in window)) { sec.classList.add('is-in'); start(); return; }
    new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { sec.classList.add('is-in'); start(); } else stop();
    }, { threshold: 0 }).observe(sec);
    if (reduce && otp) { boxes.forEach((b, i) => { b.textContent = '482913'[i]; }); otp.classList.add('done'); otpWrap.classList.add('done'); }
})();

// Security / privacy pages: "Close" button.
// Opened in a new tab (e.g. from the demo form) -> close that tab; came from our site -> go back; otherwise -> homepage.
(() => {
    document.querySelectorAll('[data-lg-close]').forEach(btn => btn.addEventListener('click', e => {
        e.preventDefault();
        let fromSite = false;
        try { fromSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (err) {}
        if (history.length <= 1) {
            window.close();
            setTimeout(() => { location.href = btn.getAttribute('href'); }, 250); // still open: browser refused to close
        } else if (fromSite) history.back();
        else location.href = btn.getAttribute('href');
    }));
})();

/* Legal pages: reveal, TOC scrollspy, reading progress */
(() => {
    const secs = [...document.querySelectorAll('.lg-sec')];
    if (!secs.length && !document.querySelector('.lg-progress')) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const links = new Map([...document.querySelectorAll('.lg-toc a')].map(a => [a.getAttribute('href').slice(1), a]));
    secs.forEach(s => {
        const a = links.get(s.id);
        if (a) { a.style.setProperty('--c1', s.style.getPropertyValue('--c1')); a.style.setProperty('--c2', s.style.getPropertyValue('--c2')); }
    });
    const rv = document.querySelectorAll('.lg-rv');
    if (!reduce && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('lg-js');
        const io = new IntersectionObserver(es => es.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
        rv.forEach(el => io.observe(el));
    }
    const bar = document.querySelector('.lg-progress');
    let ticking = false, cur = null;
    const update = () => {
        ticking = false;
        const max = document.documentElement.scrollHeight - innerHeight;
        if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
        let on = null;
        // the section crossing a line 35% down the screen is the one being read; at the very bottom, the last one
        const line = innerHeight * 0.35;
        secs.forEach(s => { if (s.getBoundingClientRect().top < line) on = s; });
        if (max > 0 && scrollY >= max - 4 && secs.length) on = secs[secs.length - 1];
        if (on !== cur) {
            if (cur && links.get(cur.id)) links.get(cur.id).classList.remove('is-on');
            if (on && links.get(on.id)) links.get(on.id).classList.add('is-on');
            cur = on;
        }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
})();


/* Security page zigzag: row reveal, scroll spine, active node, 3D tilt */
(() => {
    const wrap = document.querySelector('[data-sz]');
    if (!wrap) return;
    const rows = [...wrap.querySelectorAll('.sz-row')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window) {
        wrap.classList.add('sz-js', 'sz-on');
        const io = new IntersectionObserver(es => es.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        }), { threshold: .2 });
        rows.forEach(r => io.observe(r));
    } else rows.forEach(r => r.classList.add('is-in'));

    let ticking = false;
    const update = () => {
        ticking = false;
        const r = wrap.getBoundingClientRect();
        const mid = innerHeight * .55;
        wrap.style.setProperty('--fill', Math.max(0, Math.min(1, (mid - r.top) / r.height)).toFixed(4));
        rows.forEach(row => {
            const b = row.getBoundingClientRect();
            row.classList.toggle('is-on', b.top + b.height / 2 < mid + b.height / 2 && b.bottom > innerHeight * .2);
        });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();

    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    wrap.querySelectorAll('.sz-card').forEach(card => {
        card.addEventListener('pointermove', e => {
            const b = card.getBoundingClientRect();
            const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
            card.style.setProperty('--ry', `${x * 10}deg`);
            card.style.setProperty('--rx', `${-y * 8}deg`);
        });
        card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
})();
