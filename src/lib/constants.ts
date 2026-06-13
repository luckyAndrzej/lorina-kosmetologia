export const BOOKSY_URL =
  "https://booksy.com/pl-pl/323709_lorina-daszczyk-kosmetologia-estetyczna_salon-kosmetyczny_13750_wroclaw";

export const INSTAGRAM_URL = "https://instagram.com/lorinadaszczyk_kosmetologia/";

export const CLINIC = {
  name: "Lorina Daszczyk",
  fullName: "Lorina Daszczyk Kosmetologia Estetyczna",
  address: "al. Jana Kasprowicza 102, lok.4 wejście B",
  city: "51-145 Wrocław, Psie Pole",
  nip: "8952295188",
  rating: 5.0,
  reviewCount: 60,
} as const;

export const NAV_LINKS = [
  { href: "#o-mnie", label: "O mnie" },
  { href: "#uslugi", label: "Usługi" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const SERVICES = [
  {
    icon: "syringe" as const,
    title: "Mezoterapia igłowa i mikroigłowa",
    description:
      "Głębokie nawilżenie i rewitalizacja skóry. Zabieg wzmacnia barierę hydrolipidową i przywraca skórze blask.",
    price: "od 299 zł",
  },
  {
    icon: "zap" as const,
    title: "Radiofrekwencja (RF) Mikroigłowa",
    description:
      "Redukcja zmarszczek, blizn i ujędrnianie poprzez tworzenie nowego kolagenu. Efekt liftingu bez skalpela.",
    price: "od 549 zł",
  },
  {
    icon: "sparkles" as const,
    title: "Zabieg SKIN GLOW",
    description:
      "Peeling tlenowo-wodny dla promiennej cery. Delikatny zabieg, idealny także dla kobiet w ciąży.",
    price: "od 449 zł",
  },
  {
    icon: "droplets" as const,
    title: "Stymulatory Tkankowe & Kwas Hialuronowy",
    description:
      "Aquashine PTx z peptydami i inne preparaty premium dla odbudowy twarzy i długotrwałej rewitalizacji.",
    price: "Sprawdź",
  },
  {
    icon: "heart" as const,
    title: "Terapie na trądzik",
    description:
      "Specjalistyczne leczenie trądziku oraz dobór pielęgnacji domowej dopasowanej do Twojej skóry.",
    price: "Sprawdź",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Anna K.",
    text: "Profesjonalne podejście i piękne efekty po zabiegu mezoterapii. Skóra jest nawilżona, a gabinet ma niezwykłą atmosferę. Polecam z całego serca!",
    rating: 5,
  },
  {
    name: "Magdalena W.",
    text: "Radiofrekwencja mikroigłowa zrobiła u mnie prawdziwą różnicę — blizny po trądziku są wyraźnie mniej widoczne. Lorina tłumaczy każdy etap zabiegu.",
    rating: 5,
  },
  {
    name: "Katarzyna M.",
    text: "Skin Glow to mój ulubiony zabieg przed ważnymi wydarzeniami. Cera wygląda promiennie, a cała wizyta przebiega w spokojnej, luksusowej atmosferze.",
    rating: 5,
  },
] as const;
