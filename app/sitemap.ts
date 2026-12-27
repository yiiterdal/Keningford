import type { MetadataRoute } from 'next';
import { capabilities } from './data/capabilities';
import { industries } from './data/industries';
import { investorGuides } from './data/investor-guides';
import { newsItems } from './data/news';
import { reports } from './data/reports';
import { SITE_URL, parseContentDate } from './lib/site';

type SitemapEntry = MetadataRoute.Sitemap[number];

function entry(
  route: string,
  opts: { lastModified?: Date; changeFrequency?: SitemapEntry['changeFrequency']; priority?: number } = {},
): SitemapEntry {
  return {
    url: `${SITE_URL}${route}`,
    lastModified: opts.lastModified ?? new Date(),
    changeFrequency: opts.changeFrequency ?? 'weekly',
    priority: opts.priority ?? 0.8,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{ route: string; priority?: number; changeFrequency?: SitemapEntry['changeFrequency'] }> =
    [
      { route: '', priority: 1 },
      { route: '/about' },
      { route: '/capabilities' },
      { route: '/industries' },
      { route: '/transactions' },
      { route: '/insights' },
      { route: '/investors' },
      { route: '/resources' },
      { route: '/reports' },
      { route: '/news' },
      { route: '/careers' },
      { route: '/contact' },
      { route: '/schedule', priority: 0.9 },
      { route: '/raise-readiness' },
      { route: '/credentials' },
      { route: '/verify' },
      { route: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
      { route: '/terms', priority: 0.3, changeFrequency: 'yearly' },
    ];

  return [
    ...staticRoutes.map(({ route, priority, changeFrequency }) =>
      entry(route, { priority, changeFrequency }),
    ),
    ...capabilities.map((capability) => entry(capability.href, { priority: 0.85 })),
    ...industries.map((industry) => entry(`/industries/${industry.slug}`, { priority: 0.8 })),
    ...investorGuides.map((guide) =>
      entry(`/insights/guides/${guide.slug}`, {
        priority: 0.75,
        changeFrequency: 'monthly',
      }),
    ),
    ...newsItems.map((item) =>
      entry(`/news/${item.slug}`, {
        lastModified: parseContentDate(item.date),
        changeFrequency: 'monthly',
        priority: 0.7,
      }),
    ),
    ...reports.map((item) =>
      entry(`/reports/${item.slug}`, {
        lastModified: parseContentDate(item.date),
        changeFrequency: 'monthly',
        priority: 0.75,
      }),
    ),
  ];
}
