import Link from 'next/link';
import '@/app/styles/pages.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { latestRelease, releaseDate, releases } from '@/lib/changelog';
import { SOFTWARE_ID, WEBSITE_ID, buildMetadata } from '@/lib/seo';
import { STORE_URL, absoluteUrl } from '@/lib/site';
import { isoDateTime } from '@/lib/dates';

const PATH = '/changelog';

export const metadata = buildMetadata({
  title: 'UnfollowX Pro Changelog: Every Release, Newest First',
  absoluteTitle: true,
  description: `What changed in each UnfollowX Pro release, newest first. The latest version is ${latestRelease.version}, released ${releaseDate(latestRelease.date)}. Free updates through the Chrome Web Store.`,
  path: PATH
});

export default function ChangelogPage() {
  const url = absoluteUrl(PATH);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: 'UnfollowX Pro changelog',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': SOFTWARE_ID },
    dateModified: isoDateTime(latestRelease.date),
    inLanguage: 'en'
  };

  return (
    <>
      <JsonLd data={schema} />
      <section className="page-hero">
        <div className="container-narrow">
          <Breadcrumbs items={[{ name: 'Changelog', path: PATH }]} />
          <div className="eyebrow" style={{ marginTop: 28 }}>Release history</div>
          <h1>UnfollowX Pro changelog</h1>
          <p className="lead">The latest version of UnfollowX Pro is {latestRelease.version}, released {releaseDate(latestRelease.date)}. Every user-facing release is listed below, newest first.</p>
          <p className="page-updated">Updated <time dateTime={latestRelease.date}>{releaseDate(latestRelease.date)}</time></p>
        </div>
      </section>

      <section className="container-narrow">
        <div className="table-wrap changelog-table">
          <table>
            <caption className="visually-hidden">UnfollowX Pro releases, newest first</caption>
            <thead><tr><th scope="col">Version</th><th scope="col">Date</th><th scope="col">What changed</th></tr></thead>
            <tbody>
              {releases.map((release) => (
                <tr key={release.version} id={`v${release.version.replace(/\./g, '-')}`}>
                  <th scope="row">{release.version}</th>
                  <td><time dateTime={release.date}>{releaseDate(release.date)}</time></td>
                  <td><b>{release.title}.</b> {release.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="prose changelog-notes">
          <p>Dates are when each release was finished; the Chrome Web Store can take a day or two to publish an update. Chrome updates extensions automatically, so you don’t need to do anything to get the latest version.</p>
          <p>Get UnfollowX Pro, or check the version you have, on the <a href={STORE_URL} target="_blank" rel="noopener" data-install="" data-location="changelog">Chrome Web Store listing</a>. See <Link href="/features">every feature</Link>, the <Link href="/about">official facts about UnfollowX Pro</Link> or the <Link href="/privacy">privacy policy</Link>.</p>
        </div>
      </section>

      <CtaBand location="changelog_cta" title="Always free, regularly updated." text="Every feature in every release is free. No subscription, no premium tier." secondary={{ label: 'See all features', href: '/features' }} />
    </>
  );
}
