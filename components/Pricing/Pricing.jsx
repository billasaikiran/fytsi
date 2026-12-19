'use client';
/* ==========================================================================
   PRICING section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Pricing.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { Fragment, useEffect } from 'react';
import { safely } from '@/lib/base';
import { countUp, onceVisible } from '@/lib/base';

export default function Pricing() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               6b. PRICING  (prefix pr-)
               Plans and features come from PLANS and FEATURES at the bottom of this file
               (source: FYTSI-Pricing.html). If prices change, also update the FAQ below,
               the FAQ schema in app/(pages)/pricing/page.jsx, the price in app/(home)/layout.jsx and the other price mentions.
               ===================================================== */}
            <section className="pr" id="pricing" aria-labelledby="prTitle">
                <div className="pr-glow g1" aria-hidden="true" />
                <div className="pr-glow g2" aria-hidden="true" />
                <div className="wrap">
                    <div className="pr-head">
                        <span className="pr-label">Simple pricing</span>
                        <h2 className="pr-title" id="prTitle">Simple Pricing. <em>Powerful Gym Management.</em></h2>
                        <p className="pr-sub">
                            Pick your package. Start simple. Upgrade as you grow.
                        </p>
                    </div>
                    <div className="pr-grid pr-three">
                        {PLANS.map((p, i) => (
                            <article className={`pr-card${p.featured ? ' is-featured' : ''}`} key={p.id}>
                                <span className="pr-ribbon">{p.ribbon}</span>
                                <div className="pr-card-top">
                                    <h3>FYTSI {p.name}</h3>
                                    <p>{p.tagline}</p>
                                </div>
                                <div className="pr-price">
                                    <span className="pr-cur">₹</span>
                                    <span className="pr-amount" data-count={p.month}>{inr(p.month)}</span>
                                    {' '}
                                    <span className="pr-per">{p.monthWas > 0 && <><s className="pr-was">₹{inr(p.monthWas)}</s><br /></>}/ month<br /><small>per gym</small></span>
                                </div>
                                {p.monthWas > 0 && <span className="pr-save">Save ₹{inr(p.monthWas - p.month)}<span className="pr-save-per"> per month</span></span>}
                                <p className="pr-daily">or <b>₹{inr(p.year)} / year</b>{p.yearWas > 0 && <> <s>₹{inr(p.yearWas)}</s></>}, billed upfront.</p>
                                <ul className="pr-list pr-full">
                                    {p.points.map(t => <li key={t}>{t}</li>)}
                                </ul>
                                {/* phones: three highlights only; the full list is in the comparison table */}
                                <ul className="pr-list pr-short">
                                    {p.points.map(t => <li key={t}>{t}</li>)}
                                </ul>
                                <p className="pr-same">{p.tagline}</p>
                                <a className="pr-btn" href={`https://wa.me/917794064866?text=${encodeURIComponent(`Hi FYTSI! I'd like to choose the ${p.name} (₹${inr(p.month)}/month) plan for my gym.`)}`} target="_blank" rel="noopener noreferrer">
                                    Choose {p.name}
                                </a>
                            </article>
                        ))}
                        {/* Full feature comparison (opened by the "Compare all features" button) */}
                        <div className="pr-compare" id="prCompare">
                            <div className="pr-compare-head">
                                <h3>Compare all features</h3>
                                <span>{COMPARE.length} features</span>
                            </div>
                            <div className="pr-table-wrap">
                                <table className="pr-table">
                                    <thead>
                                        <tr><th scope="col">Feature</th>{PLANS.map(p => <th scope="col" key={p.id} className={p.featured ? 'is-featured' : undefined}>{p.name}</th>)}</tr>
                                    </thead>
                                    <tbody>
                                        {COMPARE.map(f => (
                                            <Fragment key={f.name}>
                                            {f.cat && <tr className="pr-cat"><th scope="rowgroup" colSpan={PLANS.length + 1}>{f.cat}</th></tr>}
                                            <tr>
                                                <th scope="row">{f.name}</th>
                                                {PLANS.map(p => (
                                                    <td key={p.id} className={p.featured ? 'is-featured' : undefined}>{f[p.id] ? <span className="pr-yes" aria-label="Included">✓</span> : <span className="pr-no" aria-label="Not included">—</span>}</td>
                                                ))}
                                            </tr>
                                            </Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="pr-note">Prices are in INR. Applicable taxes, if any, are confirmed at checkout.</p>
                        </div>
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
                                    <p>{COST_ANSWER}</p>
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
                                    <p>Every plan keeps fee and dues records. Pro and Premium also collect UPI payments through PhonePe.</p>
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
    const small = window.matchMedia('(max-width: 640px)');   // phones

    /* Pricing on phones: a Basic / Pro / Premium switch shows one plan card at a time */
    (function () {
        const grid = document.querySelector('.pr-grid.pr-three');
        if (!grid) return;
        const cards = [...grid.querySelectorAll('.pr-card')];
        const bar = document.createElement('div');
        bar.className = 'pr-switch';
        bar.setAttribute('role', 'group');
        bar.setAttribute('aria-label', 'Choose a plan');
        bar.innerHTML = PLANS.map(p => `<button type="button">${p.name}</button>`).join('');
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
        const price = PLANS.map(p => `₹${inr(p.month)} / month`);
        const year = PLANS.map(p => `₹${inr(p.year)}`);
        const name = PLANS.map(p => `FYTSI ${p.name}`);
        const tag = PLANS.map(p => p.ribbon);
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
            daily.insertAdjacentHTML('beforebegin', `<p class="pr-daily m-only">or <b>${year[i]} / year</b>${PLANS[i].yearWas ? ` <s>₹${inr(PLANS[i].yearWas)}</s>` : ''}, billed upfront.</p>`);
            daily.classList.add('d-only');
            const btn = q('.pr-btn');
            btn.classList.add('d-only');
            btn.insertAdjacentHTML('afterend',
                `<a class="pr-btn m-only" href="${btn.href}" target="_blank" rel="noopener noreferrer">Choose this plan · ${price[i]}</a>`
                + `<a class="pr-btn ghost m-only" href="${demo}" target="_blank" rel="noopener noreferrer">BOOK A DEMO</a>`
                + '<p class="pr-fine m-only">Prices in Indian Rupees (INR). Confirm applicable taxes, plan limits and renewal terms before purchase.</p>');
        });
    })();

    /* Pricing: the full feature table stays hidden until the button is clicked */
    (function () {
        const box = document.getElementById('prCompare');
        if (!box) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pr-ask pr-ask--compare';
        btn.setAttribute('aria-controls', 'prCompare');
        btn.innerHTML = '<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
        box.before(btn);
        const set = open => {
            box.hidden = !open;
            btn.setAttribute('aria-expanded', String(open));
            btn.firstChild.textContent = small.matches ? (open ? 'Hide features' : 'Compare features') : (open ? 'Hide feature comparison' : 'Compare all features');
        };
        btn.addEventListener('click', () => set(box.hidden));
        small.addEventListener('change', () => set(!box.hidden));   // new label when a tablet is turned
        set(false);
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
            btn.firstChild.textContent = open ? 'Hide questions' : (small.matches ? 'Have questions?' : 'Have questions? Ask here');
        };
        btn.addEventListener('click', () => set(faq.hidden));
        small.addEventListener('change', () => set(!faq.hidden));
        set(false);
    })();

    /* "Compare all features" and "Have questions?" sit side by side in one row under the plans;
       the table or the questions open below that row, one at a time */
    (function () {
        const box = document.getElementById('prCompare');
        const faq = document.getElementById('prFaq');
        const cmpBtn = document.querySelector('.pr-ask--compare');
        const faqBtn = document.querySelector('.pr-ask[aria-controls="prFaq"]');
        if (!box || !faq || !cmpBtn || !faqBtn) return;
        const row = document.createElement('div');
        row.className = 'pr-ask-row';
        box.before(row);
        row.append(cmpBtn, faqBtn);
        box.after(faq);                                    // questions open in the same place as the table
        const other = { prCompare: faqBtn, prFaq: cmpBtn };
        [cmpBtn, faqBtn].forEach(b => b.addEventListener('click', () => {
            const o = other[b.getAttribute('aria-controls')];
            if (b.getAttribute('aria-expanded') === 'true' && o.getAttribute('aria-expanded') === 'true') o.click();
        }));
    })();
}

export function initPricing() {
    /* phones: the three info boxes show only their title; tapping one opens its description */
    document.querySelectorAll('.pr-info').forEach(box => {
        box.setAttribute('role', 'button');
        box.tabIndex = 0;
        box.setAttribute('aria-expanded', 'false');
        const toggle = () => {
            if (!window.matchMedia('(max-width: 640px)').matches) return;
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

/* ---------- Plans and features (from FYTSI-Pricing.html) ---------- */
const inr = n => n.toLocaleString('en-IN');

/* points: the six points on every plan card (all screen sizes); the full list is in the comparison table */
export const PLANS = [
    { id: 'basic', name: 'Basic', ribbon: 'Limited-time offer', tagline: 'Essential gym management. For gyms going digital.', month: 1499, monthWas: 1999, year: 14990, yearWas: 19990,
        points: ['Owner access', 'Reception access', 'Basic member access', 'Member profiles', 'Membership management', 'Attendance management'] },
    { id: 'pro', name: 'Pro', ribbon: 'Most popular', featured: true, tagline: 'Advanced gym management. For growing gyms that need more control.', month: 1999, monthWas: 2999, year: 19990, yearWas: 29990,
        points: ['Advanced gym management', 'Trainer management', 'Workout and nutrition management', 'QR attendance', 'Payments and reports', 'Member engagement tools'] },
    { id: 'premium', name: 'Premium', ribbon: 'Limited-time offer', tagline: 'Advanced tools and business intelligence. For gyms that want AI and deeper insights.', month: 3999, monthWas: 4499, year: 39990, yearWas: 44990,
        points: ['Everything in Pro', 'Premium AI capabilities', 'Advanced business insights', 'Member engagement and promotions', 'Advanced reporting capabilities', 'Premium features as enabled'] },
];

/* card: one of the four points on each laptop and tablet plan card (summary replaces the name there);
   every row is in the comparison table, opened by "Compare all features" */
/* COMPARE: the rows of the "Compare all features" table (owner's V2.0 PDF list).
   cat = starts a new category heading row; rows below it belong to that category until the next cat. */
export const COMPARE = [
    { cat: 'Access & roles', name: 'Owner access', basic: 1, pro: 1, premium: 1 },
    { name: 'Reception access', basic: 1, pro: 1, premium: 1 },
    { name: 'Basic member access', basic: 1, pro: 1, premium: 1 },
    { cat: 'Members & attendance', name: 'Member management', basic: 1, pro: 1, premium: 1 },
    { name: 'Membership management', basic: 1, pro: 1, premium: 1 },
    { name: 'Attendance', basic: 1, pro: 1, premium: 1 },
    { name: 'QR attendance', basic: 0, pro: 1, premium: 1 },
    { cat: 'Training & nutrition', name: 'Trainer management', basic: 0, pro: 1, premium: 1 },
    { name: 'Workout management', basic: 0, pro: 1, premium: 1 },
    { name: 'Nutrition management', basic: 0, pro: 1, premium: 1 },
    { cat: 'Reports & growth', name: 'Advanced reports', basic: 0, pro: 1, premium: 1 },
    { name: 'AI business insights', basic: 0, pro: 0, premium: 1 },
    { name: 'Marketing campaigns', basic: 0, pro: 0, premium: 1 },
];

/* FEATURES: detailed feature list, used only by the chatbot's "which plan has it" answers */
export const FEATURES = [
    { name: 'Owner and reception access', basic: 1, pro: 1, premium: 1 },
    { name: 'Member profiles and membership details', basic: 1, pro: 1, premium: 1, card: 1 },
    { name: 'Manual attendance tracking', basic: 1, pro: 1, premium: 1, card: 1 },
    { name: 'Fee and dues tracking', basic: 1, pro: 1, premium: 1, card: 1 },
    { name: 'Automatic payment reminders and smart notifications', basic: 1, pro: 1, premium: 1, card: 1 },
    { name: 'Flexible membership plans and pricing', basic: 1, pro: 1, premium: 1 },
    { name: 'Gym-wide announcements and reminders', basic: 1, pro: 1, premium: 1 },
    { name: 'Revenue and expense management', basic: 1, pro: 1, premium: 1 },
    { name: 'Collect UPI payments through PhonePe', basic: 0, pro: 1, premium: 1, card: 1 },
    { name: 'QR self-check-in and live attendance', basic: 0, pro: 1, premium: 1, card: 1 },
    { name: 'Lead and enquiry tracking', basic: 0, pro: 1, premium: 1 },
    { name: 'Trainer and client management', basic: 0, pro: 1, premium: 1, card: 1, summary: 'Trainers, workout and diet plans' },
    { name: 'Personal training packages and session tracking', basic: 0, pro: 1, premium: 1 },
    { name: 'Trainer-created workout plans', basic: 0, pro: 1, premium: 1 },
    { name: 'Personalized diet plans', basic: 0, pro: 1, premium: 1 },
    { name: 'Body measurements and member progress tracking', basic: 0, pro: 1, premium: 1 },
    { name: 'Monthly AI performance reports for members and trainers', basic: 0, pro: 1, premium: 1, card: 1, summary: 'AI performance reports for members, trainers and owners' },
    { name: 'Weekly AI performance reports for gym owners', basic: 0, pro: 1, premium: 1 },
    { name: 'Downloadable reports for any date range', basic: 0, pro: 1, premium: 1 },
    { name: 'In-gym shop — sell supplements, gear & merchandise', basic: 0, pro: 1, premium: 1 },
    { name: 'Built-in FYTSI chat for owners, staff & members', basic: 0, pro: 1, premium: 1 },
    { name: 'Digital member consent & waiver records', basic: 0, pro: 1, premium: 1 },
    { name: 'Coupon codes & member account activation', basic: 0, pro: 1, premium: 1 },
    { name: 'Full-featured member app experience', basic: 0, pro: 1, premium: 1 },
    { name: 'Rewards, badges & group class booking', basic: 0, pro: 1, premium: 1 },
    { name: 'In-app member support & ticketing', basic: 0, pro: 1, premium: 1 },
    { name: 'Staff roles & access permissions', basic: 0, pro: 1, premium: 1 },
    { name: 'AI coach for members', basic: 0, pro: 0, premium: 1, card: 1 },
    { name: 'AI-generated workout and meal plans', basic: 0, pro: 0, premium: 1, card: 1 },
    { name: 'Wearable and fitness tracker integration', basic: 0, pro: 0, premium: 1, card: 1 },
    { name: 'AI business and revenue insights for gym owners', basic: 0, pro: 0, premium: 1, card: 1 },
    { name: 'In-app promotions & marketing campaigns', basic: 0, pro: 0, premium: 1 },
    { name: 'Campaign performance analytics', basic: 0, pro: 0, premium: 1 },
];

/* the card lists only what this plan adds over the plan before it */
export const COST_ANSWER = `Plans start at ₹${inr(PLANS[0].month)} per month. FYTSI offers three plans: ${PLANS.map(p => `${p.name} at ₹${inr(p.month)}/month or ₹${inr(p.year)}/year`).join(', ').replace(/, ([^,]*)$/, ', and $1')}. Each plan includes a different set of features. Compare the plans to find the right fit for your gym.`;
