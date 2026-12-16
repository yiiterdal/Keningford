import type { Metadata } from 'next';

export const SITE_URL = 'https://www.keningfordpartners.com';
export const SITE_NAME = 'Keningford Partners';
export const DEFAULT_OG_IMAGE = '/images/og-default.jpg';
export const SITE_LOGO = '/android-chrome-512x512.png';

export function absoluteUrl(path = '/'): string {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Build page metadata with canonical + Open Graph defaults. Title uses the root template unless absolute. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  noIndex,
  absolute,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  noIndex?: boolean;
  /** Skip the "%s | Keningford Partners" template (use for homepage brand-first title). */
  absolute?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image || DEFAULT_OG_IMAGE;
  const resolvedTitle = absolute ? { absolute: title } : title;
  const ogTitle = absolute || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: resolvedTitle,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title: ogTitle,
      description,
      images: [ogImage],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}

/** Parse display dates like "November 2026" or ISO strings into a Date. */
export function parseContentDate(value: string): Date {
  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) return parsed;
  return new Date();
}
