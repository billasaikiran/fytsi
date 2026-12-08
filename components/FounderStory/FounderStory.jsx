'use client';
/* ==========================================================================
   FOUNDERSTORY section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./FounderStory.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { splitWords } from '@/lib/base';

export default function FounderStory() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               9. FOUNDER STORY  (prefix fs-). The button opens the story popup below.
               Photos: Pexels (free licence).
               ===================================================== */}
            <section className="fs" id="story" aria-labelledby="fsTitle">
                <div className="wrap fs-wrap">
                    <div className="fs-copy">
                        <span className="fs-label"><i />Our story</span>
                        <h2 className="fs-title" id="fsTitle">Built for the gyms <em>that keep the world moving.</em></h2>
                        <p className="fs-lead">
                            <span className="d-full">
                                Fytsi started on the floor of a local gym. Members trained hard and trainers gave their best, yet all of it lived in paper registers. So we built one simple app that runs any gym, in any city, on the phone everyone already carries.
                            </span>
                            <span className="d-short">Born on a gym floor full of paper registers. Now one simple app runs any gym, anywhere.</span>
                        </p>
                        <ul className="fs-points">
                            <li style={{ "--c": "#FF6A00" }}>
                                <span className="fs-ico">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M3 3v18h18M7 14l4-4 3 3 5-6" />
                                    </svg>
                                </span>
                                <div>
                                    <b>Every gym deserves to grow</b>
                                    <p>Clear numbers for owners, not guesswork.</p>
                                </div>
                            </li>
                            <li style={{ "--c": "#E11D48" }}>
                                <span className="fs-ico">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />
                                    </svg>
                                </span>
                                <div>
                                    <b>Every trainer deserves better tools</b>
                                    <p>Plans and progress for every client, in one place.</p>
                                </div>
                            </li>
                            <li style={{ "--c": "#84CC16" }}>
                                <span className="fs-ico">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />
                                    </svg>
                                </span>
                                <div>
                                    <b>Every member deserves to see results</b>
                                    <p>Every workout and milestone, right in their pocket.</p>
                                </div>
                            </li>
                        </ul>
                        <div className="fs-actions">
                            <button className="fs-btn" id="openStoryModal" type="button">Read the founder's story <span aria-hidden="true">→</span></button>
                            {' '}
                            <a className="fs-btn ghost" href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Book a free demo
                            </a>
                        </div>
                    </div>
                    <figure className="fs-visual">
                        <img src={"https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100"} srcSet={"https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1100 1100w"} sizes="(max-width: 767px) 100vw, 1100px" alt="Modern gym floor ready for members, the kind of gym Fytsi is built for" width="1100" height="1200" loading="lazy" />
                        {' '}
                        <span className="fs-badge">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
                            </svg>
                            Built for gyms everywhere
                        </span>
                        <figcaption className="fs-quote">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M9.5 6C6.5 7.4 4.6 10 4.6 13.4V18h6v-6H7.4c.2-2 1.4-3.5 3.2-4.4zm9 0c-3 1.4-4.9 4-4.9 7.4V18h6v-6h-3.2c.2-2 1.4-3.5 3.2-4.4z" />
                            </svg>
                            <p>Why shouldn't every person, in every gym, have the same chance to grow? <em>That question became Fytsi.</em></p>
                            <div className="fs-sign">
                                <span className="fs-avatar" aria-hidden="true">
                                    <svg>
                                        <use href="#fy-logo" />
                                    </svg>
                                </span>
                                {' '}
                                <span>
                                    <b>Founder &amp; CEO</b>
                                    <small>Fytsi</small>
                                </span>
                            </div>
                        </figcaption>
                    </figure>
                </div>
            </section>
        </>
    );
}

/* The story popup sits after </main>, so the page places it separately */
export function StoryPopup() {
    return (
        <>
            {/* =====================================================
               STORY POPUP (opens from "Read the founder's story")
               ===================================================== */}
            <div className="story-modal" id="storyModal" role="dialog" aria-modal="true" aria-labelledby="storyModalTitle" hidden>
                <div className="story-modal-backdrop" id="closeStoryBackdrop" />
                <div className="story-modal-box">
                    <div className="sm-hero">
                        <img src={"https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=900"} srcSet={"https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=480 480w, https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=800 800w, https://images.pexels.com/photos/13863730/pexels-photo-13863730.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=900 900w"} sizes="(max-width: 767px) 100vw, 900px" alt="" width="900" height="400" />
                        {' '}
                        <span className="sm-label">The story behind Fytsi</span>
                        {' '}
                        <button className="story-modal-close" id="closeStoryModal" aria-label="Close story" type="button">✕</button>
                    </div>
                    <div className="sm-body">
                        <h2 id="storyModalTitle">I didn't set out to build another fitness app. <em>I saw something that needed to change.</em></h2>
                        <p>
                            I still remember visiting my cousin's gym in India. People showed up every day, working hard and pushing themselves to get stronger. The trainers gave their best. The owner had built the gym through years of hard work.
                        </p>
                        <p>
                            <strong>All that effort was happening, but almost none of it was being captured.</strong>
                        </p>
                        <p>
                            Living in France, technology had become a natural part of my own training. I tracked every workout and could see my progress. Back in that gym, one question stayed with me:
                        </p>
                        <blockquote>Why shouldn't every person, in every gym anywhere in the world, have the same opportunity, on the phone they already carry?</blockquote>
                        <p>
                            Fytsi is built on one simple belief: every gym deserves the chance to grow, every trainer deserves better tools, and every member deserves to see how far they've come, without expensive hardware or complicated systems.
                        </p>
                        <div className="sm-foot">
                            <div className="fs-sign">
                                <span className="fs-avatar" aria-hidden="true">
                                    <svg>
                                        <use href="#fy-logo" />
                                    </svg>
                                </span>
                                {' '}
                                <span>
                                    <b>Founder &amp; CEO</b>
                                    <small>Fytsi</small>
                                </span>
                            </div>
                            <a className="fs-btn" href="https://wa.me/917794064866?text=Hi%20Fytsi!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                Book a free demo
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where most of it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(initStoryModal);
    safely(initFounder);
}

/* Founder story popup: opens from "Read the founder's story", closes with ✕, the dark backdrop or Esc */
export function initStoryModal() {
    const open = document.getElementById('openStoryModal');
    const modal = document.getElementById('storyModal');
    if (!open || !modal) return;
    const closeBtn = document.getElementById('closeStoryModal');
    const show = () => { modal.hidden = false; document.body.style.overflow = 'hidden'; closeBtn.focus(); };
    const hide = () => { modal.hidden = true; document.body.style.overflow = ''; open.focus(); };
    open.addEventListener('click', show);
    closeBtn.addEventListener('click', hide);
    document.getElementById('closeStoryBackdrop').addEventListener('click', hide);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) hide(); });
}

export function initFounder() {
    const root = document.getElementById('story');
    if (!root) return;
    splitWords(root.querySelector('.fs-title'));
    if (!('IntersectionObserver' in window)) { root.classList.add('is-in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { root.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(root);
}
