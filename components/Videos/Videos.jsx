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
                        <span className="vg-label">Watch Fytsi in Action</span>
                        <h2 className="vg-title" id="vgTitle">See how a gym runs <em>on Fytsi.</em></h2>
                        <p className="vg-sub">Short videos showing how owners, trainers, front desk and members use Fytsi every day.</p>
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
                        <ol className="vg-list" id="vgList" aria-label="Fytsi videos" />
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

/* Videos for the "Watch Fytsi in Action" section (top to bottom = playlist order).
   >>> To use your own app videos later, change this list only <<<
   - Your own file:  put it in videos/ and set  src: 'videos/my-video.mp4', youtube: ''
   - A YouTube video: set  youtube: 'VIDEO_ID'  (the part after "v=" in the link), src: ''
   color = colour of the small role tag (same role colours as the rest of the site).
   The current 4 are free sample clips from Pexels (free licence) until your app videos are ready. */
export const APP_VIDEOS = [
    {
        role: 'Reception', color: '#00B8F0',
        title: 'Check members in with one QR scan',
        desc: 'Members scan at the door, the front desk sees it live and attendance records itself — no registers.',
        src: '', youtube: '8rHk1YobTKc'
    },
    {
        role: 'Owner', color: '#FF6A00',
        title: 'Your whole gym on one live dashboard',
        desc: 'Revenue, attendance and renewals update in real time, so you know how your gym is doing from anywhere.',
        src: '', youtube: 'nqmzykfr4OY'
    },
    {
        role: 'Trainer', color: '#7C4DFF',
        title: 'Coach every client with a clear plan',
        desc: 'Assign workouts and diet targets in under a minute and follow every client’s progress over time.',
        src: '', youtube: 'Ih3NZ_IO8RA'
    },
    {
        role: 'Member', color: '#19B36B',
        title: 'Today’s workout, ready on your phone',
        desc: 'Members open the app, follow their plan and log every set, weight and personal record.',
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
            ? `<img src="https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg" alt="" loading="lazy">`
            : `<video src="${v.src}#t=1.5" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>`;
        return `<li style="--i:${i}">
            <button class="vg-item" type="button" data-i="${i}" style="--c:${v.color}">
                <span class="vg-thumb">${thumb}<span class="vg-thumb-play">${PLAY_ICON}</span><span class="vg-dur"></span></span>
                <span class="vg-meta">
                    <span class="vg-item-role">${String(i + 1).padStart(2, '0')} · ${v.role}</span>
                    <span class="vg-item-title">${v.title}</span>
                </span>
            </button>
        </li>`;
    }).join('');
    const items = [...list.querySelectorAll('.vg-item')];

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
                : `<img class="vg-cover" src="https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg" alt="${v.title}" decoding="async">`;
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
        if (window.innerWidth < 960) winScroll(document.getElementById('vgPlayer'), 'start');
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
