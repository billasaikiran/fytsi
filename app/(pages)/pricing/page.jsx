/* pricing page: the Pricing section on its own page. Title and SEO tags below are moved into <head> automatically. */
import LogoSprite from '@/components/LogoSprite';
import Header from '@/components/Header/Header';
import Pricing from '@/components/Pricing/Pricing';
import Footer from '@/components/Footer/Footer';
import Extras from '@/components/Extras/Extras';
import ChatBot from '@/components/ChatBot/ChatBot';

export default function Page() {
    return (
        <>
            <title>FYTSI Pricing | Gym Management Software Plans</title>
            <meta name="description" content="Simple pricing for every gym: compare the FYTSI Basic, Pro and Premium plans, monthly or yearly, and see what each includes." />
            <link rel="canonical" href="https://www.fytsi.com/pricing" />
            <meta property="og:url" content="https://www.fytsi.com/pricing" />
            <meta property="og:title" content="FYTSI Pricing | Gym Management Software Plans" />
            <meta property="og:description" content="Simple pricing for every gym: compare the FYTSI Basic, Pro and Premium plans, monthly or yearly, and see what each includes." />
            {/* FAQ for search engines: keep in step with the FAQ in components/Pricing/Pricing.jsx */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n    \"@context\": \"https://schema.org\",\n    \"@type\": \"FAQPage\",\n    \"mainEntity\": [\n        {\n            \"@type\": \"Question\",\n            \"name\": \"How much does FYTSI cost?\",\n            \"acceptedAnswer\": {\n                \"@type\": \"Answer\",\n                \"text\": \"Plans start at ₹1,499 per month. FYTSI offers three plans: Basic at ₹1,499/month or ₹14,990/year, Pro at ₹1,999/month or ₹19,990/year, and Premium at ₹3,999/month or ₹39,990/year. Each plan includes a different set of features. Compare the plans to find the right fit for your gym.\"\n            }\n        },\n        {\n            \"@type\": \"Question\",\n            \"name\": \"Is setup included?\",\n            \"acceptedAnswer\": {\n                \"@type\": \"Answer\",\n                \"text\": \"Setup and onboarding are included in the plan. Our team will guide you through the agreed setup process for your gym.\"\n            }\n        },\n        {\n            \"@type\": \"Question\",\n            \"name\": \"Do I need special attendance hardware?\",\n            \"acceptedAnswer\": {\n                \"@type\": \"Answer\",\n                \"text\": \"No dedicated QR scanner is required for the QR check-in workflow. The process uses compatible smartphones or tablets and an internet connection.\"\n            }\n        },\n        {\n            \"@type\": \"Question\",\n            \"name\": \"Can I see FYTSI before subscribing?\",\n            \"acceptedAnswer\": {\n                \"@type\": \"Answer\",\n                \"text\": \"Yes. Book a free demo and our team will walk you through the platform.\"\n            }\n        },\n        {\n            \"@type\": \"Question\",\n            \"name\": \"Does FYTSI process online payments?\",\n            \"acceptedAnswer\": {\n                \"@type\": \"Answer\",\n                \"text\": \"Every plan keeps fee and dues records. Pro and Premium also collect UPI payments through PhonePe.\"\n            }\n        },\n        {\n            \"@type\": \"Question\",\n            \"name\": \"Can I upgrade later?\",\n            \"acceptedAnswer\": {\n                \"@type\": \"Answer\",\n                \"text\": \"Contact our team to discuss changing your subscription plan and the applicable billing terms.\"\n            }\n        }\n    ]\n}" }} />
            <LogoSprite />
            <Header page="pricing" />
            <main id="top" className="page-main">
                <Pricing />
            </main>
            <Footer page="pricing" />
            <Extras />
            <ChatBot />
        </>
    );
}
