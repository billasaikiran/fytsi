'use client';
/* ==========================================================================
   INTRO section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Intro.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';

export default function Intro() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               INTRO (prefix fyi-) v3: once per visit (sessionStorage), ~5s, skippable.
               Black 3D stage. Logo mark left, FYTSI letters slam in one by one on the right, FIT YOURSELF below.
               Exit: the last frame is copied to a canvas and dissolves into the homepage (noise dissolve).
               Gate: inline script in <head> adds html.fy-intro and preloads the logo pieces.
               ===================================================== */}
            <div id="fyIntro" className="fyi" aria-hidden="true">
                <canvas className="fyi-fx" />
                {' '}
                <canvas className="fyi-stars" aria-hidden="true" />
                <div className="fyi-scene">
                    <div className="fyi-left">
                        <span className="fyi-halo" />
                        {' '}
                        <svg className="fyi-arc" viewBox="0 0 200 200">
                            <circle className="a1" cx="100" cy="100" r="90" pathLength="1" />
                            <circle className="a2" cx="100" cy="100" r="97" pathLength="1" />
                        </svg>
                        <div className="fyi-mark3d">
                            <svg className="fym-defs" width="0" height="0" aria-hidden="true" focusable="false">
                                <defs>
                                    <path id="fymP1" d="M519 134 1054 123 933 213 962 205 892 264 868 265 948 176 850 252 616 257 578 385 610 364 900 363 810 430 753 431 701 474 746 453 724 506 569 507 558 558 450 557 474 436 408 436 482 184Z" />
                                    <path id="fymP2" d="M423 644 536 644 490 828 399 899 431 842 317 946 377 751 394 749Z" />
                                    <path id="fymP3" d="M426 579H737V612H426Z M406 581Q406 574 413 574H426V617H413Q406 617 406 610Z M737 574H747Q753 574 753 581V610Q753 617 747 617H737Z" />
                                    <path id="fymP4" d="M381 472 419 472 374 708 331 708Z M335 511 360 511 328 672 304 672Z M292 558 316 558 311 619 285 619Z" />
                                    <path id="fymP5" d="M778 472 817 472 771 715 731 715Z M824 508 856 508 824 676 796 676Z M864 558 887 558 880 619 851 619Z" />
                                    <linearGradient id="fymFace" gradientUnits="userSpaceOnUse" x1="330" y1="120" x2="640" y2="950" spreadMethod="reflect">
                                        <stop offset="0" stopColor="#FF7A1A" />
                                        <stop offset=".3" stopColor="#FF4A0E" />
                                        <stop offset=".6" stopColor="#E8280A" />
                                        <stop offset=".85" stopColor="#B8120A" />
                                        <stop offset="1" stopColor="#F0380C" />
                                        <animateTransform attributeName="gradientTransform" type="translate" values="0 0;90 180;0 0" dur="7s" repeatCount="indefinite" />
                                    </linearGradient>
                                    <filter id="fymLava" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                                        <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="4" seed="7" result="n1" />
                                        <feColorMatrix in="n1" values="0 0 0 0 1  0 0 0 0 .62  0 0 0 0 .06  4.2 0 0 0 -2.15" result="hot" />
                                        <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="21" result="n2" />
                                        <feColorMatrix in="n2" values="0 0 0 0 .55  0 0 0 0 .04  0 0 0 0 .01  -6 0 0 0 2.1" result="crust" />
                                        <feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" seed="5" result="n3" />
                                        <feColorMatrix in="n3" values="0 0 0 0 1  0 0 0 0 .78  0 0 0 0 .25  14 0 0 0 -9.6" result="grit" />
                                        <feColorMatrix in="n3" values="0 0 0 0 .2  0 0 0 0 .02  0 0 0 0 0  -14 0 0 0 4.3" result="pits" />
                                        <feMerge>
                                            <feMergeNode in="crust" />
                                            <feMergeNode in="hot" />
                                            <feMergeNode in="pits" />
                                            <feMergeNode in="grit" />
                                        </feMerge>
                                    </filter>
                                    <pattern id="fymTex" patternUnits="userSpaceOnUse" x="230" y="100" width="880" height="880">
                                        <rect width="880" height="880" filter="url(#fymLava)" />
                                    </pattern>
                                    <linearGradient id="fymGloss" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0" stopColor="#FFE7A0" stopOpacity=".22" />
                                        <stop offset=".4" stopColor="#FFB040" stopOpacity="0" />
                                        <stop offset="1" stopColor="#3A0300" stopOpacity=".45" />
                                    </linearGradient>
                                    <linearGradient id="fymEdge" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0" stopColor="#FFE3A0" />
                                        <stop offset=".45" stopColor="#FF9A2A" />
                                        <stop offset="1" stopColor="#FF3A0A" />
                                    </linearGradient>
                                    <linearGradient id="fymSweep" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0" stopColor="#fff" stopOpacity="0" />
                                        <stop offset=".5" stopColor="#FFFBEF" stopOpacity=".95" />
                                        <stop offset="1" stopColor="#fff" stopOpacity="0" />
                                    </linearGradient>
                                    <clipPath id="fymClip">
                                        <use href="#fymP1" />
                                        <use href="#fymP2" />
                                        <use href="#fymP3" />
                                        <use href="#fymP4" />
                                        <use href="#fymP5" />
                                    </clipPath>
                                </defs>
                            </svg>
                            <div className="fym">
                                <span className="fym-ring" />
                                <span className="fym-ring glow" />
                                <div className="fym-p" style={{ "--d": "0s", "--x": "0%", "--y": "-150%", "--z": "700px", "--rx": "75deg", "--ry": "0deg", "--rz": "-28deg" }}>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-12" }}>
                                        <use href="#fymP1" fill="rgb(12, 3, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-11" }}>
                                        <use href="#fymP1" fill="rgb(21, 4, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-10" }}>
                                        <use href="#fymP1" fill="rgb(30, 5, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-9" }}>
                                        <use href="#fymP1" fill="rgb(39, 6, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-8" }}>
                                        <use href="#fymP1" fill="rgb(48, 7, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-7" }}>
                                        <use href="#fymP1" fill="rgb(57, 8, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-6" }}>
                                        <use href="#fymP1" fill="rgb(67, 9, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-5" }}>
                                        <use href="#fymP1" fill="rgb(76, 10, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-4" }}>
                                        <use href="#fymP1" fill="rgb(85, 11, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-3" }}>
                                        <use href="#fymP1" fill="rgb(94, 12, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-2" }}>
                                        <use href="#fymP1" fill="rgb(103, 13, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-1" }}>
                                        <use href="#fymP1" fill="rgb(112, 14, 4)" />
                                    </svg>
                                    <svg className="fym-face" viewBox="230 100 880 880">
                                        <use href="#fymP1" fill="url(#fymFace)" />
                                        <use href="#fymP1" fill="url(#fymTex)" />
                                        <use href="#fymP1" fill="url(#fymGloss)" />
                                        <use href="#fymP1" fill="none" stroke="#5E0802" strokeWidth="12" strokeOpacity=".55" strokeLinejoin="round" />
                                        <use href="#fymP1" fill="none" stroke="url(#fymEdge)" strokeWidth="3.5" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="fym-p" style={{ "--d": ".08s", "--x": "-70%", "--y": "130%", "--z": "380px", "--rx": "-65deg", "--ry": "20deg", "--rz": "35deg" }}>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-12" }}>
                                        <use href="#fymP2" fill="rgb(12, 3, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-11" }}>
                                        <use href="#fymP2" fill="rgb(21, 4, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-10" }}>
                                        <use href="#fymP2" fill="rgb(30, 5, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-9" }}>
                                        <use href="#fymP2" fill="rgb(39, 6, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-8" }}>
                                        <use href="#fymP2" fill="rgb(48, 7, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-7" }}>
                                        <use href="#fymP2" fill="rgb(57, 8, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-6" }}>
                                        <use href="#fymP2" fill="rgb(67, 9, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-5" }}>
                                        <use href="#fymP2" fill="rgb(76, 10, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-4" }}>
                                        <use href="#fymP2" fill="rgb(85, 11, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-3" }}>
                                        <use href="#fymP2" fill="rgb(94, 12, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-2" }}>
                                        <use href="#fymP2" fill="rgb(103, 13, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-1" }}>
                                        <use href="#fymP2" fill="rgb(112, 14, 4)" />
                                    </svg>
                                    <svg className="fym-face" viewBox="230 100 880 880">
                                        <use href="#fymP2" fill="url(#fymFace)" />
                                        <use href="#fymP2" fill="url(#fymTex)" />
                                        <use href="#fymP2" fill="url(#fymGloss)" />
                                        <use href="#fymP2" fill="none" stroke="#5E0802" strokeWidth="12" strokeOpacity=".55" strokeLinejoin="round" />
                                        <use href="#fymP2" fill="none" stroke="url(#fymEdge)" strokeWidth="3.5" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="fym-p" style={{ "--d": ".16s", "--x": "-190%", "--y": "0%", "--z": "-260px", "--rx": "0deg", "--ry": "-130deg", "--rz": "0deg" }}>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-12" }}>
                                        <use href="#fymP3" fill="rgb(12, 3, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-11" }}>
                                        <use href="#fymP3" fill="rgb(21, 4, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-10" }}>
                                        <use href="#fymP3" fill="rgb(30, 5, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-9" }}>
                                        <use href="#fymP3" fill="rgb(39, 6, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-8" }}>
                                        <use href="#fymP3" fill="rgb(48, 7, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-7" }}>
                                        <use href="#fymP3" fill="rgb(57, 8, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-6" }}>
                                        <use href="#fymP3" fill="rgb(67, 9, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-5" }}>
                                        <use href="#fymP3" fill="rgb(76, 10, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-4" }}>
                                        <use href="#fymP3" fill="rgb(85, 11, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-3" }}>
                                        <use href="#fymP3" fill="rgb(94, 12, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-2" }}>
                                        <use href="#fymP3" fill="rgb(103, 13, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-1" }}>
                                        <use href="#fymP3" fill="rgb(112, 14, 4)" />
                                    </svg>
                                    <svg className="fym-face" viewBox="230 100 880 880">
                                        <use href="#fymP3" fill="url(#fymFace)" />
                                        <use href="#fymP3" fill="url(#fymTex)" />
                                        <use href="#fymP3" fill="url(#fymGloss)" />
                                        <use href="#fymP3" fill="none" stroke="#5E0802" strokeWidth="12" strokeOpacity=".55" strokeLinejoin="round" />
                                        <use href="#fymP3" fill="none" stroke="url(#fymEdge)" strokeWidth="3.5" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="fym-p" style={{ "--d": ".22s", "--x": "-130%", "--y": "-70%", "--z": "520px", "--rx": "10deg", "--ry": "95deg", "--rz": "-45deg" }}>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-12" }}>
                                        <use href="#fymP4" fill="rgb(12, 3, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-11" }}>
                                        <use href="#fymP4" fill="rgb(21, 4, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-10" }}>
                                        <use href="#fymP4" fill="rgb(30, 5, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-9" }}>
                                        <use href="#fymP4" fill="rgb(39, 6, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-8" }}>
                                        <use href="#fymP4" fill="rgb(48, 7, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-7" }}>
                                        <use href="#fymP4" fill="rgb(57, 8, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-6" }}>
                                        <use href="#fymP4" fill="rgb(67, 9, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-5" }}>
                                        <use href="#fymP4" fill="rgb(76, 10, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-4" }}>
                                        <use href="#fymP4" fill="rgb(85, 11, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-3" }}>
                                        <use href="#fymP4" fill="rgb(94, 12, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-2" }}>
                                        <use href="#fymP4" fill="rgb(103, 13, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-1" }}>
                                        <use href="#fymP4" fill="rgb(112, 14, 4)" />
                                    </svg>
                                    <svg className="fym-face" viewBox="230 100 880 880">
                                        <use href="#fymP4" fill="url(#fymFace)" />
                                        <use href="#fymP4" fill="url(#fymTex)" />
                                        <use href="#fymP4" fill="url(#fymGloss)" />
                                        <use href="#fymP4" fill="none" stroke="#5E0802" strokeWidth="12" strokeOpacity=".55" strokeLinejoin="round" />
                                        <use href="#fymP4" fill="none" stroke="url(#fymEdge)" strokeWidth="3.5" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="fym-p" style={{ "--d": ".22s", "--x": "170%", "--y": "70%", "--z": "520px", "--rx": "-10deg", "--ry": "-95deg", "--rz": "45deg" }}>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-12" }}>
                                        <use href="#fymP5" fill="rgb(12, 3, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-11" }}>
                                        <use href="#fymP5" fill="rgb(21, 4, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-10" }}>
                                        <use href="#fymP5" fill="rgb(30, 5, 2)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-9" }}>
                                        <use href="#fymP5" fill="rgb(39, 6, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-8" }}>
                                        <use href="#fymP5" fill="rgb(48, 7, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-7" }}>
                                        <use href="#fymP5" fill="rgb(57, 8, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-6" }}>
                                        <use href="#fymP5" fill="rgb(67, 9, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-5" }}>
                                        <use href="#fymP5" fill="rgb(76, 10, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-4" }}>
                                        <use href="#fymP5" fill="rgb(85, 11, 3)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-3" }}>
                                        <use href="#fymP5" fill="rgb(94, 12, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-2" }}>
                                        <use href="#fymP5" fill="rgb(103, 13, 4)" />
                                    </svg>
                                    <svg viewBox="230 100 880 880" style={{ "--k": "-1" }}>
                                        <use href="#fymP5" fill="rgb(112, 14, 4)" />
                                    </svg>
                                    <svg className="fym-face" viewBox="230 100 880 880">
                                        <use href="#fymP5" fill="url(#fymFace)" />
                                        <use href="#fymP5" fill="url(#fymTex)" />
                                        <use href="#fymP5" fill="url(#fymGloss)" />
                                        <use href="#fymP5" fill="none" stroke="#5E0802" strokeWidth="12" strokeOpacity=".55" strokeLinejoin="round" />
                                        <use href="#fymP5" fill="none" stroke="url(#fymEdge)" strokeWidth="3.5" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <svg className="fym-top" viewBox="230 100 880 880">
                                    <g clipPath="url(#fymClip)">
                                        <rect className="fym-hit" x="230" y="100" width="880" height="880" fill="#FFF3DC" />
                                        <rect className="fym-sweep" x="-200" y="0" width="260" height="1200" fill="url(#fymSweep)" />
                                    </g>
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div className="fyi-right">
                        <div className="fyi-letters">
                            <span className="fyi-l" style={{ "--i": "0", "--cx": "12.7%" }}>
                                <img src="/images/intro-l0.webp" alt="" width="720" height="126" decoding="async" />
                            </span>
                            {' '}
                            <span className="fyi-l" style={{ "--i": "1", "--cx": "36.7%" }}>
                                <img src="/images/intro-l1.webp" alt="" width="720" height="126" decoding="async" />
                            </span>
                            {' '}
                            <span className="fyi-l" style={{ "--i": "2", "--cx": "58.0%" }}>
                                <img src="/images/intro-l2.webp" alt="" width="720" height="126" decoding="async" />
                            </span>
                            {' '}
                            <span className="fyi-l" style={{ "--i": "3", "--cx": "76.3%" }}>
                                <img src="/images/intro-l3.webp" alt="" width="720" height="126" decoding="async" />
                            </span>
                            {' '}
                            <span className="fyi-l" style={{ "--i": "4", "--cx": "92.6%" }}>
                                <img src="/images/intro-l4.webp" alt="" width="720" height="126" decoding="async" />
                            </span>
                            {' '}
                            <span className="fyi-shine" />
                        </div>
                        <div className="fyi-tagrow">
                            <img src="/images/intro-tag.webp" alt="" width="720" height="41" decoding="async" />
                        </div>
                    </div>
                </div>
                <button className="fyi-skip" type="button">Skip intro <span aria-hidden="true">→</span></button>
            </div>
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where most of it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(setupIntro);
}

function setupIntro() {
    window.fyIntroStarted = true; // tells the safety timer in app/(home)/layout.jsx that the intro is running
    (function () {
        var root = document.documentElement, el = document.getElementById('fyIntro');
        if (!el) return;
        if (!root.classList.contains('fy-intro')) { el.parentNode.removeChild(el); return; }
        try { sessionStorage.setItem('fyIntro', '1'); } catch (e) {}
        var done = false, leaving = false, raf = 0, timers = [];
        function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
        function cleanup() {
            done = true; cancelAnimationFrame(raf);
            if (el.parentNode) el.parentNode.removeChild(el);
            root.classList.remove('fy-intro', 'fy-lite');
        }
        /* Phones: a short, light intro (logo + name fade in, about 1 second), no canvas or heavy effects */
        if (root.classList.contains('fy-lite')) {
            el.querySelectorAll('canvas').forEach(function (c) { c.remove(); });
            el.classList.add('go');
            later(function () { leave(true); }, 1300);
            setTimeout(function () { if (!done) cleanup(); }, 3000); // hard stop
            return;
        }
    
        /* ---------- canvas: embers, comets, spark bursts ---------- */
        var cv = el.querySelector('.fyi-fx'), cx = cv.getContext('2d'), W, H, PHONE = window.innerWidth < 700, dpr = Math.min(window.devicePixelRatio || 1, PHONE ? 1.25 : 2);
        var sv = el.querySelector('.fyi-stars'), sx = sv.getContext('2d');
        function size() { W = window.innerWidth; H = window.innerHeight; cv.width = sv.width = W * dpr; cv.height = sv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); sx.setTransform(dpr, 0, 0, dpr, 0, 0); }
        size(); window.addEventListener('resize', size);
        var Rn = Math.random, embers = [], sparks = [], comets = [], rocks = [];
        var STAR_C = ['255,106,0', '255,176,32', '255,61,0', '255,224,160', '255,140,40', '255,246,230'], stars = [], warp = 0;
        for (var si = 0; si < (PHONE ? 140 : 260); si++) stars.push({ x: (Rn() - .5) * 2, y: (Rn() - .5) * 2, z: Rn(), c: STAR_C[Rn() * Rn() * STAR_C.length | 0], f: Rn() * 6.28, b: .5 + Rn() * 1.3 });
        function drawStars(t) {
            sx.clearRect(0, 0, W, H); var fx = W * .5, fy = H * .46, k = Math.max(W, H) * .55;
            warp *= .955; var sp = .0016 + warp * .03;
            for (var i = 0; i < stars.length; i++) {
                var st = stars[i], pz = st.z; st.z -= sp;
                if (st.z <= .02) { st.x = (Rn() - .5) * 2; st.y = (Rn() - .5) * 2; st.z = 1; pz = 1; st.c = STAR_C[Rn() * Rn() * STAR_C.length | 0]; }
                var X = fx + st.x / st.z * k, Y = fy + st.y / st.z * k; if (X < -20 || X > W + 20 || Y < -20 || Y > H + 20) continue;
                var near = 1 - st.z, tw = .85 + .15 * Math.sin(t * 2 + st.f), a = Math.min(1, .3 + near * 1.4) * tw, r = st.b * (.55 + near * 2.2);
                if (warp > .05) { var PX = fx + st.x / pz * k, PY = fy + st.y / pz * k; sx.strokeStyle = 'rgba(' + st.c + ',' + a + ')'; sx.lineWidth = r; sx.lineCap = 'round'; sx.beginPath(); sx.moveTo(PX - (X - PX) * warp * 6, PY - (Y - PY) * warp * 6); sx.lineTo(X, Y); sx.stroke(); }
                sx.fillStyle = 'rgba(' + st.c + ',' + a + ')'; sx.beginPath(); sx.arc(X, Y, r, 0, 6.2832); sx.fill();
            }
        }
        function comet(t, l, y, k, sp) { comets.push({ t: t, l: l, y: y, k: k, sp: sp }); }
        function centerOf(node) { var b = node.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }
        function rocksAt(x, y, n) {
            for (var i = 0; i < n; i++) {
                var a = Rn() * 6.2832, sp = 4 + Rn() * 13, k = 5 + (Rn() * 3 | 0), pts = [];
                for (var q = 0; q < k; q++) { var an = q / k * 6.2832 + (Rn() - .5) * .6, rr = .55 + Rn() * .45; pts.push([Math.cos(an) * rr, Math.sin(an) * rr]); }
                rocks.push({ x: x, y: y, vx: Math.cos(a) * sp * 1.5, vy: Math.sin(a) * sp - 2.5, r: 5 + Rn() * Rn() * 40, z: .35, vz: .006 + Rn() * .014, rot: Rn() * 6.3, vr: (Rn() - .5) * .25, pts: pts, hot: Rn(), ox: x, oy: y });
            }
        }
        function burstAt(x, y, n, power) {
            for (var i = 0; i < n; i++) { var a = Rn() * 6.2832, s = (2 + Rn() * 8) * power; sparks.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2 * power, l: 1, r: 0.8 + Rn() * 2 }); }
        }
        var t0 = performance.now();
        function draw(now) {
            var t = (now - t0) / 1000;
            drawStars(t);
            cx.clearRect(0, 0, W, H);
            cx.globalCompositeOperation = 'lighter';
            for (var i = 0; i < embers.length; i++) {
                var e = embers[i]; e.y -= e.v * 0.048; e.x += e.d * 0.016 + Math.sin(t * 2 + e.f) * 0.0004; if (e.y < -0.05) { e.y = 1.05; e.x = Rn(); }
                var fl = 0.45 + 0.55 * Math.abs(Math.sin(t * 3 + e.f)), px = e.x * W, py = e.y * H, rr = e.s * 3;
                var g = cx.createRadialGradient(px, py, 0, px, py, rr);
                g.addColorStop(0, 'rgba(255,200,120,' + 0.9 * fl + ')'); g.addColorStop(0.4, 'rgba(255,110,10,' + 0.5 * fl + ')'); g.addColorStop(1, 'rgba(255,60,0,0)');
                cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, rr, 0, 6.2832); cx.fill();
            }
            for (var j = 0; j < comets.length; j++) {
                var c = comets[j], life = t - c.t; if (life < 0 || life > 1.5) continue;
                var dir = c.l ? 1 : -1, sp = W * 1.05 * c.sp;
                var hx = (c.l ? -0.05 : 1.05) * W + dir * sp * life, hy = c.y * H + c.k * sp * life * 0.4;
                var len = Math.min(W * 0.32, sp * life), tx = hx - dir * len, ty = hy - c.k * len * 0.4;
                var a = life < 0.12 ? life / 0.12 : life > 1.1 ? Math.max(0, (1.5 - life) / 0.4) : 1;
                var lg = cx.createLinearGradient(tx, ty, hx, hy);
                lg.addColorStop(0, 'rgba(255,20,0,0)'); lg.addColorStop(0.75, 'rgba(255,45,10,' + 0.75 * a + ')'); lg.addColorStop(1, 'rgba(255,200,150,' + a + ')');
                cx.strokeStyle = lg; cx.lineWidth = 2.4; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(hx, hy); cx.stroke();
                var hg = cx.createRadialGradient(hx, hy, 0, hx, hy, 18);
                hg.addColorStop(0, 'rgba(255,255,255,' + a + ')'); hg.addColorStop(0.3, 'rgba(255,90,40,' + 0.75 * a + ')'); hg.addColorStop(1, 'rgba(255,20,0,0)');
                cx.fillStyle = hg; cx.beginPath(); cx.arc(hx, hy, 18, 0, 6.2832); cx.fill();
            }
            cx.globalCompositeOperation = 'source-over';
            for (var ri = 0; ri < rocks.length; ri++) {
                var R = rocks[ri]; R.x += R.vx; R.y += R.vy; R.vx *= .962; R.vy = R.vy * .962 + .035; R.rot += R.vr; R.vr *= .992; R.z = Math.min(2.2, R.z + R.vz);
                var sz = R.r * R.z; if (R.x < -80 || R.x > W + 80 || R.y > H + 80) continue;
                cx.save(); cx.translate(R.x, R.y); cx.rotate(R.rot); cx.scale(sz, sz);
                cx.beginPath(); cx.moveTo(R.pts[0][0], R.pts[0][1]); for (var q = 1; q < R.pts.length; q++) cx.lineTo(R.pts[q][0], R.pts[q][1]); cx.closePath();
                var la = Math.atan2(R.oy - R.y, R.ox - R.x) - R.rot, lx = Math.cos(la), ly = Math.sin(la);
                cx.fillStyle = '#140805'; cx.fill();
                var lit = cx.createLinearGradient(lx, ly, -lx * .6, -ly * .6);
                lit.addColorStop(0, 'rgba(255,' + (80 + 80 * R.hot | 0) + ',25,.95)'); lit.addColorStop(.35, 'rgba(150,30,8,.55)'); lit.addColorStop(1, 'rgba(0,0,0,0)');
                cx.fillStyle = lit; cx.fill();
                var sh = cx.createLinearGradient(-lx, -ly, lx, ly); sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(.6, 'rgba(0,0,0,0)');
                cx.fillStyle = sh; cx.fill();
                cx.lineWidth = 1.2 / sz; cx.strokeStyle = 'rgba(40,10,4,.9)'; cx.stroke();
                cx.restore();
            }
            cx.globalCompositeOperation = 'lighter';
            for (var k = sparks.length - 1; k >= 0; k--) {
                var p = sparks[k]; p.x += p.vx; p.y += p.vy; p.vy += 0.2; p.vx *= 0.985; p.l -= 0.016;
                if (p.l <= 0) { sparks.splice(k, 1); continue; }
                cx.strokeStyle = 'rgba(255,' + (150 + 80 * p.l | 0) + ',60,' + p.l + ')'; cx.lineWidth = p.r;
                cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2); cx.stroke();
            }
            if (!done && !leaving) raf = requestAnimationFrame(draw);
        }
        raf = requestAnimationFrame(draw);
    
        /* ---------- exit: copy the final frame to a canvas and dissolve it into the page ---------- */
        function leave(fast) {
            if (leaving || done) return; leaving = true;
            timers.forEach(clearTimeout);
            // clean, sharp fade-out (no blur / melt effect)
            el.classList.add('is-out'); setTimeout(cleanup, fast ? 450 : 800);
        }
        var markImg = null;
        function prepMark() {
            try {
                var defs = el.querySelector('.fym-defs defs').innerHTML, body = '';
                var layers = Array.prototype.slice.call(el.querySelectorAll('.fym-p svg:not(.fym-face)'));
                layers.sort(function (x, y) { return parseFloat(x.style.getPropertyValue('--k')) - parseFloat(y.style.getPropertyValue('--k')); });
                layers.forEach(function (l) { var k = -parseFloat(l.style.getPropertyValue('--k')), sc = 1100 / (1100 + k * 3); body += '<g transform="translate(670 540) scale(' + sc.toFixed(4) + ') translate(-670 -540)">' + l.innerHTML + '</g>'; });
                (el._faces || []).forEach(function (h) { body += h; });
                var svg = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="880" height="880" viewBox="230 100 880 880"><defs>' + defs + '</defs>' + body + '</svg>';
                markImg = new Image(); markImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
            } catch (err) { markImg = null; }
        }
        function paintMark(f, b) {
            if (!b.width) return;
            var s = b.width / 880, cxr = b.left + (670 - 230) * s, cyr = b.top + (540 - 100) * s, r = 517 * s;
            var rg = f.createConicGradient ? f.createConicGradient(0, cxr, cyr) : f.createLinearGradient(cxr - r, cyr - r, cxr + r, cyr + r);
            ['#FF3A0A', '#FF8A1A', '#B30F05', '#FF5A10', '#FFB040', '#D41A06', '#FF3A0A'].forEach(function (c, i) { rg.addColorStop(i / 6, c); });
            f.save(); f.strokeStyle = rg; f.lineWidth = Math.max(2, 9 * s); f.shadowColor = 'rgba(255,60,0,.8)'; f.shadowBlur = 14;
            f.beginPath(); f.arc(cxr, cyr, r, 0, 6.2832); f.stroke(); f.restore();
            if (markImg && markImg.complete && markImg.naturalWidth) {
                f.save(); f.shadowColor = 'rgba(255,50,0,.6)'; f.shadowBlur = 16; f.drawImage(markImg, b.left, b.top, b.width, b.height); f.restore();
                return;
            }
            if (!window.Path2D) return; // fallback: flat silhouette
            var d = Array.prototype.map.call(el.querySelectorAll('.fym-defs path'), function (p) { return p.getAttribute('d'); }).join(' ');
            f.save(); f.translate(b.left, b.top); f.scale(s, s); f.translate(-230, -100); f.fillStyle = '#F2380B'; f.fill(new Path2D(d)); f.restore();
        }
        function dissolve(ms) {
            var D = document.createElement('canvas'), d = D.getContext('2d');
            D.className = 'fyi-dissolve'; D.width = W * dpr; D.height = H * dpr; d.setTransform(dpr, 0, 0, dpr, 0, 0);
            // 1. paint the current frame
            var F = document.createElement('canvas'); F.width = D.width; F.height = D.height;
            var f = F.getContext('2d'); f.setTransform(dpr, 0, 0, dpr, 0, 0);
            var bg = f.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, Math.max(W, H) * 0.75);
            bg.addColorStop(0, '#1A0603'); bg.addColorStop(0.45, '#070202'); bg.addColorStop(1, '#000');
            f.fillStyle = bg; f.fillRect(0, 0, W, H);
            var mark = el.querySelector('.fyi-mark3d'), mc = centerOf(mark), mb = mark.getBoundingClientRect();
            var halo = f.createRadialGradient(mc[0], mc[1], 0, mc[0], mc[1], mb.width * 0.95);
            halo.addColorStop(0, 'rgba(255,110,10,.45)'); halo.addColorStop(0.5, 'rgba(255,60,0,.12)'); halo.addColorStop(1, 'rgba(255,60,0,0)');
            f.fillStyle = halo; f.fillRect(0, 0, W, H);
            f.drawImage(sv, 0, 0, W, H);
            f.drawImage(cv, 0, 0, W, H);
            paintMark(f, mb);
            el.querySelectorAll('.fyi-l img, .fyi-tagrow img').forEach(function (im) {
                var b = im.getBoundingClientRect(); if (b.width) f.drawImage(im, b.left, b.top, b.width, b.height);
            });
            el.querySelectorAll('.fyi-tagrow i').forEach(function (ln) {
                var b = ln.getBoundingClientRect(); f.fillStyle = '#FF7A18'; f.fillRect(b.left, b.top, b.width, Math.max(2, b.height));
            });
            // 2. organic noise field, biased so the edges melt first and the logo last
            var NW = Math.max(60, Math.round(W / 6)), NH = Math.max(40, Math.round(H / 6));
            var N = document.createElement('canvas'); N.width = NW; N.height = NH; var n = N.getContext('2d');
            function octave(cw, ch, alpha) {
                var s = document.createElement('canvas'); s.width = cw; s.height = ch; var sc = s.getContext('2d'), id = sc.createImageData(cw, ch);
                for (var q = 0; q < id.data.length; q += 4) { var v = Rn() * 255; id.data[q] = id.data[q + 1] = id.data[q + 2] = v; id.data[q + 3] = 255; }
                sc.putImageData(id, 0, 0); n.globalAlpha = alpha; n.imageSmoothingEnabled = true; n.drawImage(s, 0, 0, NW, NH);
            }
            octave(10, 7, 1); octave(28, 18, 0.5); octave(80, 50, 0.25);
            var src = n.getImageData(0, 0, NW, NH).data, field = new Float32Array(NW * NH);
            for (var y = 0; y < NH; y++) for (var x = 0; x < NW; x++) {
                var dx = (x / NW - 0.5) * 1.6, dy = (y / NH - 0.47) * 1.6, dist = Math.min(1, Math.sqrt(dx * dx + dy * dy));
                field[y * NW + x] = 0.55 * (src[(y * NW + x) * 4] / 255) + 0.45 * (1 - dist);
            }
            var M = document.createElement('canvas'); M.width = NW; M.height = NH; var m = M.getContext('2d'), mid = m.createImageData(NW, NH);
            var G = document.createElement('canvas'); G.width = NW; G.height = NH; var gq = G.getContext('2d'), gid = gq.createImageData(NW, NH);
            // 3. swap the live intro for the painted frame
            el.appendChild(D);
            el.classList.add('is-dissolving');
            var start = performance.now();
            function step(now) {
                var p = Math.min(1, (now - start) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
                var thr = -0.2 + e * 1.4;
                for (var k = 0; k < field.length; k++) {
                    var v = field[k], a = Math.max(0, Math.min(1, (v - thr) / 0.16)), edge = Math.max(0, 1 - Math.abs(v - thr - 0.02) / 0.035);
                    mid.data[k * 4 + 3] = a * 255;
                    gid.data[k * 4] = 255; gid.data[k * 4 + 1] = 110 + 60 * edge; gid.data[k * 4 + 2] = 20; gid.data[k * 4 + 3] = edge * edge * 120 * (1 - p);
                }
                m.putImageData(mid, 0, 0); gq.putImageData(gid, 0, 0);
                d.setTransform(1, 0, 0, 1, 0, 0); d.clearRect(0, 0, D.width, D.height); d.setTransform(dpr, 0, 0, dpr, 0, 0);
                d.globalCompositeOperation = 'source-over'; d.globalAlpha = 1;
                var sc = 1 + e * 0.06; d.save(); d.translate(W / 2, H / 2); d.scale(sc, sc); d.translate(-W / 2, -H / 2);
                if ('filter' in d && !PHONE) d.filter = 'blur(' + (e * 6).toFixed(1) + 'px)';
                d.drawImage(F, 0, 0, W, H); d.restore(); if ('filter' in d) d.filter = 'none';
                d.globalCompositeOperation = 'destination-in'; d.imageSmoothingEnabled = true; d.drawImage(M, 0, 0, W, H);
                d.globalCompositeOperation = 'lighter'; d.drawImage(G, 0, 0, W, H);
                if (p < 1) requestAnimationFrame(step); else cleanup();
            }
            requestAnimationFrame(step);
        }
        el.querySelector('.fyi-skip').addEventListener('click', function () { leave(true); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') leave(true); });
    
        /* ---------- timeline (starts once the logo pieces are decoded) ---------- */
        var started = false;
        function go() {
            if (started || leaving) return; started = true;
            el.classList.add('go');
            // Laptops: the whole animation plays 1.6x faster, so the intro takes about 2.5 s instead of 4 s
            var SPEED = 1.6;
            requestAnimationFrame(function () {
                if (el.getAnimations) el.getAnimations({ subtree: true }).forEach(function (a) { a.playbackRate = SPEED; });
            });
            later(function () { el.classList.add('pre-out'); }, 3700 / SPEED);
            later(function () { leave(false); }, 4000 / SPEED);
        }
        // Each lava face is drawn once into an image, so phones do not recompute the texture every frame.
        el._faces = [];
        try {
            var fdefs = el.querySelector('.fym-defs defs').innerHTML;
            Array.prototype.forEach.call(el.querySelectorAll('svg.fym-face'), function (fc) {
                el._faces.push(fc.innerHTML);
                var im = new Image(); im.className = 'fym-face'; im.alt = ''; im.decoding = 'async';
                im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="880" height="880" viewBox="230 100 880 880"><defs>' + fdefs + '</defs>' + fc.innerHTML + '</svg>');
                fc.parentNode.replaceChild(im, fc);
            });
        } catch (err) {}
        var waits = Array.prototype.map.call(el.querySelectorAll('img'), function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); });
        Promise.all(waits).then(go);
        later(go, 1500);
        setTimeout(function () { if (!done) cleanup(); }, 9000); // hard stop
    })();
}
