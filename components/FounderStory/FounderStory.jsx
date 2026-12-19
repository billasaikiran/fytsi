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
               9. FOUNDER STORY  (prefix fx- = light founder card: framed photo + signature, quote, beliefs, actions). The button opens the story popup below.
               Photos: Pexels (free licence).
               ===================================================== */}
            <section className="fs fx" id="story" aria-labelledby="fsTitle">
                <div className="wrap">
                    <div className="fx-card">
                        {/* photo with a framed offset + signature card */}
                        <figure className="fx-photo">
                            <span className="fx-frame" aria-hidden="true" />
                            <img src={"/images/gym-owner.webp"} alt="The founder of FYTSI at the front desk of a gym" width="1182" height="1330" loading="lazy" />
                            <span className="fx-tag">Since day one</span>
                            <figcaption className="fx-sign">
                                <span className="fs-avatar" aria-hidden="true"><svg><use href="#fy-logo" /></svg></span>
                                <span><b>Founder &amp; CEO</b><small>Ramagiri Essor Private Limited</small></span>
                            </figcaption>
                        </figure>

                        {/* story: quote is the highlight */}
                        <div className="fx-main">
                            <div className="fx-head">
                                <span className="fx-kicker">Our story</span>
                                <h2 className="fx-title" id="fsTitle">Built from a simple belief: every gym deserves better tools.</h2>
                            </div>
                            <blockquote className="fx-quote">
                                <span className="fx-mark" aria-hidden="true">“</span>
                                <p>It started with a visit to my cousin’s gym. Everyone was working hard, yet almost none of that effort was being captured. <em>That’s why I built FYTSI.</em></p>
                            </blockquote>

                            <ul className="fx-beliefs" aria-label="What we believe">
                                <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18M7 14l4-4 3 3 5-6" /></svg><span><b>Owners grow</b><small>Clearer business information</small></span></li>
                                <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" /></svg><span><b>Trainers guide</b><small>Organised plans and progress</small></span></li>
                                <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8M14 7h7v7" /></svg><span><b>Members thrive</b><small>A connected experience</small></span></li>
                            </ul>

                            <div className="fx-actions">
                                <button className="fx-btn" id="openStoryModal" type="button">Read the full story <span aria-hidden="true">→</span></button>
                                <a className="fx-link" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">Book a free demo</a>
                            </div>
                        </div>
                    </div>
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
                        <img src={"/images/our-story.webp"} alt="" width="1194" height="1317" style={{ objectPosition: "center 12%" }} />
                        {' '}
                        <span className="sm-label">The story behind FYTSI</span>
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
                            That belief became FYTSI: a connected gym management platform built to help gyms work more clearly, support their teams and create a better member experience — using the technology teams and members already carry.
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
                                    <small>Ramagiri Essor Private Limited</small>
                                </span>
                            </div>
                            <a className="fs-btn" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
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
    const title = root.querySelector('.fs-title');
    if (title) splitWords(title);
    if (!('IntersectionObserver' in window)) { root.classList.add('is-in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { root.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(root);
}
