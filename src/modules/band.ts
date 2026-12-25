import { findArtist, pickArtist, songsOf } from "../core/artists.js";
import type { Engine } from "../core/engine.js";
import type { RockstarLocale } from "../core/types.js";

/** Real bands, with their own albums and songs. */
export class BandModule {
  constructor(
    private engine: Engine,
    private locale: RockstarLocale,
  ) {}

  name(): string {
    return this.engine.pickFrom(this.locale.band.name);
  }

  genre(): string {
    return this.engine.pickFrom(this.locale.band.genre);
  }

  /** A real album title; with `band`, one of that band's albums. */
  album(band?: string): string {
    if (band === undefined) return this.engine.pickFrom(this.locale.band.album);
    return this.engine.pick(this.artist(band).albums).title;
  }

  /** A short bio blurb: real band, album and formation year, made-up sales. */
  bio(): string {
    const artist = pickArtist(this.engine, this.locale);
    const album = this.engine.pick(artist.albums);
    return `${artist.name} is a ${artist.genre} band formed in ${artist.formed}. Their album "${album.title}" went platinum.`;
  }

  /** Songs by one band, without repeats; a band has a limited number of them. */
  setlist(count = 5, band?: string): string[] {
    const artist = band === undefined ? pickArtist(this.engine, this.locale) : this.artist(band);
    return this.engine.shuffle(songsOf(artist)).slice(0, count);
  }

  private artist(name: string) {
    const artist = findArtist(name);
    if (!artist) throw new Error(`Off beat: no discography for "${name}"`);
    return artist;
  }
}
