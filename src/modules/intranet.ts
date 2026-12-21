import type { Engine } from "../core/engine.js";
import type { HouseAudience, IntranetLocale, RockstarLocale } from "../core/types.js";
import type { PlaceBundle, PlacePersonFixture } from "./places.js";

/** A shared room that is not tied to a lease, e.g. the kitchen or the tenants' room (US-016, US-020). */
export interface HouseRoomFixture {
  id: string;
  key: string;
  name: string;
  audience: Exclude<HouseAudience, "studios">;
}

/**
 * Where a lease stands on the fixture's day 0: running, starting later, or running with a notice
 * that ends it (US-009 to US-011).
 */
export type LeaseState = "active" | "starting" | "notice";

/**
 * A lease of one studio (a room of a studio house) to its primary tenant. Dates are day offsets
 * from the test's own "today", so a test with a settable clock can place them where it needs.
 */
export interface LeaseFixture {
  id: string;
  roomId: string;
  tenantId: string;
  bandId: string;
  state: LeaseState;
  startDayOffset: number;
  /** Set for a lease with a notice: the last day, three months after the notice. */
  endDayOffset?: number;
}

export interface RoomMessageFixture {
  id: string;
  roomId: string;
  authorId: string;
  text: string;
  minutesAgo: number;
}

export interface NoticeFixture {
  id: string;
  authorId: string;
  audience: HouseAudience;
  /** Studio room ids when `audience` is "studios". */
  roomIds: string[];
  title: string;
  body: string;
  urgent: boolean;
  pinned: boolean;
  channels: ("mail" | "push")[];
  minutesAgo: number;
}

export interface HouseRulesVersionFixture {
  version: number;
  significant: boolean;
  text: string;
}

export interface HouseDetailsFixture {
  street: string;
  postcode: string;
  city: string;
  email: string;
}

export interface HouseIntranetFixture {
  placeId: string;
  houseRooms: HouseRoomFixture[];
  leases: LeaseFixture[];
  messages: RoomMessageFixture[];
  notices: NoticeFixture[];
  rules: HouseRulesVersionFixture[];
  details: HouseDetailsFixture;
}

/** Days from a notice to the end of the lease (US-010: three months). */
const NOTICE_DAYS = 91;
const LEASE_STATES: readonly LeaseState[] = ["active", "notice", "starting"];

/**
 * The daily life of a Backtone place: shared rooms, leases of studios, messages in the kitchen,
 * official notices, versioned house rules and the contact details. It builds on a place bundle,
 * so every id it uses (rooms, people, bands) is one the place fixture already has.
 */
export class IntranetModule {
  constructor(
    private engine: Engine,
    private locale: RockstarLocale,
  ) {}

  private get data(): IntranetLocale {
    if (!this.locale.intranet) throw new Error(`locale "${this.locale.code}" has no intranet data`);
    return this.locale.intranet;
  }

  houseRooms(placeId: string): HouseRoomFixture[] {
    return this.data.houseRooms.map((r) => ({ id: `${placeId}-house-${r.key}`, ...r }));
  }

  /**
   * One lease per studio let to a single band; the band's first member is the primary tenant.
   * States cycle active, notice, starting, so a demo house has each kind once it has three.
   * Only studio houses have leases; associations and bands come in M7.
   */
  leases(bundle: PlaceBundle): LeaseFixture[] {
    if (bundle.kind !== "studio_house") return [];
    return bundle.bands
      .filter((b) => b.tenancy === "tenant" && b.memberIds.length > 0)
      .map((band, index) => {
        const state = LEASE_STATES[index % LEASE_STATES.length];
        const lease: LeaseFixture = {
          id: `${bundle.id}-lease-${index + 1}`,
          roomId: band.roomId,
          tenantId: band.memberIds[0],
          bandId: band.id,
          state,
          startDayOffset: state === "starting" ? this.engine.int(7, 45) : -this.engine.int(60, 900),
        };
        if (state === "notice") lease.endDayOffset = NOTICE_DAYS - this.engine.int(0, 60);
        return lease;
      });
  }

  messages(bundle: PlaceBundle, roomId: string, count = 6): RoomMessageFixture[] {
    const authors = this.housePeople(bundle);
    if (authors.length === 0) return [];
    let minutesAgo = 0;
    return Array.from({ length: count }, (_, index) => {
      minutesAgo += this.engine.int(3, 240);
      return {
        id: `${roomId}-message-${index + 1}`,
        roomId,
        authorId: this.engine.pick(authors).id,
        text: this.fill(this.engine.pick(this.data.messages), bundle),
        minutesAgo,
      };
    }).reverse();
  }

  /** Notices from the owner: one to the whole house (pinned), one to tenants, one urgent, one to studios. */
  notices(bundle: PlaceBundle, leases: LeaseFixture[]): NoticeFixture[] {
    const owner = bundle.people.find((p) => p.roles[0] === "owner" || p.roles[0] === "board_member");
    if (!owner) return [];
    const plain = this.engine.shuffle(this.data.notices.filter((n) => !n.urgent));
    const urgent = this.data.notices.find((n) => n.urgent) ?? plain[0];
    const studioIds = leases.filter((l) => l.state !== "starting").map((l) => l.roomId).slice(0, 2);
    const plan: { audience: HouseAudience; text: { title: string; body: string }; urgent: boolean; pinned: boolean }[] = [
      { audience: "house", text: plain[0], urgent: false, pinned: true },
      { audience: "tenants", text: plain[1 % plain.length], urgent: false, pinned: false },
      { audience: "house", text: urgent, urgent: true, pinned: false },
    ];
    if (studioIds.length > 0) plan.push({ audience: "studios", text: plain[2 % plain.length], urgent: false, pinned: false });
    let minutesAgo = 0;
    return plan
      .map((n, index): NoticeFixture => {
        minutesAgo += this.engine.int(60, 4 * 24 * 60);
        const weekday = this.engine.pick(this.data.weekdays);
        const time = `${this.engine.int(7, 18)}:00`;
        return {
          id: `${bundle.id}-notice-${index + 1}`,
          authorId: owner.id,
          audience: n.audience,
          roomIds: n.audience === "studios" ? studioIds : [],
          title: this.fill(n.text.title, bundle, { weekday, time }),
          body: this.fill(n.text.body, bundle, { weekday, time }),
          urgent: n.urgent,
          pinned: n.pinned,
          channels: n.urgent || this.engine.next() < 0.5 ? ["mail", "push"] : ["push"],
          minutesAgo,
        };
      })
      .reverse();
  }

  /** Four versions of the rules: 1 and 3 significant (members confirm again), 2 and 4 minor. */
  rules(): HouseRulesVersionFixture[] {
    const lines = this.engine.shuffle(this.data.ruleLines);
    const sizes = [4, 4, 6, 6];
    return sizes.map((size, index) => {
      const chosen = lines.slice(0, size);
      if (index % 2 === 1) chosen[0] = chosen[0].replace(/\.$/, "!");
      return { version: index + 1, significant: index % 2 === 0, text: chosen.join("\n") };
    });
  }

  details(bundle: PlaceBundle): HouseDetailsFixture {
    const code = this.engine.pick(this.data.postcodes);
    return {
      street: `${this.engine.pick(this.data.streets)} ${this.engine.int(1, 120)}`,
      postcode: code.postcode,
      city: code.city,
      email: `${this.data.contactLocal}@${bundle.slug}.example.test`,
    };
  }

  houseIntranet(bundle: PlaceBundle): HouseIntranetFixture {
    const houseRooms = this.houseRooms(bundle.id);
    const leases = this.leases(bundle);
    return {
      placeId: bundle.id,
      houseRooms,
      leases,
      messages: this.messages(bundle, houseRooms[0].id),
      notices: this.notices(bundle, leases),
      rules: this.rules(),
      details: this.details(bundle),
    };
  }

  /** The intranet of every place in a demo set, in the same order. */
  demoBundle(places: PlaceBundle[]): { intranets: HouseIntranetFixture[] } {
    return { intranets: places.map((p) => this.houseIntranet(p)) };
  }

  /** People who belong to the house itself (not engineers or staff only). */
  private housePeople(bundle: PlaceBundle): PlacePersonFixture[] {
    return bundle.people.filter((p) => p.roles.some((r) => r === "owner" || r === "tenant" || r === "time_share" || r === "board_member"));
  }

  private fill(pattern: string, bundle: PlaceBundle, ctx: { weekday?: string; time?: string } = {}): string {
    return pattern.replace(/\{(\w+)\}/g, (_, key: string) => {
      switch (key) {
        case "room":
          return this.engine.pick(bundle.rooms).name;
        case "weekday":
          return ctx.weekday ?? this.engine.pick(this.data.weekdays);
        case "time":
          return ctx.time ?? `${this.engine.int(18, 23)}:00`;
        default:
          return key;
      }
    });
  }
}
