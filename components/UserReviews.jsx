import { REVIEWS } from '@/lib/owner-inputs';
import { STORE_REVIEWS_URL } from '@/lib/site';

// Real Chrome Web Store reviews from lib/owner-inputs.js, quoted exactly as
// written. Visible text only: no Review or AggregateRating markup (Google's
// review snippet rules forbid marking up reviews from other websites).
// Renders nothing while REVIEWS is empty.
const longDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export default function UserReviews({ location, headingId = 'reviews-title', className = '' }) {
  const reviews = (REVIEWS || []).filter((review) => review && review.text);
  if (!reviews.length) return null;
  return (
    <section className={`user-reviews ${className}`.trim()} aria-labelledby={headingId}>
      <div className="section-head" data-reveal="">
        <div className="eyebrow">Reviews</div>
        <h2 id={headingId}>What people say on the Chrome Web Store</h2>
        <p>Reviews from UnfollowX Pro’s Chrome Web Store listing, quoted exactly as written.</p>
      </div>
      <ul className="review-grid" role="list">
        {reviews.map((review) => (
          <li key={review.text} className="card review-card">
            {review.rating ? <p className="review-stars" aria-label={`Rated ${review.rating} out of 5`}>{'★'.repeat(review.rating)}{'☆'.repeat(Math.max(0, 5 - review.rating))}</p> : null}
            <blockquote><p>“{review.text}”</p></blockquote>
            <p className="review-meta">
              <span>{review.name || 'Chrome Web Store review'}</span>
              {review.date ? <> · <time dateTime={review.date}>{longDate(review.date)}</time></> : null}
            </p>
          </li>
        ))}
      </ul>
      <p className="review-more">
        <a href={STORE_REVIEWS_URL} target="_blank" rel="noopener" data-cta="store_reviews" data-cta-location={location}>Read all reviews on the Chrome Web Store</a>
      </p>
    </section>
  );
}
