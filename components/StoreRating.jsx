import { STORE_RATING, STORE_REVIEWS_URL } from '@/lib/site';

// Visible Chrome Web Store rating with a link to the store's reviews. Text only:
// the rating is never copied into structured data, because Google's review
// snippet rules forbid aggregating ratings from other websites.
export default function StoreRating({ location = 'hero', className = '' }) {
  if (!STORE_RATING) return null;
  const { value, count, best } = STORE_RATING;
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
      <span><b>{value.toFixed(1)}</b>/{best} on the Chrome Web Store · {count} ratings</span>
    </a>
  );
}
