import { Engine } from "./core/engine.js";
import type { RockstarLocale } from "./core/types.js";
import { PersonModule } from "./modules/person.js";
import { BandModule } from "./modules/band.js";
import { EducationModule } from "./modules/education.js";
import { IndustryModule } from "./modules/industry.js";
import { IntranetModule } from "./modules/intranet.js";
import { PlacesModule } from "./modules/places.js";
import { WorldModule } from "./modules/world.js";
import en from "./locales/en/index.js";
import da from "./locales/da/index.js";

export type {
  RockstarLocale,
  Weighted,
  DataSource,
  QuizTemplate,
  IndustryLocale,
  PlacesLocale,
  IntranetLocale,
  HouseAudience,
  PlaceKind,
  PlaceRole,
  RoomKind,
} from "./core/types.js";
export type {
  FamousPlace,
  PlaceBandFixture,
  PlaceBundle,
  PlaceFixture,
  PlaceOptions,
  PlacePersonFixture,
  RoomFixture,
  Tenancy,
} from "./modules/places.js";
export { PLACE_KINDS, PLACE_ROLES } from "./modules/places.js";
export type {
  AddressKind,
  ArtistGenre,
  FestivalEntry,
  MusicAddress,
  MusicianName,
  RecordLabel,
  StudioEntry,
} from "./locales/music-world.js";
export { ARTIST_GENRES } from "./locales/music-world.js";
export type {
  HouseDetailsFixture,
  HouseIntranetFixture,
  HouseRoomFixture,
  HouseRulesVersionFixture,
  LeaseFixture,
  LeaseState,
  NoticeFixture,
  RoomMessageFixture,
} from "./modules/intranet.js";
export type {
  AlbumRecord,
  BandProfile,
  MemberProfile,
  TourDate,
  TourFixture,
  TrackFixture,
  VenueFixture,
} from "./modules/industry.js";
export type {
  AttemptFixture,
  CourseFixture,
  DemoBundleOptions,
  LessonFixture,
  MemberFixture,
  MemberRole,
  OrganisationFixture,
  QuizFixture,
} from "./modules/education.js";

const locales = { en, da } as const;
type LocaleCode = keyof typeof locales;

export class RockstarFaker {
  person: PersonModule;
  band: BandModule;
  education: EducationModule;
  industry: IndustryModule;
  places: PlacesModule;
  intranet: IntranetModule;
  world: WorldModule;
  readonly engine: Engine;

  private _locale: RockstarLocale;

  constructor(options: { locale?: LocaleCode; seed?: number } = {}) {
    this._locale = locales[options.locale ?? "en"];
    this.engine = new Engine(options.seed);
    this.person = new PersonModule(this.engine, this._locale);
    this.band = new BandModule(this.engine, this._locale);
    this.education = new EducationModule(this.engine, this._locale);
    this.industry = new IndustryModule(this.engine, this._locale);
    this.places = new PlacesModule(this.engine, this._locale);
    this.intranet = new IntranetModule(this.engine, this._locale);
    this.world = new WorldModule(this.engine);
  }

  /** Switch locale on the fly */
  setLocale(code: LocaleCode): this {
    this._locale = locales[code];
    this.person = new PersonModule(this.engine, this._locale);
    this.band = new BandModule(this.engine, this._locale);
    this.education = new EducationModule(this.engine, this._locale);
    this.industry = new IndustryModule(this.engine, this._locale);
    this.places = new PlacesModule(this.engine, this._locale);
    this.intranet = new IntranetModule(this.engine, this._locale);
    this.world = new WorldModule(this.engine);
    return this;
  }

  /** Reset seed for reproducible sequences */
  seed(seed: number): this {
    this.engine.reseed(seed);
    return this;
  }

  get locale(): string {
    return this._locale.code;
  }
}

/** Pre-built instances for quick usage */
export const rockstar = new RockstarFaker({ locale: "en" });
export const rockstarDa = new RockstarFaker({ locale: "da" });

/** Factory for custom config */
export function createRockstarFaker(options?: { locale?: LocaleCode; seed?: number }) {
  return new RockstarFaker(options);
}
