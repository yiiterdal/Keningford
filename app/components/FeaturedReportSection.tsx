import Image from 'next/image';
import Link from 'next/link';
import type { ReportItem } from '../data/reports';
import {
  GUIDE_HERO_IMAGE,
  GUIDE_HERO_IMAGE_ALT,
  IMAGE_BLUR_DATA_URL,
  IMAGE_SIZES,
} from '../lib/image-utils';

interface FeaturedReportSectionProps {
  report: ReportItem;
}

export default function FeaturedReportSection({ report }: FeaturedReportSectionProps) {
  const reportHref = `/reports/${report.slug}`;
  const takeaways = report.featuredTakeaways?.slice(0, 3) ?? [];
  // Prefer a darker full-bleed plate for the featured band; report cards use a brighter crop.
  const coverImage = '/images/bands/executive-view-v2.jpg';

  return (
    <section className="relative min-h-[70vh] overflow-hidden md:min-h-[78vh]">
      <div className="absolute inset-0 bg-[#000a16]">
        <Image
          src={coverImage}
          alt={report.imageAlt || GUIDE_HERO_IMAGE_ALT}
          fill
          quality={100}
          sizes={IMAGE_SIZES.fullBleed}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-[#000a16]/78" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000a16]/95 via-[#000a16]/80 to-[#000a16]/55" />
      </div>

      <div className="container relative z-10 mx-auto flex min-h-[70vh] items-center px-6 py-20 md:min-h-[78vh] md:px-8 md:py-24">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white md:text-[11px]">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#e8d5a8]" aria-hidden />
              Featured Research · {report.type}
            </p>

            <h2 className="max-w-[640px] font-sans text-[2rem] font-medium leading-[1.083] tracking-[-0.0225em] text-white md:text-[2.5rem] lg:text-[3rem]">
              {report.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.5] tracking-[-0.01em] text-white/65">
              {report.excerpt}
            </p>

            {takeaways.length > 0 && (
              <ul className="mt-7 space-y-3">
                {takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-3 text-sm leading-relaxed text-white/75 md:text-[15px]">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#BF9B5F]" />
                    {takeaway}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={report.pdfUrl}
                download
                className="inline-flex items-center justify-center gap-2 bg-white px-6 py-3 text-[13px] font-medium text-navy transition hover:bg-white/90"
                aria-label={`Download ${report.title} PDF`}
              >
                Download PDF →
              </a>
              <Link
                href={report.readerPages ? `${reportHref}#read` : reportHref}
                className="inline-flex items-center justify-center border border-white/40 bg-white/10 px-6 py-3 text-[13px] font-medium text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                {report.readerPages ? 'Read online' : 'Read the summary'}
              </Link>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/55">
              {report.date} · {report.pages}-page PDF · For institutional and professional use only.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm lg:ml-auto lg:mr-0">
              <div
                className="absolute -right-3 top-4 bottom-1 w-full border border-white/10 bg-black/40"
                aria-hidden
              />
              <div className="relative overflow-hidden border border-white/15 bg-[#000812]/90 px-8 py-10 shadow-lg shadow-black/40 backdrop-blur-sm md:px-9 md:py-11">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-[#BF9B5F]" aria-hidden />
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
                  Keningford Partners Research
                </p>
                <div className="relative mt-8 mb-7 aspect-[3/4] w-full overflow-hidden border border-white/10 bg-black/40">
                  <Image
                    src={`${report.pdfUrl.replace(/\.pdf$/, '')}/page-01.jpg`}
                    alt={`${report.title} cover`}
                    fill
                    quality={100}
                    sizes="320px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="font-sans text-xl font-medium leading-snug tracking-[-0.02em] text-white md:text-[1.3rem]">
                  {report.title}
                </p>
                <div className="mt-7 h-px w-12 bg-white/20" aria-hidden />
                <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
                  {report.pages} pages · PDF White Paper
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
