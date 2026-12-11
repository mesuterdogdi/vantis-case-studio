import { Quote, Star } from "lucide-react";

const sampleReviews = [
  {
    product: "Titan",
    rating: 5,
    title: "Feels solid without being a brick",
    text: "honestly thought it would be way bulkier. the sides have a nice grip and the buttons still feel clicky. black looks really clean too.",
  },
  {
    product: "Ghost",
    rating: 5,
    title: "Simple, in a good way",
    text: "wanted something that didn't make my phone feel huge. this is pretty much it. easy to get in and out of my pocket and i like the plain look.",
  },
  {
    product: "Titan",
    rating: 4,
    title: "A little thicker, but worth it",
    text: "a bit thicker than my old case, which took a day to get used to. feels secure in my hand though. the removable camera guard is a nice touch.",
  },
] as const;

export function HomeReviews() {
  return (
    <section aria-labelledby="home-reviews-title" className="mx-auto mt-24 max-w-[96rem] px-6 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-5 border-t border-border pt-12">
        <h2 id="home-reviews-title" className="text-4xl text-foreground md:text-5xl">
          Case <span className="text-primary">reviews</span>
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Sample reviews — fictional examples, not customer feedback.
        </p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {sampleReviews.map((review) => (
          <article key={review.title} className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-6 lg:p-8">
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
            <p className="mt-7 border-t border-border pt-4 font-display text-xs uppercase text-primary">
              Sample review · Vantis {review.product}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}