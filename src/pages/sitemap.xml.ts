import type { APIRoute } from "astro"
import { DATA, LANGS, PATHS, SEO, UI, absolute } from "@/i18n"
import { ogImage } from "@/seo"

export const GET: APIRoute = () => {
  const alternates = [
    ...LANGS.map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${UI[l].htmlLang}" href="${absolute(PATHS[l])}"/>`
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(PATHS.en)}"/>`,
  ].join("\n")

  const urls = LANGS.map(
    (l) => `  <url>
    <loc>${absolute(PATHS[l])}</loc>
    <lastmod>${DATA[l].meta.lastModified}</lastmod>
${alternates}
    <image:image>
      <image:loc>${ogImage(l)}</image:loc>
      <image:title>${SEO[l].ogAlt}</image:title>
    </image:image>
  </url>`
  ).join("\n")

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  )
}
