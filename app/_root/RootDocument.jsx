import localFont from 'next/font/local';
import '@/app/styles/tokens.css';
import '@/app/styles/base.css';
import '@/app/styles/components.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import RevealOnView from '@/components/RevealOnView';
import { UiLabelsProvider } from '@/components/UiLabels';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { authorSchema, organizationSchema, publisherSchema, websiteSchema } from '@/lib/seo';
import { clarityHeadScript, googleTagHeadScript } from '@/lib/analytics-config';
import { getFrame, hasToolPages } from '@/lib/tool-pages';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const inter = localFont({
  src: '../fonts/inter-latin-variable.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial']
});

const bricolage = localFont({
  src: '../fonts/bricolage-grotesque-latin-variable.woff2',
  variable: '--font-bricolage',
  weight: '200 800',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial']
});

// Shared by both root layouts: app/(en)/layout.jsx (English pages, lang="en")
// and app/(locales)/[lang]/layout.jsx (lang/dir from the route). Two root
// layouts are the App Router way to render a different <html lang> per
// route while keeping every page statically generated.
export const rootMetadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'UnfollowX Pro — Free Mass Unfollow Tool for Twitter (X)', template: '%s | UnfollowX Pro' },
  description: 'UnfollowX Pro is a free Chrome extension to mass unfollow on Twitter (X): find non-followers, bulk unfollow at a safe pace and protect accounts with a whitelist.',
  applicationName: SITE_NAME,
  category: 'technology',
  creator: 'Shahriar Ahmed',
  publisher: 'Unique Labs',
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US', url: `${SITE_URL}/` },
  twitter: { card: 'summary_large_image' },
  // Blog feed for readers, aggregators and faster discovery.
  alternates: { types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'UnfollowX Pro Blog' }] } },
  // Search-engine ownership verification. Set these in Vercel → Settings →
  // Environment Variables (values come from Search Console / Bing / Yandex).
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.YANDEX_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined
  }
};

export const rootViewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#07090f' }
  ],
  colorScheme: 'light dark'
};

// Runs before first paint so the saved or system theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('unfollowx-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}var d=document.documentElement;d.dataset.theme=t;d.style.colorScheme=t}catch(e){}})();`;

const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [organizationSchema, publisherSchema, websiteSchema, authorSchema].map(({ '@context': _, ...node }) => node)
};

// locale: the locale slug (es, pt-br…) on localized pages; the header, footer
// and skip link then use that language's labels (content/tool-pages/<locale>/_frame.json).
export default function RootDocument({ lang = 'en', dir = 'ltr', locale = null, children }) {
  const frame = getFrame(locale || 'en');
  const labels = locale ? frame : null;
  const uiLabels = { send: frame.send, edge: frame.edge, consent: frame.consent };
  const localTools = locale ? hasToolPages(locale) : false;
  return (
    <html lang={lang} dir={dir} data-theme="light" data-scroll-behavior="smooth" className={`${inter.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Google tag (GTM-M4QHPXQV + GA4) with Consent Mode v2 defaults — see lib/analytics-config.js */}
        <script dangerouslySetInnerHTML={{ __html: googleTagHeadScript() }} />
        {/* Microsoft Clarity, same consent choice (must come after the Google tag script) */}
        <script dangerouslySetInnerHTML={{ __html: clarityHeadScript() }} />
      </head>
      <body>
        <a className="skip-link" href="#main">{labels?.skip || 'Skip to content'}</a>
        <JsonLd data={siteGraph} />
        <UiLabelsProvider value={uiLabels}>
          <SiteHeader locale={locale} labels={labels} localTools={localTools} />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter locale={locale} labels={labels} localTools={localTools} />
          <RevealOnView />
          <Analytics />
        </UiLabelsProvider>
      </body>
    </html>
  );
}
