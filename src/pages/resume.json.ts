import type { APIRoute } from "astro"
import { DATA } from "@/i18n"

// JSON Resume (https://jsonresume.org/schema) export.
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      { $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json", ...DATA.en },
      null,
      2
    ),
    { headers: { "Content-Type": "application/json; charset=utf-8" } }
  )
