'use client';
/* ==========================================================================
   PRICING section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Pricing.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { countUp, onceVisible } from '@/lib/base';

export default function Pricing() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               6b. PRICING  (prefix pr-)
               Starting price: ₹999 / month. Change the number in .pr-amount and in the
               JSON-LD "offers" at the top of this file if the price changes.
               ===================================================== */}
            <section className="pr" id="pricing" aria-labelledby="prTitle">
                <div className="pr-glow g1" aria-hidden="true" />
                <div className="pr-glow g2" aria-hidden="true" />
                <div className="wrap">
                    <div className="pr-head">
                        <span className="pr-label">Simple, honest pricing</span>
                        <h2 className="pr-title" id="prTitle">Every role, one app. <em>Starting at ₹999 a month.</em></h2>
                        <p className="pr-sub">
                            No hardware to buy and no setup fee. Plans start at ₹999 a month and give your whole gym the owner, trainer, reception and member apps.
                        </p>
                    </div>
                    <div className="pr-grid pr-three">
                        {/* The plan card */}
                        <article className="pr-card" id="prCard">
                            <div className="pr-card-top">
                                <h3>1 Month</h3>
                                <p>Pay as you go.</p>
                            </div>
                            <div className="pr-price">
                                <span className="pr-cur">₹</span>
                                <span className="pr-amount" data-count="999">999</span>
                                {' '}
                                <span className="pr-per">/ month<br /><small>per gym</small></span>
                            </div>
                            <p className="pr-daily">About <b>₹33 a day</b>.</p>
                            <ul className="pr-list">
                                <li>All 4 apps: Owner, Trainer, Reception &amp; Member</li>
                                <li>QR code check-in &amp; live attendance</li>
                                <li>Memberships, renewals, freezes &amp; upgrades</li>
                                <li>Fee collection tracking &amp; digital receipts</li>
                                <li>Automated payment &amp; renewal reminders</li>
                                <li>Workout plans, diet targets &amp; progress</li>
                                <li>Revenue dashboard &amp; daily shift summary</li>
                                <li>Free setup, onboarding &amp; integration</li>
                            </ul>
                            <p className="pr-same">All features of the 1 month plan.</p>
                            <a className="pr-btn" href="https://wa.me/917794064866?text=Hi%20Fytsi%21%20I%27d%20like%20to%20start%20the%20%E2%82%B9999%20%281%20month%29%20plan%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Choose 1 month
                            </a>
                        </article>
                        <article className="pr-card is-featured">
                            <span className="pr-ribbon">Save 58%</span>
                            <div className="pr-card-top">
                                <h3>6 Months</h3>
                                <p>Half a year, one payment.</p>
                            </div>
                            <div className="pr-price">
                                <span className="pr-cur">₹</span>
                                <span className="pr-amount" data-count="2499">2,499</span>
                                {' '}
                                <span className="pr-per">/ 6 months<br /><small>per gym</small></span>
                            </div>
                            <p className="pr-daily">About <b>₹14 a day</b>.</p>
                            <ul className="pr-list">
                                <li>All 4 apps: Owner, Trainer, Reception &amp; Member</li>
                                <li>QR code check-in &amp; live attendance</li>
                                <li>Memberships, renewals, freezes &amp; upgrades</li>
                                <li>Fee collection tracking &amp; digital receipts</li>
                                <li>Automated payment &amp; renewal reminders</li>
                                <li>Workout plans, diet targets &amp; progress</li>
                                <li>Revenue dashboard &amp; daily shift summary</li>
                                <li>Free setup, onboarding &amp; integration</li>
                            </ul>
                            <p className="pr-same">All features of the 1 month plan.</p>
                            <a className="pr-btn" href="https://wa.me/917794064866?text=Hi%20Fytsi%21%20I%27d%20like%20to%20start%20the%20%E2%82%B92499%20%286%20months%29%20plan%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Choose 6 months
                            </a>
                        </article>
                        <article className="pr-card">
                            <span className="pr-ribbon">Best value · Save 70%</span>
                            <div className="pr-card-top">
                                <h3>12 Months</h3>
                                <p>A full year, lowest cost.</p>
                            </div>
                            <div className="pr-price">
                                <span className="pr-cur">₹</span>
                                <span className="pr-amount" data-count="3499">3,499</span>
                                {' '}
                                <span className="pr-per">/ year<br /><small>per gym</small></span>
                            </div>
                            <p className="pr-daily">About <b>₹10 a day</b>.</p>
                            <ul className="pr-list">
                                <li>All 4 apps: Owner, Trainer, Reception &amp; Member</li>
                                <li>QR code check-in &amp; live attendance</li>
                                <li>Memberships, renewals, freezes &amp; upgrades</li>
                                <li>Fee collection tracking &amp; digital receipts</li>
                                <li>Automated payment &amp; renewal reminders</li>
                                <li>Workout plans, diet targets &amp; progress</li>
                                <li>Revenue dashboard &amp; daily shift summary</li>
                                <li>Free setup, onboarding &amp; integration</li>
                            </ul>
                            <p className="pr-same">All features of the 1 month plan.</p>
                            <a className="pr-btn" href="https://wa.me/917794064866?text=Hi%20Fytsi%21%20I%27d%20like%20to%20start%20the%20%E2%82%B93499%20%2812%20months%29%20plan%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Choose 12 months
                            </a>
                        </article>
                        {/* Payment / billing details */}
                        <div className="pr-side">
                            <div className="pr-info" style={{ "--c": "#FF6A00" }}>
                                <span className="pr-info-ico">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M2 6h20v12H2zM2 10h20M6 15h4" />
                                    </svg>
                                </span>
                                <div>
                                    <h4>Transparent billing</h4>
                                    <p>One fixed price for your plan. No hidden or hardware costs.</p>
                                </div>
                            </div>
                            <div className="pr-info" style={{ "--c": "#10B981" }}>
                                <span className="pr-info-ico">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10M9 12l2 2 4-4" />
                                    </svg>
                                </span>
                                <div>
                                    <h4>Free setup &amp; onboarding</h4>
                                    <p>We set up your plans, staff and members for you.</p>
                                </div>
                            </div>
                            <div className="pr-info" style={{ "--c": "#8B5CF6" }}>
                                <span className="pr-info-ico">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2zM8 8h8M8 12h8M8 16h5" />
                                    </svg>
                                </span>
                                <div>
                                    <h4>Every rupee accounted for</h4>
                                    <p>Digital receipts, pending dues and a clear daily total.</p>
                                </div>
                            </div>
                            {/* FAQ (same questions as the FAQPage schema in <head>) */}
                            <div className="pr-faq" id="prFaq">
                                <h3>Payment questions</h3>
                                <details>
                                    <summary>How much does Fytsi cost?</summary>
                                    <p>
                                        Plans are ₹999 for 1 month, ₹2,499 for 6 months and ₹3,499 for 12 months per gym. Every plan includes the owner, trainer, reception and member apps.
                                    </p>
                                </details>
                                <details>
                                    <summary>Is there a setup or installation fee?</summary>
                                    <p>No. Setup and integration are free. Our team helps you add your plans, staff and members so you can start in minutes.</p>
                                </details>
                                <details>
                                    <summary>Do I need to buy any hardware?</summary>
                                    <p>
                                        No. Fytsi runs on the smartphones and tablets you already have. Members check in by scanning a QR code, so no biometric scanner or desktop is needed.
                                    </p>
                                </details>
                                <details>
                                    <summary>Can I try Fytsi before I subscribe?</summary>
                                    <p>Yes. Book a free demo and we'll walk you through Fytsi using your own gym's setup.</p>
                                </details>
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
    safely(setupPricing);
    safely(initPricing);
}

function setupPricing() {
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
}

export function initPricing() {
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
