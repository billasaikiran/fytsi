'use client';
/* ==========================================================================
   DOWNLOAD section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Download.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { FYTSI_APP, REDUCED, onceVisible, showToast, whileVisible } from '@/lib/base';

export default function Download() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               7. DOWNLOAD + GET IN TOUCH  (prefix ap-)
               Store buttons, QR code, and mail / call / WhatsApp.
               Phone in turning rings with role cards floating around it (initOrbitPhone in script.js).
               ===================================================== */}
            <section className="ap" id="download" aria-labelledby="apTitle">
                <div className="ap-bg" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                </div>
                <div className="ap-lines" aria-hidden="true" />
                <div className="wrap ap-grid">
                    <div className="ap-copy">
                        <span className="ap-label"><i />Book your free demo</span>
                        <h2 className="ap-title" id="apTitle">Ready to Make Your Gym <em>Feel Premium?</em></h2>
                        <p className="ap-sub">
                            <span className="d-full">
                                Bring your gym's daily operations into one connected platform. See how FYTSI can help your team manage memberships, attendance and the member experience with greater clarity.
                            </span>
                            <span className="d-short">Bring your gym’s daily operations into one connected platform.</span>
                        </p>
                        <ul className="ap-points">
                            <li>Free demo</li>
                            <li>Guided onboarding</li>
                            <li>No obligation</li>
                        </ul>
                        <div className="ap-stores">
                            <a className="ap-store play" data-store="android" href="#" aria-label="Get FYTSI on Google Play">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
                                </svg>
                                {' '}
                                <span>
                                    <small>Get it on</small>
                                    {' '}
                                    <b>Google Play</b>
                                </span>
                            </a>
                            {' '}
                            <a className="ap-store" data-store="ios" href="#" aria-label="iPhone app coming soon">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
                                </svg>
                                {' '}
                                <span>
                                    <small>Coming soon to</small>
                                    {' '}
                                    <b>App Store</b>
                                </span>
                            </a>
                            <div className="app-qr ap-qr js-qr-wrap" hidden>
                                <div className="app-qr-code js-qr" role="img" aria-label="QR code to get the FYTSI app on Google Play" />
                                <div className="app-qr-text">
                                    <b>On a computer?</b>
                                    {' '}
                                    <span>Scan the QR code to install the available FYTSI app.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Phone inside turning rings, with role cards floating at fixed spots */}
                    <div className="ap-visual" id="apVisual">
                        <div className="ap-rings" aria-hidden="true">
                            <span className="r1">
                                <i />
                            </span>
                            <span className="r2">
                                <i />
                            </span>
                            <span className="r3">
                                <i />
                            </span>
                        </div>
                        <div className="ap-phone">
                            <div className="ap-screen">
                                <div className="ap-notch" />
                                <div className="ap-app-head">
                                    <svg className="ap-app-logo" aria-hidden="true">
                                        <use href="#fy-logo" />
                                    </svg>
                                    {' '}
                                    <span>F<b>Y</b>TSI</span>
                                    {' '}
                                    <i className="ap-live">Preview</i>
                                </div>
                                <p className="ap-hello">Product preview — illustrative data</p>
                                <div className="ap-stat big">
                                    <small>Check-ins today</small>
                                    {' '}
                                    <b data-tick="128">128</b>
                                    {' '}
                                    <span className="ap-spark">
                                        <i />
                                        <i />
                                        <i />
                                        <i />
                                        <i />
                                        <i />
                                        <i />
                                        <i />
                                    </span>
                                </div>
                                <div className="ap-stat-row">
                                    <div className="ap-stat">
                                        <small>Collected</small>
                                        <b>₹42.6k</b>
                                    </div>
                                    <div className="ap-stat">
                                        <small>Renewals</small>
                                        <b>9 due</b>
                                    </div>
                                </div>
                                <div className="ap-feed">
                                    <span className="ap-feed-item" style={{ "--c": "#84CC16" }}>Member checked in · QR</span>
                                    {' '}
                                    <span className="ap-feed-item" style={{ "--c": "#E11D48" }}>Workout plan assigned</span>
                                    {' '}
                                    <span className="ap-feed-item" style={{ "--c": "#F59E0B" }}>Payment recorded</span>
                                    {/* phones only: on larger screens these are the cards floating around the phone */}
                                    <span className="ap-feed-item ap-feed-phone" style={{ "--c": "#FF6A00" }}>Collections recorded</span>
                                    <span className="ap-feed-item ap-feed-phone" style={{ "--c": "#84CC16" }}>12-day training streak</span>
                                </div>
                                {/* part of the app picture: animation only, not a link */}
                                <span className="ap-install" aria-hidden="true">
                                    <svg aria-hidden="true">
                                        <use href="#ic-wa" />
                                    </svg>
                                    BOOK YOUR FREE DEMO
                                </span>
                            </div>
                        </div>
                        <div className="ap-float f1" style={{ "--c": "#FF6A00", "--i": "0" }}>
                            <span className="ap-float-ico">
                                <svg viewBox="0 0 24 24">
                                    <path d="M3 3v18h18M7 14l4-4 3 3 5-6" />
                                </svg>
                            </span>
                            <div>
                                <small>Owner</small>
                                <b>Collections recorded</b>
                            </div>
                        </div>
                        <div className="ap-float f2" style={{ "--c": "#F59E0B", "--i": "1" }}>
                            <span className="ap-float-ico">
                                <svg viewBox="0 0 24 24">
                                    <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1" />
                                </svg>
                            </span>
                            <div>
                                <small>Reception</small>
                                <b>QR check-in verified</b>
                            </div>
                        </div>
                        <div className="ap-float f3" style={{ "--c": "#E11D48", "--i": "2" }}>
                            <span className="ap-float-ico">
                                <svg viewBox="0 0 24 24">
                                    <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />
                                </svg>
                            </span>
                            <div>
                                <small>Trainer</small>
                                <b>Workout plan assigned</b>
                            </div>
                        </div>
                        <div className="ap-float f4" style={{ "--c": "#84CC16", "--i": "3" }}>
                            <span className="ap-float-ico">
                                <svg viewBox="0 0 24 24">
                                    <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />
                                </svg>
                            </span>
                            <div>
                                <small>Member</small>
                                <b>12-day training streak</b>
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
    safely(initAppDownloadSection);
    safely(initOrbitPhone);
}

/* Connects every [data-store] button to FYTSI_APP, and draws the QR code */
export function initAppDownloadSection() {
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
                showToast(`🚀 The FYTSI app is coming soon to ${NAMES[key]}.`);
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

export function initOrbitPhone() {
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
