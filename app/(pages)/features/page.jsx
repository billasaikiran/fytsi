/* features page: the Why section on its own page. Title and SEO tags below are moved into <head> automatically. */
import LogoSprite from '@/components/LogoSprite';
import Header from '@/components/Header/Header';
import Why from '@/components/Why/Why';
import Footer from '@/components/Footer/Footer';
import Extras from '@/components/Extras/Extras';
import ChatBot from '@/components/ChatBot/ChatBot';

export default function Page() {
    return (
        <>
            <title>FYTSI Features | Gym Management App for Owners, Trainers and Members</title>
            <meta name="description" content="Member profiles, QR attendance, fee and dues tracking, workout and diet plans, reports and more: everything FYTSI does for your gym." />
            <link rel="canonical" href="https://www.fytsi.com/features" />
            <meta property="og:url" content="https://www.fytsi.com/features" />
            <meta property="og:title" content="FYTSI Features | Gym Management App for Owners, Trainers and Members" />
            <meta property="og:description" content="Member profiles, QR attendance, fee and dues tracking, workout and diet plans, reports and more: everything FYTSI does for your gym." />
            <LogoSprite />
            <Header page="features" />
            <main id="top" className="page-main">
                <Why bento />
            </main>
            <Footer page="features" />
            <Extras />
            <ChatBot />
        </>
    );
}
