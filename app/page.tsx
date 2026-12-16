import dynamic from 'next/dynamic';
import Hero, { DEFAULT_HERO_IMAGE, DEFAULT_HERO_IMAGE_ALT } from './components/Hero';
import JsonLd from './components/JsonLd';
import NewsSection from './components/NewsSection';
import HomeCredentials from './components/HomeCredentials';
import { homeFaq } from './data/home-faq';
import { SCHEDULE_HREF } from './lib/scheduling';
import { faqPageSchema, financialServiceSchema } from './lib/json-ld';
import { pageMetadata } from './lib/site';

const FirmPositioning = dynamic(() => import('./components/FirmPositioning'));
const CapabilitiesOverview = dynamic(() => import('./components/CapabilitiesOverview'));
const HomeIndustries = dynamic(() => import('./components/HomeIndustries'));
const HomeStats = dynamic(() => import('./components/HomeStats'));
const HomeAdvisoryTabs = dynamic(() => import('./components/HomeAdvisoryTabs'));
const EngagementFramework = dynamic(() => import('./components/EngagementFramework'));
const HomeFaq = dynamic(() => import('./components/HomeFaq'));
const HomeCta = dynamic(() => import('./components/HomeCta'));

export const metadata = pageMetadata({
  title: 'Keningford Partners | Strategic Capital Advisory & Financial Services',
  description:
    'Keningford Partners is an independent capital advisory firm for boards, founders, and institutional investors - M&A, capital raising, buy-side origination, and strategic financing.',
  path: '/',
  absolute: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={financialServiceSchema} />
      <JsonLd data={faqPageSchema(homeFaq)} />
      <Hero
        eyebrow="Independent Capital Advisory"
        title="Counsel for the decisions that define a company's future."
        subtitle="Keningford Partners advises boards, founders and institutional investors on their most consequential transactions, pairing global capital reach with senior, conflict-free judgment on every engagement."
        imageUrl={DEFAULT_HERO_IMAGE}
        imageAlt={DEFAULT_HERO_IMAGE_ALT}
        variant="large"
        layout="editorial"
        primaryCta={{ label: 'Schedule a consultation', href: SCHEDULE_HREF }}
        secondaryCta={{ label: 'Our capabilities', href: '/capabilities' }}
      />

      <FirmPositioning />
      <CapabilitiesOverview />
      <HomeIndustries />
      <HomeStats />
      <HomeAdvisoryTabs />
      <EngagementFramework />
      <HomeFaq />
      <NewsSection />
      <HomeCta />
      <HomeCredentials />
    </>
  );
}
