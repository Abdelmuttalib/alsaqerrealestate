export const languages = {
  ar: "العربية",
  en: "English",
};

export const defaultLang = "ar";

export function getLangFromUrl(url: URL): Locale {
  const [, lang] = url.pathname.split("/");

  if (lang in languages) {
    return lang as keyof typeof languages;
  }

  return defaultLang;
}

export function getDirection(lang: string) {
  return lang === "ar" ? "rtl" : "ltr";
}

export type Locale = "ar" | "en";
