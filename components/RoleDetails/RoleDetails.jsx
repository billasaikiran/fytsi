'use client';
/* ==========================================================================
   ROLEDETAILS section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./RoleDetails.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';

export default function RoleDetails() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               4. ROLE DETAILS  (prefix pf-)
               Closed until a visitor clicks "Explore … app" on a role card above.
               Content comes from ROLES in script.js (initRolesAndPlatform).
               ===================================================== */}
            <section id="platform" className="pf" aria-labelledby="pfTitle" aria-hidden="true" inert>
                <div className="pf-clip">
                    <div className="pf-inner">
                        <div className="pf-glow" aria-hidden="true" />
                        <div className="wrap pf-wide">
                            <div className="pf-top">
                                <span className="pf-label" id="pfLabel">Gym Owner · Business control &amp; reports</span>
                                {' '}
                                <button className="pf-close" id="pfClose" type="button">
                                    Close{' '}
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M6 6l12 12M18 6L6 18" />
                                    </svg>
                                </button>
                            </div>
                            <div className="pf-nodes" id="pfNodes" role="tablist" aria-label="Choose a role">
                                <span className="pf-nodes-line" aria-hidden="true">
                                    <i id="pfNodesFill" />
                                </span>
                            </div>
                            <div className="pf-stage">
                                <div className="pf-visual" id="pfVisual">
                                    <img className="pf-img" id="pfImg" src={"https://images.pexels.com/photos/29526382/pexels-photo-29526382.jpeg?auto=compress&cs=tinysrgb&w=1100"} alt="" width="1100" height="1240" loading="lazy" />
                                    <div className="pf-shade" />
                                    <span className="pf-tagpill" id="pfTag">Owner dashboard</span>
                                    <div className="pf-chips" id="pfChips" />
                                </div>
                                <div className="pf-panel">
                                    <div className="pf-meta">
                                        <h2 className="pf-title" id="pfTitle" />
                                        <p className="pf-quote" id="pfQuote" />
                                        <p className="pf-desc" id="pfDesc" />
                                    </div>
                                    <ul className="pf-feats" id="pfFeats" />
                                    <button type="button" className="pf-more" id="pfMore" aria-controls="pfFeats" aria-expanded="false">
                                        <span>Show more (2)</span>
                                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </button>
                                    <div className="pf-actions">
                                        <a className="pf-demo" id="pfDemo" href="https://wa.me/917794064866?text=Hi%20FYTSI!%20I'd%20like%20to%20book%20a%20free%20demo%20for%20my%20gym." target="_blank" rel="noopener noreferrer">
                                            <svg aria-hidden="true">
                                                <use href="#ic-wa" />
                                            </svg>
                                            BOOK A PERSONAL DEMO
                                        </a>
                                        {' '}
                                        <button className="pf-next" id="pfNext" type="button">Next role →</button>
                                    </div>
                                </div>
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
    /* nothing to start */
}
