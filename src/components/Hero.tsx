import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { BOOKSY_URL, CLINIC } from "@/lib/constants";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      <div className="hero-gradient absolute inset-0" />

      <div className="pointer-events-none absolute -left-20 top-32 h-72 w-72 rounded-full bg-powder/50 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute -right-16 bottom-32 h-80 w-80 rounded-full bg-nude/60 blur-3xl animate-float"
        style={{ animationDelay: "-3s" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-28 lg:pt-16">
        <div className="order-2 lg:order-1">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-nude bg-warm-white/80 px-4 py-2 text-sm text-charcoal-light shadow-sm">
              <Star className="fill-rose text-rose" size={16} />
              <span>
                <strong className="font-semibold text-charcoal">
                  {CLINIC.rating}/5
                </strong>{" "}
                na Booksy
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <h1 className="heading-serif text-4xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-5xl lg:text-[3.25rem]">
              Odkryj naturalne piękno swojej skóry
            </h1>
          </FadeIn>

          <FadeIn delay={200}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-muted sm:text-lg">
              Ekskluzywne zabiegi z zakresu kosmetologii estetycznej we
              Wrocławiu. Zadbaj o siebie pod okiem eksperta.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={BOOKSY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-medium text-warm-white"
              >
                Zarezerwuj termin na Booksy
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="#uslugi"
                className="btn-secondary inline-flex items-center justify-center rounded-full border border-nude-dark bg-warm-white/60 px-8 py-4 text-base font-medium text-charcoal"
              >
                Poznaj zabiegi
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={150} className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-powder/80 via-nude/40 to-rose/20 blur-sm" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-nude/80 shadow-2xl shadow-charcoal/10">
              <Image
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
                alt="Elegancki zabieg kosmetologiczny"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-4 -left-4 rounded-2xl border border-nude bg-warm-white/95 px-5 py-4 shadow-lg backdrop-blur-sm sm:-bottom-6 sm:-left-6">
              <p className="heading-serif text-2xl font-medium text-charcoal">
                {CLINIC.rating}
                <span className="text-rose">★</span>
              </p>
              <p className="text-xs text-charcoal-muted">
                Ponad {CLINIC.reviewCount}+ opinii
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
