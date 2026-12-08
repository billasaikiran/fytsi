/* Root layout for the home page: SEO tags, fonts, intro gate script. */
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
                <title>Fytsi — Gym Management Software &amp; App | QR Check-in, Memberships &amp; Fees</title>
                <meta name="description" content="Fytsi is the all-in-one gym management app for gyms worldwide. Run your gym from your phone: QR check-in, membership renewals, fee collection, trainer workout plans and member progress. Plans from ₹999/month, free setup, no hardware." />
                <meta name="keywords" content="gym management software, gym management app, gym app for owners, gym attendance app, QR check-in gym, gym membership management, gym billing software, fee management for gyms, personal trainer app, workout plan app, gym member app, fitness center software, gym CRM, gym renewal reminders, multi-branch gym software, Fytsi" />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <meta name="author" content="Fytsi" />
                <link rel="canonical" href="https://www.fytsi.com/" />
                <meta name="geo.region" content="IN" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Fytsi" />
                <meta property="og:locale" content="en_IN" />
                <meta property="og:url" content="https://www.fytsi.com/" />
                <meta property="og:title" content="Fytsi — Run Your Entire Gym From Your Phone" />
                <meta property="og:description" content="One gym management app for owners, trainers, reception and members. QR check-in, renewals, fees and workout plans. Plans from ₹999/month, free setup." />
                <meta property="og:image" content={"https://images.pexels.com/photos/6390225/pexels-photo-6390225.jpeg?auto=compress&cs=tinysrgb&w=1200"} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Fytsi — Gym Management App | One App. Four Roles." />
                <meta name="twitter:description" content="Run your gym from your phone: QR check-in, memberships, fees and workout plans in one app." />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n    \"@context\": \"https://schema.org\",\n    \"@graph\": [\n        {\n            \"@type\": \"Organization\",\n            \"@id\": \"https://www.fytsi.com/#org\",\n            \"name\": \"Fytsi\",\n            \"parentOrganization\": {\n                \"@type\": \"Organization\",\n                \"name\": \"Ramagiri Essor Private Limited\"\n            },\n            \"url\": \"https://www.fytsi.com/\",\n            \"slogan\": \"Fit Yourself\",\n            \"email\": \"contact@fytsi.com\",\n            \"telephone\": \"+91-77940-64866\",\n            \"contactPoint\": {\n                \"@type\": \"ContactPoint\",\n                \"contactType\": \"sales\",\n                \"email\": \"contact@fytsi.com\",\n                \"telephone\": \"+91-77940-64866\",\n                \"areaServed\": \"IN\",\n                \"availableLanguage\": [\n                    \"English\",\n                    \"Hindi\"\n                ]\n            }\n        },\n        {\n            \"@type\": \"SoftwareApplication\",\n            \"name\": \"Fytsi — Gym Management App\",\n            \"applicationCategory\": \"BusinessApplication\",\n            \"applicationSubCategory\": \"Gym Management Software\",\n            \"operatingSystem\": \"Android, iOS\",\n            \"description\": \"Gym management app connecting gym owners, trainers, reception and members: QR check-in, membership renewals, fee tracking, workout plans and attendance analytics.\",\n            \"publisher\": {\n                \"@id\": \"https://www.fytsi.com/#org\"\n            },\n            \"offers\": {\n                \"@type\": \"Offer\",\n                \"price\": \"999\",\n                \"priceCurrency\": \"INR\",\n                \"category\": \"subscription\",\n                \"description\": \"Starting price per gym, per month. Free setup and onboarding.\"\n            }\n        },\n        {\n            \"@type\": \"FAQPage\",\n            \"mainEntity\": [\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"How much does Fytsi cost?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"Fytsi plans start at ₹999 per month for your gym. Every plan includes the owner, trainer, reception and member apps.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Is there a setup or installation fee?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"No. Setup and integration are free. Our team helps you add your plans, staff and members so you can start in minutes.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Do I need to buy any hardware?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"No. Fytsi runs on the smartphones and tablets you already have. Members check in by scanning a QR code, so no biometric scanner or desktop computer is needed.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Can I try Fytsi before I subscribe?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"Yes. Book a free demo and we will walk you through Fytsi with your own gym's setup.\"\n                    }\n                }\n            ]\n        }\n    ]\n}" }} />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link rel="preconnect" href="https://images.pexels.com" />
                <link rel="preload" as="image" fetchPriority="high" href={"https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1280"} imageSrcSet={"https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=640 640w, https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=960 960w, https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1280 1280w, https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1920 1920w"} imageSizes="100vw" />
                {/* Fonts load without holding up the first paint (text shows in a system font for a moment, then swaps) */}
                <link rel="preload" as="style" href={"https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap"} />
                <script dangerouslySetInnerHTML={{ __html: "(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap';document.head.appendChild(l)})()" }} />
                <noscript><link href={"https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap"} rel="stylesheet" /></noscript>
                <link rel="icon" type="image/svg+xml" href="/images/fytsi-mark.svg" />
                <script dangerouslySetInnerHTML={{ __html: "try{if(!sessionStorage.getItem('fyIntro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var lite=matchMedia('(max-width: 767px)').matches;document.documentElement.classList.add('fy-intro');if(lite)document.documentElement.classList.add('fy-lite');['/images/intro-l0.webp','/images/intro-l1.webp','/images/intro-l2.webp','/images/intro-l3.webp','/images/intro-l4.webp'].concat(lite?['/images/fytsi-mark-256.webp']:['/images/intro-tag.webp']).forEach(function(h){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=h;document.head.appendChild(l)});setTimeout(function(){if(!window.fyIntroStarted)document.documentElement.classList.remove('fy-intro','fy-lite')},lite?2500:4000)}}catch(e){}" }} />
            </head>
            <body>
                <SiteScripts />
                {children}
                {/* GSAP (scroll animations) loads before the page scripts start */}
                <Script src="/vendor/gsap-3.12.5/gsap.min.js" strategy="beforeInteractive" />
                <Script src="/vendor/gsap-3.12.5/ScrollTrigger.min.js" strategy="beforeInteractive" />
            </body>
        </html>
    );
}
