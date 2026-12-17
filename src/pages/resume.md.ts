import type { APIRoute } from "astro"
import { buildMarkdown } from "@/seo"

export const GET: APIRoute = () =>
  new Response(buildMarkdown("en"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
