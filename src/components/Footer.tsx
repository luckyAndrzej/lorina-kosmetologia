import { ArrowRight, MapPin } from "lucide-react";
import { BOOKSY_URL, CLINIC, INSTAGRAM_URL } from "@/lib/constants";
import FadeIn from "./FadeIn";
import InstagramIcon from "./InstagramIcon";

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-charcoal text-warm-white">
      <div className="section-padding pb-10">
        <div className="container-narrow">
          <FadeIn>
            <div className="rounded-3xl border border-charcoal-light/30 bg-charcoal-light/20 p-8 text-center sm:p-12">
              <h2 className="heading-serif text-2xl font-medium sm:text-3xl">
                Masz pytania? Umów się na darmową konsultację.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-nude sm:text-base">
                Chętnie odpowiem na wszystkie pytania i pomogę dobrać zabieg
                idealny dla Twojej skóry.
              </p>
              <a
                href={BOOKSY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-warm-white px-8 py-4 text-sm font-medium text-charcoal transition-all hover:bg-powder sm:text-base"
              >
                Zarezerwuj wizytę
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </FadeIn>

          <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <FadeIn delay={100}>
              <div>
                <h3 className="heading-serif text-xl font-medium">
                  {CLINIC.name}
                </h3>
                <p className="mt-2 text-sm text-nude">
                  Kosmetologia Estetyczna
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div>
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-nude-dark">
                  Kontakt
                </h4>
                <address className="not-italic">
                  <div className="flex items-start gap-3 text-sm leading-relaxed text-nude">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-rose"
                    />
                    <span>
                      {CLINIC.address}
                      <br />
                      {CLINIC.city}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-nude">
                    NIP: {CLINIC.nip}
                  </p>
                </address>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div>
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-nude-dark">
                  Social media
                </h4>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-nude transition-colors hover:text-warm-white"
                >
                  <InstagramIcon size={20} />
                  @lorinadaszczyk_kosmetologia
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="mt-16 border-t border-charcoal-light/40 pt-8 text-center text-xs text-charcoal-muted">
            <p>
              &copy; {new Date().getFullYear()} {CLINIC.fullName}. Wszelkie
              prawa zastrzeżone.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
