'use client';
/* ==========================================================================
   HEADER section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Header.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';

export default function Header() {
    useEffect(start, []);
    return (
        <>
            {/* Rainbow scroll progress bar (width set by script.js) */}
            <div className="scroll-progress" id="scrollProgress" />
            {/* =====================================================
               HEADER (fixed). Desktop links + mobile hamburger menu
               ===================================================== */}
            <header id="mainHeader" className="header">
                <nav aria-label="Main">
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
                    <div className="nav-links" id="navLinks">
                        <a href="#roles">Roles</a>
                        {' '}
                        <a href="#why">Features</a>
                        {' '}
                        <a href="#compare">Why Fytsi</a>
                        {' '}
                        <a href="#shop">Shop</a>
                        {' '}
                        <a href="#pricing">Pricing</a>
                        {' '}
                        <a href="#download">Download</a>
                        {' '}
                        <a href="#story">Story</a>
                    </div>
                    <div className="nav-right">
                        <a className="nav-demo" aria-label="Book a free demo on WhatsApp" href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                            <svg className="nav-phone" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            {' '}
                            <span>Book a Free Demo</span>
                        </a>
                        {' '}
                        <button className="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobileMenu" type="button">
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>
                </nav>
                <div className="mobile-menu" id="mobileMenu">
                    <a href="#roles">Roles</a>
                    {' '}
                    <a href="#why">Features</a>
                    {' '}
                    <a href="#compare">Why Fytsi</a>
                    {' '}
                    <a href="#pricing">Pricing</a>
                    {' '}
                    <a href="#shop">Shop</a>
                    {' '}
                    <a href="#download">Download</a>
                    {' '}
                    <a href="#story">Story</a>
                    {' '}
                    <a href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer" className="mobile-highlight">
                        Book a Free Demo →
                    </a>
                </div>
            </header>
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where most of it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(initNavigation);
}

/* Mobile hamburger menu + highlight of the current section in the desktop nav */
export function initNavigation() {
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
        .filter(a => a.getAttribute('href').startsWith('#')) // only links to this page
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
