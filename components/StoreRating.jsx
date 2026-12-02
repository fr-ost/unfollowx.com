import { STORE_REVIEWS_URL, STORE_STATS } from '@/lib/site';

// Visible Chrome Web Store rating with a link to the store's reviews. Text only:
// the rating is never copied into structured data, because Google's review
// snippet rules forbid aggregating ratings from other websites.
export default function StoreRating({ location = 'hero', className = '' }) {
  if (!STORE_STATS?.rating || !STORE_STATS?.ratingCount) return null;
  const { rating, ratingCount, best, users } = STORE_STATS;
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
