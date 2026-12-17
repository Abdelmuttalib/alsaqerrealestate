import { getEntry, getCollection } from "astro:content";
import { defaultLang, getLangFromUrl } from "./i18n";

/**

Read one block of copy from site.json by its id
and return the selected language. */
export async function site<T = any>(id: string, url?: URL): Promise<T> {
  const entry = await getEntry("site", id);
  if (!entry) {
    throw new Error(`site.json has no entry with id "${id}"`);
  }

  const lang = url ? getLangFromUrl(url) : defaultLang;

  console.log("PRINT", lang, entry);

  const data = entry.data as Record<string, any>;

  return (data[lang] ?? data[defaultLang]) as T;
}

/**

Get all site content in the selected language. */
export async function getSiteContent(url: URL) {
  const lang = getLangFromUrl(url);
  const collection = await getCollection("site");

  return Object.fromEntries(
    collection.map((entry) => {
      const data = entry.data as Record<string, any>;
      return [data.id, data[lang] ?? data[defaultLang]];
    }),
  );
}

/**

"Apr 28, 2026", the medium date style the design uses. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

// import { getEntry } from "astro:content";

// import { getCollection } from "astro:content";
// import { defaultLang, getLangFromUrl } from "./i18n";

// /** Read one block of copy from src/content/site.json by its id. */
// export async function site<T = any>(id: string): Promise<T> {
//   const entry = await getEntry("site", id);
//   if (!entry) throw new Error(`site.json has no entry with id "${id}"`);
//   return entry.data as T;
// }

// /** "Apr 28, 2026", the medium date style the design uses. */
// export const formatDate = (d: Date) =>
//   d.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//     timeZone: "UTC",
//   });

// export async function getSiteContent(url: URL) {
//   const lang = getLangFromUrl(url);
//   const collection = await getCollection("site");

//   return Object.fromEntries(
//     collection.map((entry) => [
//       entry.data.id,
//       entry.data[lang] ?? entry.data[defaultLang],
//     ]),
//   );
// }
