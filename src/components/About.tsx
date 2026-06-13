import { Award, Shield, Sparkles } from "lucide-react";
import FadeIn from "./FadeIn";

const HIGHLIGHTS = [
  {
    icon: Shield,
    title: "Bezpieczeństwo",
    text: "Nowoczesne, sprawdzone metody i sterylne warunki pracy.",
  },
  {
    icon: Sparkles,
    title: "Indywidualne podejście",
    text: "Każdy plan zabiegów dopasowany do potrzeb Twojej skóry.",
  },
  {
    icon: Award,
    title: "Preparaty premium",
    text: "Wysokiej jakości kosmetyki i stymulatory renomowanych marek.",
  },
];

export default function About() {
  return (
    <section id="o-mnie" className="section-padding bg-warm-white">
      <div className="container-narrow">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-powder/50" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-nude bg-gradient-to-br from-nude via-powder to-cream">
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-rose/40 bg-warm-white/80">
                    <span className="heading-serif text-3xl text-rose">LD</span>
                  </div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-charcoal-muted">
                    Zdjęcie specjalistki
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-rose-dark">
                O mnie
              </p>
              <h2 className="heading-serif text-3xl font-medium tracking-tight text-charcoal sm:text-4xl">
                Twoja skóra w rękach eksperta
              </h2>
            </FadeIn>

            <FadeIn delay={100}>
              <p className="mt-6 text-base leading-relaxed text-charcoal-muted sm:text-lg">
                Lorina Daszczyk Kosmetologia Estetyczna to miejsce, w którym
                nowoczesna estetyka spotyka się z troską o naturalne piękno.
                Specjalizuję się w bezpiecznych, skutecznych zabiegach
                rewitalizujących — od mezoterapii po terapie antytrądzikowe.
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                Każda wizyta zaczyna się od dokładnej analizy skóry i
                indywidualnego planu pielęgnacji. Pracuję wyłącznie na
                wysokiej jakości preparatach, aby zapewnić widoczne, a
                jednocześnie naturalne efekty.
              </p>
            </FadeIn>

            <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {HIGHLIGHTS.map((item, index) => (
                <FadeIn key={item.title} delay={300 + index * 80}>
                  <div className="card-hover rounded-2xl border border-nude/80 bg-cream/50 p-5">
                    <item.icon
                      className="mb-3 text-rose-dark"
                      size={22}
                      strokeWidth={1.5}
                    />
                    <h3 className="text-sm font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal-muted">
                      {item.text}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
