'use client';
/* ==========================================================================
   HERO section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Hero.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED } from '@/lib/base';

export default function Hero() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               1. HERO  (background gym video, controlled by initHeroVideo in script.js)
               To use your own video, replace videos/hero-battle-ropes.mp4 (keep it under ~8 MB, no sound).
               The poster photo shows while the video loads, or if it can't play.
               ===================================================== */}
            <section className="hx" id="hero" aria-labelledby="heroTitle">
                {/* Poster photo (sized for each screen); the video plays on top of it once loaded */}
                <img className="hx-poster" src={"https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1280"} srcSet={"https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=640 640w, https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=960 960w, https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1280 1280w, https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1920 1920w"} sizes="100vw" fetchPriority="high" alt="" aria-hidden="true" />
                <video className="hx-video" id="heroVideo" autoPlay muted loop playsInline preload="none" aria-hidden="true">
                    {/* Stock clip: "Man Doing Battle Ropes", Pexels video 6390166 (free license), 1920×1080, 4.2 MB. */}
                    {/* Served from Cloudinary (auto quality, resized, no audio): ~1.2 MB on laptops, ~0.6 MB on phones.
                       Local fallback: videos/hero-battle-ropes.mp4 */}
                    <source data-src="https://res.cloudinary.com/denizarnm/video/upload/q_auto,w_1600,ac_none,vc_h264/v1796017278/6390166-uhd_3840_2160_25fps_wu1gxg.mp4" data-src-mobile="https://res.cloudinary.com/denizarnm/video/upload/q_auto,w_960,ac_none,vc_h264/v1796017278/6390166-uhd_3840_2160_25fps_wu1gxg.mp4" data-fallback="videos/hero-battle-ropes.mp4" type="video/mp4" />
                </video>
                <div className="hx-overlay" aria-hidden="true" />
                <div className="hx-inner">
                    <p className="hx-eyebrow hx-in" style={{ "--d": ".1s" }}>Gym Management Software</p>
                    <h1 className="hx-title" id="heroTitle">Run Your Entire Gym From Your Phone.</h1>
                    <p className="hx-tagline hx-in" style={{ "--d": ".9s" }}>One Platform. Four Roles. Zero Complexity.</p>
                    <p className="hx-sub hx-in" style={{ "--d": "1.05s" }}>
                        Manage members, track attendance, collect fees, manage trainers and automate daily gym operations — all from one simple app.
                    </p>
                    <div className="hx-actions hx-in" style={{ "--d": "1.2s" }}>
                        <a className="hx-btn hx-btn-primary" href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20a%20free%20demo." target="_blank" rel="noopener noreferrer">
                            Book a Free Demo
                        </a>
                        {' '}
                        <button className="hx-btn hx-btn-ghost" data-scroll-to="pricing" type="button">See Plans &amp; Pricing</button>
                    </div>
                    <p className="hx-trust hx-in" style={{ "--d": "1.35s" }}>Free setup · Easy onboarding · Manage from your phone</p>
                </div>
                <div className="hx-bottom">
                    <div className="hx-foot hx-in" style={{ "--d": "2.05s" }}>
                        <div className="hx-controls">
                            <button className="hx-toggle" id="heroToggle" type="button" aria-label="Pause background video">
                                <svg className="i-pause" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                                </svg>
                                {' '}
                                <svg className="i-play" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </button>
                            {' '}
                            <span className="hx-toggle-label">Background video</span>
                        </div>
                    </div>
                </div>
                {/* =====================================================
                   HERO MOVING FEATURE STRIP
                   Pills scroll right-to-left in a seamless loop (initHeroMarquee in script.js).
                   To add a pill: copy one <li class="hx-pill">…</li> and change the icon + text.
                   class="hx-pill is-accent" makes a pill solid orange (only "Free setup" uses it).
                   ===================================================== */}
                <div className="hx-marquee" aria-label="Fytsi features">
                    <ul className="hx-marquee-track" id="heroMarquee">
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2" />
                                </svg>
                            </span>
                            {' '}Phone-first
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1" />
                                </svg>
                            </span>
                            {' '}QR check-in
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M2 6h20v12H2zM2 10h20M6 15h4" />
                                </svg>
                            </span>
                            {' '}Digital payments
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />
                                </svg>
                            </span>
                            {' '}Workout plans
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M3 3v18h18M7 14l4-4 3 3 5-6" />
                                </svg>
                            </span>
                            {' '}Live revenue
                        </li>
                        <li className="hx-pill is-accent">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10M9 12l2 2 4-4" />
                                </svg>
                            </span>
                            {' '}Free setup
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                                </svg>
                            </span>
                            {' '}Renewal reminders
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M22 11h-6" />
                                </svg>
                            </span>
                            {' '}Front-desk made easy
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
                                </svg>
                            </span>
                            {' '}Member goals
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
                                </svg>
                            </span>
                            {' '}Multi-branch
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
                                </svg>
                            </span>
                            {' '}Staff management
                        </li>
                        <li className="hx-pill">
                            <span className="hx-pill-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />
                                </svg>
                            </span>
                            {' '}Progress tracking
                        </li>
                    </ul>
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
    safely(initHeroText);
    safely(initHeroVideo);
    safely(initHeroMarquee);
}

/* Splits the hero headline into words so each one slides up in turn (CSS does the animation) */
export function initHeroText() {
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
export function initHeroVideo() {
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
        if (small) {
            // Phones: the poster photo shows first; the video starts when the visitor touches/scrolls, or after 6 s.
            // This keeps the first seconds calm (faster on slow phones) and saves data for visitors who leave quickly.
            let fired = false;
            const go = () => { if (fired) return; fired = true; ['touchstart', 'scroll', 'pointerdown', 'keydown'].forEach(ev => window.removeEventListener(ev, go)); kick(); };
            ['touchstart', 'scroll', 'pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, go, { once: true, passive: true }));
            const later = () => setTimeout(go, 6000);
            if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
        } else if (document.readyState === 'complete') kick(); else window.addEventListener('load', kick, { once: true });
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
export function initHeroMarquee() {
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
