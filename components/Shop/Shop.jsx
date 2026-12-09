'use client';
/* ==========================================================================
   SHOP section
   Markup (JSX) is at the top; the section's script is below it.
   Styles: ./Shop.css (loaded for every page from the root layouts, in section order).
   ========================================================================== */
import { useEffect } from 'react';
import { safely } from '@/lib/base';
import { makeRail } from '@/lib/base';

export default function Shop() {
    useEffect(start, []);
    return (
        <>
            {/* =====================================================
               6. FYTSI SHOP — COMING SOON  (prefix shp-)
               Product cards are built by script.js from PRODUCTS (edit them there).
               The row moves on its own; visitors can drag it, swipe it or use the
               scrollbar / arrow buttons. Photos: Pexels (free licence).
               ===================================================== */}
            <section className="shp" id="shop" aria-labelledby="shpTitle">
                <div className="wrap">
                    <div className="shp-head">
                        <div>
                            <span className="shp-badge"><i aria-hidden="true" />FYTSI Store<b>Coming soon</b></span>
                            <h2 className="shp-title" id="shpTitle">
                                <span className="shp-words">
                                    <span>The</span>
                                    {' '}
                                    <span>FYTSI</span>
                                    {' '}
                                    <span>Store</span>
                                </span>
                                {' '}
                                <span className="shp-line">Is on the Way.</span>
                            </h2>
                        </div>
                        <p className="shp-sub">We're working on a curated collection of fitness essentials for your training journey. Join our updates list to hear when the store launches.</p>
                    </div>
                </div>
                <div className="rail shp-rail" id="shopRail" tabIndex="0" aria-label="Upcoming FYTSI Store products (scroll sideways)">
                    <div className="rail-track" id="storeGrid" />
                </div>
                <p className="shp-foot wrap">
                    Product photos are for preview only. Products are not yet available to order.{' '}
                    <a href="https://wa.me/917794064866?text=Hi%20FYTSI!%20Please%20notify%20me%20when%20the%20FYTSI%20Shop%20launches." target="_blank" rel="noopener noreferrer">
                        NOTIFY ME WHEN IT LAUNCHES →
                    </a>
                </p>
            </section>
        </>
    );
}

/* Runs once, after the section is on the page (also called on the legal pages, where most of it finds nothing and stops) */
let started = false;
export function start() {
    if (started) return;
    started = true;
    safely(setupShop);
    safely(initStoreCarousel);
}

function setupShop() {
    // Shop heading: play the word reveal when the section scrolls into view
    (() => {
        const shop = document.getElementById('shop');
        if (!shop || !('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { shop.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.2 });
        io.observe(shop);
    })();
}

/* FYTSI Shop (coming soon). img = Pexels photo id (free licence, loaded from images.pexels.com).
   To use your own photo: put it in images/ and set  photo: '/images/my-photo.jpg'  instead of img. */
export const PRODUCTS = [
    { name: 'FYTSI Pro Shaker', description: 'Leak-proof shaker for protein and pre-workout, easy to clean.', tag: 'Nutrition', img: 28455336, color: '#FF6A00' },
    { name: 'Training Towel', description: 'Quick-dry microfibre towel that keeps the bench clean.', tag: 'Gym essential', img: 3928137, color: '#F59E0B' },
    { name: 'FYTSI Training Hoodie', description: 'Heavyweight, soft-lined layer for early gym sessions.', tag: 'Apparel', img: 17883716, color: '#8B5CF6' },
    { name: 'Resistance Bands', description: 'Multi-level bands for warm-ups, mobility and travel.', tag: 'Training', img: 6339607, color: '#E11D48' },
    { name: 'Sports Bottle', description: 'Durable flip-top bottle to stay hydrated all workout.', tag: 'Hydration', img: 7690201, color: '#06B6D4' },
    { name: 'Protein Bars', description: 'High-protein nut bar for a quick post-workout refuel.', tag: 'Nutrition', img: 17763560, color: '#D97706' },
    { name: 'Hex Dumbbells', description: 'Rubber-coated, firm-grip dumbbells built for daily use.', tag: 'Strength', img: 4162451, color: '#EF4444' },
    { name: 'Kettlebells', description: 'Colour-coded weights for swings, carries and conditioning.', tag: 'Strength', img: 14502821, color: '#10B981' },
    { name: 'Lifting Gloves', description: 'Padded gloves that protect palms on heavy pulling days.', tag: 'Accessories', img: 669585, color: '#6366F1' },
    { name: 'Speed Jump Rope', description: 'Adjustable rope for cardio finishers and footwork drills.', tag: 'Cardio', img: 6339678, color: '#EC4899' }
];

export function initStoreCarousel() {
    const grid = document.getElementById('storeGrid');
    if (!grid) return;
    const photo = p => p.photo || `https://images.pexels.com/photos/${p.img}/pexels-photo-${p.img}.jpeg?auto=compress&cs=tinysrgb&w=640&h=480&fit=crop`;
    const notify = p => `https://wa.me/917794064866?text=${encodeURIComponent(`Hi FYTSI! Please notify me when the ${p.name} launches in the FYTSI Shop.`)}`;

    grid.innerHTML = PRODUCTS.map(p => `
    <article class="shp-card">
      <div class="shp-photo">
        <img src="${photo(p)}" alt="${p.name}, coming soon to the FYTSI Shop" loading="lazy" decoding="async" draggable="false" width="640" height="480">
        <span class="shp-soon">Coming soon</span>
      </div>
      <div class="shp-body">
        <span class="shp-cat">${p.tag}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <a class="shp-btn" href="${notify(p)}" target="_blank" rel="noopener noreferrer">Notify me <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>
    </article>`).join('');

    makeRail(document.getElementById('shopRail'), { speed: 38 });
}
