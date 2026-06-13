"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { CLINIC, TESTIMONIALS } from "@/lib/constants";
import FadeIn from "./FadeIn";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index: number) => {
    setActiveIndex((index + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="opinie" className="section-padding bg-warm-white">
      <div className="container-narrow">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-rose-dark">
              Opinie klientek
            </p>
            <h2 className="heading-serif text-3xl font-medium tracking-tight text-charcoal sm:text-4xl">
              Zaufane przez setki klientek
            </h2>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-powder/60 px-4 py-2 text-sm text-charcoal-light">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-rose text-rose"
                  />
                ))}
              </div>
              <span>
                <strong className="font-semibold text-charcoal">
                  {CLINIC.rating}/5
                </strong>{" "}
                na podstawie {CLINIC.reviewCount}+ opinii na Booksy
              </span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={150} className="relative mx-auto mt-14 max-w-3xl">
          <div className="overflow-hidden rounded-3xl border border-nude bg-cream/40 p-8 sm:p-12">
            <Quote
              className="mb-6 text-rose/50"
              size={40}
              strokeWidth={1}
            />

            <div className="relative min-h-[180px]">
              {TESTIMONIALS.map((review, index) => (
                <div
                  key={review.name}
                  className="transition-all duration-500"
                  style={{
                    opacity: index === activeIndex ? 1 : 0,
                    transform:
                      index === activeIndex
                        ? "translateX(0)"
                        : "translateX(12px)",
                    position: index === activeIndex ? "relative" : "absolute",
                    inset: index === activeIndex ? undefined : 0,
                    pointerEvents: index === activeIndex ? "auto" : "none",
                  }}
                >
                  <p className="text-lg leading-relaxed text-charcoal-light sm:text-xl">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-powder heading-serif text-sm font-medium text-rose-dark">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-charcoal">{review.name}</p>
                      <div className="flex gap-0.5">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className="fill-rose text-rose"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goTo(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "w-8 bg-charcoal"
                        : "w-2 bg-nude-dark hover:bg-rose"
                    }`}
                    aria-label={`Przejdź do opinii ${index + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  className="rounded-full border border-nude p-2 text-charcoal transition-colors hover:bg-powder"
                  aria-label="Poprzednia opinia"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  className="rounded-full border border-nude p-2 text-charcoal transition-colors hover:bg-powder"
                  aria-label="Następna opinia"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-8 hidden gap-6 md:grid md:grid-cols-3">
          {TESTIMONIALS.map((review, index) => (
            <FadeIn key={review.name} delay={index * 100}>
              <article className="card-hover rounded-2xl border border-nude/80 bg-warm-white p-6">
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-rose text-rose"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-charcoal-muted">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-4 text-sm font-medium text-charcoal">
                  {review.name}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
