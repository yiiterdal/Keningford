import Hero from '../components/Hero';
import HomeCta from '../components/HomeCta';
import ImageBand from '../components/ImageBand';
import TransactionsGrid from '../components/TransactionsGrid';
import { transactions } from '../data/transactions';
import { pageMetadata } from '../lib/site';

export const metadata = pageMetadata({
  title: 'Transactions',
  description:
    'Representative M&A, capital raising, strategic advisory, and restructuring engagements. Client names are not disclosed. Selected mandate sizes are shown where they can be published.',
  path: '/transactions',
});

export default function TransactionsPage() {
  return (
    <>
      <Hero
        eyebrow="Transactions"
        title="Representative transactions."
        subtitle="Anonymous mandates across M&A, capital raising, strategic advisory, and restructuring. Client names are not disclosed. Selected sizes are shown where they can be published."
        imageUrl="/images/editorial/manhattan-skyline-hero.jpg"
        imageAlt="Manhattan skyline and the East River at dusk"
      />

      <section className="bg-[#f0f0f0] py-24 md:py-32">
        <div className="container mx-auto px-6 md:px-8">
          <TransactionsGrid transactions={transactions} />
          <p className="mt-14 max-w-3xl text-xs leading-relaxed text-gray-500">
            All transactions shown are anonymized. Client identities and counterparties remain confidential. Sizes are
            shown only where they can be published; other mandate values remain confidential. Cards described as principal
            experience were completed by the Managing Partner at a prior firm and were not executed by Keningford
            Partners. Those amounts are total transaction size, not capital placed by the adviser.
          </p>
        </div>
      </section>

      <ImageBand
        image="/images/bands/towers-lit-v2.jpg"
        imageAlt="Office towers with illuminated windows at night"
        pill="Track Record"
        title="Sell-side, capital raising, strategic, and restructuring mandates across sectors."
        description="Client names are confidential. Mandate details beyond the published size are shared only under NDA with qualified counterparties."
        primaryCta={{ label: 'Discuss a mandate →', href: '/contact' }}
        secondaryCta={{ label: 'Our capabilities', href: '/capabilities' }}
      />

      <HomeCta />
    </>
  );
}
