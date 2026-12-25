import { STORE_REVIEWS_URL, STORE_STATS } from '@/lib/site';

// Visible Chrome Web Store rating with a link to the store's reviews. Text only:
// the rating is never copied into structured data, because Google's review
// snippet rules forbid aggregating ratings from other websites.
// template / lang: localized pages pass a translated sentence with {rating},
// {best}, {count} and {users}, and a BCP 47 tag for number formatting.
// The store writes "1,000" or "1K": 1000 either way, so each language can format it.
const userNumber = (users) => Number(String(users).replace(/[^\d]/g, '')) * (/K/i.test(users) ? 1000 : /M/i.test(users) ? 1e6 : 1);

export default function StoreRating({ location = 'hero', className = '', template, lang = 'en-US' }) {
  if (!STORE_STATS?.rating || !STORE_STATS?.ratingCount) return null;
  const { rating, ratingCount, best, users } = STORE_STATS;
  if (template) {
    const number = new Intl.NumberFormat(lang);
    const text = template
      .replace('{rating}', new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating))
      .replace('{best}', number.format(best))
      .replace('{count}', number.format(ratingCount))
      .replace('{users}', users ? number.format(userNumber(users)) : '');
    return (
      <a className={`store-rating ${className}`.trim()} href={STORE_REVIEWS_URL} target="_blank" rel="noopener" data-cta="store_rating" data-cta-location={location}>
        <span className="store-rating-stars" aria-hidden="true">★★★★★</span>
        <span>{text}</span>
      </a>
    );
  }
  return (
    <a
      className={`store-rating ${className}`.trim()}
      href={STORE_REVIEWS_URL}
      target="_blank"
      rel="noopener"
      data-cta="store_rating"
      data-cta-location={location}
    >
      <span className="store-rating-stars" aria-hidden="true">★★★★★</span>
      <span><b>{rating.toFixed(1)}</b>/{best} · {ratingCount} ratings{users ? ` · ${users} users` : ''} on the Chrome Web Store</span>
    </a>
  );
}
