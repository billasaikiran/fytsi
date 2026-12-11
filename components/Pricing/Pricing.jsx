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
               Plans: Basic ₹999, Plus ₹2,499, Pro ₹3,499 a month. If prices change, also update
               the FAQ below, the FAQ schema in app/(home)/layout.jsx and the other price mentions.
               ===================================================== */}
            <section className="pr" id="pricing" aria-labelledby="prTitle">
                <div className="pr-glow g1" aria-hidden="true" />
                <div className="pr-glow g2" aria-hidden="true" />
                <div className="wrap">
                    <div className="pr-head">
                        <span className="pr-label">Simple, transparent pricing</span>
                        <h2 className="pr-title" id="prTitle">Choose the Right FYTSI Plan <em>for Your Gym.</em></h2>
                        <p className="pr-sub">
                            Start with the essentials or unlock a more complete digital gym experience. Every plan is designed to help you manage your gym with greater clarity.
                        </p>
                    </div>
                    <div className="pr-grid pr-three">
                        <article className="pr-card">
                            <div className="pr-card-top">
                                <h3>FYTSI Basic</h3>
                                <p>For gyms that need the essentials organised.</p>
                            </div>
                            <div className="pr-price">
                                <span className="pr-cur">₹</span>
                                <span className="pr-amount" data-count="999">999</span>
                                {' '}
                                <span className="pr-per">/ month<br /><small>per gym</small></span>
                            </div>
                            <p className="pr-daily">or <b>₹9,990 / year</b>, billed upfront.</p>
                            <ul className="pr-list">
                                <li>Owner and reception access</li>
                                <li>Basic member profile</li>
                                <li>Membership management</li>
                                <li>Attendance management</li>
                            </ul>
                            <p className="pr-same">For gyms that need the essentials organised.</p>
                            <a className="pr-btn" href="https://wa.me/917794064866?text=Hi%20FYTSI%21%20I%27d%20like%20to%20choose%20the%20Basic%20%28%E2%82%B9999/month%29%20plan%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Choose this plan
                            </a>
                        </article>
                        <article className="pr-card is-featured">
                            <div className="pr-card-top">
                                <h3>FYTSI Plus</h3>
                                <p>For gyms ready to connect more of the member experience.</p>
                            </div>
                            <div className="pr-price">
                                <span className="pr-cur">₹</span>
                                <span className="pr-amount" data-count="2499">2,499</span>
                                {' '}
                                <span className="pr-per">/ month<br /><small>per gym</small></span>
                            </div>
                            <p className="pr-daily">or <b>₹19,990 / year</b>, billed upfront.</p>
                            <ul className="pr-list">
                                <li>Everything in Basic</li>
                                <li>Full member access</li>
                                <li>Monthly business reports</li>
                                <li>Core gym-management features included in Plus</li>
                            </ul>
                            <p className="pr-same">For gyms ready to connect more of the member experience.</p>
                            <a className="pr-btn" href="https://wa.me/917794064866?text=Hi%20FYTSI%21%20I%27d%20like%20to%20choose%20the%20Plus%20%28%E2%82%B92%2C499/month%29%20plan%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Choose this plan
                            </a>
                        </article>
                        <article className="pr-card">
                            <div className="pr-card-top">
                                <h3>FYTSI Pro</h3>
                                <p>For gyms that want deeper reporting and promotional tools.</p>
                            </div>
                            <div className="pr-price">
                                <span className="pr-cur">₹</span>
                                <span className="pr-amount" data-count="3499">3,499</span>
                                {' '}
                                <span className="pr-per">/ month<br /><small>per gym</small></span>
                            </div>
                            <p className="pr-daily">or <b>₹28,999 / year</b>, billed upfront.</p>
                            <ul className="pr-list">
                                <li>Everything in Plus</li>
                                <li>Weekly business reports</li>
                                <li>Advertising campaign features</li>
                            </ul>
                            <p className="pr-same">For gyms that want deeper reporting and promotional tools.</p>
                            <a className="pr-btn" href="https://wa.me/917794064866?text=Hi%20FYTSI%21%20I%27d%20like%20to%20choose%20the%20Pro%20%28%E2%82%B93%2C499/month%29%20plan%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Choose this plan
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
                                    <h4>Monthly or annual billing</h4>
                                    <p>Annual prices are billed upfront. Confirm applicable taxes, plan limits and renewal terms before purchase.</p>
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
                                    <p>Our team guides you through the agreed setup process for your gym.</p>
                                </div>
                            </div>
                            <div className="pr-info" style={{ "--c": "#8B5CF6" }}>
                                <span className="pr-info-ico">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2zM8 8h8M8 12h8M8 16h5" />
                                    </svg>
                                </span>
                                <div>
                                    <h4>Payment records</h4>
                                    <p>Record collections, review pending dues and access payment history.</p>
                                </div>
                            </div>
                            {/* FAQ (same questions as the FAQPage schema in <head>) */}
                            <div className="pr-faq" id="prFaq">
                                <h3>Payment questions</h3>
                                <details>
                                    <summary>How much does FYTSI cost?</summary>
                                    <p>FYTSI offers three plans: Basic at ₹999/month or ₹9,990/year, Plus at ₹2,499/month or ₹19,990/year, and Pro at ₹3,499/month or ₹28,999/year. Each plan includes a different set of features. Compare the plans to find the right fit for your gym.</p>
                                </details>
                                <details>
                                    <summary>Is setup included?</summary>
                                    <p>Setup and onboarding are included in the plan. Our team will guide you through the agreed setup process for your gym.</p>
                                </details>
                                <details>
                                    <summary>Do I need special attendance hardware?</summary>
                                    <p>No dedicated QR scanner is required for the QR check-in workflow. The process uses compatible smartphones or tablets and an internet connection.</p>
                                </details>
                                <details>
                                    <summary>Does FYTSI process online payments?</summary>
                                    <p>FYTSI supports payment records as available in your plan. Contact our team to confirm whether an integrated payment gateway is available for your setup.</p>
                                </details>
                                <details>
                                    <summary>Can I see FYTSI before subscribing?</summary>
                                    <p>Yes. Book a free demo and our team will walk you through the platform.</p>
                                </details>
                                <details>
                                    <summary>Can I upgrade later?</summary>
                                    <p>Contact our team to discuss changing your subscription plan and the applicable billing terms.</p>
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
    /* Pricing on phones: a Basic / Plus / Pro switch shows one plan card at a time */
    (function () {
        const grid = document.querySelector('.pr-grid.pr-three');
        if (!grid) return;
        const cards = [...grid.querySelectorAll('.pr-card')];
        const bar = document.createElement('div');
        bar.className = 'pr-switch';
        bar.setAttribute('role', 'group');
        bar.setAttribute('aria-label', 'Choose a plan');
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
        const price = ['₹999 / month', '₹2,499 / month', '₹3,499 / month'];
        const year = ['₹9,990', '₹19,990', '₹28,999'];
        const name = ['FYTSI Basic', 'FYTSI Plus', 'FYTSI Pro'];
        const tag = ['Essentials', 'More connected', 'Deeper reporting'];
        const demo = "https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym.";
        cards.forEach((card, i) => {
            const q = s => card.querySelector(s);
            let ribbon = q('.pr-ribbon');
            ribbon?.classList.add('d-only');
            card.insertAdjacentHTML('afterbegin', `<span class="pr-ribbon m-only">${tag[i]}</span>`);
            q('.pr-card-top').classList.add('d-only');
            q('.pr-card-top').insertAdjacentHTML('afterend',
                `<div class="pr-card-top m-only"><h3>${name[i]}</h3><p>${q('.pr-card-top p').textContent}</p></div>`);
            const daily = q('.pr-daily');
            daily.insertAdjacentHTML('beforebegin', `<p class="pr-daily m-only">or <b>${year[i]} / year</b>, billed upfront.</p>`);
            daily.classList.add('d-only');
            const btn = q('.pr-btn');
            btn.classList.add('d-only');
            btn.insertAdjacentHTML('afterend',
                `<a class="pr-btn m-only" href="${btn.href}" target="_blank" rel="noopener noreferrer">Choose this plan · ${price[i]}</a>`
                + `<a class="pr-btn ghost m-only" href="${demo}" target="_blank" rel="noopener noreferrer">BOOK A DEMO</a>`
                + '<p class="pr-fine m-only">Prices in Indian Rupees (INR). Confirm applicable taxes, plan limits and renewal terms before purchase.</p>');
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
            if (!window.matchMedia('(max-width: 600px), (orientation: portrait) and (max-width: 1024px)').matches) return;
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
