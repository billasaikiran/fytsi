/* Home page: the sections in order. To move or remove a section, change it here. */
import LogoSprite from '@/components/LogoSprite';
import Intro from '@/components/Intro/Intro';
import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Ecosystem from '@/components/Ecosystem/Ecosystem';
import Roles from '@/components/Roles/Roles';
import RoleDetails from '@/components/RoleDetails/RoleDetails';
import Videos from '@/components/Videos/Videos';
import Why from '@/components/Why/Why';
import Transformation from '@/components/Transformation/Transformation';
import Shop from '@/components/Shop/Shop';
import Pricing from '@/components/Pricing/Pricing';
import Download from '@/components/Download/Download';
import FounderStory, { StoryPopup } from '@/components/FounderStory/FounderStory';
import Footer from '@/components/Footer/Footer';
import Extras from '@/components/Extras/Extras';
import ChatBot from '@/components/ChatBot/ChatBot';

export default function Home() {
    return (
        <>
            <LogoSprite />
            <Intro />
            <Header />
            <main id="top">
                <Hero />
                <Ecosystem />
                <Roles />
                <RoleDetails />
                <Videos />
                <Why />
                <Transformation />
                <Shop />
                <Pricing />
                <Download />
                <FounderStory />
            </main>
            <StoryPopup />
            <Footer />
            <Extras />
            <ChatBot />
        </>
    );
}
