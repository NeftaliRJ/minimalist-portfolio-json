import type { CV } from "@/cv"
import cvEs from "../cv.json"
import cvEn from "../cv_english.json"

export type Lang = "en" | "es"
export const LANGS: Lang[] = ["en", "es"]

export const SITE = "https://resume.neftalirj.com"

/** Date the site first went live; used as ProfilePage.dateCreated. */
export const DATE_CREATED = "2024-01-30"

/** Other spellings people (and AI engines) use to look you up. */
export const ALTERNATE_NAMES = [
  "Neftalí Ramos Jiménez",
  "Neftali Ramos",
  "Neftalí Ramos",
  "Neftali RJ",
  "NeftaliRJ",
]

export const PATHS: Record<Lang, string> = {
  en: "/",
  es: "/es/",
}

export const DATA: Record<Lang, CV> = {
  en: cvEn as CV,
  es: cvEs as CV,
}

/**
 * Search-facing copy. Titles lead with the name (what people search) and
 * keep the role + core stack within ~60 chars; descriptions stay < 160.
 */
export const SEO: Record<Lang, { title: string; description: string; ogAlt: string }> = {
  en: {
    title: "Neftali Ramos Jimenez – Senior Software Engineer | Node.js, AWS",
    description:
      "Neftali Ramos Jimenez, Senior Software Engineer in Cancún, Mexico. 7+ years building backend systems for banking and fintech with Node.js, TypeScript and AWS.",
    ogAlt: "Neftali Ramos Jimenez, Senior Software Engineer – resume",
  },
  es: {
    title: "Neftali Ramos Jimenez – Ingeniero de Software Senior | Node.js, AWS",
    description:
      "Neftali Ramos Jimenez, Senior Software Engineer en Cancún, México. +7 años creando sistemas backend para banca y fintech con Node.js, TypeScript y AWS.",
    ogAlt: "Neftali Ramos Jimenez, Ingeniero de Software Senior – currículum",
  },
}

export const UI = {
  en: {
    locale: "en-US",
    htmlLang: "en",
    title: "Resume",
    summary: "Summary",
    experience: "Experience",
    leadership: "Leadership & Activities",
    projects: "Selected Projects",
    education: "Education",
    skills: "Technical Skills",
    languages: "Languages",
    certificates: "Certifications",
    awards: "Awards",
    publications: "Publications",
    present: "Present",
    gpa: "GPA",
    updated: "Last updated",
    switchLabel: "Español",
    print: "Download PDF",
  },
  es: {
    locale: "es-MX",
    htmlLang: "es",
    title: "Currículum",
    summary: "Perfil",
    experience: "Experiencia",
    leadership: "Liderazgo y actividades",
    projects: "Proyectos destacados",
    education: "Educación",
    skills: "Habilidades técnicas",
    languages: "Idiomas",
    certificates: "Certificaciones",
    awards: "Reconocimientos",
    publications: "Publicaciones",
    present: "Actual",
    gpa: "Promedio",
    updated: "Última actualización",
    switchLabel: "English",
    print: "Descargar PDF",
  },
} as const

export const absolute = (path: string) => new URL(path, SITE).href

/** "2021-09-01" → "Sep 2021". Uses UTC so dates don't shift a month back. */
export function formatDate(
  date: string | null,
  lang: Lang,
  month: "short" | "long" = "short"
): string {
  if (date == null) return UI[lang].present
  const formatted = new Intl.DateTimeFormat(UI[lang].locale, {
    month,
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date))
  return formatted.charAt(0).toUpperCase() + formatted.slice(1).replace(".", "")
}

export function formatRange(start: string, end: string | null, lang: Lang) {
  return `${formatDate(start, lang)} – ${formatDate(end, lang)}`
}
