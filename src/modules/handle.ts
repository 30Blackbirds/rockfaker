import { hashSeed, type Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { slugify } from "../core/text.js";
import type { RockstarLocale } from "../core/types.js";
import { IndustryModule } from "./industry.js";

export type BandPage = "tour" | "press" | "merch";

export type MailRole = "booking" | "merch" | "press" | "fanmail" | "roadie";

/** Reserved for testing (RFC 2606 / 6761): nothing generated here can reach a real host. */
const DOMAIN = "example.test";

const MAIL_ROLES: MailRole[] = ["booking", "merch", "press", "fanmail", "roadie"];
const PAGES: BandPage[] = ["tour", "press", "merch"];
const GEAR = ["amp", "riff", "snare", "fuzz", "wah", "reverb", "cowbell", "plectrum", "tremolo", "kickdrum"];
const HANDLE_ROLES = ["wrecker", "whisperer", "bandit", "wizard", "goblin", "gremlin", "apostle", "hoarder"];
const HANDLE_PUNS = ["stairway_to_snare", "smells_like_soundcheck", "enter_sandwich", "born_to_be_loud", "drop_d_forever"];
const AVATAR_THEMES = ["amp", "pedalboard", "vinyl", "cassette"];

/** A DNS-safe label; never empty. */
function label(text: string): string {
  return slugify(text).slice(0, 40).replace(/-+$/, "") || "b-side";
}

/** A handle built from gear and wordplay, drawn from the given engine. */
export function inventHandle(engine: Engine, locale: RockstarLocale): string {
  const roll = engine.next();
  if (roll < 0.4) return `${engine.pick(GEAR)}_${engine.pick(HANDLE_ROLES)}_${engine.int(1965, 1999)}`;
  if (roll < 0.7) {
    const name = slugify(engine.pickFrom(locale.person.firstName)).replace(/-/g, "_");
    return `shreddy_${name || "lemmy"}`;
  }
  if (roll < 0.85) return `${engine.pick(GEAR)}_${engine.pick(HANDLE_ROLES)}`;
  return engine.pick(HANDLE_PUNS);
}

/**
 * Internet identifiers with a music twist. Hosts are always under `example.test`, handles are
 * built from gear and wordplay, and the module draws from its own stream.
 */
export class HandleModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
  ) {
    this.stream = forkStream(parent, "handle");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** A fan or player handle such as "fuzz_wizard_1975" or "shreddy_lars". */
  stageHandle(): string {
    return inventHandle(this.engine, this.locale());
  }

  /** e.g. "booking@velvet-wolves.example.test". `for` is a band or stage name. */
  email(options: { for?: string; role?: MailRole } = {}): string {
    const name = options.for ?? new IndustryModule(this.engine, this.locale()).bandName();
    const role = options.role ?? this.engine.pick(MAIL_ROLES);
    return `${role}@${label(name)}.${DOMAIN}`;
  }

  /** e.g. "https://velvet-wolves.example.test/tour". */
  bandPage(band?: string, page?: BandPage): string {
    const name = band ?? new IndustryModule(this.engine, this.locale()).bandName();
    return `https://${label(name)}.${DOMAIN}/${page ?? this.engine.pick(PAGES)}`;
  }

  setlistUrl(band?: string): string {
    const name = band ?? new IndustryModule(this.engine, this.locale()).bandName();
    return `https://setlists.${DOMAIN}/${label(name)}/${this.engine.pattern("######")}`;
  }

  ticketUrl(band?: string): string {
    const name = band ?? new IndustryModule(this.engine, this.locale()).bandName();
    return `https://tickets.${DOMAIN}/${label(name)}/${this.engine.pattern("********")}`;
  }

  /** A themed seed for avatar generators. The same person id always gives the same string. */
  avatarSeed(personId?: string): string {
    const id = personId ?? this.engine.pattern("********");
    const hash = hashSeed(id);
    return `${AVATAR_THEMES[hash % AVATAR_THEMES.length]}-${hash.toString(36)}`;
  }

  /** e.g. "#wackenopenair2027". */
  hashtag(name?: string, year?: number): string {
    const subject = name ?? new IndustryModule(this.engine, this.locale()).bandName();
    return `#${label(subject).replace(/-/g, "")}${year ?? ""}`;
  }
}
