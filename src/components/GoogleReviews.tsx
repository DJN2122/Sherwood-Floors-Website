import { reviews } from "@/data/testimonials";
import { site } from "@/data/site";
import Button from "./Button";
import { GoogleG, Star } from "./Icons";

function Stars({ rating, real }: { rating: number; real: boolean }) {
  return (
    <span className={["stars", real && "stars--real"].filter(Boolean).join(" ")} role="img" aria-label={real ? `${rating} out of 5 stars` : "Star rating placeholder"}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={17} filled={n <= rating} />)}
    </span>
  );
}

/**
 * Google-style reviews section. Shows placeholder cards until genuine reviews are added in
 * src/data/testimonials.ts. No rating summary is displayed until real reviews exist.
 */
export default function GoogleReviews() {
  const real = reviews.filter((r) => !r.placeholder);
  const average = real.length ? real.reduce((a, r) => a + r.rating, 0) / real.length : null;
  const reviewHref =
    site.google.writeReviewUrl ||
    `mailto:${site.email}?subject=${encodeURIComponent("Feedback for Sherwood Floors")}`;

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
            {average !== null ? (
              <p className="reviews__summary">
                <strong>{average.toFixed(1)}</strong>
                <Stars rating={Math.round(average)} real />
                <span>based on {real.length} review{real.length === 1 ? "" : "s"} shown here</span>
              </p>
            ) : (
              <p className="reviews__summary reviews__summary--pending">
                Sample reviews shown for layout. Genuine reviews from our Google Business Profile are coming soon.
              </p>
            )}
          </div>
          <div className="reviews__actions">
            {site.google.reviewsUrl && (
              <Button href={site.google.reviewsUrl} variant="outline" icon={<GoogleG size={18} />}>See our Google reviews</Button>
            )}
            <Button href={reviewHref} variant="primary" icon={<Star size={16} />}>
              {site.google.writeReviewUrl ? "Leave us a Google review" : "Send us your feedback"}
            </Button>
          </div>
        </div>

        <ul className="review-grid">
          {reviews.map((r, i) => {
            const isReal = !r.placeholder;
            return (
              <li key={i} className={["review-card", r.placeholder && "review-card--placeholder"].filter(Boolean).join(" ")} data-reveal data-reveal-delay={i % 3}>
                <div className="review-card__top">
                  <span className="review-card__avatar" aria-hidden>{isReal ? r.name.charAt(0) : "S"}</span>
                  <span className="review-card__who">
                    <span className="review-card__name">{r.name}</span>
                    <span className="review-card__date">{r.date}</span>
                  </span>
                  {isReal && r.source === "google" && <GoogleG size={20} className="review-card__g" />}
                </div>
                <div className="review-card__meta">
                  <Stars rating={r.rating} real={isReal} />
                  {r.placeholder && <span className="review-card__flag">Sample</span>}
                </div>
                
                <p className="review-card__text">{r.text}</p>
                {r.project && <p className="review-card__project">{r.project}</p>}
              </li>
            );
          })}
        </ul>

        <div className="reviews__cta" data-reveal>
          <p>
            <strong>Had your floor fitted by Sherwood Floors?</strong> We’d love to hear how it went — your feedback helps
            other homeowners choose with confidence.
          </p>
          <Button href={reviewHref} variant="outline" arrow>
            {site.google.writeReviewUrl ? "Write a review" : "Share your feedback"}
          </Button>
        </div>
      </div>
    </section>
  );
}
