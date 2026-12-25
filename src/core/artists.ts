import { discography, type Artist, type Release } from "../locales/discography.js";
import type { Engine } from "./engine.js";
import type { LocaleCode, RockstarLocale } from "./types.js";

/** Lookups over the real discography. */

export const allArtists: Artist[] = Object.values(discography).flat();

export function findArtist(name: string): Artist | undefined {
  return allArtists.find((artist) => artist.name === name);
}

/** An artist from the locale's own list; a genre nobody there plays is looked for everywhere. */
export function pickArtist(engine: Engine, locale: RockstarLocale, genre?: string): Artist {
  const local = discography[locale.code as LocaleCode] ?? discography.en;
  if (!genre) return engine.pick(local);
  const plays = (artist: Artist) => artist.genre.toLowerCase() === genre.toLowerCase();
  const nearby = local.filter(plays);
  const pool = nearby.length ? nearby : allArtists.filter(plays);
  return engine.pick(pool.length ? pool : local);
}

export function songsOf(artist: Artist): string[] {
  return [...new Set(artist.albums.flatMap((album) => album.tracks.map(([title]) => title)))];
}

/** A real song title, by an artist of the genre when there is one. */
export function pickSong(engine: Engine, locale: RockstarLocale, genre?: string): string {
  return engine.pick(songsOf(pickArtist(engine, locale, genre)));
}

/** Albums released on or before `refDate`, oldest first. */
export function releasedBy(artist: Artist, refDate: Date): Release[] {
  const today = refDate.toISOString().slice(0, 10);
  return artist.albums.filter((album) => album.released <= today);
}
