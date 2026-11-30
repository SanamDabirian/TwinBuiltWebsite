/**
 * Bilingual (English / French) helpers.
 *
 * English is the default language and lives at the site root ("/about/").
 * French lives under "/fr/" ("/fr/about/"). Page slugs are shared between
 * languages, so switching language only adds or removes the "/fr" prefix.
 */

export const languages = {
  en: { label: "English", short: "EN", hreflang: "en-CA", dateLocale: "en-CA" },
  fr: { label: "Français", short: "FR", hreflang: "fr-CA", dateLocale: "fr-CA" },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";
export const langs = Object.keys(languages) as Lang[];

/** Detect the language of the current page from its URL. */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return first === "fr" ? "fr" : "en";
}

/** Strip any language prefix: "/fr/about/" -> "/about/". */
export function stripLang(pathname: string): string {
  const stripped = pathname.replace(/^\/fr(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

/** Build a site path for a language: localePath("/about/", "fr") -> "/fr/about/". */
export function localePath(path: string, lang: Lang): string {
  const base = stripLang(path);
  if (lang === defaultLang) return base;
  return `/${lang}${base}`;
}

/** Format a publication date for the given language. */
export function formatDate(date: Date, lang: Lang, month: "short" | "long" = "long"): string {
  return date.toLocaleDateString(languages[lang].dateLocale, {
    year: "numeric",
    month,
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Content collection entries are stored as "<lang>/<slug>.md".
 * Split an entry id into its language and slug.
 */
export function splitEntryId(id: string): { lang: Lang; slug: string } {
  const [lang, ...rest] = id.split("/");
  return { lang: lang === "fr" ? "fr" : "en", slug: rest.join("/") };
}

/** Strings shared across the layout and components. */
export const ui = {
  en: {
    tagline: "Building the Digital Future of Sustainable Cities",
    shortTagline: "Sustainable Building Intelligence",
    description:
      "TwinBuilt Studio helps municipalities and organizations pursue net-zero goals through urban building energy modeling, digital twins, retrofit analysis, and data-driven decarbonization strategy.",
    nav: {
      home: "Home",
      about: "About",
      portfolio: "Portfolio",
      blog: "Blog",
      book: "Book Online",
      contact: "Contact",
    },
    privacy: "Privacy Policy",
    rights: "All rights reserved.",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    homeLabel: "home",
    primaryNav: "Primary",
    footerNav: "Footer",
    mobileNav: "Mobile navigation",
    switchLabel: "Lire ce site en français",
    minRead: "min read",
    contactCta: "Contact TwinBuilt Studio",
    requestConsultation: "Request this consultation",
  },
  fr: {
    tagline: "Bâtir l'avenir numérique des villes durables",
    shortTagline: "Intelligence du bâtiment durable",
    description:
      "TwinBuilt Studio aide les municipalités et les organisations à atteindre leurs objectifs de carboneutralité grâce à la modélisation énergétique des bâtiments urbains, aux jumeaux numériques, à l'analyse des rénovations et à des stratégies de décarbonation fondées sur les données.",
    nav: {
      home: "Accueil",
      about: "À propos",
      portfolio: "Portfolio",
      blog: "Blogue",
      book: "Réserver",
      contact: "Contact",
    },
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    homeLabel: "accueil",
    primaryNav: "Navigation principale",
    footerNav: "Pied de page",
    mobileNav: "Navigation mobile",
    switchLabel: "Read this site in English",
    minRead: "min de lecture",
    contactCta: "Contacter TwinBuilt Studio",
    requestConsultation: "Demander cette consultation",
  },
} as const;

export function useTranslations(lang: Lang) {
  return ui[lang];
}

/** Primary navigation, localized. */
export function getNavLinks(lang: Lang) {
  const t = ui[lang].nav;
  return [
    { href: localePath("/", lang), label: t.home },
    { href: localePath("/about/", lang), label: t.about },
    { href: localePath("/portfolio/", lang), label: t.portfolio },
    { href: localePath("/blog/", lang), label: t.blog },
    { href: localePath("/book-online/", lang), label: t.book },
    { href: localePath("/contact/", lang), label: t.contact },
  ];
}
