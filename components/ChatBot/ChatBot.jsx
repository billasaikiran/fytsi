'use client';
/* ==========================================================================
   CHATBOT  (prefix cb-)
   Answers tapped and typed questions inside the chat. No backend and no AI service: everything runs
   in the visitor's browser and nothing typed here is stored or sent.
   ./answers.js  the questions and answers (edit these)
   ./words.js    the words it understands, and how a message is matched to an answer
   When it is not sure, it offers the closest questions and a WhatsApp button.
   The floating WhatsApp button stays below the chat button on every screen size.
   Styles: ./ChatBot.css
   ========================================================================== */
import { useEffect, useRef, useState } from 'react';
import { ICON, REDUCED, waLink } from '@/lib/base';
import { ANSWERS, TEAM_LINK } from './answers';
import { findAnswer } from './words';

const MENU = ANSWERS.filter(e => e.icon).sort((x, y) => (y.id === 'what') - (x.id === 'what'));   // the start screen

/* the reply to a typed message */
function replyTo(message) {
    const { hit, near } = findAnswer(message, ANSWERS);
    if (hit) return { entry: hit, near };
    return {
        near,
        entry: {
            a: [near.length ? 'I’m not sure I understood that. Is it one of the questions below? If not, our team can help.' : 'Sorry, I don’t have an answer to that. Our team can help you on WhatsApp.'],
            link: { text: 'Ask on WhatsApp', href: waLink(`Hi FYTSI! ${message}`) },
        },
    };
}

/* data-wa-direct: goes straight to WhatsApp instead of opening the demo form (see Extras.jsx) */
const wa = { target: '_blank', rel: 'noopener noreferrer', 'data-wa-direct': '' };

const Robot = () => (
    <svg className="cb-bot" viewBox="0 0 32 32" aria-hidden="true">
        <path className="cb-bot-line" d="M16 9V5" />
        <circle cx="16" cy="4" r="2.2" />
        <rect x="1.2" y="14" width="3" height="7" rx="1.5" />
        <rect x="27.8" y="14" width="3" height="7" rx="1.5" />
        <rect x="5" y="8.5" width="22" height="18" rx="7" />
        <g className="cb-bot-face">
            <circle cx="11.8" cy="16" r="2.2" />
            <circle cx="20.2" cy="16" r="2.2" />
            <path d="M12.2 21.2q3.8 2.6 7.6 0" />
        </g>
    </svg>
);
const Icon = ({ name }) => <svg className="cb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d={ICON[name]} /></svg>;
const WhatsApp = () => <svg className="cb-wa-ico" viewBox="0 0 32 32" aria-hidden="true"><path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 29.02l6.8-1.784A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.436a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-4.034 1.058 1.076-3.934-.252-.402a10.58 10.58 0 0 1-1.63-5.648c0-5.868 4.772-10.64 10.636-10.64 5.868 0 10.64 4.772 10.64 10.64 0 5.864-4.772 10.636-10.64 10.636zm5.834-7.968c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.826 1.04-1.012 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.852.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.212 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.892-.774 2.158-1.52.266-.746.266-1.386.186-1.52-.08-.132-.292-.212-.612-.372z" /></svg>;

export default function ChatBot() {
    const [open, setOpen] = useState(false);
    const [turns, setTurns] = useState([]);   // { text, entry, near }: what the visitor asked and the reply
    const [text, setText] = useState('');
    const [pop, setPop] = useState(false);   // the welcome popup beside the chat button
    const panel = useRef(null);
    const launcher = useRef(null);
    const log = useRef(null);
    const last = useRef(null);

    const close = () => setOpen(false);
    const hidePop = () => { setPop(false); try { sessionStorage.setItem('cbPop', '1'); } catch {} };
    const openChat = () => { hidePop(); setOpen(true); };

    // 2.5 seconds after the page is visible (after the intro, if it plays), say hello once per visit
    useEffect(() => {
        try { if (sessionStorage.getItem('cbPop')) return; } catch {}
        const root = document.documentElement;
        let t;
        const wait = () => { t = setTimeout(() => setPop(true), 2500); };
        if (!root.classList.contains('fy-intro')) { wait(); return () => clearTimeout(t); }
        const watch = new MutationObserver(() => {
            if (root.classList.contains('fy-intro')) return;
            watch.disconnect();
            wait();
        });
        watch.observe(root, { attributes: true, attributeFilter: ['class'] });
        return () => { watch.disconnect(); clearTimeout(t); };
    }, []);

    // while open, the other floating items are hidden and the demo popup waits
    useEffect(() => {
        document.body.classList.toggle('cb-open', open);
        if (!open) return;
        panel.current?.focus({ preventScroll: true });
        const onKey = e => { if (e.key === 'Escape') close(); };
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.classList.remove('cb-open');   // first, so the chat button can take focus again
            launcher.current?.focus({ preventScroll: true });
        };
    }, [open]);

    // bring the newest question to the top of the chat
    useEffect(() => {
        if (!last.current || !log.current) return;
        log.current.scrollTo({ top: last.current.offsetTop - 12, behavior: REDUCED ? 'auto' : 'smooth' });
    }, [turns]);

    const ask = entry => {
        setTurns(list => [...list, { text: entry.q, entry, near: [] }]);
        panel.current?.focus({ preventScroll: true });   // the tapped button disappears
    };
    const send = e => {
        e.preventDefault();
        const msg = text.trim();
        if (!msg) return;
        setTurns(list => [...list, { text: msg, ...replyTo(msg) }]);
        setText('');
    };
    // three more questions: about the same words, then the same topic, then the start screen
    const now = turns[turns.length - 1];
    const next = now ? [...new Set([...now.near, ...ANSWERS.filter(e => e.topic && e.topic === now.entry.topic && !e.quiet), ...MENU])]
        .filter(e => !turns.some(t => t.entry === e)).slice(0, 3) : [];

    return (
        <>
            <button ref={launcher} className="cb-btn" type="button" aria-label="Open the FYTSI chatbot" aria-expanded={open} aria-controls="chatBot" onClick={openChat}>
                <Robot />
            </button>
            {pop && !open && (
                <div className="cb-pop">
                    <button className="cb-pop-text" type="button" onClick={openChat}><b>Hi there! 👋</b>Have a question? Ask our chatbot.</button>
                    <button className="cb-pop-x" type="button" aria-label="Hide message" onClick={hidePop}>
                        <svg className="cb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                    </button>
                </div>
            )}
            <div ref={panel} className="cb" id="chatBot" role="dialog" aria-labelledby="cbTitle" tabIndex={-1} hidden={!open}>
                <div className="cb-head">
                    <span className="cb-face"><Robot /></span>
                    <div className="cb-name">
                        <h2 id="cbTitle">FYTSI Chatbot</h2>
                        <p>Quick answers for gym owners</p>
                    </div>
                    <a className="cb-head-wa" href={TEAM_LINK.href} {...wa} aria-label="Chat with our team on WhatsApp" title="WhatsApp"><WhatsApp /></a>
                    <button className="cb-x" type="button" aria-label="Close chat" onClick={close}>
                        <svg className="cb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                    </button>
                </div>
                <div className="cb-log" ref={log}>
                    {!turns.length && (
                        <>
                            <p className="cb-hi"><b>Hello! Welcome to FYTSI. 👋</b>Ask me about plans, features or demos.</p>
                            <div className="cb-menu">
                                {MENU.map(e => (
                                    <button type="button" key={e.id} style={{ '--c': e.color }} onClick={() => ask(e)}><span><Icon name={e.icon} /></span>{e.q}</button>
                                ))}
                                <a href={TEAM_LINK.href} {...wa} style={{ '--c': '#C2410C' }}><span><WhatsApp /></span>Talk to our team</a>
                            </div>
                        </>
                    )}
                    <div aria-live="polite">
                        {turns.map(({ text: said, entry: { a, link } }, n) => {
                            // demo links have no data-wa-direct, so Extras.jsx opens the details form; the chat closes behind it
                            const props = link?.form || link?.href.startsWith('#') ? { onClick: close } : link?.href.startsWith('https://wa.me') ? wa : {};
                            // a section that is not on this page (features, pricing …) opens on the home page
                            const to = link?.href.startsWith('#') && link.href !== '#' && !document.getElementById(link.href.slice(1)) ? '/' + link.href : link?.href;
                            return (
                                <div className="cb-turn" key={n} ref={n === turns.length - 1 ? last : null}>
                                    <p className="cb-me">{said}</p>
                                    <div className="cb-reply">
                                        <span className="cb-face"><Robot /></span>
                                        <div className="cb-msg">
                                            {a.map(t => (t.b
                                                ? <p className={t.s ? 'cb-price' : undefined} key={t.b}><b>{t.b}</b> <span>{t.t}{t.s && <small>{t.s}</small>}</span></p>
                                                : <p key={t}>{t}</p>))}
                                            {link && <a className="cb-link" href={to} {...props}>{link.text}</a>}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    {turns.length > 0 && (
                        <div className="cb-asks">
                            {next.map(e => <button type="button" key={e.id} onClick={() => ask(e)}>{e.q}</button>)}
                            <div className="cb-nav">
                                <button className="cb-all" type="button" onClick={() => { setTurns(list => list.slice(0, -1)); panel.current?.focus({ preventScroll: true }); }}>← Back</button>
                                <button className="cb-all" type="button" onClick={() => { setTurns([]); panel.current?.focus({ preventScroll: true }); }}>All questions</button>
                            </div>
                        </div>
                    )}
                </div>
                <form className="cb-form" onSubmit={send}>
                    <div className="cb-field">
                        <input type="text" value={text} onChange={e => setText(e.target.value)} maxLength={300} placeholder="Type your question" aria-label="Type your question" aria-describedby="cbNote" />
                        <button type="submit" aria-label="Send" disabled={!text.trim()}>
                            <svg className="cb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                        </button>
                    </div>
                    <p id="cbNote">Automatic answers. Your messages aren’t saved.</p>
                </form>
            </div>
        </>
    );
}
