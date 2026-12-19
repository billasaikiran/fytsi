'use client';
/* ==========================================================================
   HOW IT WORKS page (prefix hw-)
   How the app works: intro + 4 photo steps, alternating left/right (photo with an app chip · number, who, heading, one line). Then a small "Get started" card: 3 contact steps + buttons.
   Styles: ./HowItWorks.css. Step text lives in STEPS at the bottom of this file.
   ========================================================================== */
import { useEffect } from 'react';
import { safely, REDUCED } from '@/lib/base';

const WA = "https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym.";
const MAIL = 'mailto:contact@fytsi.com?subject=FYTSI%20demo%20for%20my%20gym';

export default function HowItWorks() {
    useEffect(() => safely(initHow), []);
    return (
        <section className="hw" aria-labelledby="hwTitle">
            <div className="wrap hw-wrap">
                <header className="hw-intro">
                    <span className="hw-kicker">How it works</span>
                    <h1 className="hw-title" id="hwTitle">One app. <em>Your whole gym.</em></h1>
                    <p className="hw-sub">How FYTSI works in your gym, step by step.</p>
                </header>

                <ol className="hw-list" id="hwList">
                    {STEPS.map((s, i) => (
                        <li className="hw-step" key={s.h}>
                            <div className="hw-pic">
                                <img src={s.img} alt={s.alt} width="1300" height="1208" loading={i ? 'lazy' : 'eager'} />
                                <span className="hw-chip"><i aria-hidden="true">✓</i>{s.chip}</span>
                            </div>
                            <div className="hw-body">
                                <span className="hw-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                <span className="hw-who">{s.who}</span>
                                <h2>{s.h}</h2>
                                <p>{s.p}</p>
                            </div>
                        </li>
                    ))}
                </ol>

                {/* how to get started: 3 small steps + contact buttons */}
                <div className="hw-start">
                    <span className="hw-kicker">Get started</span>
                    <h2 className="hw-start-title">Ready to try it in your gym?</h2>
                    <ol className="hw-start-steps">
                        {START.map((t, i) => <li key={t}><b>{i + 1}</b>{t}</li>)}
                    </ol>
                    <div className="hw-actions">
                        <a className="hw-btn" href={WA} target="_blank" rel="noopener noreferrer" data-wa-direct="">WhatsApp us</a>
                        <a className="hw-btn is-ghost" href={MAIL}>Email us</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* Fades each step in as it scrolls into view */
function initHow() {
    const steps = [...document.querySelectorAll('#hwList .hw-step')];
    if (REDUCED || !('IntersectionObserver' in window)) return steps.forEach(s => s.classList.add('is-in'));
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
    }), { rootMargin: '0px 0px -15% 0px' });
    steps.forEach(s => io.observe(s));
}

const STEPS = [
    { who: 'Gym owner', h: 'Set up your gym', p: 'Add your plans, fees, trainers and members. Our team helps you do it.',
        img: '/images/transform-owner.webp', alt: 'Gym owner setting up FYTSI on a tablet at the front desk', chip: 'Plans and fees added' },
    { who: 'Members', h: 'Members join the app', p: 'Each member downloads FYTSI and sees their plan, dues and progress on their phone.',
        img: '/images/transform-members.webp', alt: 'Member using the FYTSI app on her phone', chip: 'Welcome to FYTSI' },
    { who: 'Reception', h: 'Check in with a QR scan', p: 'Members scan the QR code at the desk. Attendance is saved. No special scanner needed.',
        img: '/images/transform-checkin.webp', alt: 'Member scanning the FYTSI QR code at the gym reception', chip: 'Checked in' },
    { who: 'Trainers and owner', h: 'Train, collect and track', p: 'Trainers assign workouts, fees are recorded, and you see your whole gym in reports.',
        img: '/images/transform-trainer.webp', alt: 'Trainer showing a member her workout plan on a tablet', chip: 'Workout plan assigned' },
];

const START = ['Say hello', 'Free demo', 'Go live'];
