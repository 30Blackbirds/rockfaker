/**
 * Rebuilds src/locales/discography.ts from MusicBrainz (CC0 data): `bun run scripts/generate-discography.ts`.
 * Only artist and album names are chosen here; everything else (years, members, albums, labels, tracks) comes from MusicBrainz.
 */
import { writeFileSync } from "node:fs";

type Entry = [name: string, genre: string, albums: string[], formed?: number];

const ARTISTS: Record<"en" | "da" | "sv", Entry[]> = {
  en: [
    ["Led Zeppelin", "Hard Rock", ["Led Zeppelin IV", "Physical Graffiti"]],
    ["Guns N' Roses", "Hard Rock", ["Appetite for Destruction", "Use Your Illusion I"]],
    ["Nirvana", "Grunge", ["Nevermind", "In Utero"]],
    ["AC/DC", "Hard Rock", ["Back in Black", "Highway to Hell"]],
    ["Black Sabbath", "Doom Metal", ["Paranoid", "Master of Reality"]],
    ["Motörhead", "Hard Rock", ["Ace of Spades", "Overkill"]],
    ["The Rolling Stones", "Blues Rock", ["Sticky Fingers", "Let It Bleed"]],
    ["Queen", "Classic Rock", ["A Night at the Opera", "News of the World"]],
    ["Foo Fighters", "Classic Rock", ["The Colour and the Shape", "Wasting Light"]],
    ["Red Hot Chili Peppers", "Funk Rock", ["Blood Sugar Sex Magik", "Californication"]],
    ["Blondie", "Punk Rock", ["Parallel Lines", "Eat to the Beat"]],
    ["The Runaways", "Punk Rock", ["The Runaways", "Queens of Noise"]],
    ["Nine Inch Nails", "Industrial Rock", ["Pretty Hate Machine", "The Downward Spiral"]],
    ["Rage Against the Machine", "Alternative Metal", ["Rage Against the Machine", "Evil Empire"]],
    ["Soundgarden", "Grunge", ["Superunknown", "Badmotorfinger"]],
    ["Pearl Jam", "Grunge", ["Ten", "Vs."]],
  ],
  da: [
    ["Metallica", "Thrash Metal", ["Ride the Lightning", "Master of Puppets"]],
    ["Aqua", "Pop", ["Aquarium", "Aquarius"]],
    ["D-A-D", "Hard Rock", ["No Fuel Left for the Pilgrims", "Riskin' It All"]],
    ["Gasolin’", "Dansk Rock", ["Gas 5", "Værsgo"]],
    ["Kashmir", "Alternativ Rock", ["Zitilites", "The Good Life"]],
    ["Volbeat", "Hard Rock", ["Guitar Gangsters & Cadillac Blood", "Beyond Hell / Above Heaven"]],
    ["Alphabeat", "Pop", ["This Is Alphabeat"]],
    ["Nephew", "Dansk Rock", ["USADSB", "Interkom kom ind"]],
    ["Mew", "Alternativ Rock", ["Frengers", "Mew and the Glass Handed Kites"]],
    ["The Raveonettes", "Indie Rock", ["Chain Gang of Love", "Lust Lust Lust"]],
    ["Iceage", "Punk Rock", ["New Brigade", "Plowing Into the Field of Love"]],
    ["Trentemøller", "Elektronisk", ["The Last Resort", "Into the Great Wide Yonder"], 1997],
    ["Sort Sol", "Alternativ Rock", ["Glamourpuss", "Black Box"]],
    ["TV-2", "Dansk Rock", ["Nutidens unge", "Verden er vidunderlig"]],
    ["Lukas Graham", "Pop", ["Lukas Graham"]],
  ],
  sv: [
    ["ABBA", "Schlagerpop", ["Arrival", "Super Trouper"]],
    ["Europe", "Hårdrock", ["The Final Countdown", "Out of This World"]],
    ["Roxette", "Poprock", ["Look Sharp!", "Joyride"]],
    ["Kent", "Alternativrock", ["Isola", "Hagnesta Hill"]],
    ["The Hives", "Garagerock", ["Veni Vidi Vicious", "Tyrannosaurus Hives"]],
    ["Ghost", "Hårdrock", ["Meliora", "Prequelle"]],
    ["Opeth", "Progressiv metal", ["Blackwater Park", "Ghost Reveries"]],
    ["Meshuggah", "Progressiv metal", ["Destroy Erase Improve", "obZen"]],
    ["In Flames", "Melodisk dödsmetall", ["The Jester Race", "Clayman"]],
    ["At the Gates", "Melodisk dödsmetall", ["Slaughter of the Soul"]],
    ["Bathory", "Black metal", ["Blood Fire Death", "Hammerheart"]],
    ["Entombed", "Dödsmetall", ["Left Hand Path", "Wolverine Blues"]],
    ["The Cardigans", "Poprock", ["First Band on the Moon", "Gran Turismo"]],
    ["Refused", "Hardcorepunk", ["The Shape of Punk to Come"]],
    ["Sabaton", "Power metal", ["The Art of War", "Carolus Rex"]],
    ["The Hellacopters", "Garagerock", ["Payin’ the Dues", "High Visibility"]],
    ["Broder Daniel", "Indierock", ["Broder Daniel Forever", "Cruel Town"]],
    ["Candlemass", "Doom metal", ["Epicus Doomicus Metallicus", "Nightfall"]],
  ],
};

const API = "https://musicbrainz.org/ws/2";

async function get(path: string): Promise<any> {
  for (let attempt = 1; ; attempt++) {
    await Bun.sleep(1200 + (attempt - 1) * 6000);
    const response = await fetch(`${API}/${path}${path.includes("?") ? "&" : "?"}fmt=json`, {
      headers: { "User-Agent": "generic-data-client/1.0" },
    });
    if (response.ok) return response.json();
    if (attempt === 10) throw new Error(`${response.status} for ${path}`);
  }
}

const plain = (text: string) => text.toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}\p{N}']+/gu, " ").trim();
const quote = (text: string) => text.replace(/["\\]/g, "\\$&");

async function artist(name: string): Promise<{ id: string; begin?: number; origin: { city: string; country: string } }> {
  const { artists } = await get(`artist?query=${encodeURIComponent(`artist:"${quote(name)}"`)}&limit=10`);
  const hit = artists.find((a: any) => plain(a.name) === plain(name)) ?? artists[0];
  if (!hit) throw new Error(`No artist ${name}`);
  return {
    id: hit.id,
    begin: Number(hit["life-span"]?.begin?.slice(0, 4)) || undefined,
    origin: { city: hit["begin-area"]?.name ?? hit.area?.name ?? "", country: hit.area?.name ?? "" },
  };
}

/** Lead vocals first, then an instrument, and backing vocals only when there is nothing else. */
function instrumentOf(attributes: Set<string>): string {
  const names = [...attributes]
    .filter((a) => !["original", "additional", "minor", "guest"].includes(a))
    .map((a) => a.replace(/ \(drum set\)$/, "").replace(/^electric (bass )?guitar$/, "$1guitar").replace("membranophone", "drums"));
  const rank = (a: string) =>
    a === "lead vocals" ? 0 : /^(guitar|bass guitar|drums|keyboard|bass)$/.test(a) ? 1 : a === "background vocals" ? 4 : /vocals/.test(a) ? 2 : 3;
  return names.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))[0] ?? "member";
}

/** The five longest-serving members, current ones first; a solo artist is their own only member. */
async function members(id: string, name: string): Promise<{ name: string; instrument: string }[]> {
  const data = await get(`artist/${id}?inc=artist-rels`);
  const found = new Map<string, { attributes: Set<string>; current: boolean; years: number }>();
  for (const relation of data.relations ?? []) {
    if (relation.type !== "member of band" || relation.direction !== "backward") continue;
    const entry = found.get(relation.artist.name) ?? { attributes: new Set<string>(), current: false, years: 0 };
    for (const attribute of relation.attributes) entry.attributes.add(attribute);
    const from = Number(relation.begin?.slice(0, 4)) || 0;
    const to = Number(relation.end?.slice(0, 4)) || new Date().getFullYear();
    entry.current ||= !relation.ended;
    entry.years += from ? to - from + 1 : 0;
    found.set(relation.artist.name, entry);
  }
  const list = [...found]
    .sort(([, a], [, b]) => Number(b.current) - Number(a.current) || b.years - a.years)
    .slice(0, 5)
    .map(([member, m]) => ({ name: member, instrument: instrumentOf(m.attributes) }));
  return list.length ? list : [{ name, instrument: "solo artist" }];
}

/** The listed albums, filled up to four with the artist's earliest other studio albums. */
async function groups(artistId: string, wanted: string[]): Promise<any[]> {
  const found = (await get(`release-group?artist=${artistId}&type=album&limit=100`))["release-groups"];
  const titles = new Set<string>();
  const studio = found
    .filter((g: any) => g["primary-type"] === "Album" && g["secondary-types"].length === 0 && g["first-release-date"])
    .sort((a: any, b: any) => a["first-release-date"].localeCompare(b["first-release-date"]))
    // Some artists have two albums of the same name; keep the first.
    .filter((g: any) => !titles.has(plain(g.title)) && titles.add(plain(g.title)));
  const picked: any[] = [];
  for (const title of wanted) {
    const hit = studio.find((g: any) => plain(g.title) === plain(title));
    if (hit) picked.push(hit);
    else problems.push(`no album "${title}" for ${artistId}`);
  }
  for (const group of studio) {
    if (picked.length >= 4) break;
    if (!picked.includes(group)) picked.push(group);
  }
  return picked.sort((a, b) => a["first-release-date"].localeCompare(b["first-release-date"]));
}

/** Tracks and label of the earliest official release of the album. */
async function record(group: any) {
  const { releases } = await get(`release?release-group=${group.id}&status=official&inc=media&limit=100`);
  const size = (r: any) => r.media.reduce((sum: number, m: any) => sum + m["track-count"], 0);
  // Earliest year; within it the shortest edition, to leave bonus tracks out.
  const release = releases
    .filter((r: any) => r.date && size(r) > 0)
    .sort((a: any, b: any) => a.date.slice(0, 4).localeCompare(b.date.slice(0, 4)) || size(a) - size(b))[0];
  if (!release) throw new Error(`No release of ${group.title}`);
  const full = await get(`release/${release.id}?inc=recordings+labels`);
  const seen = new Set<string>();
  const tracks: [string, number][] = [];
  for (const medium of full.media.filter((m: any) => m.format !== "DVD-Video")) {
    for (const track of medium.tracks ?? []) {
      const title = track.title.replace(/\s*[([](remaster|bonus|live|demo|mix)[^)\]]*[)\]]$/i, "");
      if (/^\[.*\]$/.test(title) || seen.has(title)) continue;
      seen.add(title);
      tracks.push([title, Math.round((track.length ?? 0) / 1000)]);
    }
  }
  const label = full["label-info"]?.map((i: any) => i.label?.name).find((n: string) => n && !n.startsWith("["));
  // MusicBrainz brackets titles of untitled albums.
  return { title: group.title.replace(/^\[(.*)\]$/, "$1"), released: group["first-release-date"], label: label ?? null, tracks };
}

const problems: string[] = [];
const out: Record<string, unknown[]> = {};
for (const [locale, entries] of Object.entries(ARTISTS)) {
  out[locale] = [];
  for (const [name, genre, wanted, formed] of entries) {
    try {
      const { id, begin, origin } = await artist(name);
      const lineup = await members(id, name);
      const albums = [];
      for (const group of await groups(id, wanted)) {
        try {
          albums.push(await record(group));
        } catch (error) {
          problems.push(`${name}: ${(error as Error).message}`);
        }
      }
      const year = formed ?? begin;
      if (!year || albums.length === 0) throw new Error("no year or no albums");
      out[locale]!.push({ name, genre, formed: year, origin, members: lineup, albums });
      console.log(locale, name, year, lineup.length, albums.map((a) => `${a.title} (${a.tracks.length}, ${a.label})`).join("; "));
    } catch (error) {
      problems.push(`${name}: ${(error as Error).message}`);
    }
  }
}

writeFileSync(
  new URL("../src/locales/discography.ts", import.meta.url),
  `import type { LocaleCode } from "../core/types.js";

/** Generated by scripts/generate-discography.ts from MusicBrainz (CC0). Do not edit by hand. */

export interface Release {
  title: string;
  /** YYYY, YYYY-MM or YYYY-MM-DD */
  released: string;
  label: string | null;
  /** Title and length in seconds (0 when unknown). */
  tracks: [string, number][];
}

export interface Artist {
  name: string;
  genre: string;
  formed: number;
  origin: { city: string; country: string };
  members: { name: string; instrument: string }[];
  albums: Release[];
}

export const discography: Record<LocaleCode, Artist[]> = ${JSON.stringify(out)};
`,
);
console.log(problems.length ? `PROBLEMS:\n${problems.join("\n")}` : "No problems");
