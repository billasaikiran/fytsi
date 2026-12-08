'use client';
/* Site-wide behaviours (scroll progress, reveals, smooth-scroll buttons, confetti) for every page */
import { useEffect } from 'react';
import { startBase } from '@/lib/base';

export default function SiteScripts() {
    useEffect(() => {
        startBase();
        // recalculate scroll animation positions once every section has started and images/fonts have loaded
        const refresh = () => window.ScrollTrigger && window.ScrollTrigger.refresh();
        if (document.readyState === 'complete') setTimeout(refresh, 0);
        else window.addEventListener('load', refresh, { once: true });
        restoreScrollOnBack();
        pauseOffscreenAnimations();
    }, []);
    return null;
}

/* Coming back (Close / browser Back) from Security, Privacy or Terms returns to the same spot,
   e.g. the footer, instead of the top. The position is saved when the page is left. */
function restoreScrollOnBack() {
    const key = 'fyScroll:' + location.pathname;
    window.addEventListener('pagehide', () => {
        try { sessionStorage.setItem(key, String(window.scrollY)); } catch (e) {}
    });
    const nav = performance.getEntriesByType('navigation')[0];
    if (!nav || nav.type !== 'back_forward') return;
    let y = 0;
    try { y = Number(sessionStorage.getItem(key)) || 0; } catch (e) {}
    if (!y) return;
    const go = () => window.scrollTo({ top: y, behavior: 'instant' });
    go();
    requestAnimationFrame(go);
    setTimeout(go, 300); // again after the sections have set up (rails, animations can change the height)
    if (document.readyState !== 'complete') window.addEventListener('load', go, { once: true });
    // stop correcting as soon as the visitor scrolls on their own
    const stop = () => { window.removeEventListener('load', go); };
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
}

/* CSS animations in sections that are off screen are paused (class .is-offscreen, see globals.css).
   Phones then only run the animations the visitor can actually see. */
function pauseOffscreenAnimations() {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => e.target.classList.toggle('is-offscreen', !e.isIntersecting));
    }, { rootMargin: '150px 0px' });
    document.querySelectorAll('main section, body > section, section[id]').forEach(s => io.observe(s));
}
