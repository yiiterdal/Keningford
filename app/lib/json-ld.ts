import { capabilities } from '../data/capabilities';
import { contactAddressLine1, contactEmail } from '../data/contact';
import type { HomeFaqItem } from '../data/home-faq';
import type { InvestorGuideFaqItem } from '../data/investor-guides';
import type { NewsItem } from '../data/news';
import type { ReportItem } from '../data/reports';
import { SITE_LOGO, SITE_URL, absoluteUrl, parseContentDate } from './site';

const logoUrl = absoluteUrl(SITE_LOGO);

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Keningford Partners',
  url: SITE_URL,
  logo: logoUrl,
  image: logoUrl,
  email: contactEmail,
  address: {
    '@type': 'PostalAddress',
    streetAddress: contactAddressLine1,
    addressLocality: 'New York',
    addressRegion: 'NY',
    postalCode: '10016',
    addressCountry: 'US',
  },
  founder: {
    '@type': 'Person',
    name: 'Tuna Yilar',
  },
  sameAs: [
    'https://www.linkedin.com/company/keningford-partners/',
    'https://pitchbook.com/profiles/advisor/1405195-84',
    'https://www.crunchbase.com/organization/keningford-partners',
  ],
};

export const financialServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: 'Keningford Partners',
  url: SITE_URL,
  logo: logoUrl,
  serviceType: capabilities.map((capability) => capability.title),
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: contactAddressLine1,
    addressLocality: 'New York',
    addressRegion: 'NY',
    postalCode: '10016',
    addressCountry: 'US',
  },
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Tuna Yilar',
  alternateName: 'Haktan Tuna Yilar',
  jobTitle: 'Founder and Managing Partner',
  worksFor: {
    '@type': 'Organization',
    name: 'Keningford Partners',
    url: SITE_URL,
  },
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/partners/haktan-tuna-yilar.jpg`,
  sameAs: ['https://www.linkedin.com/in/haktan-tuna-yilar-48311a264/'],
};

export function faqPageSchema(faq: Array<InvestorGuideFaqItem | HomeFaqItem>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function newsArticleSchema(article: NewsItem) {
  const datePublished = parseContentDate(article.date).toISOString();

  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    datePublished,
    image: article.imageUrl.startsWith('http')
      ? article.imageUrl
      : `${SITE_URL}${article.imageUrl}`,
    author: {
      '@type': 'Organization',
      name: 'Keningford Partners',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Keningford Partners',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/news/${article.slug}`,
    },
  };
}

export function reportArticleSchema(report: ReportItem) {
  const datePublished = parseContentDate(report.date).toISOString();
  const image = report.imageUrl.startsWith('http')
    ? report.imageUrl
    : `${SITE_URL}${report.imageUrl}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: report.title,
    description: report.excerpt,
    datePublished,
    articleSection: report.type,
    wordCount: report.pages ? report.pages * 350 : undefined,
    image,
    author: {
      '@type': 'Organization',
      name: 'Keningford Partners',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Keningford Partners',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/reports/${report.slug}`,
    },
  };
}

export function breadcrumbListSchema(items: Array<{ name: string; path?: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}
