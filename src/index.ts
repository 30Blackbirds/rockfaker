import { HIDDEN_METHODS } from "./core/hidden-methods.js";
import { Engine } from "./core/engine.js";
import type { LocaleCode, RockstarLocale } from "./core/types.js";
import { PersonModule } from "./modules/person.js";
import { BandModule } from "./modules/band.js";
import { EducationModule } from "./modules/education.js";
import { IndustryModule } from "./modules/industry.js";
import { IntranetModule } from "./modules/intranet.js";
import { PlacesModule } from "./modules/places.js";
import { WorldModule } from "./modules/world.js";
import { TimeModule } from "./modules/time.js";
import { HandleModule } from "./modules/handle.js";
import { CatalogModule } from "./modules/catalog.js";
import { GearModule } from "./modules/gear.js";
import { GigModule, SoundcheckModule } from "./modules/gig.js";
import { TourModule } from "./modules/tour.js";
import { FestivalModule } from "./modules/festival.js";
import { FansModule } from "./modules/fans.js";
import { CommunityModule } from "./modules/community.js";
import { ShopModule } from "./modules/shop.js";
import { BusinessModule } from "./modules/business.js";
import { AddressModule } from "./modules/address.js";
import { UsersModule } from "./modules/users.js";
import { StringModule } from "./modules/string.js";
import { NumberModule } from "./modules/number.js";
import { DateModule } from "./modules/date.js";
import { PhoneModule } from "./modules/phone.js";
import { LoremModule } from "./modules/lorem.js";
import { CompanyModule } from "./modules/company.js";
import { MessagesModule } from "./modules/messages.js";
import { EventsModule } from "./modules/events.js";
import { WorkspaceModule } from "./modules/workspace.js";
import { locales, parseRefDate } from "./core/options.js";

export type {
  LocaleCode,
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

export type { CountOption, UniqueOptions } from "./core/engine.js";
export type { BandPage, MailRole } from "./modules/handle.js";
export type {
  AlbumCredits,
  AlbumOptions,
  CatalogAlbum,
  CatalogTrack,
  FormatKind,
  ReleaseFormat,
  ReviewBlurb,
  TrackRole,
} from "./modules/catalog.js";
export type {
  FaultReport,
  GearAmp,
  GearDrumKit,
  GearInstrument,
  GearItem,
  GearPedal,
  GearSynth,
  RehearsalRoomKit,
  Rider,
  RoomSize,
  Tuning,
} from "./modules/gear.js";
export type { PedalSlot } from "./locales/gear.js";
export type { Leg } from "./locales/gig.js";
export type { Currency, Setlist, SetlistSong, Show, SongRole, SoundcheckLine, SoundcheckLog } from "./modules/gig.js";
export type { CrewMember, TourBudget, TourDay, TourOptions, TourRun, TravelMode } from "./modules/tour.js";
export type { FestivalBilling, FestivalLineup, LineupSlot } from "./modules/festival.js";
export type {
  FestivalName,
  FestivalWeekend,
  GenreEra,
  MusicDate,
  RehearsalSlot,
  SetKind,
  Weekday,
} from "./modules/time.js";

export { DEFAULT_REF_DATE } from "./core/options.js";

export const MODULE_NAMES = ["person", "band", "education", "industry", "places", "intranet", "world", "time", "handle", "catalog", "gear", "gig", "tour", "festival", "soundcheck", "fans", "community", "shop", "business", "address", "users", "string", "number", "date", "phone", "lorem", "company", "messages", "events", "workspace"] as const;

export type { FanProfile, FanReview, FirstGig, MerchItem, MerchKind, MerchOrder, ReviewKind, Taste } from "./modules/fans.js";
export type { ForumThread, RoomChat, ChatRoomKind } from "./modules/community.js";

export type {
  OrderLine,
  OrderStatus,
  Product,
  ProductReview,
  ReturnReason,
  ReturnRequest,
  ShopCategory,
  ShopCurrency,
  ShopOrder,
  StockStatus,
} from "./modules/shop.js";
export { SHOP_CATEGORIES } from "./locales/shop.js";
export type {
  BusinessCurrency,
  Contract,
  ContractKind,
  Grant,
  Invoice,
  InvoiceKind,
  InvoiceLine,
  InvoiceStatus,
  RoyaltyLine,
  RoyaltySource,
  RoyaltyStatement,
} from "./modules/business.js";
export { CONTRACT_KINDS, INVOICE_KINDS } from "./locales/business.js";
export type { Address } from "./modules/address.js";
export type { User, UserRole } from "./modules/users.js";
export { USER_ROLES } from "./modules/users.js";

export type { NumberRange } from "./modules/number.js";

export type { Company } from "./modules/company.js";
export type { Message, MessageChannel, MessageParty, Notification } from "./modules/messages.js";
export type { CalendarEvent, EventAttendee, EventPerson, EventResponse, EventStatus, EventType } from "./modules/events.js";
export { EVENT_TYPES } from "./modules/events.js";
export type { Workspace, WorkspaceOptions } from "./modules/workspace.js";

export interface RockstarFakerOptions {
  locale?: LocaleCode;
  seed?: number;
  /** Date that relative dates are counted from. Defaults to DEFAULT_REF_DATE. */
  refDate?: Date | string;
}

export class RockstarFaker {
  person: PersonModule;
  band: BandModule;
  education: EducationModule;
  industry: IndustryModule;
  places: PlacesModule;
  intranet: IntranetModule;
  world: WorldModule;
  readonly time: TimeModule;
  readonly handle: HandleModule;
  readonly catalog: CatalogModule;
  readonly gear: GearModule;
  readonly gig: GigModule;
  readonly tour: TourModule;
  readonly festival: FestivalModule;
  readonly soundcheck: SoundcheckModule;
  readonly fans: FansModule;
  readonly community: CommunityModule;
  readonly shop: ShopModule;
  readonly business: BusinessModule;
  readonly address: AddressModule;
  readonly users: UsersModule;
  readonly string: StringModule;
  readonly number: NumberModule;
  readonly date: DateModule;
  readonly phone: PhoneModule;
  readonly lorem: LoremModule;
  readonly company: CompanyModule;
  readonly messages: MessagesModule;
  readonly events: EventsModule;
  readonly workspace: WorkspaceModule;
  readonly engine: Engine;

  private _locale: RockstarLocale;
  private readonly _refDate: number;

  constructor(options: RockstarFakerOptions = {}) {
    this._refDate = parseRefDate(options.refDate);
    this._locale = locales[options.locale ?? "en"];
    this.engine = new Engine(options.seed);
    this.person = new PersonModule(this.engine, this._locale);
    this.band = new BandModule(this.engine, this._locale);
    this.education = new EducationModule(this.engine, this._locale);
    this.industry = new IndustryModule(this.engine, this._locale);
    this.places = new PlacesModule(this.engine, this._locale);
    this.intranet = new IntranetModule(this.engine, this._locale);
    this.world = new WorldModule(this.engine);
    this.time = new TimeModule(this.engine, this.refDate);
    this.handle = new HandleModule(this.engine, () => this._locale);
    this.catalog = new CatalogModule(this.engine, () => this._locale, this.refDate);
    this.gear = new GearModule(this.engine, () => this._locale, this.refDate);
    this.gig = new GigModule(this.engine, () => this._locale, this.refDate);
    this.tour = new TourModule(this.engine, () => this._locale, this.refDate);
    this.festival = new FestivalModule(this.engine, () => this._locale);
    this.soundcheck = new SoundcheckModule(this.engine, () => this._locale);
    this.fans = new FansModule(this.engine, () => this._locale, this.refDate);
    this.community = new CommunityModule(this.engine, () => this._locale);
    this.shop = new ShopModule(this.engine, () => this._locale, this.refDate);
    this.business = new BusinessModule(this.engine, () => this._locale, this.refDate);
    this.address = new AddressModule(this.engine, () => this._locale);
    this.users = new UsersModule(this.engine, () => this._locale, this.refDate);
    this.string = new StringModule(this.engine);
    this.number = new NumberModule(this.engine);
    this.date = new DateModule(this.engine, this.refDate);
    this.phone = new PhoneModule(this.engine, () => this._locale);
    this.lorem = new LoremModule(this.engine, () => this._locale);
    this.company = new CompanyModule(this.engine, () => this._locale, this.refDate);
    this.messages = new MessagesModule(this.engine, () => this._locale, this.refDate);
    this.events = new EventsModule(this.engine, () => this._locale, this.refDate);
    this.workspace = new WorkspaceModule(this.engine, () => this._locale, this.refDate);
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

  /** The date that relative dates are counted from. */
  get refDate(): Date {
    return new Date(this._refDate);
  }

  /**
   * Fill {{module.method}} placeholders, e.g. "{{band.name}} live at {{world.festival.name}}".
   * Methods are called without arguments; a trailing property picks a field from an object result.
   */
  template(text: string): string {
    return text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (placeholder, path: string) => {
      const [moduleName, methodName = "", ...properties] = path.split(".");
      const fail = () => new Error(`Missed cue: cannot resolve ${placeholder}`);
      const name = MODULE_NAMES.find((candidate) => candidate === moduleName);
      if (!name) throw fail();
      const target = this[name] as unknown as Record<string, unknown>;
      const proto = Object.getPrototypeOf(target) as object;
      if (methodName === "constructor" || !Object.hasOwn(proto, methodName) || HIDDEN_METHODS.has(`${name}.${methodName}`)) throw fail();
      const method = target[methodName];
      if (typeof method !== "function") throw fail();
      let value: unknown = method.call(target);
      for (const property of properties) {
        if (typeof value !== "object" || value === null || !Object.hasOwn(value, property)) throw fail();
        value = (value as Record<string, unknown>)[property];
      }
      if (typeof value !== "string" && typeof value !== "number") throw fail();
      return String(value);
    });
  }
}

/** Pre-built instances for quick usage */
export const rockstar = new RockstarFaker({ locale: "en" });
export const rockstarDa = new RockstarFaker({ locale: "da" });

/** Factory for custom config */
export function createRockstarFaker(options?: RockstarFakerOptions) {
  return new RockstarFaker(options);
}
