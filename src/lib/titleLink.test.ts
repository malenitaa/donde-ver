import { describe, expect, it } from "vitest";
import { parseTitleLink } from "./titleLink";

describe("parseTitleLink", () => {
  it("reads a movie by default and a series with type=tv", () => {
    expect(parseTitleLink("?tmdb=603")).toEqual({ id: "603", type: "movie" });
    expect(parseTitleLink("?tmdb=1399&type=tv")).toEqual({ id: "1399", type: "tv" });
  });

  it("ignores anything that isn't a plain TMDB id or a known type", () => {
    for (const search of ["", "?q=matrix", "?tmdb=", "?tmdb=0", "?tmdb=-1", "?tmdb=1e3", "?tmdb=603abc", "?tmdb=603&type=person"]) {
      expect(parseTitleLink(search)).toBeNull();
    }
  });
});
