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
               today, what changes with Fytsi, a photo and a sample app panel.
               ===================================================== */}
            <section id="compare" className="gx" aria-labelledby="gxTitle">
                <div className="wrap gx-wrap">
                    <div className="gx-head">
                        <span className="gx-label">Before Fytsi → After Fytsi</span>
                        <h2 className="gx-title" id="gxTitle">The Fytsi Transformation. <em>Your gym, before and after.</em></h2>
                        <p className="gx-sub">Every everyday problem in your gym, and how Fytsi solves it for the owner, trainer, front desk and member.</p>
                        <ol className="gx-path">
                            <li>Your gym today</li>
                            <li>You join Fytsi</li>
                            <li>Your gym transformed</li>
                        </ol>
                    </div>
                    <div className="gx-stack" tabIndex="0" aria-label="Ten ways Fytsi transforms your gym">
                        <article className="gx-card" style={{ "--c1": "#FF5A1F", "--c2": "#FF9A3D", "--i": "0" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>01</b>Live attendance tracking</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Paper register at the door</s>
                                </p>
                                <h3><small>With Fytsi</small>Attendance tracks itself, live</h3>
                                <p className="gx-desc">Members scan a QR code and walk in. You see who is training right now, from anywhere.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        QR check-in on phones you already own
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Live headcount and peak hours
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Attendance history for every member
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/16345589/pexels-photo-16345589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/16345589/pexels-photo-16345589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/16345589/pexels-photo-16345589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/16345589/pexels-photo-16345589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Member scanning a QR code with her phone" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Live attendance</strong>
                                    <ul>
                                        <li className="">
                                            <span>Ravi K.</span>
                                            <b>6:02 AM</b>
                                        </li>
                                        <li className="">
                                            <span>Sneha R.</span>
                                            <b>6:05 AM</b>
                                        </li>
                                        <li className="">
                                            <span>Arjun M.</span>
                                            <b>6:09 AM</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#E0246E", "--c2": "#FF6F91", "--i": "1" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>02</b>Easy payment management</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Chasing dues in a cash diary</s>
                                </p>
                                <h3><small>With Fytsi</small>Every payment tracked, every due reminded</h3>
                                <p className="gx-desc">Record cash or UPI in one tap. Members get a digital invoice and a reminder before their plan ends.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Digital invoices sent instantly
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Automatic due and renewal reminders
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Pending dues at a glance
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/6612717/pexels-photo-6612717.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/6612717/pexels-photo-6612717.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/6612717/pexels-photo-6612717.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/6612717/pexels-photo-6612717.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Member paying at the gym counter with a phone" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Payments</strong>
                                    <ul>
                                        <li className="">
                                            <span>Quarterly plan</span>
                                            <b>Paid</b>
                                        </li>
                                        <li className="">
                                            <span>Invoice</span>
                                            <b>Sent</b>
                                        </li>
                                        <li className="">
                                            <span>Due reminder</span>
                                            <b>Sent</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#5B34E6", "--c2": "#9B72FF", "--i": "2" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>03</b>Member workout tracking</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Paper charts nobody follows</s>
                                </p>
                                <h3><small>With Fytsi</small>Every workout logged and tracked</h3>
                                <p className="gx-desc">Members follow their plan on the phone and log each set. Trainers see the progress without asking.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Custom workout plans
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Sets, reps and weights logged
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Progress members can see
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/3912952/pexels-photo-3912952.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/3912952/pexels-photo-3912952.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/3912952/pexels-photo-3912952.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/3912952/pexels-photo-3912952.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Workout being tracked on a phone during training" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Today’s workout</strong>
                                    <ul>
                                        <li className="">
                                            <span>Bench press</span>
                                            <b>4 × 10</b>
                                        </li>
                                        <li className="">
                                            <span>Squats</span>
                                            <b>4 × 12</b>
                                        </li>
                                        <li className="">
                                            <span>Plank</span>
                                            <b>3 × 45s</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#0F8F9A", "--c2": "#3DDBD9", "--i": "3" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>04</b>Trainer assignment tracking</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Nobody knows which trainer has which member</s>
                                </p>
                                <h3><small>With Fytsi</small>Every member has a trainer on record</h3>
                                <p className="gx-desc">Assign trainers to members in a tap and see each trainer’s members, sessions and results.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Member–trainer assignments
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Trainer workload at a glance
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Coaching history kept on record
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Personal trainer coaching a client through a dumbbell workout" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Assignments</strong>
                                    <ul>
                                        <li className="">
                                            <span>Ravi K.</span>
                                            <b>Trainer Ajay</b>
                                        </li>
                                        <li className="">
                                            <span>Sneha R.</span>
                                            <b>Trainer Priya</b>
                                        </li>
                                        <li className="">
                                            <span>Arjun M.</span>
                                            <b>Trainer Ajay</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#0667C8", "--c2": "#22B3EE", "--i": "4" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>05</b>Member app</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Members ask the front desk for everything</s>
                                </p>
                                <h3><small>With Fytsi</small>Members have the gym in their pocket</h3>
                                <p className="gx-desc">Plan validity, workouts, diet, attendance and payments: members see it all in their own app.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Plan, dues and renewal dates
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Workouts and diet in one place
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Personal attendance streaks
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/31913731/pexels-photo-31913731.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Gym member checking her workout plan on the member app" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Member app</strong>
                                    <ul>
                                        <li className="">
                                            <span>Plan valid till</span>
                                            <b>30 Jun</b>
                                        </li>
                                        <li className="">
                                            <span>Streak</span>
                                            <b>12 days</b>
                                        </li>
                                        <li className="">
                                            <span>Today</span>
                                            <b>Leg day</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#4D9A12", "--c2": "#9BD54A", "--i": "5" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>06</b>Nutrition assignment</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Diet plans on loose paper slips</s>
                                </p>
                                <h3><small>With Fytsi</small>Diet plans assigned like workouts</h3>
                                <p className="gx-desc">Trainers assign meal plans and daily targets. Members see what to eat, right next to their workout.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Personalised diet plans
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Daily calorie and protein targets
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Updated by trainers anytime
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/17763560/pexels-photo-17763560.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/17763560/pexels-photo-17763560.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/17763560/pexels-photo-17763560.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/17763560/pexels-photo-17763560.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="High-protein bars for post-workout nutrition" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Today’s diet</strong>
                                    <ul>
                                        <li className="">
                                            <span>Protein</span>
                                            <b>140 g</b>
                                        </li>
                                        <li className="">
                                            <span>Calories</span>
                                            <b>2,200</b>
                                        </li>
                                        <li className="">
                                            <span>Meals</span>
                                            <b>5</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#C2185B", "--c2": "#F06292", "--i": "6" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>07</b>Easy gym management</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Registers, diaries and spreadsheets</s>
                                </p>
                                <h3><small>With Fytsi</small>One app runs the whole gym</h3>
                                <p className="gx-desc">Members, plans, staff, check-ins and billing in one place, with a dedicated app for each of the four roles.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Members and plans in one place
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Owner, trainer, reception and member apps
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Daily shift summary for the front desk
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/8555324/pexels-photo-8555324.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/8555324/pexels-photo-8555324.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/8555324/pexels-photo-8555324.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/8555324/pexels-photo-8555324.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Front desk staff helping a member check in" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Today at the gym</strong>
                                    <ul>
                                        <li className="">
                                            <span>New members</span>
                                            <b>4</b>
                                        </li>
                                        <li className="">
                                            <span>Check-ins</span>
                                            <b>86</b>
                                        </li>
                                        <li className="">
                                            <span>Renewals</span>
                                            <b>7</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#1E4FD8", "--c2": "#6C8CFF", "--i": "7" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>08</b>View your business from anywhere</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>You must be at the counter to know anything</s>
                                </p>
                                <h3><small>With Fytsi</small>Your whole gym in your pocket</h3>
                                <p className="gx-desc">Revenue, dues, attendance and renewals on one dashboard, from home, on the road or at another branch.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Real-time revenue dashboard
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Live view of every branch
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Multi-branch from one login
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Owner checking a revenue chart on a tablet" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Owner dashboard</strong>
                                    <ul>
                                        <li className="">
                                            <span>Collections</span>
                                            <b>Live</b>
                                        </li>
                                        <li className="">
                                            <span>Pending dues</span>
                                            <b>Tracked</b>
                                        </li>
                                        <li className="">
                                            <span>Branches</span>
                                            <b>One login</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#9D2BD1", "--c2": "#E077FF", "--i": "8" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>09</b>Reports &amp; invoices</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Hours spent adding up the month</s>
                                </p>
                                <h3><small>With Fytsi</small>Reports ready in one tap</h3>
                                <p className="gx-desc">Member reports, revenue and attendance reports and invoices, ready to download and share as PDFs.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Member reports as PDF
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Revenue and attendance reports
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Professional invoices for every payment
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Gym owner standing on his gym floor" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Reports</strong>
                                    <ul>
                                        <li className="">
                                            <span>Monthly revenue</span>
                                            <b>PDF</b>
                                        </li>
                                        <li className="">
                                            <span>Member report</span>
                                            <b>PDF</b>
                                        </li>
                                        <li className="">
                                            <span>Invoices</span>
                                            <b>PDF</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                        <article className="gx-card" style={{ "--c1": "#C85A00", "--c2": "#F7A600", "--i": "9" }}>
                            <div className="gx-copy">
                                <span className="gx-step"><b>10</b>Setup</span>
                                <p className="gx-old">
                                    <span>Before</span>
                                    <s>Costly scanners that keep breaking</s>
                                </p>
                                <h3><small>With Fytsi</small>Nothing new to buy</h3>
                                <p className="gx-desc">Fytsi runs on the phones you and your members already have. Setup and onboarding are free.</p>
                                <ul className="gx-points">
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        No hardware to buy
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Free setup and onboarding
                                    </li>
                                    <li>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="m5 12 5 5 9-10" />
                                        </svg>
                                        Live in a day
                                    </li>
                                </ul>
                            </div>
                            <div className="gx-visual">
                                <figure>
                                    <img src={"https://images.pexels.com/photos/6298479/pexels-photo-6298479.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/6298479/pexels-photo-6298479.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/6298479/pexels-photo-6298479.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/6298479/pexels-photo-6298479.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Fitness app open on a smartphone" loading="lazy" decoding="async" width="1100" height="800" />
                                </figure>
                                <div className="gx-widget" aria-hidden="true">
                                    <strong><i />Your Fytsi account</strong>
                                    <ul>
                                        <li className="">
                                            <span>Owner app</span>
                                            <b>Ready</b>
                                        </li>
                                        <li className="">
                                            <span>Trainer + Reception</span>
                                            <b>Ready</b>
                                        </li>
                                        <li className="">
                                            <span>Member app</span>
                                            <b>Ready</b>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </article>
                    </div>
                    <p className="gx-note">Photos and app panels are illustrations.</p>
                    <div className="gx-cta">
                        <h3>Ready to transform your gym?</h3>
                        <p>Plans start at ₹999 a month, with free setup.</p>
                        <div>
                            <a className="gx-btn" href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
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
