import type { Engine } from "../core/engine.js";
import {
  ARTIST_GENRES,
  artistsByGenre,
  festivals,
  moreStudios,
  musicAddresses,
  musicianNames,
  recordLabels,
} from "../locales/music-world.js";
import type {
  AddressKind,
  ArtistGenre,
  FestivalEntry,
  MusicAddress,
  MusicianName,
  RecordLabel,
  StudioEntry,
} from "../locales/music-world.js";

/** Real-world music data (musicians, artists, labels, studios, festivals, venue addresses). Locale independent. */
export class WorldModule {
  constructor(private engine: Engine) {}

  /** A real musician as first and last name; mononyms such as "Slash" have `last: null`. */
  musician(): MusicianName {
    return this.engine.pick(musicianNames);
  }

  /** A real musician's full name; mononyms come back as the single name. */
  musicianName(): string {
    const { first, last } = this.musician();
    return last === null ? first : `${first} ${last}`;
  }

  /** A famous artist or band, optionally from one genre. */
  artist(genre?: ArtistGenre): string {
    return this.engine.pick(artistsByGenre[genre ?? this.engine.pick(ARTIST_GENRES)]);
  }

  label(): RecordLabel {
    return this.engine.pick(recordLabels);
  }

  studio(): StudioEntry {
    return this.engine.pick(moreStudios);
  }

  festival(): FestivalEntry {
    return this.engine.pick(festivals);
  }

  /** A verified address of a famous music place, optionally of one kind. */
  address(kind?: AddressKind): MusicAddress {
    const pool = kind ? musicAddresses.filter((x) => x.kind === kind) : musicAddresses;
    return this.engine.pick(pool);
  }
}
