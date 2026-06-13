import {
  ArrowUpRight,
  Droplets,
  Heart,
  Sparkles,
  Syringe,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BOOKSY_URL, SERVICES } from "@/lib/constants";
import FadeIn from "./FadeIn";

const ICON_MAP: Record<(typeof SERVICES)[number]["icon"], LucideIcon> = {
  syringe: Syringe,
  zap: Zap,
  sparkles: Sparkles,
  droplets: Droplets,
  heart: Heart,
};

export default function Services() {
  return (
    <section id="uslugi" className="section-padding">
      <div className="container-narrow">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-rose-dark">
              Nasze zabiegi
            </p>
            <h2 className="heading-serif text-3xl font-medium tracking-tight text-charcoal sm:text-4xl">
              Zabiegi dopasowane do Twoich potrzeb
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Oferuję kompleksową pielęgnację skóry — od głębokiej
              rewitalizacji po specjalistyczne terapie problematycznej cery.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const isWide = index === 4;

            return (
              <FadeIn
                key={service.title}
                delay={index * 80}
                className={isWide ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <article className="card-hover group flex h-full flex-col rounded-2xl border border-nude/80 bg-warm-white p-6 shadow-sm">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-powder/70 text-rose-dark transition-colors group-hover:bg-powder">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <h3 className="heading-serif text-xl font-medium leading-snug text-charcoal">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-nude/60 pt-4">
                    <span className="text-sm font-medium text-charcoal-light">
                      {service.price}
                    </span>
                    <a
                      href={BOOKSY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-rose-dark transition-colors hover:text-charcoal"
                    >
                      Sprawdź
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
