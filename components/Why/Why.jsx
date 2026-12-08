'use client';
/* ==========================================================================
   WHY section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Why.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { FINE_POINTER, REDUCED, liveWhenVisible, makeRail, onceVisible, tiltCards, winScroll } from '@/lib/base';

export default function Why() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               2. WHY GYMS CHOOSE FYTSI  (10 animated feature cards)
               Each card: .fx-card > .fx-tilt > .fx-face (illustration + text)
               Colours come from --c1 / --c2 / --c3 on each card
               ===================================================== */}
            <section className="why" id="why" aria-labelledby="whyTitle">
                <div className="why-orb w1" aria-hidden="true" />
                <div className="why-orb w2" aria-hidden="true" />
                <div className="why-orb w3" aria-hidden="true" />
                <div className="wrap why-wide">
                    <div className="fx-head">
                        <span className="label light">Why gyms choose Fytsi</span>
                        <h2 className="fx-title" id="whyTitle">Everything your gym needs. <em>One powerful platform.</em></h2>
                        <p className="fx-sub">
                            From managing members to growing revenue, Fytsi brings every essential gym operation together in one connected experience.
                        </p>
                    </div>
                    <div className="rail fx-rail" id="fxRail" tabIndex="0" aria-label="Fytsi features (scroll sideways)">
                        <div className="rail-track fx-grid" id="fxGrid">
                            {/* 1 · Revenue */}
                            <article className="fx-card" style={{ "--c1": "#FF7A1A", "--c2": "#FFB067", "--c3": "#E8590C" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa1" x1="0" y1="0" x2="1" y2="0">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c2)" }} />
                                                    </linearGradient>
                                                    <linearGradient id="fb1" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)", stopOpacity: ".4" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c1)", stopOpacity: "0" }} />
                                                    </linearGradient>
                                                </defs>
                                                <path d="M18 36H242M18 76H242M18 116H242" stroke="rgba(255,255,255,.08)" strokeDasharray="3 6" />
                                                <g fill="url(#fa1)" opacity=".34">
                                                    <rect className="fx-a fx-bar" style={{ "--d": "0s" }} x="30" y="96" width="18" height="30" rx="5" />
                                                    <rect className="fx-a fx-bar" style={{ "--d": ".25s" }} x="64" y="84" width="18" height="42" rx="5" />
                                                    <rect className="fx-a fx-bar" style={{ "--d": ".5s" }} x="98" y="88" width="18" height="38" rx="5" />
                                                    <rect className="fx-a fx-bar" style={{ "--d": ".75s" }} x="132" y="68" width="18" height="58" rx="5" />
                                                    <rect className="fx-a fx-bar" style={{ "--d": "1s" }} x="166" y="56" width="18" height="70" rx="5" />
                                                    <rect className="fx-a fx-bar" style={{ "--d": "1.25s" }} x="200" y="38" width="18" height="88" rx="5" />
                                                </g>
                                                <path d="M22 108C52 98 70 100 98 84S146 76 170 56S212 34 240 20V128H22Z" fill="url(#fb1)" />
                                                <path className="draw" pathLength="1" d="M22 108C52 98 70 100 98 84S146 76 170 56S212 34 240 20" stroke="url(#fa1)" strokeWidth="3.5" strokeLinecap="round" />
                                                <circle className="fx-a fx-ripple" cx="240" cy="20" r="7" stroke="var(--c2)" strokeWidth="2" />
                                                <circle cx="240" cy="20" r="5" fill="#fff" />
                                                <g className="fx-a fx-float">
                                                    <circle cx="52" cy="38" r="16" fill="url(#fa1)" />
                                                    <circle cx="52" cy="38" r="12" stroke="rgba(255,255,255,.55)" strokeWidth="1.5" />
                                                    <text x="52" y="44" textAnchor="middle" fontFamily="Fraunces,serif" fontSize="17" fontWeight="600" fill="#fff">₹</text>
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Owner insight</span>
                                            </div>
                                            <h3>Real-Time Revenue Tracking</h3>
                                            <p>Follow collections, pending dues and monthly growth as they happen, right from your phone.</p>
                                            <ul className="fx-tags">
                                                <li>Collections</li>
                                                <li>Pending dues</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 2 · QR check-in */}
                            <article className="fx-card" style={{ "--c1": "#38BDF8", "--c2": "#7DD3FC", "--c3": "#0EA5E9" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa2" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c2)" }} />
                                                    </linearGradient>
                                                    <linearGradient id="fb2" x1="0" y1="0" x2="1" y2="0">
                                                        <stop offset="0" style={{ stopColor: "var(--c2)", stopOpacity: "0" }} />
                                                        <stop offset=".5" style={{ stopColor: "var(--c2)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c2)", stopOpacity: "0" }} />
                                                    </linearGradient>
                                                </defs>
                                                <g stroke="var(--c2)" strokeWidth="3" strokeLinecap="round">
                                                    <path className="fx-a fx-blink" style={{ "--d": "0s" }} d="M62 58a24 24 0 0 0 0 34" opacity=".9" />
                                                    <path className="fx-a fx-blink" style={{ "--d": ".3s" }} d="M48 48a40 40 0 0 0 0 54" opacity=".6" />
                                                    <path className="fx-a fx-blink" style={{ "--d": ".6s" }} d="M34 38a56 56 0 0 0 0 74" opacity=".35" />
                                                </g>
                                                <g transform="translate(80 19)" stroke="var(--c2)" strokeWidth="3" strokeLinecap="round">
                                                    <path className="fx-a fx-blink" d="M0 16V6a6 6 0 0 1 6-6H16M84 0H94a6 6 0 0 1 6 6V16M100 84V94a6 6 0 0 1-6 6H84M16 100H6a6 6 0 0 1-6-6V84" />
                                                </g>
                                                <g transform="translate(85 24)">
                                                    <rect width="90" height="90" rx="14" fill="rgba(255,255,255,.07)" stroke="url(#fa2)" strokeWidth="2" />
                                                    <g stroke="url(#fa2)" strokeWidth="4" strokeLinejoin="round">
                                                        <rect x="10" y="10" width="22" height="22" rx="4" />
                                                        <rect x="58" y="10" width="22" height="22" rx="4" />
                                                        <rect x="10" y="58" width="22" height="22" rx="4" />
                                                    </g>
                                                    <g fill="url(#fa2)">
                                                        <rect x="17" y="17" width="8" height="8" rx="2" />
                                                        <rect x="65" y="17" width="8" height="8" rx="2" />
                                                        <rect x="17" y="65" width="8" height="8" rx="2" />
                                                    </g>
                                                    <path d="M40 10h6v6h-6zM48 20h6v6h-6zM40 28h6v6h-6zM10 40h6v6h-6zM26 42h6v6h-6zM40 42h6v6h-6zM56 42h6v6h-6zM70 40h6v6h-6zM48 52h6v6h-6zM58 58h6v6h-6zM70 56h6v6h-6zM40 62h6v6h-6zM48 70h6v6h-6zM62 70h6v6h-6zM74 72h6v6h-6z" fill="#fff" fillOpacity=".85" stroke="#fff" strokeOpacity=".85" strokeWidth="1.5" strokeLinejoin="round" />
                                                    <rect className="fx-a fx-scan" x="4" y="6" width="82" height="4" rx="2" fill="url(#fb2)" />
                                                </g>
                                                <g transform="translate(216 42)">
                                                    <g className="fx-a fx-pop">
                                                        <circle r="17" fill="#7DD3FC" />
                                                        <path d="M-7 0l5 5 9-10" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    </g>
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">No hardware</span>
                                            </div>
                                            <h3>Smart QR Check-in</h3>
                                            <p>Members scan in with a QR code on the phone or tablet you already own. No registers, no scanners.</p>
                                            <ul className="fx-tags">
                                                <li>QR scan</li>
                                                <li>Attendance</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 3 · Members */}
                            <article className="fx-card" style={{ "--c1": "#34D399", "--c2": "#6EE7B7", "--c3": "#10B981" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa3" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                    <g id="av3">
                                                        <circle cy="-3" r="4.6" />
                                                        <path d="M-8 9a8 8 0 0 1 16 0z" />
                                                    </g>
                                                </defs>
                                                <g stroke="var(--c2)" strokeOpacity=".55" strokeWidth="1.6" strokeDasharray="4 6">
                                                    <path className="fx-march" d="M130 74L48 44M130 74L212 40M130 74L34 100M130 74L226 108M130 74L92 128M130 74L170 130" />
                                                </g>
                                                <g fill="url(#fa3)">
                                                    <g className="fx-a fx-float" style={{ "--d": ".1s" }}>
                                                        <circle cx="48" cy="44" r="14" opacity=".9" />
                                                        <use href="#av3" x="48" y="44" fill="#fff" />
                                                    </g>
                                                    <g className="fx-a fx-float" style={{ "--d": ".7s" }}>
                                                        <circle cx="212" cy="40" r="14" opacity=".9" />
                                                        <use href="#av3" x="212" y="40" fill="#fff" />
                                                    </g>
                                                    <g className="fx-a fx-float" style={{ "--d": "1.2s" }}>
                                                        <circle cx="34" cy="100" r="12" opacity=".75" />
                                                        <use href="#av3" x="34" y="100" fill="#fff" />
                                                    </g>
                                                    <g className="fx-a fx-float" style={{ "--d": ".4s" }}>
                                                        <circle cx="226" cy="108" r="12" opacity=".75" />
                                                        <use href="#av3" x="226" y="108" fill="#fff" />
                                                    </g>
                                                    <g className="fx-a fx-float" style={{ "--d": ".9s" }}>
                                                        <circle cx="92" cy="128" r="11" opacity=".6" />
                                                        <use href="#av3" x="92" y="128" fill="#fff" />
                                                    </g>
                                                    <g className="fx-a fx-float" style={{ "--d": "1.5s" }}>
                                                        <circle cx="170" cy="130" r="11" opacity=".6" />
                                                        <use href="#av3" x="170" y="130" fill="#fff" />
                                                    </g>
                                                </g>
                                                <circle className="fx-a fx-ripple" cx="130" cy="74" r="28" stroke="var(--c2)" strokeWidth="2" />
                                                <circle cx="130" cy="74" r="27" fill="url(#fa3)" />
                                                <circle cx="130" cy="74" r="27" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" />
                                                <g transform="translate(130 76) scale(1.9)">
                                                    <use href="#av3" fill="#fff" />
                                                </g>
                                                <g transform="translate(154 50)">
                                                    <g className="fx-a fx-pop" style={{ "--d": ".2s" }}>
                                                        <circle r="10" fill="#fff" />
                                                        <path d="M0-5v10M-5 0h10" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" />
                                                    </g>
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Core</span>
                                            </div>
                                            <h3>Member Management</h3>
                                            <p>Add members, assign plans and keep every profile organised in one clean place.</p>
                                            <ul className="fx-tags">
                                                <li>Profiles</li>
                                                <li>Plans</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 4 · Trainers */}
                            <article className="fx-card" style={{ "--c1": "#A78BFA", "--c2": "#C4B5FD", "--c3": "#8B5CF6" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa4" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                    <g id="av4">
                                                        <circle cy="-3" r="4.6" />
                                                        <path d="M-8 9a8 8 0 0 1 16 0z" />
                                                    </g>
                                                </defs>
                                                <g className="fx-a fx-spin">
                                                    <circle cx="130" cy="75" r="56" stroke="var(--c2)" strokeOpacity=".45" strokeWidth="1.6" strokeDasharray="3 7" />
                                                    <g fill="url(#fa4)">
                                                        <circle cx="130" cy="19" r="10" />
                                                        <circle cx="178.5" cy="103" r="10" />
                                                        <circle cx="81.5" cy="103" r="10" />
                                                    </g>
                                                    <g fill="#fff">
                                                        <circle cx="130" cy="19" r="3.5" />
                                                        <circle cx="178.5" cy="103" r="3.5" />
                                                        <circle cx="81.5" cy="103" r="3.5" />
                                                    </g>
                                                </g>
                                                <circle className="fx-a fx-ripple" cx="130" cy="75" r="32" stroke="var(--c2)" strokeWidth="2" />
                                                <circle cx="130" cy="75" r="31" fill="url(#fa4)" />
                                                <circle cx="130" cy="75" r="31" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" />
                                                <g transform="translate(130 78) scale(2.3)">
                                                    <use href="#av4" fill="#fff" />
                                                </g>
                                                <g className="fx-a fx-float" style={{ "--d": ".5s" }}>
                                                    <circle cx="158" cy="48" r="12" fill="#C4B5FD" />
                                                    <path d="M158 41.5l1.9 4.5 4.8.3-3.8 3 1.3 4.6-4.2-2.7-4.2 2.7 1.3-4.6-3.8-3 4.8-.3z" fill="#fff" />
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Coaching</span>
                                            </div>
                                            <h3>Trainer Management</h3>
                                            <p>Assign trainers to members and keep an eye on coaching activity across your floor.</p>
                                            <ul className="fx-tags">
                                                <li>Assignments</li>
                                                <li>Oversight</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 5 · Workout planning */}
                            <article className="fx-card" style={{ "--c1": "#FB7185", "--c2": "#FDA4AF", "--c3": "#E11D48" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa5" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                </defs>
                                                <g transform="translate(20 56) rotate(-20 46 20)">
                                                    <g className="fx-a fx-float">
                                                        <g fill="url(#fa5)">
                                                            <rect x="0" y="10" width="8" height="20" rx="3" />
                                                            <rect x="10" y="2" width="12" height="36" rx="4" />
                                                            <rect x="70" y="2" width="12" height="36" rx="4" />
                                                            <rect x="84" y="10" width="8" height="20" rx="3" />
                                                        </g>
                                                        <rect x="22" y="17" width="48" height="6" rx="3" fill="rgba(255,255,255,.75)" />
                                                    </g>
                                                </g>
                                                <rect x="138" y="22" width="104" height="106" rx="14" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.2)" />
                                                <rect x="150" y="34" width="52" height="7" rx="3.5" fill="url(#fa5)" />
                                                <g stroke="var(--c2)" strokeWidth="1.6">
                                                    <rect x="150" y="56" width="14" height="14" rx="4" />
                                                    <rect x="150" y="80" width="14" height="14" rx="4" />
                                                    <rect x="150" y="104" width="14" height="14" rx="4" />
                                                </g>
                                                <g fill="rgba(255,255,255,.28)">
                                                    <rect x="172" y="60" width="54" height="5" rx="2.5" />
                                                    <rect x="172" y="84" width="40" height="5" rx="2.5" />
                                                    <rect x="172" y="108" width="48" height="5" rx="2.5" />
                                                </g>
                                                <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                                                    <path className="fx-tick" style={{ "--d": "0s" }} pathLength="1" d="M153 63l3.5 3.5 6-7" />
                                                    <path className="fx-tick" style={{ "--d": ".8s" }} pathLength="1" d="M153 87l3.5 3.5 6-7" />
                                                    <path className="fx-tick" style={{ "--d": "1.6s" }} pathLength="1" d="M153 111l3.5 3.5 6-7" />
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Smart builder</span>
                                            </div>
                                            <h3>Workout Planning</h3>
                                            <p>Build custom workout plans and share them with members straight to their phones.</p>
                                            <ul className="fx-tags">
                                                <li>Custom plans</li>
                                                <li>Sets &amp; reps</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 6 · Membership & renewals */}
                            <article className="fx-card" style={{ "--c1": "#FBBF24", "--c2": "#FDE68A", "--c3": "#F59E0B" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa6" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                </defs>
                                                <circle cx="130" cy="75" r="44" stroke="rgba(255,255,255,.1)" strokeWidth="6" />
                                                <g className="fx-a fx-spin">
                                                    <circle cx="130" cy="75" r="44" stroke="url(#fa6)" strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray=".72 .28" transform="rotate(-90 130 75)" />
                                                    <circle cx="86.8" cy="83.2" r="6.5" fill="#fff" />
                                                </g>
                                                <g className="fx-a fx-float">
                                                    <rect x="104" y="58" width="52" height="34" rx="7" fill="url(#fa6)" />
                                                    <rect x="110" y="65" width="12" height="9" rx="2.5" fill="rgba(255,255,255,.75)" />
                                                    <rect x="110" y="80" width="30" height="3.5" rx="1.75" fill="rgba(255,255,255,.6)" />
                                                    <rect x="110" y="86" width="20" height="3" rx="1.5" fill="rgba(255,255,255,.4)" />
                                                </g>
                                                <g fill="var(--c2)">
                                                    <path className="fx-a fx-blink" style={{ "--d": "0s" }} d="M44 40l2.4 6.6L53 49l-6.6 2.4L44 58l-2.4-6.6L35 49l6.6-2.4z" />
                                                    <path className="fx-a fx-blink" style={{ "--d": ".9s" }} d="M216 106l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z" />
                                                    <path className="fx-a fx-blink" style={{ "--d": "1.6s" }} d="M212 34l1.4 3.8 3.8 1.4-3.8 1.4-1.4 3.8-1.4-3.8-3.8-1.4 3.8-1.4z" />
                                                </g>
                                                <g transform="translate(176 38)">
                                                    <g className="fx-a fx-pop" style={{ "--d": ".6s" }}>
                                                        <circle r="11" fill="#7DD3FC" />
                                                        <path d="M-4.5 0l3 3 6-6.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                                                    </g>
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Retention</span>
                                            </div>
                                            <h3>Membership &amp; Renewals</h3>
                                            <p>Track plan validity, spot expiring memberships early and handle freezes and upgrades without spreadsheets.</p>
                                            <ul className="fx-tags">
                                                <li>Renewals</li>
                                                <li>Plan changes</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 7 · Attendance analytics */}
                            <article className="fx-card" style={{ "--c1": "#2DD4BF", "--c2": "#99F6E4", "--c3": "#0D9488" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa7" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                    <linearGradient id="fb7" x1="0" y1="0" x2="1" y2="0">
                                                        <stop offset="0" stopColor="#fff" stopOpacity="0" />
                                                        <stop offset=".5" stopColor="#fff" stopOpacity=".35" />
                                                        <stop offset="1" stopColor="#fff" stopOpacity="0" />
                                                    </linearGradient>
                                                </defs>
                                                <g strokeWidth="4" strokeLinejoin="round" fill="url(#fa7)" stroke="url(#fa7)">
                                                    <path opacity=".16" d="M156 18h16v16h-16zM180 18h16v16h-16zM180 42h16v16h-16zM204 66h16v16h-16zM36 90h16v16h-16zM36 114h16v16h-16zM60 114h16v16h-16zM180 114h16v16h-16zM204 114h16v16h-16z" />
                                                    <path opacity=".36" d="M60 18h16v16h-16zM84 18h16v16h-16zM132 18h16v16h-16zM204 18h16v16h-16zM36 42h16v16h-16zM156 42h16v16h-16zM204 42h16v16h-16zM36 66h16v16h-16zM180 66h16v16h-16zM60 90h16v16h-16zM180 90h16v16h-16zM204 90h16v16h-16zM84 114h16v16h-16zM156 114h16v16h-16z" />
                                                    <path className="fx-a fx-blink" style={{ "--d": ".4s" }} d="M108 18h16v16h-16zM60 42h16v16h-16zM108 42h16v16h-16zM132 42h16v16h-16zM60 66h16v16h-16zM156 66h16v16h-16zM84 90h16v16h-16zM156 90h16v16h-16zM108 114h16v16h-16zM132 114h16v16h-16z" />
                                                    <path className="fx-a fx-blink" style={{ "--d": "1.1s" }} d="M84 42h16v16h-16zM84 66h16v16h-16zM108 66h16v16h-16zM132 66h16v16h-16zM108 90h16v16h-16zM132 90h16v16h-16z" />
                                                </g>
                                                <rect className="fx-a fx-sweep" x="26" y="12" width="34" height="124" rx="10" fill="url(#fb7)" />
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Insights</span>
                                            </div>
                                            <h3>Attendance Analytics</h3>
                                            <p>See who is showing up and when, with attendance streaks and peak-hour visibility.</p>
                                            <ul className="fx-tags">
                                                <li>Streaks</li>
                                                <li>Peak hours</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 8 · Multi-branch */}
                            <article className="fx-card" style={{ "--c1": "#818CF8", "--c2": "#C7D2FE", "--c3": "#6366F1" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa9" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                </defs>
                                                <g stroke="var(--c2)" strokeOpacity=".6" strokeWidth="1.8" strokeDasharray="4 6">
                                                    <path className="fx-march" d="M130 74L44 40M130 74L216 36M130 74L44 106M130 74L216 108" />
                                                </g>
                                                {/* 4 map pins */}
                                                <g transform="translate(44 62)">
                                                    <ellipse className="fx-a fx-ripple" rx="12" ry="4" stroke="var(--c2)" strokeWidth="1.6" />
                                                    <g className="fx-a fx-float" style={{ "--d": ".2s" }}>
                                                        <path d="M0 0C-3-8-12-12-12-22a12 12 0 0 1 24 0C12-12 3-8 0 0Z" fill="url(#fa9)" />
                                                        <circle cy="-22" r="4.5" fill="#fff" />
                                                    </g>
                                                </g>
                                                <g transform="translate(216 58)">
                                                    <ellipse className="fx-a fx-ripple" style={{ "--d": ".6s" }} rx="12" ry="4" stroke="var(--c2)" strokeWidth="1.6" />
                                                    <g className="fx-a fx-float" style={{ "--d": ".7s" }}>
                                                        <path d="M0 0C-3-8-12-12-12-22a12 12 0 0 1 24 0C12-12 3-8 0 0Z" fill="url(#fa9)" />
                                                        <circle cy="-22" r="4.5" fill="#fff" />
                                                    </g>
                                                </g>
                                                <g transform="translate(44 128)">
                                                    <ellipse className="fx-a fx-ripple" style={{ "--d": "1.1s" }} rx="12" ry="4" stroke="var(--c2)" strokeWidth="1.6" />
                                                    <g className="fx-a fx-float" style={{ "--d": "1.2s" }}>
                                                        <path d="M0 0C-3-8-12-12-12-22a12 12 0 0 1 24 0C12-12 3-8 0 0Z" fill="url(#fa9)" />
                                                        <circle cy="-22" r="4.5" fill="#fff" />
                                                    </g>
                                                </g>
                                                <g transform="translate(216 128)">
                                                    <ellipse className="fx-a fx-ripple" style={{ "--d": "1.6s" }} rx="12" ry="4" stroke="var(--c2)" strokeWidth="1.6" />
                                                    <g className="fx-a fx-float" style={{ "--d": "1.7s" }}>
                                                        <path d="M0 0C-3-8-12-12-12-22a12 12 0 0 1 24 0C12-12 3-8 0 0Z" fill="url(#fa9)" />
                                                        <circle cy="-22" r="4.5" fill="#fff" />
                                                    </g>
                                                </g>
                                                <circle className="fx-a fx-ripple" cx="130" cy="74" r="30" stroke="var(--c2)" strokeWidth="2" />
                                                <rect x="112" y="48" width="36" height="52" rx="6" fill="url(#fa9)" />
                                                <rect x="112" y="48" width="36" height="52" rx="6" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" />
                                                <g fill="#fff">
                                                    <rect className="fx-a fx-blink" style={{ "--d": "0s" }} x="119" y="56" width="7" height="7" rx="1.5" />
                                                    <rect className="fx-a fx-blink" style={{ "--d": ".7s" }} x="134" y="56" width="7" height="7" rx="1.5" />
                                                    <rect className="fx-a fx-blink" style={{ "--d": "1.4s" }} x="119" y="69" width="7" height="7" rx="1.5" />
                                                    <rect className="fx-a fx-blink" style={{ "--d": ".4s" }} x="134" y="69" width="7" height="7" rx="1.5" />
                                                    <rect x="125" y="84" width="10" height="16" rx="2" opacity=".85" />
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Growth</span>
                                            </div>
                                            <h3>Multi-Branch Management</h3>
                                            <p>Switch between gym locations from a single owner login and grow without extra systems.</p>
                                            <ul className="fx-tags">
                                                <li>One login</li>
                                                <li>Every location</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 9 · Digital front desk */}
                            <article className="fx-card" style={{ "--c1": "#F87171", "--c2": "#FECACA", "--c3": "#DC2626" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa8" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                </defs>
                                                <rect x="34" y="116" width="192" height="10" rx="5" fill="rgba(255,255,255,.14)" />
                                                <circle className="fx-a fx-ripple" style={{ "--d": "0s" }} cx="130" cy="64" r="30" stroke="var(--c2)" strokeWidth="2" />
                                                <circle className="fx-a fx-ripple" style={{ "--d": "1s" }} cx="130" cy="64" r="30" stroke="var(--c2)" strokeWidth="2" />
                                                {/* service bell */}
                                                <g className="fx-a fx-float" style={{ "--d": ".2s" }}>
                                                    <path d="M94 110a36 36 0 0 1 72 0z" fill="url(#fa8)" />
                                                    <rect x="86" y="108" width="88" height="8" rx="4" fill="url(#fa8)" />
                                                    <rect x="123" y="66" width="14" height="6" rx="3" fill="#fff" opacity=".9" />
                                                    <path d="M106 96a24 24 0 0 1 13-17" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
                                                </g>
                                                {/* phone with verified tick */}
                                                <g className="fx-a fx-float" style={{ "--d": ".9s" }}>
                                                    <rect x="186" y="30" width="40" height="64" rx="9" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.28)" strokeWidth="1.5" />
                                                    <circle cx="206" cy="50" r="8" fill="#19B36B" />
                                                    <path d="M202 50l3 3 5-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <rect x="194" y="66" width="24" height="4" rx="2" fill="rgba(255,255,255,.35)" />
                                                    <rect x="194" y="75" width="16" height="3.5" rx="1.75" fill="rgba(255,255,255,.22)" />
                                                </g>
                                                {/* new walk-in card */}
                                                <g className="fx-a fx-float" style={{ "--d": ".5s" }}>
                                                    <rect x="30" y="34" width="64" height="28" rx="10" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.25)" />
                                                    <circle cx="46" cy="48" r="7" fill="url(#fa8)" />
                                                    <rect x="58" y="43" width="28" height="4" rx="2" fill="rgba(255,255,255,.4)" />
                                                    <rect x="58" y="51" width="18" height="3.5" rx="1.75" fill="rgba(255,255,255,.22)" />
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">Reception</span>
                                            </div>
                                            <h3>Digital Front Desk</h3>
                                            <p>Onboard walk-ins, verify members and close the day from one smartphone. No desktop needed.</p>
                                            <ul className="fx-tags">
                                                <li>Onboarding</li>
                                                <li>Digital receipts</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* 10 · One connected platform */}
                            <article className="fx-card" style={{ "--c1": "#FF6A00", "--c2": "#FB7185", "--c3": "#A78BFA" }}>
                                <div className="fx-tilt">
                                    <span className="fx-ring" aria-hidden="true" />
                                    <div className="fx-face">
                                        <div className="fx-bg" />
                                        <div className="fx-art">
                                            <svg viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                                <defs>
                                                    <linearGradient id="fa10" x1="0" y1="0" x2="1" y2="1">
                                                        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
                                                        <stop offset=".55" style={{ stopColor: "var(--c2)" }} />
                                                        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
                                                    </linearGradient>
                                                </defs>
                                                {/* links from each role to the Fytsi hub (role colours) */}
                                                <g strokeWidth="2" strokeDasharray="4 6">
                                                    <path className="fx-march" stroke="#FF6A00" d="M130 76L46 40" />
                                                    <path className="fx-march" stroke="#E11D48" d="M130 76L214 40" />
                                                    <path className="fx-march" stroke="#F59E0B" d="M130 76L46 112" />
                                                    <path className="fx-march" stroke="#84CC16" d="M130 76L214 112" />
                                                </g>
                                                <g className="fx-a fx-spin">
                                                    <circle cx="130" cy="76" r="44" stroke="url(#fa10)" strokeOpacity=".6" strokeWidth="1.6" strokeDasharray="2 8" />
                                                </g>
                                                <circle className="fx-a fx-ripple" cx="130" cy="76" r="26" stroke="var(--c2)" strokeWidth="2" />
                                                {/* owner: chart */}
                                                <g transform="translate(46 40)">
                                                    <g className="fx-a fx-float" style={{ "--d": ".1s" }}>
                                                        <circle r="17" fill="#FF6A00" />
                                                        <path d="M-7 5V-5M-7 5H7M-4 1l3-3 3 2 4-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </g>
                                                </g>
                                                {/* trainer: dumbbell */}
                                                <g transform="translate(214 40)">
                                                    <g className="fx-a fx-float" style={{ "--d": ".6s" }}>
                                                        <circle r="17" fill="#E11D48" />
                                                        <g fill="#fff">
                                                            <rect x="-8" y="-1.5" width="16" height="3" rx="1.5" />
                                                            <rect x="-10" y="-6" width="3.6" height="12" rx="1.5" />
                                                            <rect x="6.4" y="-6" width="3.6" height="12" rx="1.5" />
                                                        </g>
                                                    </g>
                                                </g>
                                                {/* reception: QR */}
                                                <g transform="translate(46 112)">
                                                    <g className="fx-a fx-float" style={{ "--d": "1.1s" }}>
                                                        <circle r="17" fill="#F59E0B" />
                                                        <g stroke="#fff" strokeWidth="2" fill="none">
                                                            <rect x="-8" y="-8" width="6" height="6" rx="1" />
                                                            <rect x="2" y="-8" width="6" height="6" rx="1" />
                                                            <rect x="-8" y="2" width="6" height="6" rx="1" />
                                                        </g>
                                                        <rect x="3" y="3" width="4" height="4" fill="#fff" />
                                                    </g>
                                                </g>
                                                {/* member: person */}
                                                <g transform="translate(214 112)">
                                                    <g className="fx-a fx-float" style={{ "--d": ".4s" }}>
                                                        <circle r="17" fill="#84CC16" />
                                                        <g fill="#fff">
                                                            <circle cy="-4" r="3.8" />
                                                            <path d="M-7 7a7 7 0 0 1 14 0z" />
                                                        </g>
                                                    </g>
                                                </g>
                                                {/* Fytsi hub */}
                                                <g transform="translate(130 76)">
                                                    <rect x="-24" y="-24" width="48" height="48" rx="12" fill="#15100B" />
                                                    <rect x="-24" y="-24" width="48" height="48" rx="12" stroke="url(#fa10)" strokeWidth="2" />
                                                    <use href="#fy-logo" x="-16" y="-16" width="32" height="32" />
                                                </g>
                                            </svg>
                                        </div>
                                        <div className="fx-body">
                                            <div className="fx-meta">
                                                <span className="fx-label">All roles</span>
                                            </div>
                                            <h3>One Connected Platform</h3>
                                            <p>Owner, trainer, reception and member all work in the same app, so everyone sees the same picture.</p>
                                            <ul className="fx-tags">
                                                <li>4 roles</li>
                                                <li>One app</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                    {/* /.rail */}
                    <div className="fx-all-row">
                        <button className="fx-all" id="fxAll" type="button" aria-controls="fxRail" aria-expanded="false">
                            <span>View all features</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
                            </svg>
                        </button>
                    </div>
                    <button className="fx-more" id="fxMore" type="button" aria-controls="fxRail" aria-expanded="false" aria-label="Show all features">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </button>
                    <div className="fx-cta" id="fxCta">
                        <span className="fx-invite">You’re invited</span>
                        <h3>Go live in <em>three simple steps.</em></h3>
                        <ol className="fx-steps">
                            <li>
                                <i>1</i>
                                <b>Book a free demo</b>
                                <span>Tell us about your gym on WhatsApp.</span>
                            </li>
                            <li>
                                <i>2</i>
                                <b>We set it up</b>
                                <span>Plans, staff and members added for you.</span>
                            </li>
                            <li>
                                <i>3</i>
                                <b>Start scanning</b>
                                <span>Members check in with your phones, no new hardware.</span>
                            </li>
                        </ol>
                        <div className="fx-steps-btns">
                            <a className="btn-primary" href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Book a free demo{' '}
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </a>
                            {' '}
                            <button className="fx-steps-link" data-scroll-to="pricing" type="button">
                                See plans &amp; pricing{' '}
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 5v14M6 13l6 6 6-6" />
                                </svg>
                            </button>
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
    safely(setupWhy);
    safely(initWhySection);
}

function setupWhy() {
    /* Three-step block: play its animation when it scrolls into view */
    (function () {
        const box = document.getElementById('fxCta');
        if (box) onceVisible(box, el => el.classList.add('is-live'), 0.35);
    })();
}

export function initWhySection() {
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
