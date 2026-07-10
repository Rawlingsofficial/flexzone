import { Star } from "lucide-react";
import type { Testimonial } from "@/lib/data/testimonials";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          What Buyers Say
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure
              key={t.author_name}
              className="flex flex-col rounded-lg border border-smoke bg-smoke/40 p-6"
            >
              {t.rating != null && (
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < t.rating! ? "fill-brand text-brand" : "text-charcoal/20"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              )}
              <blockquote className="mt-3 flex-1 font-body text-sm text-charcoal">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-heading text-sm font-bold uppercase tracking-wide text-ink">
                {t.author_name}
                {t.author_company && (
                  <span className="block font-body text-xs font-normal normal-case text-charcoal/70">
                    {t.author_company}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
