import { SITE_URL } from '@/lib/site';

// Search engines and AI assistants (their search crawlers, user-triggered
// fetchers and training crawlers) are welcome on every public page.
//
// A crawler that finds a group naming it follows ONLY that group and ignores
// the `*` group. So every named group repeats `Disallow: /api/`; without it,
// a named bot would be allowed into /api/ even though `*` blocks it.
// seo:check verifies that each bot below has its own group and that none of
// them disallows `/`.
const AI_AND_SEARCH_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
  'Meta-ExternalAgent',
  'Amazonbot',
  'CCBot'
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: '/api/' }))
    ],
    sitemap: `${SITE_URL}/sitemap.xml`
  };
}
