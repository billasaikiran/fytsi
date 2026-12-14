'use client';
/* ==========================================================================
   EXTRAS section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Extras.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED } from '@/lib/base';

export default function Extras() {
    useEffect(start, []);
    return (
        <>
            {/* Sticky mobile install bar (shown by script.js on phones after scrolling) */}
            <div className="get-bar" id="getBar" hidden>
                <div className="gb-text">
                    <b>Get the FYTSI app</b>
                    <span>Free on Google Play</span>
                </div>
                <a className="gb-btn" data-store="android" href="#">Install</a>
                {' '}
                <button className="gb-close" id="getBarClose" type="button" aria-label="Dismiss">✕</button>
            </div>
            {/* Floating WhatsApp button */}
            <a className="whatsapp-float" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20love%20to%20request%20a%20demo." target="_blank" rel="noopener noreferrer" aria-label="Chat with FYTSI on WhatsApp">
                <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 29.02l6.8-1.784A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.436a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-4.034 1.058 1.076-3.934-.252-.402a10.58 10.58 0 0 1-1.63-5.648c0-5.868 4.772-10.64 10.636-10.64 5.868 0 10.64 4.772 10.64 10.64 0 5.864-4.772 10.636-10.64 10.636zm5.834-7.968c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.826 1.04-1.012 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.852.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.212 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.892-.774 2.158-1.52.266-.746.266-1.386.186-1.52-.08-.132-.292-.212-.612-.372z" />
                </svg>
            </a>
            {/* Lead popup: saves details to Google Sheets (see LEAD_SHEET_URL in script.js) */}
            {/* Mobile lead card: slides up from the bottom; tapping opens the demo form (script.js initLeadPopup) */}
            <div className="lc" id="leadCard" hidden role="dialog" aria-label="Free demo">
                <button className="lc-main" type="button" data-lc-open="">
                    <span className="lc-ic" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                        </svg>
                    </span>
                    {' '}
                    <span className="lc-txt">
                        <b>Book a free demo for your gym</b>
                        <small>Free, no-obligation demo</small>
                    </span>
                    {' '}
                    <span className="lc-go" aria-hidden="true">→</span>
                </button>
                {' '}
                <button className="lc-x" type="button" data-lc-close="" aria-label="Not now">×</button>
            </div>
            <div className="ld" id="leadPop" hidden>
                <div className="ld-back" data-ld-close="" />
                <div className="ld-box" role="dialog" aria-modal="true" aria-labelledby="ldTitle">
                    <button className="ld-x" type="button" data-ld-close="" aria-label="Close">×</button>
                    <div className="ld-form-wrap">
                        <span className="ld-tag">Free demo · No obligation</span>
                        <h3 id="ldTitle">Let's See What FYTSI Can Do <em>for Your Gym.</em></h3>
                        <p className="ld-sub">Share a few details and our team will contact you to arrange a free, no-obligation demo.</p>
                        <form className="ld-form" id="leadForm" noValidate>
                            <label>
                                <span>Your name</span>
                                <input name="name" type="text" autoComplete="name" placeholder="e.g. Ravi Kumar" required maxLength="60" />
                            </label>
                            {' '}
                            <label>
                                <span>Gym name</span>
                                <input name="gym" type="text" autoComplete="organization" placeholder="e.g. Iron Fitness" required maxLength="80" />
                            </label>
                            {' '}
                            <label>
                                <span>City / area</span>
                                <input name="area" type="text" autoComplete="address-level2" placeholder="e.g. Kukatpally, Hyderabad" required maxLength="80" />
                            </label>
                            {' '}
                            <label>
                                <span>Mobile number</span>
                                <div className="ld-phone">
                                    <b>+91</b>
                                    <input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile" required maxLength="10" />
                                </div>
                            </label>
                            <p className="ld-err" id="leadErr" aria-live="polite" />
                            <button className="ld-send" type="submit">BOOK MY FREE DEMO</button>
                            <p className="ld-note">By submitting, you agree that the FYTSI team may contact you about your demo request. Read our <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>.</p>
                        </form>
                    </div>
                    <div className="ld-done" hidden>
                        <div className="ld-tick" aria-hidden="true">✓</div>
                        <h3>Thank you!</h3>
                        <p>Our team will contact you to arrange your free demo.</p>
                        <a className="ld-wa" id="leadWa" href="https://wa.me/917794064866" target="_blank" rel="noopener noreferrer">Chat now on WhatsApp</a>
                        {' '}
                        <button className="ld-close-txt" type="button" data-ld-close="">Close</button>
                    </div>
                </div>
            </div>
            {/* Toast messages appear here */}
            <div className="toast-container" id="toastContainer" aria-live="polite" />
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where most of it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(setupExtras);
    safely(initDownloadBar);
}

function setupExtras() {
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
            if (src !== 'auto' || !window.matchMedia('(max-width: 640px), (orientation: portrait) and (max-width: 1024px)').matches) setTimeout(() => form.name.focus(), 350);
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
                if (document.body.classList.contains('cb-open')) return;   // chatbot open: don't interrupt it
                clearInterval(timer); ss.set('fyLeadAuto', 'shown');
                if (window.matchMedia('(max-width: 640px), (orientation: portrait) and (max-width: 1024px)').matches && card) { card.hidden = false; document.body.classList.add('lc-on'); requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('is-in'))); }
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
                : Promise.resolve(console.warn('FYTSI lead popup: LEAD_SHEET_URL is empty, lead not saved.', d));
    
            send.then(() => {
                store.set('done');
                document.getElementById('leadWa').href = 'https://wa.me/917794064866?text=' + encodeURIComponent(
                    `Hi FYTSI! I'd like to book a free demo.\nName: ${d.name}\nGym: ${d.gym}\nArea: ${d.area}\nPhone: +91 ${d.phone}`);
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
}

/* Sticky "Get the app" bar on phones: shows after scrolling, hides near #download */
export function initDownloadBar() {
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

export const LEAD_SHEET_URL = '';
