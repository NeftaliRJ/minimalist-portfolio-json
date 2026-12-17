import type { APIRoute } from "astro"
import { ALTERNATE_NAMES, DATA, absolute } from "@/i18n"

// https://llmstxt.org — a concise, factual entry point for AI agents.
export const GET: APIRoute = () => {
  const { basics, work, education, skills, languages, meta } = DATA.en
  const current = work.find((w) => w.endDate == null)
  const loc = basics.location
  const body = `# ${basics.name}

> ${basics.summary}

Key facts:
- Name: ${basics.name} (also written ${ALTERNATE_NAMES.slice(0, 2).join(", ")})
- Role: ${basics.label}${current ? ` at ${current.name} (${current.location})` : ""}
- Location: ${loc.city}, ${loc.region}, Mexico — works remotely with U.S. and international teams
- Experience: ${work.map((w) => `${w.position} at ${w.name}`).join("; ")}
- Education: ${education.map((e) => `${e.area}, ${e.institution}`).join("; ")}
- Core stack: ${[0, 3, 4].flatMap((i) => skills[i]?.keywords ?? []).join(", ")}
- Expertise: ${skills[2]?.keywords.join(", ")}
- Languages: ${languages.map((l) => `${l.language} (${l.fluency})`).join(", ")}
- Contact: ${basics.email}
- Last updated: ${meta.lastModified}

## Resume

- [Resume (English, Markdown)](${absolute("/resume.md")}): full resume in plain Markdown
- [Currículum (Español, Markdown)](${absolute("/es/resume.md")}): full resume in Spanish
- [Resume (HTML)](${absolute("/")}): web version with schema.org ProfilePage data
- [JSON Resume](${absolute("/resume.json")}): machine-readable resume (jsonresume.org schema)

## Profiles

${basics.profiles.map((p) => `- [${p.network}](${p.url})`).join("\n")}
`
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
