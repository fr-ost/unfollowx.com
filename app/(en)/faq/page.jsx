import Link from 'next/link';
import '@/app/styles/pages.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import FaqAccordion from '@/components/FaqAccordion';
import Icon from '@/components/Icon';
import SupportBox from '@/components/SupportBox';
import JsonLd from '@/components/JsonLd';
import { faqCategories, faqPageSchema, faqs } from '@/lib/faq';
import { absoluteUrl } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'FAQ: Twitter (X) Unfollow Extension & Limits',
  description: 'Is UnfollowX Pro really free forever? Does it need your X password? Can X rate-limit actions? Where is your data stored? Honest answers to common questions.',
  path: '/faq'
});

export default function FaqPage() {
  // Every question here is visible on the page (all <details> are in the HTML).
  const schema = faqPageSchema(faqs, absoluteUrl('/faq'));

  return (
    <>
      <JsonLd data={schema} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: 'FAQ', path: '/faq' }]} />
          <div className="eyebrow" style={{ marginTop: 28 }}>Frequently asked questions</div>
          <h1 className="hub-h1">Twitter (X) Unfollow Extension FAQ</h1>
          <p className="page-subhead">Questions, <span className="gradient-text">answered honestly.</span></p>
          <p className="lead">What “free forever” and “unlimited” mean, what X controls, how your data is handled, and how the features work.</p>
        </div>
      </section>

      <section className="container">
        <h2 className="visually-hidden">All questions</h2>
        <div className="faq-page">
          <FaqAccordion items={faqs} categories={faqCategories} idPrefix="faq" />
          <aside className="faq-side" aria-label="Help">
            <div className="card">
              <h2>New here?</h2>
              <p>The setup guide walks through installation and your first scan in about five minutes. For one job at a time, use the <Link href="/guides">task-by-task guides</Link>.</p>
              <Link className="text-link" href="/setup" data-cta="Setup guide" data-cta-location="faq_aside" style={{ marginTop: 12 }}>Read the setup guide <Icon name="arrowRight" className="arrow" size={15} /></Link>
            </div>
          </aside>
        </div>
      </section>

      <div className="container section-tight">
        <SupportBox id="support" />
      </div>

      <CtaBand location="faq_cta" />
    </>
  );
}
