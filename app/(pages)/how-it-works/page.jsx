/* How it works page: how to contact us, the steps after that, and how we support you. Title and SEO tags below are moved into <head> automatically. */
import LogoSprite from '@/components/LogoSprite';
import Header from '@/components/Header/Header';
import HowItWorks from '@/components/HowItWorks/HowItWorks';
import Footer from '@/components/Footer/Footer';
import Extras from '@/components/Extras/Extras';
import ChatBot from '@/components/ChatBot/ChatBot';

const TITLE = 'How FYTSI Works | Gym Management App in 4 Steps';
const DESC = 'How FYTSI works in your gym: set up plans and members, members join the app, QR check-in at the desk, and workouts, fees and reports in one place.';

export default function Page() {
    return (
        <>
            <title>{TITLE}</title>
            <meta name="description" content={DESC} />
            <link rel="canonical" href="https://www.fytsi.com/how-it-works" />
            <meta property="og:url" content="https://www.fytsi.com/how-it-works" />
            <meta property="og:title" content={TITLE} />
            <meta property="og:description" content={DESC} />
            <LogoSprite />
            <Header page="how" />
            <main id="top" className="page-main hw-page">
                <HowItWorks />
            </main>
            <Footer page="how" />
            <Extras />
            <ChatBot />
        </>
    );
}
