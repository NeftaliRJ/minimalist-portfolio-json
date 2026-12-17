import {
  ALTERNATE_NAMES,
  DATA,
  DATE_CREATED,
  LANGS,
  PATHS,
  SEO,
  SITE,
  UI,
  absolute,
  formatDate,
  formatRange,
  type Lang,
} from "@/i18n"

const PERSON_ID = `${SITE}/#person`
const WEBSITE_ID = `${SITE}/#website`

export const ogImage = (lang: Lang) => absolute(`/og/${lang}.png`)

/**
 * schema.org graph for Google (ProfilePage rich result + Knowledge Graph
 * entity reconciliation) and for LLM crawlers that parse JSON-LD.
 */
export function buildJsonLd(lang: Lang) {
  const { basics, work, education, skills, languages, meta } = DATA[lang]
  const url = absolute(PATHS[lang])
  const current = work.filter((w) => w.endDate == null)
  const [givenName, ...rest] = basics.name.split(" ")
  const country = basics.location.country ?? basics.location.countryCode

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: basics.name,
    alternateName: ALTERNATE_NAMES,
    givenName,
    familyName: rest.join(" "),
    jobTitle: basics.label,
    description: basics.summary,
    url: SITE,
    mainEntityOfPage: url,
    image: {
      "@type": "ImageObject",
      "@id": `${SITE}/#photo`,
      url: absolute(basics.image),
      caption: basics.name,
    },
    email: `mailto:${basics.email}`,
    ...(basics.phone && { telephone: basics.phone.replace(/\s/g, "") }),
    address: {
      "@type": "PostalAddress",
      addressLocality: basics.location.city,
      addressRegion: basics.location.region,
      addressCountry: basics.location.countryCode,
    },
    homeLocation: {
      "@type": "Place",
      name: `${basics.location.city}, ${basics.location.region}, ${country}`,
    },
    nationality: { "@type": "Country", name: "Mexico" },
    knowsLanguage: languages.map((l) => ({
      "@type": "Language",
      name: l.language,
    })),
    knowsAbout: [...new Set(skills.flatMap((s) => s.keywords))],
    hasOccupation: {
      "@type": "Occupation",
      name: basics.label,
      occupationLocation: {
        "@type": "City",
        name: `${basics.location.city}, ${basics.location.region}`,
      },
      skills: skills.map((s) => `${s.name}: ${s.keywords.join(", ")}`).join("; "),
      description: basics.headline ?? basics.label,
    },
    worksFor: current.map((w) => ({
      "@type": "Organization",
      name: w.name,
      ...(w.url && { url: w.url }),
    })),
    alumniOf: education.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.institution,
      url: e.url,
      address: e.location,
    })),
    hasCredential: education.map((e) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: e.area,
      recognizedBy: { "@type": "CollegeOrUniversity", name: e.institution },
      dateCreated: e.endDate,
    })),
    sameAs: basics.profiles.map((p) => p.url),
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE,
        name: `${basics.name} – ${UI[lang].title}`,
        inLanguage: LANGS.map((l) => UI[l].htmlLang),
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: SEO[lang].title,
        description: SEO[lang].description,
        inLanguage: UI[lang].htmlLang,
        isPartOf: { "@id": WEBSITE_ID },
        dateCreated: DATE_CREATED,
        dateModified: meta.lastModified,
        primaryImageOfPage: { "@id": `${SITE}/#photo` },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
      },
      person,
    ],
  }
}

/** Plain-Markdown resume: what LLM crawlers and AI answer engines read best. */
export function buildMarkdown(lang: Lang) {
  const t = UI[lang]
  const { basics, work, leadership, education, projects, skills, languages, meta } =
    DATA[lang]
  const loc = basics.location
  const lines: string[] = []
  const entry = (w: (typeof work)[number]) => {
    lines.push(
      `### ${w.position} — ${w.name}${w.location ? ` (${w.location})` : ""}`,
      `*${formatRange(w.startDate, w.endDate, lang)}*`,
      "",
      ...w.highlights.map((h) => `- ${h}`),
      ""
    )
  }

  lines.push(
    `# ${basics.name}`,
    "",
    `> ${basics.headline ?? basics.label}`,
    "",
    `- ${loc.city}, ${loc.region}, ${loc.country ?? loc.countryCode}`,
    `- ${basics.email}`,
    ...(basics.phone ? [`- ${basics.phone}`] : []),
    `- ${absolute(PATHS[lang])}`,
    ...basics.profiles.map((p) => `- ${p.network}: ${p.url}`),
    "",
    `## ${t.summary}`,
    "",
    basics.summary,
    "",
    `## ${t.experience}`,
    ""
  )
  work.forEach(entry)

  if (leadership.length) {
    lines.push(`## ${t.leadership}`, "")
    leadership.forEach(entry)
  }

  lines.push(`## ${t.education}`, "")
  for (const e of education) {
    lines.push(
      `### ${e.area} — ${e.institution}`,
      `*${formatRange(e.startDate, e.endDate, lang)}*${e.location ? ` · ${e.location}` : ""}`,
      ""
    )
  }

  lines.push(`## ${t.skills}`, "")
  for (const s of skills) lines.push(`- **${s.name}:** ${s.keywords.join(", ")}`)
  lines.push(
    `- **${t.languages}:** ${languages.map((l) => `${l.language} (${l.fluency})`).join(", ")}`,
    ""
  )

  const featured = projects.filter((p) => p.featured)
  if (featured.length) {
    lines.push(`## ${t.projects}`, "")
    for (const p of featured) {
      const tags = p.highlights.length ? ` (${p.highlights.join(", ")})` : ""
      lines.push(`- **[${p.name}](${p.url})**${tags} — ${p.description}`)
    }
    lines.push("")
  }

  lines.push(`---`, `${t.updated}: ${formatDate(meta.lastModified, lang, "long")}`, "")
  return lines.join("\n")
}
