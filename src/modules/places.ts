import type { Engine } from "../core/engine.js";
import type { PlaceKind, PlaceRole, PlacesLocale, RockstarLocale, RoomKind } from "../core/types.js";
import { slugify, uniqueIn } from "../core/text.js";
import { famousAssociations, famousRehearsalRooms, famousStudios, type FamousPlace } from "../locales/famous-places.js";
import { PersonModule } from "./person.js";

export type { FamousPlace } from "../locales/famous-places.js";

export const PLACE_KINDS: readonly PlaceKind[] = ["studio_house", "rehearsal_association", "band"];
export const PLACE_ROLES: readonly PlaceRole[] = ["owner", "board_member", "tenant", "time_share", "engineer", "internal"];

/** How a room is let: to one band, shared by several bands in time slots, or empty. */
export type Tenancy = "tenant" | "time_share" | "vacant";

export interface RoomFixture {
  id: string;
  name: string;
  kind: RoomKind;
  kindLabel: string;
  sizeM2: number;
  capacity: number;
  tenancy: Tenancy;
}

export interface PlaceFixture {
  id: string;
  slug: string;
  kind: PlaceKind;
  kindLabel: string;
  name: string;
  area: string;
  city: string;
  country: string;
  /** Same as `rooms.length`; Backtone's Place carries it as room_count. */
  roomCount: number;
  /** Set when the name is a real, famous place; `knownFor` says why. */
  famous?: { knownFor: string };
  rooms: RoomFixture[];
}

export interface PlacePersonFixture {
  id: string;
  name: string;
  email: string;
  /** Most important role first; a board member of an association is also a time-share user. */
  roles: PlaceRole[];
  roomIds: string[];
  bandId?: string;
  stageName?: string;
  instrument?: string;
}

export interface PlaceBandFixture {
  id: string;
  name: string;
  genre: string;
  roomId: string;
  tenancy: Exclude<Tenancy, "vacant">;
  memberIds: string[];
}

export interface PlaceBundle extends PlaceFixture {
  people: PlacePersonFixture[];
  bands: PlaceBandFixture[];
}

export interface PlaceOptions {
  id?: string;
  /** Use a real, famous name (studio or rehearsal room) instead of an invented one. */
  famous?: boolean;
  rooms?: number;
}

/** Room count range per kind when not given. */
const ROOM_COUNT: Record<PlaceKind, [number, number]> = {
  studio_house: [3, 6],
  rehearsal_association: [3, 6],
  band: [1, 1],
};

const STUDIO_ROOMS: RoomKind[] = ["live_room", "vocal_booth", "mixing_suite", "drum_room", "live_room"];
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Places for Backtone: studio houses, rehearsal-room associations and bands that share a room,
 * with rooms, tenant bands and the people who hold roles there. Famous real names come from a
 * shared list; invented names are built from the locale's music words.
 */
export class PlacesModule {
  private person: PersonModule;

  constructor(
    private engine: Engine,
    private locale: RockstarLocale,
  ) {
    this.person = new PersonModule(engine, locale);
  }

  private get data(): PlacesLocale {
    if (!this.locale.places || !this.locale.industry) {
      throw new Error(`locale "${this.locale.code}" has no places data`);
    }
    return this.locale.places;
  }

  private get words(): string[] {
    return this.locale.industry?.words ?? [];
  }

  kind(): PlaceKind {
    return this.engine.pick(PLACE_KINDS);
  }

  kindLabel(kind: PlaceKind): string {
    return this.data.kindLabels[kind];
  }

  /** The word for a role at a kind of place, e.g. owner → "Board" in an association. */
  roleLabel(role: PlaceRole, kind?: PlaceKind): string {
    return (kind && this.data.roleLabelsByKind[kind]?.[role]) ?? this.data.roleLabels[role];
  }

  role(): PlaceRole {
    return this.engine.pick(PLACE_ROLES);
  }

  famousStudio(): FamousPlace {
    return this.engine.pick(famousStudios);
  }

  famousRehearsalRoom(): FamousPlace {
    return this.engine.pick(famousRehearsalRooms);
  }

  famousAssociation(): FamousPlace {
    return this.engine.pick(famousAssociations);
  }

  /** All famous places, for fixtures and lookups. */
  famous(): { studios: FamousPlace[]; rehearsalRooms: FamousPlace[]; associations: FamousPlace[] } {
    return {
      studios: [...famousStudios],
      rehearsalRooms: [...famousRehearsalRooms],
      associations: [...famousAssociations],
    };
  }

  /** Invented name for a kind of place, e.g. "Lydhuset Nordlys" or "Neon Rehearsal Rooms". */
  placeName(kind: PlaceKind = this.kind(), area = this.engine.pick(this.data.areas).area, band?: string): string {
    const pattern = this.engine.pick(this.data.placeNames[kind]);
    return this.fill(pattern, { area, band: () => band ?? this.inventedBandName() });
  }

  /** One room; `index` (0-based) drives "Studio B" and "Room 2" style names. */
  room(kind: RoomKind, placeKind: PlaceKind, index = 0, id = `room-${index + 1}`): RoomFixture {
    const spec = this.data.roomKinds[kind];
    const pattern = this.engine.pick(this.data.roomNames[placeKind]);
    return {
      id,
      name: this.fill(pattern, { index }),
      kind,
      kindLabel: spec.label,
      sizeM2: this.engine.int(spec.size[0], spec.size[1]),
      capacity: this.engine.int(spec.capacity[0], spec.capacity[1]),
      tenancy: this.tenancy(placeKind),
    };
  }

  /** Rooms of a place with unique names. A studio house starts with a control room and a live room. */
  rooms(placeKind: PlaceKind, count: number, placeId = "place-1"): RoomFixture[] {
    const extra = (): RoomKind => this.engine.pick(STUDIO_ROOMS);
    const studio: RoomKind[] = ["control_room", "live_room"];
    const kinds: RoomKind[] =
      placeKind === "studio_house"
        ? [...studio, ...Array.from({ length: Math.max(0, count - 2) }, extra)].slice(0, count)
        : Array<RoomKind>(count).fill("rehearsal_room");
    const names = new Set<string>();
    return kinds.map((kind, index) => {
      const room = this.room(kind, placeKind, index, `${placeId}-room-${index + 1}`);
      return { ...room, name: uniqueIn(names, room.name, " ") };
    });
  }

  /** A place with rooms, no people. */
  place(kind: PlaceKind = this.kind(), options: PlaceOptions = {}): PlaceFixture {
    return this.buildPlace(kind, options, this.inventedBandName());
  }

  /**
   * Tenant bands are invented on purpose: they pay rent, fall behind and argue, which no real band
   * should be seen doing.
   */
  private inventedBandName(): string {
    const { words, article } = this.locale.industry!;
    const first = this.engine.pick(words);
    const roll = this.engine.next();
    if (roll < 0.35) return `${article} ${first}`;
    return `${first} ${this.engine.pick(words.filter((w) => w !== first))}`;
  }

  private inventedBand() {
    const data = this.locale.industry!;
    const memberCount = this.engine.int(3, 5);
    const instruments = this.engine.shuffle(data.instruments);
    const name = this.inventedBandName();
    const genre = this.engine.pickFrom(this.locale.band.genre);
    // Drawn and discarded, so seeded demo data stays the same.
    this.engine.int(1965, 2024);
    this.engine.pick(data.cities);
    return {
      name,
      genre,
      members: Array.from({ length: memberCount }, (_, i) => ({
        name: this.person.fullName(),
        stageName: this.person.stageName(),
        instrument: instruments[i % instruments.length]!,
      })),
    };
  }

  /** `bandName` is used by the "{band}" pattern, so a band place and its band share one name. */
  private buildPlace(kind: PlaceKind, options: PlaceOptions, bandName: string): PlaceFixture {
    const id = options.id ?? "place-1";
    const famous = options.famous && kind !== "band" ? this.famousFor(kind) : undefined;
    const spot = this.engine.pick(this.data.areas);
    const name = famous?.name ?? this.placeName(kind, spot.area, bandName);
    const [min, max] = ROOM_COUNT[kind];
    const rooms = this.rooms(kind, kind === "band" ? 1 : (options.rooms ?? this.engine.int(min, max)), id);
    return {
      id,
      slug: slugify(name),
      kind,
      kindLabel: this.kindLabel(kind),
      name,
      area: famous ? famous.city : spot.area,
      city: famous?.city ?? spot.city,
      country: famous?.country ?? spot.country,
      ...(famous ? { famous: { knownFor: famous.knownFor } } : {}),
      roomCount: rooms.length,
      rooms,
    };
  }

  /**
   * A place with everything around it: rooms, tenant bands with members, and the people who hold
   * roles there. Studio house: owner, staff, engineers and bands. Association: board (from the
   * member bands) and bands sharing rooms. Band: one band in one room, one member is administrator.
   */
  placeBundle(kind: PlaceKind = this.kind(), options: PlaceOptions = {}): PlaceBundle {
    const bandName = this.inventedBandName();
    const place = this.buildPlace(kind, options, bandName);
    const people: PlacePersonFixture[] = [];
    const bands: PlaceBandFixture[] = [];
    const emails = new Set<string>();
    const bandNames = new Set<string>([bandName]);
    const legends = this.engine.shuffle(this.locale.person.worldNames ?? []);
    let legendIndex = 0;

    const addPerson = (name: string, roles: PlaceRole[], roomIds: string[], extra: Partial<PlacePersonFixture> = {}) => {
      const local = slugify(name).replace(/-/g, ".") || "person";
      const person: PlacePersonFixture = {
        id: `${place.id}-person-${people.length + 1}`,
        name,
        email: `${uniqueIn(emails, local)}@${place.slug}.example.test`,
        roles,
        roomIds,
        ...extra,
      };
      people.push(person);
      return person;
    };
    const legend = () => (legends.length > 0 ? legends[legendIndex++ % legends.length] : this.inventedBand().members[0].name);

    if (kind === "studio_house") {
      addPerson(legend(), ["owner"], []);
      if (this.engine.next() < 0.5) addPerson(legend(), ["internal"], []);
      const engineerRooms = place.rooms.filter((r) => r.kind === "control_room" || r.kind === "mixing_suite");
      const engineers = this.engine.int(1, 2);
      for (let i = 0; i < engineers; i++) {
        addPerson(legend(), ["engineer"], engineerRooms.map((r) => r.id));
      }
    }

    for (const room of place.rooms) {
      if (room.tenancy === "vacant") continue;
      const bandCount = room.tenancy === "time_share" ? this.engine.int(2, 3) : 1;
      for (let b = 0; b < bandCount; b++) {
        const profile = this.inventedBand();
        profile.name = this.freshBandName(profile.name, bandNames);
        const bandId = `${place.id}-band-${bands.length + 1}`;
        const role: PlaceRole = room.tenancy === "time_share" ? "time_share" : "tenant";
        const members = profile.members.map((m) =>
          addPerson(m.name, [role], [room.id], { bandId, stageName: m.stageName, instrument: m.instrument }),
        );
        bands.push({
          id: bandId,
          name: kind === "band" ? bandName : profile.name,
          genre: profile.genre,
          roomId: room.id,
          tenancy: room.tenancy,
          memberIds: members.map((m) => m.id),
        });
      }
    }

    if (kind === "rehearsal_association") {
      const bandMembers = people.filter((p) => p.bandId);
      const board = this.engine.shuffle(bandMembers).slice(0, this.engine.int(3, 5));
      for (const person of board) person.roles = ["board_member", ...person.roles];
    }
    if (kind === "band" && people.length > 0) {
      people[0].roles = ["owner", ...people[0].roles];
    }

    return { ...place, people, bands };
  }

  /**
   * Demo set for Backtone: a famous studio house, an invented studio house, a rehearsal-room
   * association and a band. Ids are `place-1` … and slugs are unique.
   */
  demoBundle(options: { places?: { kind: PlaceKind; famous?: boolean }[] } = {}): { places: PlaceBundle[] } {
    const plan = options.places ?? [
      { kind: "studio_house", famous: true },
      { kind: "studio_house" },
      { kind: "rehearsal_association" },
      { kind: "band" },
    ];
    const slugs = new Set<string>();
    const places = plan.map(({ kind, famous }, index) => {
      const bundle = this.placeBundle(kind, { id: `place-${index + 1}`, famous });
      const slug = uniqueIn(slugs, bundle.slug, "-");
      if (slug === bundle.slug) return bundle;
      return {
        ...bundle,
        slug,
        people: bundle.people.map((p) => ({ ...p, email: p.email.replace(`@${bundle.slug}.`, `@${slug}.`) })),
      };
    });
    return { places };
  }

  /** Re-rolls a band name a few times so one place has no two bands of the same name. */
  private freshBandName(name: string, used: Set<string>): string {
    let candidate = name;
    for (let i = 0; i < 10 && used.has(candidate); i++) candidate = this.inventedBandName();
    return uniqueIn(used, candidate, " ");
  }

  private famousFor(kind: PlaceKind): FamousPlace {
    return kind === "studio_house" ? this.famousStudio() : this.famousRehearsalRoom();
  }

  private tenancy(placeKind: PlaceKind): Tenancy {
    if (placeKind === "band") return "tenant";
    const roll = this.engine.next();
    if (placeKind === "rehearsal_association") return roll < 0.7 ? "time_share" : "tenant";
    if (roll < 0.5) return "tenant";
    return roll < 0.8 ? "time_share" : "vacant";
  }

  private fill(pattern: string, ctx: { area?: string; band?: () => string; index?: number }): string {
    const index = ctx.index ?? 0;
    return pattern.replace(/\{(\w+)\}/g, (_, key: string) => {
      switch (key) {
        case "word":
          return this.engine.pick(this.words);
        case "area":
          return ctx.area ?? this.engine.pick(this.data.areas).area;
        case "band":
          return ctx.band ? ctx.band() : this.inventedBandName();
        case "letter":
          return LETTERS[index % LETTERS.length];
        case "n":
          return String(index + 1);
        case "legend": {
          const name = this.engine.pick(this.locale.person.worldNames ?? [this.engine.pick(this.words)]);
          return name.split(" ").at(-1) ?? name;
        }
        default:
          return key;
      }
    });
  }
}
