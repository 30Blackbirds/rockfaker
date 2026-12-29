import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { slugify } from "../core/text.js";
import type { RockstarLocale } from "../core/types.js";
import { inventAddress, type Address } from "./address.js";
import { inventHandle } from "./handle.js";

export type UserRole = "admin" | "editor" | "member" | "guest";

export const USER_ROLES: UserRole[] = ["admin", "editor", "member", "guest"];

export interface User {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  handle: string;
  /** Always under example.test. */
  email: string;
  role: UserRole;
  favouriteGenre: string;
  address: Address;
  /** YYYY-MM-DD */
  createdAt: string;
  /** YYYY-MM-DD, or null when the user has never signed in. */
  lastSeenAt: string | null;
  active: boolean;
}

const DAY = 86_400_000;

/**
 * User accounts for any app: names from musicians, handles from gear wordplay, addresses on musical
 * streets. The module draws from its own stream.
 */
export class UsersModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "users");
  }

  private get engine(): Engine {
    return this.stream();
  }

  user(options: { role?: UserRole } = {}): User {
    const engine = this.engine;
    const locale = this.locale();
    if (options.role !== undefined && !USER_ROLES.includes(options.role)) {
      throw new Error(`Off beat: unknown role "${options.role}"`);
    }
    const role =
      options.role ??
      engine.weightedPick<UserRole>([
        { value: "admin", weight: 1 },
        { value: "editor", weight: 2 },
        { value: "member", weight: 6 },
        { value: "guest", weight: 1 },
      ]);
    const firstName = engine.pickFrom(locale.person.firstName);
    const lastName = engine.pickFrom(locale.person.lastName);
    const age = engine.int(1, 1_800);
    const seen = engine.bool(0.9) ? engine.int(0, age) : null;
    return {
      id: `usr-${engine.pattern("######")}`,
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      handle: inventHandle(engine, locale),
      email: `${slugify(`${firstName} ${lastName}`).replace(/-/g, ".") || "roadie"}@example.test`,
      role,
      favouriteGenre: engine.pickFrom(locale.band.genre),
      address: inventAddress(engine, locale),
      createdAt: dayBefore(this.refDate, age),
      lastSeenAt: seen === null ? null : dayBefore(this.refDate, seen),
      active: engine.bool(0.85),
    };
  }

  /** A list of users with unique e-mail addresses; namesakes get a number once the names run out. */
  users(count = 10, options: { role?: UserRole } = {}): User[] {
    return this.engine.unique(() => this.user(options), {
      count,
      maxAttempts: count * 10,
      key: (u) => u.email,
      numbered: (u, turn) => ({ ...u, email: u.email.replace("@", `${turn}@`) }),
    });
  }
}

/** YYYY-MM-DD, `days` before `refDate`. */
function dayBefore(refDate: Date, days: number): string {
  return new Date(refDate.getTime() - days * DAY).toISOString().slice(0, 10);
}
