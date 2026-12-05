'use client';
/* The legal pages share the header, footer and popups of the home page, so they run the same section scripts */
import { useEffect } from 'react';
import { startLegal } from '@/lib/legal-pages';
import { start as startIntro } from '@/components/Intro/Intro';
import { start as startHeader } from '@/components/Header/Header';
import { start as startHero } from '@/components/Hero/Hero';
import { start as startEcosystem } from '@/components/Ecosystem/Ecosystem';
import { start as startRoles } from '@/components/Roles/Roles';
import { start as startRoleDetails } from '@/components/RoleDetails/RoleDetails';
import { start as startVideos } from '@/components/Videos/Videos';
import { start as startWhy } from '@/components/Why/Why';
import { start as startTransformation } from '@/components/Transformation/Transformation';
import { start as startShop } from '@/components/Shop/Shop';
import { start as startPricing } from '@/components/Pricing/Pricing';
import { start as startDownload } from '@/components/Download/Download';
import { start as startFounderStory } from '@/components/FounderStory/FounderStory';
import { start as startFooter } from '@/components/Footer/Footer';
import { start as startExtras } from '@/components/Extras/Extras';

export default function LegalScripts() {
    useEffect(() => {
        startIntro();
        startHeader();
        startHero();
        startEcosystem();
        startRoles();
        startRoleDetails();
        startVideos();
        startWhy();
        startTransformation();
        startShop();
        startPricing();
        startDownload();
        startFounderStory();
        startFooter();
        startExtras();
        startLegal();
    }, []);
    return null;
}
