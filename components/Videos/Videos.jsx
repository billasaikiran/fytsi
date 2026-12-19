'use client';
/* ==========================================================================
   VIDEOS section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Videos.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { FINE_POINTER, REDUCED, winScroll } from '@/lib/base';

export default function Videos() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               1c. VIDEO GALLERY  (right after the Ecosystem page, prefix vg-)
               Big player + playlist. The video list lives in APP_VIDEOS at the
               top of script.js — change it there to add your own app videos.
               Driven by initVideoGallery() in script.js.
               ===================================================== */}
            <section className="vg" id="videos" aria-labelledby="vgTitle">
                <div className="vg-wrap">
                    <div className="vg-head">
                        <span className="vg-label">Watch FYTSI in Action</span>
                        <h2 className="vg-title" id="vgTitle">See FYTSI <em>in Action.</em></h2>
                        <p className="vg-sub">A better way to run your gym is easier to understand when you see it. Watch how each role uses FYTSI to manage everyday tasks and stay connected.</p>
                        <span className="vg-badge"><i aria-hidden="true" />Sample videos · Our own app walkthroughs are coming soon</span>
                    </div>
                    <div className="vg-grid">
                        {/* Main player */}
                        <div className="vg-stage">
                            <div className="vg-player" id="vgPlayer">
                                <video className="vg-video" id="vgVideo" playsInline preload="none" hidden />
                                <div className="vg-yt" id="vgYt" />
                                <button className="vg-play" id="vgPlay" type="button" aria-label="Play video">
                                    <span className="vg-play-btn">
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </span>
                                </button>
                                {' '}
                                <span className="vg-now" id="vgNow">Now playing · 1 / 4</span>
                            </div>
                            <div className="vg-info">
                                <span className="vg-role" id="vgRole" />
                                <h3 className="vg-now-title" id="vgNowTitle" />
                                <p className="vg-desc" id="vgDesc" />
                            </div>
                        </div>
                        {/* Playlist (built by script.js from APP_VIDEOS) */}
                        <div className="vg-listbox">
                            <ol className="vg-list" id="vgList" aria-label="FYTSI videos" />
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
    safely(initVideoGallery);
}

/* Videos for the "Watch FYTSI in Action" section (top to bottom = playlist order).
   >>> To use your own app videos later, change this list only <<<
   - Your own file:  put it in videos/ and set  src: 'videos/my-video.mp4', youtube: ''
   - A YouTube video: set  youtube: 'VIDEO_ID'  (the part after "v=" in the link), src: ''
   color = colour of the small role tag (same role colours as the rest of the site).
   The current 4 are free sample clips from Pexels (free licence) until your app videos are ready. */
export const APP_VIDEOS = [
    {
        role: 'Overview', color: '#FF6A00',
        title: '01 Meet FYTSI',
        desc: 'Run your entire gym from your phone.',
        src: '', youtube: 'LpJKhqiA-JA'
    },
    {
        role: 'Pricing', color: '#00B8F0',
        title: '02 Plans from ₹1,499/Month',
        desc: 'Complete gym management at an affordable price.',
        src: '', youtube: 'D-fWXYiNwh4'
    },
    {
        role: 'Trainer', color: '#7C4DFF',
        title: '03 Trainer',
        desc: 'Assign workouts and follow member progress.',
        src: '', youtube: 'Ih3NZ_IO8RA'
    },
    {
        role: 'Member', color: '#19B36B',
        title: '04 Member App',
        desc: 'Access membership, attendance and workouts.',
        src: '', youtube: 'dGMtPamxxJQ'
    },
];

export function initVideoGallery() {
    const root = document.getElementById('videos');
    if (!root || !APP_VIDEOS.length) return;

    const video = document.getElementById('vgVideo');
    const yt = document.getElementById('vgYt');
    const playBtn = document.getElementById('vgPlay');
    const list = document.getElementById('vgList');
    const roleEl = document.getElementById('vgRole');
    const titleEl = document.getElementById('vgNowTitle');
    const descEl = document.getElementById('vgDesc');
    const nowEl = document.getElementById('vgNow');
    const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    let current = -1;
    const posters = []; // cover images taken from the playlist previews

    const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}` : '';

    // Playlist cards
    list.innerHTML = APP_VIDEOS.map((v, i) => {
        const thumb = v.youtube
            ? `<img src="https://i.ytimg.com/vi/${v.youtube}/hq720.jpg" alt="" loading="lazy">`
            : `<video src="${v.src}#t=1.5" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>`;
        return `<li style="--i:${i}">
            <button class="vg-item" type="button" data-i="${i}" style="--c:${v.color}">
                <span class="vg-thumb">${thumb}<span class="vg-thumb-play">${PLAY_ICON}</span><span class="vg-dur"></span></span>
                <span class="vg-meta">
                    <span class="vg-item-role">${String(i + 1).padStart(2, '0')} · ${v.role}</span>
                    <span class="vg-item-title">${v.title}</span>
                    <span class="vg-item-desc">${v.desc}</span>
                </span>
            </button>
        </li>`;
    }).join('');
    const items = [...list.querySelectorAll('.vg-item')];

    // Phones: the list is a scroll box showing three videos and the edge of the next one
    // (see Videos.css). The edge fades out on whichever side has more to scroll to.
    const markEdges = () => {
        list.classList.toggle('more-up', list.scrollTop > 4);
        list.classList.toggle('more-down', list.scrollTop + list.clientHeight < list.scrollHeight - 4);
    };
    list.addEventListener('scroll', markEdges, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(markEdges).observe(list);
    markEdges();

    // Show each video's length on its card; preview it on mouse hover.
    // The preview frame is also copied as the big player's cover image.
    items.forEach((item, k) => {
        const tv = item.querySelector('.vg-thumb video');
        if (!tv) return;
        tv.addEventListener('loadedmetadata', () => { item.querySelector('.vg-dur').textContent = fmt(tv.duration); });
        tv.addEventListener('loadeddata', () => {
            if (posters[k]) return;
            try {
                const c = document.createElement('canvas');
                c.width = tv.videoWidth; c.height = tv.videoHeight;
                c.getContext('2d').drawImage(tv, 0, 0);
                posters[k] = c.toDataURL('image/jpeg', .82);
                if (k === current && !root.classList.contains('has-started')) video.poster = posters[k];
            } catch (err) { /* opened as a file:// page: no cover image, still works */ }
        });
        if (FINE_POINTER && !REDUCED) {
            item.addEventListener('mouseenter', () => { tv.play().catch(() => {}); });
            item.addEventListener('mouseleave', () => { tv.pause(); tv.currentTime = 1.5; });
        }
    });

    function show(i, autoplay) {
        i = (i + APP_VIDEOS.length) % APP_VIDEOS.length;
        const v = APP_VIDEOS[i];
        const first = current === -1;
        current = i;
        // keep the chosen card in view inside the scroll box
        const card = items[i].parentElement;
        if (card.offsetTop < list.scrollTop || card.offsetTop + card.offsetHeight > list.scrollTop + list.clientHeight + 2) list.scrollTop = card.offsetTop;

        items.forEach((it, k) => {
            it.classList.toggle('is-active', k === i);
            it.setAttribute('aria-current', k === i ? 'true' : 'false');
            if (k !== i) it.style.setProperty('--p', '0%');
        });
        nowEl.textContent = `Now playing · ${i + 1} / ${APP_VIDEOS.length}`;

        const fill = () => {
            root.style.setProperty('--vg-c', v.color);
            roleEl.textContent = v.role;
            titleEl.textContent = v.title;
            descEl.textContent = v.desc;
        };
        if (first || REDUCED) fill();
        else { root.classList.add('is-swapping'); setTimeout(() => { fill(); root.classList.remove('is-swapping'); }, 250); }

        if (v.youtube) {
            video.pause();
            video.hidden = true;
            yt.hidden = false;
            // Light until clicked: only a cover image loads; the YouTube player
            // is added (and plays here on the page) when Play is pressed.
            yt.innerHTML = autoplay
                ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0&modestbranding=1&playsinline=1&autoplay=1" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
                : `<img class="vg-cover" src="https://i.ytimg.com/vi/${v.youtube}/maxresdefault.jpg" alt="${v.title}" decoding="async">`;
            root.classList.toggle('has-started', autoplay);
        } else {
            yt.hidden = true;
            yt.innerHTML = '';
            video.hidden = false;
            if (autoplay) {
                video.src = v.src;
                video.controls = true;
                root.classList.add('has-started');
                video.play().catch(() => root.classList.remove('has-started'));
            } else {
                // Not playing yet: show the cover image only (the video loads when Play is pressed)
                video.pause();
                video.removeAttribute('src');
                video.load();
                video.poster = posters[i] || '';
                video.controls = false; // controls appear once the video starts
                root.classList.remove('has-started');
            }
        }
    }

    items.forEach(item => item.addEventListener('click', () => {
        show(+item.dataset.i, true);
        // phones: line up the top of the section; tablets: the player
        if (window.matchMedia('(orientation: portrait) and (max-width: 640px)').matches) {
            const head = document.getElementById('mainHeader')?.offsetHeight || 0;
            const from = window.scrollY;
            const line = behavior => window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - head, behavior });
            line(REDUCED ? 'instant' : 'smooth');
            // the browser can drop a smooth scroll while the YouTube player loads: if the page has not moved, jump
            setTimeout(() => { if (window.scrollY === from) line('instant'); }, 500);
        }
        else if (window.matchMedia('(max-width: 959px), (orientation: portrait) and (max-width: 1024px)').matches) winScroll(document.getElementById('vgPlayer'), 'start');
    }));
    playBtn.addEventListener('click', () => {
        if (APP_VIDEOS[current].youtube) { show(current, true); return; }
        video.src = APP_VIDEOS[current].src;
        video.controls = true;
        root.classList.add('has-started');
        video.play().catch(() => root.classList.remove('has-started'));
    });

    video.addEventListener('play', () => { video.controls = true; root.classList.add('is-playing', 'has-started'); });
    video.addEventListener('pause', () => root.classList.remove('is-playing'));
    video.addEventListener('ended', () => show(current + 1, true)); // auto-play the next video
    video.addEventListener('timeupdate', () => {
        if (video.duration) items[current].style.setProperty('--p', (video.currentTime / video.duration * 100).toFixed(1) + '%');
    });

    // Entrance animation; pause the video when the visitor scrolls away
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => {
            if (e.isIntersecting) root.classList.add('is-in');
            else if (!video.paused) video.pause();
        }, { threshold: 0.2 }).observe(root);
    } else {
        root.classList.add('is-in');
    }

    show(0, false);
}
