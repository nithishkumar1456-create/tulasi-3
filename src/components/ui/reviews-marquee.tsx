import React from "react";
import {
  InfiniteMovingCards,
  type InfiniteMovingCardItem,
} from "@/components/ui/infinite-moving-cards";

interface ReviewCardItem extends InfiniteMovingCardItem {
  id: string;
  initials: string;
  author: string;
  quote: string;
  placeholderTag: string;
  meta: string;
}

const BASE_REVIEWS: Omit<ReviewCardItem, "id">[] = [
  {
    initials: "R.S.",
    author: "R.S.",
    quote:
      "“[Placeholder: replace with verified review from a clinic or online consultation patient describing how calm and heard they felt.]”",
    placeholderTag: "[Placeholder: replace with verified review]",
    meta: "Verified Google review · [MONTH YEAR]",
    rating: 5,
  },
  {
    initials: "M.K.",
    author: "M.K.",
    quote:
      "“[Placeholder: replace with verified review from a family member who booked a consultation for a parent, child, or spouse.]”",
    placeholderTag: "[Placeholder: replace with verified review]",
    meta: "Verified Google review · [MONTH YEAR]",
    rating: 5,
  },
  {
    initials: "A.P.",
    author: "A.P.",
    quote:
      "“[Placeholder: replace with verified review highlighting confidentiality, clear explanations, and comfortable follow-up care.]”",
    placeholderTag: "[Placeholder: replace with verified review]",
    meta: "Verified Google review · [MONTH YEAR]",
    rating: 5,
  },
];

// Repeat once per set so the single-set track width comfortably exceeds wide desktop viewports for a seamless loop.
const REVIEW_MARQUEE_ITEMS: ReviewCardItem[] = [
  ...BASE_REVIEWS.map((r, i) => ({ ...r, id: `review-a-${i}` })),
  ...BASE_REVIEWS.map((r, i) => ({ ...r, id: `review-b-${i}` })),
];

export function ReviewsMarquee() {
  return (
    <InfiniteMovingCards
      items={REVIEW_MARQUEE_ITEMS}
      direction="left"
      speed="slow"
      pauseOnHover={true}
      gap={22}
      loop={true}
      showGradientMask={true}
      className="go-reviews__rail"
      renderItem={(item) => (
        <article className="go-quote go-quote--moving">
          <div className="go-quote__top">
            <div className="go-quote__stars" aria-hidden="true">
              ★★★★★
            </div>
            <blockquote>{item.quote}</blockquote>
            <span className="testimonial__placeholder-tag">
              {item.placeholderTag}
            </span>
          </div>

          <footer className="go-quote__footer">
            <span className="go-quote__initials" aria-hidden="true">
              {item.initials}
            </span>
            <div>
              <div className="go-quote__author">{item.author}</div>
              <div className="go-quote__meta">{item.meta}</div>
            </div>
          </footer>
        </article>
      )}
    />
  );
}

export default ReviewsMarquee;
