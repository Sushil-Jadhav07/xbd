export const dynamic = 'force-static';

// Search engines and AI answer engines are welcome to read and cite the site.
// AI crawlers are named explicitly so a future blanket rule cannot block them by accident.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/' })),
    ],
    sitemap: 'https://www.xbd.co.in/sitemap.xml',
  };
}
