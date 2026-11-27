import type { MetadataRoute } from "next";

import { getPsychologists } from "@/src/5-entities/psychologist";
import { routing } from "@/src/i18n/routing";
import { SITE_URL } from "@/src/6-shared/config";

const STATIC_PATHS = ["", "/psiholozi", "/zatrazi-seansu", "/grupe", "/volontiraj"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...getPsychologists().map((item) => `/psiholozi/${item.slug}`)];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({ url: `${SITE_URL}/${locale}${path}/`, lastModified: new Date() })),
  );
}
