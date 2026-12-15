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
import '@/components/ChatBot/ChatBot.css';
import '@/app/legal-pages.css';
import Script from 'next/script';
import SiteScripts from '@/components/SiteScripts';

export default function RootLayout({ children }) {
    return (
        <html lang="en-IN" suppressHydrationWarning>
            <head>
                <meta name="color-scheme" content="light dark" />
                <meta name="theme-color" content="#201811" />
                <title>FYTSI Gym Management Software | Memberships, QR Attendance &amp; Reports</title>
                <meta name="description" content="Manage your gym with FYTSI. Organise memberships, QR-based attendance, payment records, trainers and member experiences in one connected gym management platform. Book a free demo." />
                <meta name="keywords" content="gym management software, gym management app, gym app for owners, gym attendance app, QR check-in gym, gym membership management, gym billing software, fee management for gyms, personal trainer app, workout plan app, gym member app, fitness center software, gym CRM, gym renewal reminders, multi-branch gym software, FYTSI" />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <meta name="author" content="FYTSI" />
                <link rel="canonical" href="https://www.fytsi.com/" />
                <meta name="geo.region" content="IN" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="FYTSI" />
                <meta property="og:locale" content="en_IN" />
                <meta property="og:url" content="https://www.fytsi.com/" />
                <meta property="og:title" content="Run Your Entire Gym from Your Phone with FYTSI" />
                <meta property="og:description" content="One connected platform for gym owners, trainers, reception teams and members." />
                <meta property="og:image" content={"https://images.pexels.com/photos/6390225/pexels-photo-6390225.jpeg?auto=compress&cs=tinysrgb&w=1200"} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Run Your Entire Gym from Your Phone with FYTSI" />
                <meta name="twitter:description" content="One connected platform for gym owners, trainers, reception teams and members." />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n    \"@context\": \"https://schema.org\",\n    \"@graph\": [\n        {\n            \"@type\": \"Organization\",\n            \"@id\": \"https://www.fytsi.com/#org\",\n            \"name\": \"FYTSI\",\n            \"parentOrganization\": {\n                \"@type\": \"Organization\",\n                \"name\": \"Ramagiri Essor Private Limited\"\n            },\n            \"url\": \"https://www.fytsi.com/\",\n            \"slogan\": \"Fit Yourself\",\n            \"email\": \"contact@fytsi.com\",\n            \"telephone\": \"+91-77940-64866\",\n            \"contactPoint\": {\n                \"@type\": \"ContactPoint\",\n                \"contactType\": \"sales\",\n                \"email\": \"contact@fytsi.com\",\n                \"telephone\": \"+91-77940-64866\",\n                \"areaServed\": \"IN\",\n                \"availableLanguage\": [\n                    \"English\",\n                    \"Hindi\"\n                ]\n            }\n        },\n        {\n            \"@type\": \"SoftwareApplication\",\n            \"name\": \"FYTSI — Gym Management App\",\n            \"applicationCategory\": \"BusinessApplication\",\n            \"applicationSubCategory\": \"Gym Management Software\",\n            \"operatingSystem\": \"Android, iOS\",\n            \"description\": \"Gym management app connecting gym owners, trainers, reception and members: QR check-in, membership renewals, fee tracking, workout plans and attendance analytics.\",\n            \"publisher\": {\n                \"@id\": \"https://www.fytsi.com/#org\"\n            },\n            \"offers\": {\n                \"@type\": \"Offer\",\n                \"price\": \"1499\",\n                \"priceCurrency\": \"INR\",\n                \"category\": \"subscription\",\n                \"description\": \"Basic plan, per month. Pro and Premium plans also available.\"\n            }\n        },\n        {\n            \"@type\": \"FAQPage\",\n            \"mainEntity\": [\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"How much does FYTSI cost?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"Plans start at ₹1,499 per month. FYTSI offers three plans: Basic at ₹1,499/month or ₹14,990/year, Pro at ₹1,999/month or ₹19,990/year, and Premium at ₹2,999/month or ₹29,990/year. Each plan includes a different set of features. Compare the plans to find the right fit for your gym.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Is setup included?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"Setup and onboarding are included in the plan. Our team will guide you through the agreed setup process for your gym.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Do I need special attendance hardware?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"No dedicated QR scanner is required for the QR check-in workflow. The process uses compatible smartphones or tablets and an internet connection.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Can I see FYTSI before subscribing?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"Yes. Book a free demo and our team will walk you through the platform.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Does FYTSI process online payments?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"Every plan keeps fee and dues records. Pro and Premium also collect UPI payments through PhonePe.\"\n                    }\n                },\n                {\n                    \"@type\": \"Question\",\n                    \"name\": \"Can I upgrade later?\",\n                    \"acceptedAnswer\": {\n                        \"@type\": \"Answer\",\n                        \"text\": \"Contact our team to discuss changing your subscription plan and the applicable billing terms.\"\n                    }\n                }\n            ]\n        }\n    ]\n}" }} />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link rel="preconnect" href="https://images.pexels.com" />
                <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
                <link rel="preload" as="image" fetchPriority="high" href={"https://images.pexels.com/videos/6390166/pexels-photo-6390166.jpeg?auto=compress&cs=tinysrgb&w=1280"} />
                <link href={"https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap"} rel="stylesheet" />
                <link rel="icon" type="image/svg+xml" href="/images/fytsi-mark.svg" />
                <script dangerouslySetInnerHTML={{ __html: "try{if(!sessionStorage.getItem('fyIntro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('fy-intro');['/images/intro-l0.webp','/images/intro-l1.webp','/images/intro-l2.webp','/images/intro-l3.webp','/images/intro-l4.webp','/images/intro-tag.webp'].forEach(function(h){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=h;document.head.appendChild(l)});setTimeout(function(){if(!window.fyIntroStarted)document.documentElement.classList.remove('fy-intro')},4000)}}catch(e){}" }} />
            </head>
            <body>
                <SiteScripts />
                {children}
                {/* GSAP (scroll animations) loads before the page scripts start */}
                <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" strategy="beforeInteractive" />
                <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" strategy="beforeInteractive" />
            </body>
        </html>
    );
}
