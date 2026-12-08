/* Root layout for the privacy, terms and security pages. */
// Every page loads the same styles, in this order (order matters: later rules win)
import '@/app/globals.css';
import '@/components/Intro/Intro.css';
import '@/components/Header/Header.css';
import '@/components/Hero/Hero.css';
import '@/components/Ecosystem/Ecosystem.css';
import '@/components/Roles/Roles.css';
import '@/components/RoleDetails/RoleDetails.css';
import '@/components/Videos/Videos.css';
import '@/components/Why/Why.css';
import '@/components/Transformation/Transformation.css';
import '@/components/Shop/Shop.css';
import '@/components/Pricing/Pricing.css';
import '@/components/Download/Download.css';
import '@/components/FounderStory/FounderStory.css';
import '@/components/Footer/Footer.css';
import '@/components/Extras/Extras.css';
import '@/app/legal-pages.css';
import Script from 'next/script';
import SiteScripts from '@/components/SiteScripts';

export default function RootLayout({ children }) {
    return (
        <html lang="en-IN" suppressHydrationWarning>
            <head>
                <meta name="color-scheme" content="light dark" />
                <meta name="theme-color" content="#201811" />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <meta name="author" content="Fytsi" />
                <meta name="geo.region" content="IN" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Fytsi" />
                <meta property="og:locale" content="en_IN" />
                <meta property="og:image" content={"https://images.pexels.com/photos/6390225/pexels-photo-6390225.jpeg?auto=compress&cs=tinysrgb&w=1200"} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Fytsi — Gym Management App | One App. Four Roles." />
                <meta name="twitter:description" content="Run your gym from your phone: QR check-in, memberships, fees and workout plans in one app." />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link rel="preconnect" href="https://images.pexels.com" />
                <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
                {/* Fonts load without holding up the first paint (text shows in a system font for a moment, then swaps) */}
                <link rel="preload" as="style" href={"https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap"} />
                <script dangerouslySetInnerHTML={{ __html: "(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap';document.head.appendChild(l)})()" }} />
                <noscript><link href={"https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap"} rel="stylesheet" /></noscript>
                <link rel="icon" type="image/svg+xml" href="/images/fytsi-mark.svg" />
            </head>
            <body className="is-subpage">
                <SiteScripts />
                {children}
                {/* GSAP (scroll animations) loads before the page scripts start */}
                <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" strategy="beforeInteractive" />
                <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" strategy="beforeInteractive" />
            </body>
        </html>
    );
}
