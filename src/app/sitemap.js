export const dynamic = 'force-static';

const baseUrl = 'https://www.xbd.co.in';

// Indexable pages only. URLs end in "/" to match the canonical tags (trailingSlash: true), so
// crawlers never hit a redirect. `updated` is when the page content last really changed; bump it
// when you edit a page rather than stamping every build, which search engines learn to ignore.
const pages = [
  { path: '/', updated: '2026-11-20', priority: 1.0 },
  { path: '/book/', updated: '2026-11-15', priority: 0.9 },
  { path: '/x-framework/', updated: '2026-11-15', priority: 0.9 },
  { path: '/learning-hub/', updated: '2026-11-15', priority: 0.9 },
  { path: '/learning-hub/the-exponential-shift/', updated: '2026-11-15', priority: 0.9 },
  { path: '/learning-hub/hyper-convergence/', updated: '2026-12-04', priority: 0.8 },
  { path: '/learning-hub/founding-members/', updated: '2026-12-04', priority: 0.9 },
  { path: '/courses/the-exponential-shift/', updated: '2026-11-19', priority: 0.9 },
  { path: '/organisations/', updated: '2026-11-15', priority: 0.9 },
  { path: '/about-anuj/', updated: '2026-11-15', priority: 0.7 },
  { path: '/insights/', updated: '2026-11-15', priority: 0.7 },
  { path: '/insights/exponential-operating-system/', updated: '2026-11-15', priority: 0.7 },
  { path: '/insights/compounding-intelligence/', updated: '2026-11-15', priority: 0.7 },
  { path: '/insights/end-of-traditional-digital-transformation/', updated: '2026-11-15', priority: 0.7 },
  { path: '/contact/', updated: '2026-11-22', priority: 0.6 },
  { path: '/privacy/', updated: '2026-11-15', priority: 0.3 },
  { path: '/terms/', updated: '2026-11-15', priority: 0.3 },
];

export default function sitemap() {
  return pages.map(({ path, updated, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(`${updated}T00:00:00Z`),
    changeFrequency: 'monthly',
    priority,
  }));
}
