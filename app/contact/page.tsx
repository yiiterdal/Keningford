import { Suspense } from 'react';
import Hero from '../components/Hero';
import ContactAudienceTabs from '../components/ContactAudienceTabs';
import { unsplashSrc } from '../lib/image-utils';
import { pageMetadata } from '../lib/site';

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Request a confidential consultation with Keningford Partners - schedule a meeting, refer a client, or connect as an institutional investor.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Request a confidential consultation."
        subtitle="Schedule a meeting, refer a client, or connect with our team as an institutional investor."
        imageUrl={unsplashSrc('photo-1497366754035-f200968a6e72')}
        imageAlt="Modern office meeting room"
      />

      <Suspense fallback={<div className="bg-[#f0f0f0] py-32" />}>
        <ContactAudienceTabs />
      </Suspense>
    </>
  );
}
