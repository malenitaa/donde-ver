import type { MediaType } from "./types";

export type TitleLink = { id: string; type: MediaType };

/**
 * Reads a link from another site that names one title by its TMDB id:
 * `/?tmdb=603` (a movie) or `/?tmdb=1399&type=tv`. Anything else is no link,
 * so a bad value falls back to the normal home page instead of an error.
 */
export function parseTitleLink(search: string): TitleLink | null {
  const params = new URLSearchParams(search);
  const id = params.get("tmdb") ?? "";
  if (!/^[1-9]\d{0,9}$/.test(id)) return null;
  const type = params.get("type") ?? "movie";
  if (type !== "movie" && type !== "tv") return null;
  return { id, type };
}
