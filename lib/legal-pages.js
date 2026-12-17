/* Script only for the legal pages (privacy, terms, security, refunds, contact) (was shared/legal-pages.js). */
import { safely } from '@/lib/base';




export function startLegal() {
    safely(() => {
        // Security section: staggered reveal, cursor glow, and live mini-visuals (cipher, OTP)
        (() => {
            const sec = document.getElementById('security');
            if (!sec) return;
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
            sec.querySelectorAll('.sc-card').forEach(card => card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                card.style.setProperty('--my', `${e.clientY - r.top}px`);
            }));
        
            const cipher = sec.querySelector('[data-sc-cipher]');
            const otpWrap = sec.querySelector('.sc-otp');
            const otp = sec.querySelector('[data-sc-otp]');
            const boxes = otp ? [...otp.children] : [];
            const hex = '0123456789abcdef';
            const rnd = n => Array.from({ length: n }, () => hex[Math.random() * 16 | 0]).join('');
        
            let timers = [];
            const every = (fn, ms) => timers.push(setInterval(fn, ms));
            let digit = 0;
        
            function otpStep() {
                if (!otp) return;
                if (digit === 0) { otp.classList.remove('done'); otpWrap.classList.remove('done'); boxes.forEach(b => { b.textContent = ''; b.classList.remove('on'); }); }
                if (digit < boxes.length) { boxes[digit].textContent = Math.random() * 10 | 0; boxes[digit].classList.add('on'); digit++; }
                else if (digit === boxes.length) { otp.classList.add('done'); otpWrap.classList.add('done'); digit++; }
                else if (digit > boxes.length + 4) { digit = 0; }
                else { digit++; }
            }
            function start() {
                if (reduce || timers.length) return;
                if (cipher) every(() => { cipher.textContent = `${rnd(4)}·${rnd(4)}·${rnd(4)}·${rnd(2)}`; }, 140);
                every(otpStep, 380);
            }
            function stop() { timers.forEach(clearInterval); timers = []; }
        
            if (!('IntersectionObserver' in window)) { sec.classList.add('is-in'); start(); return; }
            new IntersectionObserver(([e]) => {
                if (e.isIntersecting) { sec.classList.add('is-in'); start(); } else stop();
            }, { threshold: 0 }).observe(sec);
            if (reduce && otp) { boxes.forEach((b, i) => { b.textContent = '482913'[i]; }); otp.classList.add('done'); otpWrap.classList.add('done'); }
        })();
    });

    safely(() => {
        // Security / privacy pages: "Close" button.
        // Opened in a new tab (e.g. from the demo form) -> close that tab; came from our site -> go back; otherwise -> homepage.
        (() => {
            document.querySelectorAll('[data-lg-close]').forEach(btn => btn.addEventListener('click', e => {
                e.preventDefault();
                let fromSite = false;
                try { fromSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (err) {}
                if (history.length <= 1) {
                    window.close();
                    setTimeout(() => { location.href = btn.getAttribute('href'); }, 250); // still open: browser refused to close
                } else if (fromSite) history.back();
                else location.href = btn.getAttribute('href');
            }));
        })();
    });

    safely(() => {
        /* Legal pages: reveal, TOC scrollspy, reading progress */
        (() => {
            const secs = [...document.querySelectorAll('.lg-sec')];
            if (!secs.length && !document.querySelector('.lg-progress')) return;
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const links = new Map([...document.querySelectorAll('.lg-toc a')].map(a => [a.getAttribute('href').slice(1), a]));
            secs.forEach(s => {
                const a = links.get(s.id);
                if (a) { a.style.setProperty('--c1', s.style.getPropertyValue('--c1')); a.style.setProperty('--c2', s.style.getPropertyValue('--c2')); }
            });
            const rv = document.querySelectorAll('.lg-rv');
            if (!reduce && 'IntersectionObserver' in window) {
                document.documentElement.classList.add('lg-js');
                const io = new IntersectionObserver(es => es.forEach(e => {
                    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
                }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
                rv.forEach(el => io.observe(el));
            }
            const bar = document.querySelector('.lg-progress');
            let ticking = false, cur = null;
            const update = () => {
                ticking = false;
                const max = document.documentElement.scrollHeight - innerHeight;
                if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
                let on = null;
                // the section crossing a line 35% down the screen is the one being read; at the very bottom, the last one
                const line = innerHeight * 0.35;
                secs.forEach(s => { if (s.getBoundingClientRect().top < line) on = s; });
                if (max > 0 && scrollY >= max - 4 && secs.length) on = secs[secs.length - 1];
                if (on !== cur) {
                    if (cur && links.get(cur.id)) links.get(cur.id).classList.remove('is-on');
                    if (on && links.get(on.id)) links.get(on.id).classList.add('is-on');
                    cur = on;
                }
            };
            addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
            addEventListener('resize', update);
            update();
        })();
    });

    safely(() => {
        /* Security page zigzag: row reveal, scroll spine, active node, 3D tilt */
        (() => {
            const wrap = document.querySelector('[data-sz]');
            if (!wrap) return;
            const rows = [...wrap.querySelectorAll('.sz-row')];
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (!reduce && 'IntersectionObserver' in window) {
                wrap.classList.add('sz-js', 'sz-on');
                const io = new IntersectionObserver(es => es.forEach(e => {
                    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
                }), { threshold: .2 });
                rows.forEach(r => io.observe(r));
            } else rows.forEach(r => r.classList.add('is-in'));
        
            let ticking = false;
            const update = () => {
                ticking = false;
                const r = wrap.getBoundingClientRect();
                const mid = innerHeight * .55;
                wrap.style.setProperty('--fill', Math.max(0, Math.min(1, (mid - r.top) / r.height)).toFixed(4));
                rows.forEach(row => {
                    const b = row.getBoundingClientRect();
                    row.classList.toggle('is-on', b.top + b.height / 2 < mid + b.height / 2 && b.bottom > innerHeight * .2);
                });
            };
            addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
            addEventListener('resize', update);
            update();
        
            if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
            wrap.querySelectorAll('.sz-card').forEach(card => {
                card.addEventListener('pointermove', e => {
                    const b = card.getBoundingClientRect();
                    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
                    card.style.setProperty('--ry', `${x * 10}deg`);
                    card.style.setProperty('--rx', `${-y * 8}deg`);
                });
                card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
            });
        })();
    });

    // Contact page: complaint and account-deletion forms.
    // There is no server to store them yet, so a filled form opens an email to contact@fytsi.com with every answer written in
    // (Gmail on laptops, which often have no mail app; the phone's mail app on phones).
    safely(() => {
        const TO = 'contact@fytsi.com';
        const SUBJECT = { complaint: 'Complaint', delete: 'Account deletion request' };
        document.querySelectorAll('form[data-lg-form]').forEach(form => form.addEventListener('submit', e => {
            e.preventDefault();
            const err = form.querySelector('.lg-form-err');
            const bad = [...form.elements].find(el => el.willValidate && !el.checkValidity());
            if (bad) {
                if (err) err.textContent = bad.type === 'checkbox' ? 'Please tick the box to confirm.' : 'Please fill in: ' + (bad.closest('label')?.querySelector('span')?.textContent || bad.name);
                bad.focus();
                return;
            }
            if (err) err.textContent = '';
            const lines = [...form.elements]
                .filter(el => el.name && el.type !== 'checkbox' && el.value.trim())
                .map(el => `${el.name}: ${el.value.trim()}`);
            const subject = `${SUBJECT[form.dataset.lgForm] || 'Message'} — FYTSI website`;
            const body = lines.join('\n');
            if (matchMedia('(pointer: coarse)').matches) {
                location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            } else {
                window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TO)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank', 'noopener');
            }
            if (err) err.textContent = 'Your email is ready with these details. Press Send in your email to finish.';
        }));
    });
}
