'use client';
/* ==========================================================================
   FOOTER section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Footer.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED } from '@/lib/base';

/* page: '' on the home page; set on other pages so the section links go back to the home page */
export default function Footer({ page = '' }) {
    useEffect(start, []);
    const home = page ? '/' : '';
    return (
        <>
            {/* =====================================================
               FOOTER  (prefix ft-)
               ===================================================== */}
            <footer className="ft" id="contact">
                <div className="ft-glow" aria-hidden="true" />
                <div className="wrap">
                    {/* call to action band */}
                    <div className="ft-cta">
                        <a className="brand ft-cta-logo" href={page ? '/' : '#top'} aria-label="FYTSI home">
                            <svg className="brand-mark" aria-hidden="true"><use href="#fy-logo" /></svg>
                            <span className="brand-lock"><svg aria-hidden="true" viewBox="0 0 900 235"><use href="#fy-word" width="900" height="235" /></svg></span>
                        </a>
                        <div className="ft-cta-txt">
                            <span className="ft-cta-kicker">Ready when you are</span>
                            <h2>Run your gym <em>the smart way.</em></h2>
                            <p>Free demo · Guided onboarding · No obligation</p>
                        </div>
                        <div className="ft-cta-btns">
                            <a className="ft-btn" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                BOOK A FREE DEMO
                            </a>
                            {' '}
                            <a className="ft-btn ghost" href="https://wa.me/917794064866" target="_blank" rel="noopener noreferrer">TALK TO OUR TEAM</a>
                        </div>
                    </div>
                    <div className="ft-top">
                        <div className="ft-brand">
                            <p className="ft-about"><strong>FYTSI</strong> is a gym management platform that connects owners, trainers, reception and members in one app.</p>
                            <p className="ft-company">A product of <strong>Ramagiri Essor Private Limited</strong><span className="ft-cin">CIN U62090TS2026PTC224383</span></p>
                            <div className="ft-social">
                                <a href="https://www.instagram.com/fytsi_fityourself/" target="_blank" rel="noopener noreferrer" aria-label="FYTSI on Instagram">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <rect x="3" y="3" width="18" height="18" rx="5" />
                                        <circle cx="12" cy="12" r="4" />
                                        <circle cx="17.5" cy="6.5" r="1" className="ft-dot" />
                                    </svg>
                                </a>
                                <a href="https://www.youtube.com/@FYTSI_OFFICIAL" target="_blank" rel="noopener noreferrer" aria-label="FYTSI on YouTube">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8z" />
                                        <path d="M10 9.2v5.6l4.8-2.8z" className="ft-dot" />
                                    </svg>
                                </a>
                                <a href="mailto:contact@fytsi.com" aria-label="Email FYTSI at contact@fytsi.com">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <rect x="3" y="5" width="18" height="14" rx="3" />
                                        <path d="m4 7 8 6 8-6" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <nav className="ft-col" aria-label="Platform">
                            <span className="ft-h">Platform</span>
                            <a href={home + '#roles'}>Owner</a>
                            <a href={home + '#roles'}>Trainer</a>
                            <a href={home + '#roles'}>Reception</a>
                            <a href={home + '#roles'}>Member</a>
                        </nav>
                        <nav className="ft-col" aria-label="Explore">
                            <span className="ft-h">Explore</span>
                            <a href="/features">Features</a>
                            <a href="/pricing">Pricing</a>
                            <a href="/how-it-works">How It Works</a>
                            <a href={home + '#story'}>Our Story</a>
                        </nav>
                        <div className="ft-col">
                            <span className="ft-h">Support</span>
                            <a href="/contact">Contact</a>
                            <a href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">Book a Demo</a>
                            <a href="https://wa.me/917794064866" target="_blank" rel="noopener noreferrer">Help</a>
                        </div>
                        <nav className="ft-col" aria-label="Legal">
                            <span className="ft-h">Legal</span>
                            {' '}
                            <a href="/security">Security</a>
                            {' '}
                            <a href="/privacy-policy">Privacy Policy</a>
                            {' '}
                            <a href="/terms">Terms &amp; Conditions</a>
                            {' '}
                            <a href="/refunds">Refund &amp; Cancellation</a>
                            {' '}
                            <a href="/contact">Contact &amp; Grievance</a>
                        </nav>
                    </div>
                    <div className="ft-bottom">
                        <span>© <span id="ftYear">2026</span> FYTSI. All rights reserved.</span>
                        {' '}
                        <span>Built for gyms in India.</span>
                    </div>
                </div>
            </footer>
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where most of it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(initFooter);
}

export function initFooter() {
    const y = document.getElementById('ftYear');
    if (y) y.textContent = new Date().getFullYear();
    // Laptops often have no mail app set up, so a plain mailto: link does nothing there.
    // On laptops, footer email links open a Gmail "new message" tab instead; phones keep mailto: (opens the mail app).
    const ft = document.getElementById('contact');
    const phone = matchMedia('(pointer: coarse)').matches;
    if (ft && !phone) ft.addEventListener('click', e => {
        const a = e.target.closest('a[href^="mailto:"]');
        if (!a) return;
        e.preventDefault();
        const to = a.getAttribute('href').slice(7).split('?')[0];
        window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to), '_blank', 'noopener');
    });
    const top = document.getElementById('toTop');
    if (top) top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }));
}
