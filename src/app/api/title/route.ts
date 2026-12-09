import { NextRequest, NextResponse } from "next/server";
import { CACHE_HOUR } from "@/lib/cacheHeaders";
import { getTitle } from "@/lib/tmdb";
import { parseLocale, isValidCountry } from "@/lib/i18n";
import type { MediaType } from "@/lib/types";

// `id` and `type` both end up as path segments of the TMDB request
// (`/${type}/${id}`), so only digits and the two known types get through.
const ID_PATTERN = /^[1-9]\d{0,9}$/;
const MEDIA_TYPES: readonly string[] = ["movie", "tv"];

/** One title by its TMDB id: what a link from another site (`/?tmdb=<id>`) opens. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const id = params.get("id") ?? "";
  const type = params.get("type") ?? "movie";
  const country = params.get("country");
  const locale = parseLocale(params.get("locale"));

  if (!ID_PATTERN.test(id) || !MEDIA_TYPES.includes(type)) {
    return NextResponse.json({ error: "Parámetro id o type inválido" }, { status: 400 });
  }
  if (!country || !isValidCountry(country)) {
    return NextResponse.json({ error: "Falta el parámetro country" }, { status: 400 });
  }

  try {
    const result = await getTitle(type as MediaType, Number(id), country, locale);
    return NextResponse.json({ result }, { headers: CACHE_HOUR });
  } catch (err) {
    console.error("[api/title]", err);
    return NextResponse.json({ error: "No pudimos consultar TMDB." }, { status: 502 });
  }
}
