import { Quote, Star } from "lucide-react";

const sampleReviews = [
  {
    product: "Titan",
    rating: 5,
    reviewer: "James G.",
    title: "Good grip without excessive bulk",
    text: "The textured sides make this easier to hold than my previous case. The buttons are responsive, and the black finish looks clean. A good balance between protection and size.",
  },
  {
    product: "Ghost",
    rating: 5,
    reviewer: "Priya M.",
    title: "Slim case with a clean look",
    text: "I wanted a simple case that would not add much bulk. The Ghost has a comfortable feel and slides into my pocket easily. Very pleased with the fit.",
  },
  {
    product: "Titan",
    rating: 5,
    reviewer: "Michael R.",
    title: "A little thicker, but worth it",
    text: "This is thicker than the case I had before, but that was expected. The grip is noticeably better. I also appreciate being able to remove the camera guard when I do not need it.",
  },
  {
    product: "Ghost",
    rating: 5,
    reviewer: "Angela B.",
    title: "Exactly what I was looking for",
    text: "The design is understated and the edges feel comfortable in my hand. I prefer a case without a lot of decoration, so this was a good choice for me.",
  },
] as const;

// Repeated so the loop stays seamless on wide screens; must be an even number.
const COPIES = [0, 1, 2, 3, 4, 5];

export function HomeReviews() {
  return (
    <section aria-labelledby="home-reviews-title" className="mt-24">
      <div className="mx-auto max-w-[96rem] px-6 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-5 border-t border-border pt-12">
        <h2 id="home-reviews-title" className="max-md:w-full max-md:text-center text-[min(10vw,2.25rem)] text-foreground md:text-5xl">
          Case <span className="text-primary">reviews</span>
        </h2>
      </div>
      </div>
      <div className="review-scroll mt-8 overflow-hidden py-2" tabIndex={0} role="group" aria-label="Sample reviews">
      <div className="review-track flex w-max">
      {COPIES.map((copy) => (
      <div key={copy} aria-hidden={copy > 0 ? true : undefined} className={`review-group flex gap-5 pr-5 ${copy > 0 ? "review-duplicate" : ""}`}>
        {sampleReviews.map((review) => (
          <article key={review.title} className="flex w-[min(20rem,85vw)] md:w-96 shrink-0 flex-col rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div role="img" aria-label={`Sample rating: ${review.rating} out of 5 stars`} className="flex gap-1 text-primary">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} aria-hidden="true" className={`h-4 w-4 ${index < review.rating ? "fill-primary" : "text-muted-foreground"}`} />
                ))}
              </div>
              <Quote aria-hidden="true" className="h-6 w-6 shrink-0 text-muted-foreground" />
            </div>
            <h3 className="mt-6 text-xl leading-tight text-foreground">{review.title}</h3>
            <blockquote className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
              “{review.text}”
            </blockquote>
            <div className="mt-7 border-t border-border pt-4">
              <p className="text-sm font-semibold text-foreground">{review.reviewer}</p>
              <p className="mt-2 font-display text-xs uppercase text-primary">Sample review · Vantis {review.product}</p>
            </div>
          </article>
        ))}
      </div>
      ))}
      </div>
      </div>
    </section>
  );
}