'use client';
/* ==========================================================================
   FOOTER section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Footer.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED } from '@/lib/base';

export default function Footer() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               FOOTER  (prefix ft-)
               ===================================================== */}
            <footer className="ft">
                <div className="ft-glow" aria-hidden="true" />
                <div className="wrap">
                    {/* call to action band */}
                    <div className="ft-cta">
                        <div>
                            <h2>Ready to run your gym from your phone?</h2>
                            <p>Free setup. No hardware. Plans from ₹999 a month for your whole gym.</p>
                        </div>
                        <div className="ft-cta-btns">
                            <a className="ft-btn" href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Book a Free Demo
                            </a>
                            {' '}
                            <a className="ft-btn ghost" href="#download">Get the App</a>
                        </div>
                    </div>
                    <div className="ft-top">
                        <div className="ft-brand">
                            <a className="brand" href="#top" aria-label="Fytsi home">
                                <svg className="brand-mark" aria-hidden="true">
                                    <use href="#fy-logo" />
                                </svg>
                                {' '}
                                <span className="brand-lock">
                                    <svg aria-hidden="true" viewBox="0 0 900 235">
                                        <use href="#fy-word" width="900" height="235" />
                                    </svg>
                                </span>
                            </a>
                            <p>The all-in-one gym management app. Check-ins, fees, renewals and workouts, all from your phone.</p>
                            <p className="ft-company">A product of <strong>Ramagiri Essor Private Limited</strong></p>
                            <a className="ft-mail" href="mailto:contact@fytsi.com">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6" />
                                </svg>
                                {' '}contact@fytsi.com
                            </a>
                        </div>
                        <nav className="ft-col" aria-label="Product">
                            <span className="ft-h">Product</span>
                            {' '}
                            <a href="#why">Features</a>
                            {' '}
                            <a href="#ecosystem">Ecosystem</a>
                            {' '}
                            <a href="#roles">Role-based apps</a>
                            {' '}
                            <a href="#pricing">Pricing</a>
                            {' '}
                            <a href="#shop">Fytsi Shop <i className="ft-soon">Coming soon</i></a>
                        </nav>
                        <nav className="ft-col" aria-label="Solutions">
                            <span className="ft-h">Solutions</span>
                            {' '}
                            <a href="#roles">For gym owners</a>
                            {' '}
                            <a href="#roles">For personal trainers</a>
                            {' '}
                            <a href="#roles">For reception teams</a>
                            {' '}
                            <a href="#roles">For gym members</a>
                            {' '}
                            <a href="#compare">Why switch to Fytsi</a>
                        </nav>
                        <div className="ft-col">
                            <span className="ft-h">Get in touch</span>
                            {' '}
                            <a href="mailto:contact@fytsi.com">contact@fytsi.com</a>
                            {' '}
                            <a href="tel:+917794064866">+91 77940 64866</a>
                            {' '}
                            <a href="https://wa.me/917794064866" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                            {' '}
                            <a href="#story">Our story</a>
                            {' '}
                            <a href="#download">Download the app</a>
                        </div>
                        <nav className="ft-col" aria-label="Legal">
                            <span className="ft-h">Legal</span>
                            {' '}
                            <a href="/security">Security</a>
                            {' '}
                            <a href="/privacy-policy">Privacy Policy</a>
                            {' '}
                            <a href="/terms">Terms &amp; Conditions</a>
                        </nav>
                    </div>
                    <div className="ft-bottom">
                        <span>© <span id="ftYear">2026</span> Ramagiri Essor Private Limited. All rights reserved. Fytsi · Fit Yourself.</span>
                        {' '}
                        <span>Built for gyms worldwide.</span>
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
    const top = document.getElementById('toTop');
    if (top) top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }));
}
