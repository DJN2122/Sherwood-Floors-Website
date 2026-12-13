import { reviews } from "@/data/testimonials";
import { site } from "@/data/site";
import Button from "./Button";
import Carousel from "./Carousel";
import { GoogleG, Star } from "./Icons";

// Placeholder reviews are a layout preview for local development only (npm run dev).
// They are never included in the production build, so nothing invented is published.
const isPreview = process.env.NODE_ENV !== "production";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={17} filled={n <= rating} />)}
    </span>
  );
}

/**
 * Google reviews carousel. Shows genuine reviews from src/data/testimonials.ts.
 * The section is hidden on the live site until at least one genuine review is added.
 */
export default function GoogleReviews() {
  const genuine = reviews.filter((r) => !r.placeholder);
  const shown = genuine.length ? genuine : isPreview ? reviews : [];
  if (!shown.length) return null;

  const average = genuine.length ? genuine.reduce((a, r) => a + r.rating, 0) / genuine.length : null;
  const reviewHref = site.google.writeReviewUrl || `mailto:${site.email}?subject=${encodeURIComponent("Feedback for Sherwood Floors")}`;

  return (
    <section className="section section--cream reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews__head" data-reveal>
          <div>
            <p className="reviews__brand">
              <GoogleG size={26} />
              <span>Google Reviews</span>
            </p>
            <h2 id="reviews-title" className="display-2">What our customers <em>say</em>.</h2>
            {average !== null && (
              <p className="reviews__summary">
                <strong>{average.toFixed(1)}</strong>
                <Stars rating={Math.round(average)} />
                <span>from {genuine.length} review{genuine.length === 1 ? "" : "s"}</span>
              </p>
            )}
          </div>
          <div className="reviews__actions">
            {site.google.reviewsUrl && (
              <Button href={site.google.reviewsUrl} variant="outline" icon={<GoogleG size={18} />}>Read All Reviews</Button>
            )}
            <Button href={reviewHref} variant="primary" icon={<Star size={16} />}>
              {site.google.writeReviewUrl ? "Leave a Review" : "Share Your Feedback"}
            </Button>
          </div>
        </div>

        <div data-reveal>
          <Carousel label="Customer reviews" variant="reviews" interval={6000}>
            {shown.map((r, i) => (
              <article key={i} className="review-card">
                <div className="review-card__top">
                  <span className="review-card__avatar" aria-hidden>{r.name.charAt(0)}</span>
                  <span className="review-card__who">
                    <span className="review-card__name">{r.name}</span>
                    <span className="review-card__date">{r.date}</span>
                  </span>
                  {r.source === "google" && <GoogleG size={20} className="review-card__g" />}
                </div>
                <div className="review-card__meta">
                  <Stars rating={r.rating} />
                  {r.placeholder && <span className="review-card__flag">Dev preview only</span>}
                </div>
                <p className="review-card__text">{r.text}</p>
                {r.project && <p className="review-card__project">{r.project}</p>}
              </article>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
