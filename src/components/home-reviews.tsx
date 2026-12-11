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
  {
    product: "Titan",
    rating: 5,
    reviewer: "Daniel K.",
    title: "Responsive buttons and a secure fit",
    text: "The button feel was the first thing I checked. No issues there. The case fits snugly, and I like the texture along the sides. Overall, a solid choice.",
  },
  {
    product: "Ghost",
    rating: 5,
    reviewer: "Sofia L.",
    title: "Simple and well fitted",
    text: "Clean appearance, comfortable edges, and not too thick. It does exactly what I wanted from an everyday case. Five stars.",
  },
  {
    product: "Titan",
    rating: 5,
    reviewer: "Marcus T.",
    title: "Thoughtful details",
    text: "My favorite feature is the textured grip. The removable camera guard is useful as well. It feels like the small details received some attention, rather than just the appearance.",
  },
  {
    product: "Ghost",
    rating: 5,
    reviewer: "Emily C.",
    title: "Comfortable for everyday use",
    text: "I usually avoid larger cases, and this one feels just right. The black color is easy to pair with anything. Happy with how it looks and feels.",
  },
  {
    product: "Titan",
    rating: 5,
    reviewer: "Aisha W.",
    title: "Solid everyday choice",
    text: "I was looking for better grip without an overly rugged look. This strikes a nice balance. The finish feels good, and the case is comfortable to hold for longer periods.",
  },
] as const;

export function HomeReviews() {
  return (
    <section aria-labelledby="home-reviews-title" className="mt-24">
      <div className="mx-auto max-w-[96rem] px-6 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-5 border-t border-border pt-12">
        <h2 id="home-reviews-title" className="text-4xl text-foreground md:text-5xl">
          Case <span className="text-primary">reviews</span>
        </h2>
      </div>
      </div>
      <div className="review-scroll mt-8 overflow-hidden py-2" tabIndex={0} role="group" aria-label="Sample reviews">
      <div className="review-track flex w-max">
      {[0, 1].map((copy) => (
      <div key={copy} aria-hidden={copy === 1 ? true : undefined} className={`review-group flex gap-5 pr-5 ${copy === 1 ? "review-duplicate" : ""}`}>
        {sampleReviews.map((review) => (
          <article key={review.title} className="flex w-[min(20rem,85vw)] shrink-0 flex-col rounded-2xl border border-border bg-card p-6">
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
              <p className="text-sm font-semibold text-foreground">{review.reviewer} <span className="text-xs font-normal text-muted-foreground">(fictional reviewer)</span></p>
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