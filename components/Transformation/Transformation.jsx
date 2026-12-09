'use client';
/* ==========================================================================
   TRANSFORMATION section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Transformation.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { REDUCED, onceVisible, whileVisible } from '@/lib/base';

export default function Transformation() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               5. THE FYTSI TRANSFORMATION  (prefix gx-)
               Six colour cards that stack while scrolling: what the gym does
               today, what changes with FYTSI, a photo and a sample app panel.
               ===================================================== */}
            <section id="compare" className="gx" aria-labelledby="gxTitle">
                <div className="wrap gx-wrap">
                    <div className="gx-head">
                        <span className="gx-label">Before FYTSI → With FYTSI</span>
                        <h2 className="gx-title" id="gxTitle">From Daily Admin to <em>a Gym That Runs in Sync.</em></h2>
                        <p className="gx-sub">Less time chasing information. More clarity across your gym. FYTSI brings key tasks into one connected workflow — helping owners, trainers, reception teams and members stay organised.</p>
                        <ol className="gx-path">
                            <li>Your gym today</li>
                            <li>You join FYTSI</li>
                            <li>Your gym transformed</li>
                        </ol>
                    </div>
                    <div className="gx-stack" tabIndex="0" aria-label="Six ways FYTSI changes your gym">
                        <article className="gx-card" style={{ "--c1": "#FF5A1F", "--c2": "#FF9A3D", "--i": "0" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>01</b>Attendance without paper registers</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Paper register at the door</s>
                                </p>
                                <h3><small>With FYTSI</small>{' '}Make Check-ins Easier to Track</h3>
                                <p className="gx-desc">Members use QR-based check-in. Reception and owners can review attendance records in the platform.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        QR-based check-in on compatible phones or tablets
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Attendance records for every member
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Reception and owners review attendance
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/16345589/pexels-photo-16345589.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="Member scanning a QR code with her phone" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Live attendance</strong>
                                    <ul>
                                        <li className="">
                                            <span>Check-in</span>
                                            <b>QR scan</b>
                                        </li>
                                        <li className="">
                                            <span>Membership</span>
                                            <b>Verified</b>
                                        </li>
                                        <li className="">
                                            <span>Attendance</span>
                                            <b>Recorded</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#E0246E", "--c2": "#FF6F91", "--i": "1" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>02</b>Payment records without scattered diaries</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Dues tracked in a diary</s>
                                </p>
                                <h3><small>With FYTSI</small>{' '}Keep Payment Records Organised</h3>
                                <p className="gx-desc">Record collections, review pending dues and access payment history in one place.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Record cash and UPI collections
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Pending dues at a glance
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Payment history for every member
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/6612717/pexels-photo-6612717.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="Member paying at the gym counter with a phone" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Payments</strong>
                                    <ul>
                                        <li className="">
                                            <span>Collection</span>
                                            <b>Recorded</b>
                                        </li>
                                        <li className="">
                                            <span>Pending dues</span>
                                            <b>Listed</b>
                                        </li>
                                        <li className="">
                                            <span>Payment history</span>
                                            <b>Saved</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#5B34E6", "--c2": "#9B72FF", "--i": "2" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>03</b>Workouts members can access on their phones</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Workout sheets on paper</s>
                                </p>
                                <h3><small>With FYTSI</small>{' '}Keep Workouts Within Reach</h3>
                                <p className="gx-desc">Trainers can assign plans and members can access assigned workouts in the app, where enabled.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Trainers assign workout plans
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Members see their assigned workouts
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Progress followed over time
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/3912952/pexels-photo-3912952.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="Workout being tracked on a phone during training" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Today’s workout</strong>
                                    <ul>
                                        <li className="">
                                            <span>Workout plan</span>
                                            <b>Assigned</b>
                                        </li>
                                        <li className="">
                                            <span>Member app</span>
                                            <b>Available</b>
                                        </li>
                                        <li className="">
                                            <span>Progress</span>
                                            <b>Tracked</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#0F8F9A", "--c2": "#3DDBD9", "--i": "3" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>04</b>Clear trainer-to-member assignments</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Unclear trainer assignments</s>
                                </p>
                                <h3><small>With FYTSI</small>{' '}Keep Coaching Organised</h3>
                                <p className="gx-desc">Keep trainer-to-member assignments visible so the team understands who is supporting each member.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Trainer-to-member assignments on record
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Each trainer’s members in one list
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Coaching records kept together
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="Personal trainer coaching a client through a dumbbell workout" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Assignments</strong>
                                    <ul>
                                        <li className="">
                                            <span>Member</span>
                                            <b>Assigned</b>
                                        </li>
                                        <li className="">
                                            <span>Trainer</span>
                                            <b>On record</b>
                                        </li>
                                        <li className="">
                                            <span>Coaching notes</span>
                                            <b>Saved</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#0667C8", "--c2": "#22B3EE", "--i": "4" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>05</b>Membership information in one place</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Members ask reception for details</s>
                                </p>
                                <h3><small>With FYTSI</small>{' '}Give Members a Digital Gym Companion</h3>
                                <p className="gx-desc">Members can access membership details and the features enabled by their gym’s plan.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Membership details on their phone
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        QR check-in from the member app
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Features based on the gym’s plan
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="Gym member checking her workout plan on the member app" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Member app</strong>
                                    <ul>
                                        <li className="">
                                            <span>Membership</span>
                                            <b>Active</b>
                                        </li>
                                        <li className="">
                                            <span>QR check-in</span>
                                            <b>Ready</b>
                                        </li>
                                        <li className="">
                                            <span>Workouts</span>
                                            <b>Assigned</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#1E4FD8", "--c2": "#6C8CFF", "--i": "5" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>06</b>Owner visibility beyond the front desk</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Owner must be at the counter</s>
                                </p>
                                <h3><small>With FYTSI</small>{' '}See Your Gym at a Glance</h3>
                                <p className="gx-desc">Review available business, membership and attendance information from the owner dashboard.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Collections and pending dues
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Active memberships and renewals
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Attendance reports
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="Owner checking a revenue chart on a tablet" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Owner dashboard</strong>
                                    <ul>
                                        <li className="">
                                            <span>Collections</span>
                                            <b>Recorded</b>
                                        </li>
                                        <li className="">
                                            <span>Memberships</span>
                                            <b>Active</b>
                                        </li>
                                        <li className="">
                                            <span>Attendance</span>
                                            <b>Reported</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                    </div>
                    <p className="gx-note">Photos and app panels are illustrations.</p>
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
    const cards = [...document.querySelectorAll('#compare .gx-card')];
    cards.forEach(card => onceVisible(card, el => el.classList.add('is-in'), 0.35));

    const stack = document.querySelector('#compare .gx-stack');
    if (!stack || cards.length < 2) return;
    const bar = document.createElement('div');
    bar.className = 'gx-bars';
    bar.innerHTML = cards.map(c => `<button type="button" aria-label="Show ${c.querySelector('.gx-step').lastChild.textContent.trim()}"><i></i></button>`).join('');
    stack.before(bar);
    const bars = [...bar.children];
    const phone = window.matchMedia('(max-width: 640px)');
    let current = 0;

    // x is the position in the deck: 2 = third card on top, 2.5 = fourth card half way over it
    const render = x => cards.forEach((card, i) => {
        if (!phone.matches) { card.style.transform = card.style.filter = card.style.opacity = card.style.visibility = ''; return; }
        const d = i - x;
        const under = Math.max(-1, Math.min(0, d));                    // 0 on top ... -1 fully covered
        card.style.transform = d > 0 ? `translateX(${Math.min(d, 1) * 106}%)` : `translateX(${under * 7}%) scale(${1 + under * .1})`;
        card.style.filter = under < 0 ? `brightness(${1 + under * .55}) blur(${-under * 3}px)` : '';
        card.style.opacity = d <= -1 ? '0' : '';
        card.style.visibility = d >= 1 || d <= -1 ? 'hidden' : '';
    });
    const mark = i => {
        current = i;
        bars.forEach((b, n) => { b.classList.toggle('is-done', n < i); b.classList.toggle('is-on', n === i); });
    };
    const go = i => {
        // cards skipped over (e.g. last back to first) move without animating, so they don't sweep across
        const lo = Math.min(i, current), hi = Math.max(i, current);
        cards.forEach((c, n) => c.classList.toggle('no-anim', n > lo && n < hi));
        mark(i);
        render(i);
    };
    mark(0);
    render(0);
    phone.addEventListener('change', () => render(current));
    bars.forEach((b, i) => b.addEventListener('click', () => go(i)));
    bar.addEventListener('animationend', () => go((current + 1) % cards.length));

    // swipe: the card follows the finger; vertical page scrolling still works
    let startX = 0, startY = 0, dx = 0, down = false, dragging = false;
    stack.addEventListener('pointerdown', e => {
        if (!phone.matches) return;
        down = true; dragging = false; dx = 0; startX = e.clientX; startY = e.clientY;
        bar.classList.add('is-held');
    });
    stack.addEventListener('pointermove', e => {
        if (!down) return;
        dx = e.clientX - startX;
        if (!dragging) {
            if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - startY)) return;
            dragging = true;
            stack.classList.add('is-dragging');
            cards.forEach(c => c.classList.remove('no-anim'));
            stack.setPointerCapture?.(e.pointerId);
        }
        const x = current - dx / stack.clientWidth;
        render(Math.max(-.08, Math.min(cards.length - 1 + .08, x)));
    });
    const release = e => {
        if (!down) return;
        down = false;
        bar.classList.remove('is-held');
        if (!dragging) return;
        stack.classList.remove('is-dragging');
        const dir = e.type === 'pointerup' && Math.abs(dx) > 45 ? (dx < 0 ? 1 : -1) : 0;
        go(Math.max(0, Math.min(cards.length - 1, current + dir)));
    };
    stack.addEventListener('pointerup', release);
    stack.addEventListener('pointercancel', release);
    stack.addEventListener('dragstart', e => e.preventDefault());
    if (!REDUCED) whileVisible(stack, on => bar.classList.toggle('is-playing', on), '-25% 0px');
}
