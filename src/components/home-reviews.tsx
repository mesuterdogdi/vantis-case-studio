import { useState } from "react";
import { Pause, Play, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    rating: 5,
    title: "A little thicker, but worth it",
    text: "a bit thicker than my old case, which took a day to get used to. feels secure in my hand though. the removable camera guard is a nice touch.",
  },
  {
    product: "Ghost",
    rating: 5,
    title: "Exactly what I was looking for",
    text: "I prefer understated cases, and the Ghost fits that perfectly. It doesn't distract from the phone and feels comfortable to hold. Very happy with the look.",
  },
  {
    product: "Titan",
    rating: 5,
    title: "OK this one's staying",
    text: "I'm picky about buttons lol. These actually feel good!! Love the grip on the sides. Definitely keeping this one on my phone.",
  },
  {
    product: "Ghost",
    rating: 5,
    title: "No complaints",
    text: "Clean look. Good fit. Not too thick. That's really all I wanted in a case.",
  },
  {
    product: "Titan",
    rating: 5,
    title: "The details make it",
    text: "The textured sides are my favorite part. I was a little unsure about the camera guard at first, but being able to take it off is useful. Nicely thought out.",
  },
  {
    product: "Ghost",
    rating: 5,
    title: "low key love it",
    text: "not usually a case person but this doesn't feel like too much. black goes with everything. nothing flashy, just looks good tbh",
  },
  {
    product: "Titan",
    rating: 5,
    title: "Solid everyday choice",
    text: "Wanted a case with a bit more grip than my last one. This feels reassuring without looking over the top. The finish is better than I expected.",
  },
] as const;

export function HomeReviews() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="home-reviews-title" className="mt-24">
      <div className="mx-auto max-w-[96rem] px-6 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-5 border-t border-border pt-12">
        <h2 id="home-reviews-title" className="text-4xl text-foreground md:text-5xl">
          Case <span className="text-primary">reviews</span>
        </h2>
        <div className="flex items-center gap-4">
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Sample reviews — fictional examples, not customer feedback.
          </p>
          <Button variant="outline" size="icon" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play reviews" : "Pause reviews"} aria-pressed={paused} title={paused ? "Play reviews" : "Pause reviews"} className="review-motion-control shrink-0">
            {paused ? <Play /> : <Pause />}
          </Button>
        </div>
      </div>
      </div>
      <div className="review-scroll mt-8 overflow-hidden py-2" data-paused={paused}>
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
            <p className="mt-7 border-t border-border pt-4 font-display text-xs uppercase text-primary">
              Sample review · Vantis {review.product}
            </p>
          </article>
        ))}
      </div>
      ))}
      </div>
      </div>
    </section>
  );
}