'use client';
/* ==========================================================================
   TRANSFORMATION section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Transformation.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED, whileVisible } from '@/lib/base';

export default function Transformation() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               5. THE FYTSI TRANSFORMATION  (prefix gx- / tx-)
               A "story player": six topics on the left, the old way → FYTSI way on a navy
               stage on the right. Advances every 6 s. Text lives in TRANSFORMS below.
               ===================================================== */}
            <section id="compare" className="gx" aria-labelledby="gxTitle">
                <div className="wrap gx-wrap">
                    <div className="gx-head">
                        <span className="gx-label">Before FYTSI → With FYTSI</span>
                        <h2 className="gx-title" id="gxTitle">From Daily Admin to <em>a Gym That Runs in Sync.</em></h2>
                        <p className="gx-sub">Less time chasing information. More clarity across your gym. FYTSI brings key tasks into one connected workflow — helping owners, trainers, reception teams and members stay organised.</p>
                    </div>
                    <div className="tx" id="tx">
                        <div className="tx-rail" role="tablist" aria-label="Six ways FYTSI changes your gym">
                            {TRANSFORMS.map((t, i) => (
                                <button className={`tx-tab${i === 0 ? ' is-on' : ''}`} key={i} type="button" role="tab" id={`txTab${i}`}
                                    aria-controls={`txPanel${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
                                    <span className="tx-n">{nn(i)}</span>
                                    <span className="tx-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={t.icon} /></svg></span>
                                    <span className="tx-tab-txt"><b>{t.topic}</b></span>
                                    <span className="tx-short" aria-hidden="true">{t.short}</span>
                                    <i className="tx-bar" aria-hidden="true" />
                                </button>
                            ))}
                        </div>
                        <div className="tx-stage" id="txStage">
                            {TRANSFORMS.map((t, i) => (
                                <article className={`tx-panel${i === 0 ? ' is-on' : ''}`} key={i} role="tabpanel" id={`txPanel${i}`} aria-labelledby={`txTab${i}`} inert={i !== 0}>
                                    <figure className={`tx-photo${t.full ? ' tx-photo--full' : ''}`}>
                                        <img src={typeof t.img === 'string' ? t.img : `https://images.pexels.com/photos/${t.img}/pexels-photo-${t.img}.jpeg?auto=compress&cs=tinysrgb&w=1000`} alt={t.alt} loading="lazy" decoding="async" width="1000" height="1100" />
                                    </figure>
                                    <div className="tx-copy">
                                        <span className="tx-count">{nn(i)} <i>/ {nn(TRANSFORMS.length - 1)}</i></span>
                                        <div className="tx-note">
                                            <span>Before</span>
                                            <p><s>{t.before}</s></p>
                                        </div>
                                        <i className="tx-link" aria-hidden="true" />
                                        <span className="tx-with">With <b>FYTSI</b></span>
                                        <h3>{t.title}</h3>
                                        <p className="tx-desc">{t.desc}</p>
                                        <ul className="tx-points">
                                            {t.points.map(p => (
                                                <li key={p}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>{p}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            ))}
                            <div className="tx-ctrl">
                                <button type="button" data-tx="-1" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
                                <button type="button" data-tx="1" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
                            </div>
                        </div>
                    </div>
                    <p className="gx-note">Photos are illustrations.</p>
                    <div className="gx-cta">
                        <h3>Ready to bring your gym in sync?</h3>
                        <p>Plans start at ₹999 a month. Compare Basic, Plus and Pro.</p>
                        <div>
                            <a className="gx-btn" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                <svg aria-hidden="true">
                                    <use href="#ic-wa" />
                                </svg>
                                Book a free demo
                            </a>
                            {' '}
                            <a className="gx-btn ghost" href="#pricing">See pricing</a>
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
    safely(initCompare);
}

export function initCompare() {
    const root = document.getElementById('tx');
    const stage = document.getElementById('txStage');
    if (!root || !stage) return;
    const tabs = [...root.querySelectorAll('.tx-tab')];
    const panels = [...stage.querySelectorAll('.tx-panel')];
    let current = 0, inView = false, hover = false;

    const go = (i, focus) => {
        i = (i + tabs.length) % tabs.length;
        if (i === current) return;
        current = i;
        tabs.forEach((t, n) => {
            const on = n === i;
            t.classList.toggle('is-on', on);
            t.setAttribute('aria-selected', String(on));
            t.tabIndex = on ? 0 : -1;
        });
        panels.forEach((p, n) => { p.classList.toggle('is-on', n === i); p.inert = n !== i; });
        if (focus) tabs[i].focus();
        // phones: keep the open tab in view inside the sideways tab row (without moving the page)
        const rail = tabs[i].parentElement;
        if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: tabs[i].offsetLeft - (rail.clientWidth - tabs[i].offsetWidth) / 2, behavior: REDUCED ? 'auto' : 'smooth' });
    };
    const play = () => {
        root.classList.toggle('is-playing', !REDUCED && inView);
        root.classList.toggle('is-held', hover);
    };

    tabs.forEach((t, n) => t.addEventListener('click', () => go(n)));
    root.querySelector('.tx-rail').addEventListener('keydown', e => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); go(current + d, true); }
    });
    stage.querySelectorAll('[data-tx]').forEach(b => b.addEventListener('click', () => go(current + Number(b.dataset.tx))));
    // the progress line under the open topic finishes → next topic
    root.addEventListener('animationend', e => { if (e.target.closest('.tx-tab') === tabs[current]) go(current + 1); });

    // pause while the visitor reads (mouse over, or a finger on the stage)
    [stage, root.querySelector('.tx-rail')].forEach(el => {
        el.addEventListener('mouseenter', () => { hover = true; play(); });
        el.addEventListener('mouseleave', () => { hover = false; play(); });
    });

    // swipe the stage left / right
    let x0 = null, y0 = 0;
    stage.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; hover = true; play(); } });
    const end = e => {
        if (x0 === null) return;
        const dx = e.clientX - x0, dy = e.clientY - y0;
        if (e.type === 'pointerup' && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
        x0 = null; hover = false; play();
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);

    whileVisible(root, v => { inView = v; play(); }, '-20% 0px');
}

const nn = i => String(i + 1).padStart(2, '0');

/* The six transformations (cards 1–3 show first; 4–6 appear when they flip). Photos: Pexels ids. */
export const TRANSFORMS = [
    { c: ['#FF5A1F', '#FF9A3D'], img: '/images/transform-checkin.webp', full: true, alt: 'Member scanning the QR check-in code at the gym front desk',
        short: 'Check-ins', icon: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1',
        topic: 'Attendance without paper registers', before: 'Paper register at the door', title: 'Make Check-ins Easier to Track',
        desc: 'Members use QR-based check-in. Reception and owners can review attendance records in the platform.',
        points: ['QR-based check-in on compatible phones or tablets', 'Attendance records for every member', 'Reception and owners review attendance'] },
    { c: ['#E0246E', '#FF6F91'], img: '/images/transform-payments.webp', full: true, alt: 'Receptionist checking member payment history on a FYTSI tablet',
        short: 'Payments', icon: 'M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2zM8 8h8M8 12h8M8 16h5',
        topic: 'Payment records without scattered diaries', before: 'Dues tracked in a diary', title: 'Keep Payment Records Organised',
        desc: 'Record collections, review pending dues and access payment history in one place.',
        points: ['Record cash and UPI collections', 'Pending dues at a glance', 'Payment history for every member'] },
    { c: ['#5B34E6', '#9B72FF'], img: '/images/transform-workouts.webp', full: true, alt: "Member viewing today's coach-assigned workout on her phone",
        short: 'Workouts', icon: 'M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11',
        topic: 'Workouts members can access on their phones', before: 'Workout sheets on paper', title: 'Keep Workouts Within Reach',
        desc: 'Trainers can assign plans and members can access assigned workouts in the app, where enabled.',
        points: ['Trainers assign workout plans', 'Members see their assigned workouts', 'Progress followed over time'] },
    { c: ['#0F8F9A', '#3DDBD9'], img: '/images/transform-trainer.webp', full: true, alt: 'Coach showing a member her assigned-members list on a FYTSI tablet',
        short: 'Coaching', icon: 'M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
        topic: 'Clear trainer-to-member assignments', before: 'Unclear trainer assignments', title: 'Keep Coaching Organised',
        desc: 'Keep trainer-to-member assignments visible so the team understands who is supporting each member.',
        points: ['Trainer-to-member assignments on record', 'Each trainer’s members in one list', 'Coaching records kept together'] },
    { c: ['#0667C8', '#22B3EE'], img: '/images/transform-members.webp', full: true, alt: 'Member checking her FYTSI membership details on her phone at the gym',
        short: 'Members', icon: 'M3 5h18v14H3zM3 10h18M7 15h4',
        topic: 'Membership information in one place', before: 'Members ask reception for details', title: 'Give Members a Digital Gym Companion',
        desc: 'Members can access membership details and the features enabled by their gym’s plan.',
        points: ['Membership details on their phone', 'QR check-in from the member app', 'Features based on the gym’s plan'] },
    { c: ['#1E4FD8', '#6C8CFF'], img: '/images/transform-owner.webp', full: true, alt: 'Gym owner reviewing the FYTSI dashboard on a tablet at the front desk',
        short: 'Owner view', icon: 'M3 3v18h18M7 14l4-4 3 3 5-6',
        topic: 'Owner visibility beyond the front desk', before: 'Owner must be at the counter', title: 'See Your Gym at a Glance',
        desc: 'Review available business, membership and attendance information from the owner dashboard.',
        points: ['Collections and pending dues', 'Active memberships and renewals', 'Attendance reports'] },
];
