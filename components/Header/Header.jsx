'use client';
/* ==========================================================================
   HEADER section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Header.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';

/* Icons for the dropdown cards (24x24 stroke paths) */
const IC = {
    owner: 'M3 3v18h18M7 14l4-4 3 3 5-6',
    trainer: 'M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11',
    reception: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1',
    member: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    store: 'M6 7h12l1 14H5L6 7zM9 7a3 3 0 0 1 6 0',
    qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1',
    users: 'M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    coach: 'M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 22l3-9 5 2 5-2 3 9',
    progress: 'M3 17l6-6 4 4 8-8M14 7h7v7',
    rupee: 'M6 4h12M6 9h12M6 4c5 0 8 1 8 5s-3 5-8 5l8 7',
    report: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
    ai: 'M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z',
    arrow: 'M5 12h14M13 6l6 6-6 6',
};
const Ic = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

/* What the two dropdown cards list (text taken from the Roles, Features, Store and Pricing sections) */
/* role links (#role-owner …) open that role's details page directly (handled in Roles.jsx) */
const PLATFORM = [
    { icon: IC.owner, c: '#FF6A00', t: 'Owner', d: 'Run your business', href: '#role-owner' },
    { icon: IC.trainer, c: '#E11D48', t: 'Trainer', d: 'Coach your members', href: '#role-trainer' },
    { icon: IC.reception, c: '#F59E0B', t: 'Reception', d: 'Manage the desk', href: '#role-reception' },
    { icon: IC.member, c: '#65A30D', t: 'Member', d: 'Train and track', href: '#role-member' },
    { icon: IC.store, c: '#DB2777', t: 'FYTSI Store', badge: 'Soon', d: 'Sell gym gear', href: '#shop' },
];
const FEATURES = [
    { icon: IC.owner, c: '#FF6A00', t: 'Owner Dashboard', d: 'Business at a glance' },
    { icon: IC.qr, c: '#0EA5E9', t: 'QR Attendance', d: 'Scan to check in' },
    { icon: IC.users, c: '#10B981', t: 'Members', d: 'Profiles and plans' },
    { icon: IC.coach, c: '#8B5CF6', t: 'Trainers', d: 'Assign and plan' },
    { icon: IC.progress, c: '#E11D48', t: 'Progress', d: 'Track every milestone' },
    { icon: IC.rupee, c: '#F59E0B', t: 'Payments', d: 'Collect fees easily' },
    { icon: IC.report, c: '#0D9488', t: 'Reports', d: 'Know your numbers' },
    { icon: IC.phone, c: '#FF6A00', t: 'Member App', d: 'All in one app' },
];

/* one row in a dropdown card */
function Item({ it, href }) {
    return (
        <a className="dd-item" href={href} style={{ '--c': it.c }}>
            <span className="dd-ic"><Ic d={it.icon} /></span>
            <span className="dd-txt">
                <b>{it.t}{it.badge && <i className="dd-badge">{it.badge}</i>}</b>
                <small>{it.d}</small>
            </span>
        </a>
    );
}

/* a menu word that opens a card on hover (laptops) or click / keyboard */
function Dropdown({ id, label, active, children }) {
    return (
        <div className={active ? 'nav-dd active' : 'nav-dd'} data-dd>
            <button className="nav-dd-btn" type="button" aria-expanded="false" aria-controls={id}>
                {label}
                <svg className="nav-dd-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div className="dd-card" id={id}>{children}</div>
        </div>
    );
}

/* page: '' on the home page; 'features', 'pricing' or 'legal' on other pages (links then go back to the home page sections) */
export default function Header({ page = '' }) {
    useEffect(start, []);
    const home = page ? '/' : '';
    const on = name => (page === name ? 'active' : undefined);
    const demo = "https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym.";
    return (
        <>
            {/* Rainbow scroll progress bar (width set by script.js) */}
            <div className="scroll-progress" id="scrollProgress" />
            {/* =====================================================
               HEADER (fixed). Desktop links (Platform and Features open dropdown cards) + mobile hamburger menu
               ===================================================== */}
            <header id="mainHeader" className="header">
                <nav aria-label="Main">
                    <a className="brand" href={page ? '/' : '#top'} aria-label="FYTSI home">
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
                        <Dropdown id="ddPlatform" label="Platform">
                            <span className="dd-label">One platform · four roles</span>
                            <div className="dd-list">
                                {PLATFORM.map(it => <Item key={it.t} it={it} href={home + it.href} />)}
                            </div>
                            <div className="dd-foot">
                                <span>See every role in a free walkthrough.</span>
                                <a href={demo} target="_blank" rel="noopener noreferrer">Book a free demo <Ic d={IC.arrow} /></a>
                            </div>
                        </Dropdown>
                        <Dropdown id="ddFeatures" label="Features" active={page === 'features'}>
                            <span className="dd-label">Everything your gym needs</span>
                            <div className="dd-list two">
                                {FEATURES.map(it => <Item key={it.t} it={it} href="/features" />)}
                            </div>
                            <a className="dd-ai" href="/pricing">
                                <span className="dd-ic"><Ic d={IC.ai} /></span>
                                <span className="dd-txt">
                                    <b>AI Coach &amp; Insights<i className="dd-badge">Premium</i></b>
                                    <small>Smart plans and insights</small>
                                </span>
                                <Ic d={IC.arrow} />
                            </a>
                            <div className="dd-foot">
                                <span>All features on one page.</span>
                                <a href="/features">View all features <Ic d={IC.arrow} /></a>
                            </div>
                        </Dropdown>
                        <a href={home + '#videos'}>Videos</a>
                        <a href={home + '#compare'}>Why FYTSI</a>
                        <a href="/pricing" className={on('pricing')}>Pricing</a>
                        <a href="/how-it-works" className={on('how')}>How It Works</a>
                    </div>
                    <div className="nav-right">
                        <a className="nav-demo" href={demo} target="_blank" rel="noopener noreferrer">
                            <svg className="nav-phone" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            {' '}
                            <span>Book a free demo</span>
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
                    <a href={home + '#roles'}>Platform</a>
                    {' '}
                    <a href="/features">Features</a>
                    {' '}
                    <a href={home + '#videos'}>Videos</a>
                    {' '}
                    <a href={home + '#compare'}>Why FYTSI</a>
                    {' '}
                    <a href="/pricing">Pricing</a>
                    {' '}
                    <a href="/how-it-works">How It Works</a>
                    {' '}
                    <a href="/contact">Contact</a>
                    {' '}
                    <a href={demo} target="_blank" rel="noopener noreferrer" className="mobile-highlight">
                        Book a free demo →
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
    safely(initDropdowns);
}

/* Platform / Features cards: open on hover (mouse) with a short close delay, or on click / Enter;
   Esc, a click outside or tabbing away closes them */
function initDropdowns() {
    const dds = [...document.querySelectorAll('[data-dd]')];
    const close = dd => { dd.classList.remove('open'); dd.querySelector('.nav-dd-btn').setAttribute('aria-expanded', 'false'); };
    const open = dd => { dds.forEach(o => o !== dd && close(o)); dd.classList.add('open'); dd.querySelector('.nav-dd-btn').setAttribute('aria-expanded', 'true'); };
    const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    dds.forEach(dd => {
        const btn = dd.querySelector('.nav-dd-btn');
        let t;
        btn.addEventListener('click', () => (dd.classList.contains('open') ? close(dd) : open(dd)));
        if (hover) {
            dd.addEventListener('mouseenter', () => { clearTimeout(t); open(dd); });
            dd.addEventListener('mouseleave', () => { t = setTimeout(() => close(dd), 160); });
        }
        dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) close(dd); });
        dd.querySelectorAll('.dd-card a').forEach(a => a.addEventListener('click', () => close(dd)));
    });
    document.addEventListener('click', e => dds.forEach(dd => { if (!dd.contains(e.target)) close(dd); }));
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        const dd = dds.find(o => o.classList.contains('open'));
        if (dd) { close(dd); dd.querySelector('.nav-dd-btn').focus(); }
    });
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

    const pairs = [...document.querySelectorAll('#navLinks > a')]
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
