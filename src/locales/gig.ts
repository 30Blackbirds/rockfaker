import type { LocaleCode } from "../core/types.js";
/** Touring words and routes. City names are real; venues and acts built on them are invented. */

export interface RouteCity {
  city: string;
  country: string;
}

export type Leg = "EU" | "UK" | "US";

const at = (country: string, ...cities: string[]): RouteCity[] => cities.map((city) => ({ city, country }));

/** Each route is in driving order, so a consecutive slice never doubles back. */
export const ROUTES: Record<Leg, RouteCity[]> = {
  EU: [
    ...at("Denmark", "Copenhagen"),
    ...at("Germany", "Hamburg"),
    ...at("Netherlands", "Amsterdam"),
    ...at("Belgium", "Brussels"),
    ...at("France", "Paris", "Lyon"),
    ...at("Italy", "Milan"),
    ...at("Austria", "Vienna"),
    ...at("Czech Republic", "Prague"),
    ...at("Germany", "Berlin"),
  ],
  UK: [
    ...at("United Kingdom", "Brighton", "London", "Birmingham", "Manchester", "Leeds", "Newcastle", "Glasgow", "Belfast"),
    ...at("Ireland", "Dublin"),
  ],
  US: at(
    "United States",
    "Boston", "New York", "Philadelphia", "Washington", "Nashville", "Austin", "Phoenix",
    "Los Angeles", "San Francisco", "Portland", "Seattle",
  ),
};

/** Sea crossings on the routes above, in either direction. */
export const FERRIES: [string, string][] = [
  ["Copenhagen", "Hamburg"],
  ["Glasgow", "Belfast"],
];

export type CrewRole = "tourManager" | "frontOfHouse" | "monitors" | "drumTech" | "merch";

export interface GigWords {
  crew: Record<CrewRole, string>;
  soundcheck: { source: string; notes: string[] }[];
}

export const gigWords: Record<LocaleCode, GigWords> = {
  en: {
    crew: {
      tourManager: "Tour manager",
      frontOfHouse: "Front of house engineer",
      monitors: "Monitor engineer",
      drumTech: "Drum tech",
      merch: "Merch seller",
    },
    soundcheck: [
      { source: "Kick", notes: ["more click, less Bonham", "boomy at 80 Hz, cut a little"] },
      { source: "Snare", notes: ["rattles in sympathy with the bass", "tuned, sounds like 1987 in a good way"] },
      { source: "Bass", notes: ["DI is fine, the amp is Lemmy loud", "low end eats the room"] },
      { source: "Guitar", notes: ["turn it down, yes, that much", "fizzy on top, roll off at 6 kHz"] },
      { source: "Vocals", notes: ["ring at 2 kHz notched out", "singer wants more reverb than a cathedral"] },
      { source: "Monitors", notes: ["drummer wants only cowbell", "wedge 2 hums in Drop D"] },
    ],
  },
  da: {
    crew: {
      tourManager: "Turnéleder",
      frontOfHouse: "Salstekniker",
      monitors: "Monitortekniker",
      drumTech: "Trommetekniker",
      merch: "Merch-sælger",
    },
    soundcheck: [
      { source: "Stortromme", notes: ["mere klik, mindre Bonham", "buldrer ved 80 Hz, skåret lidt ned"] },
      { source: "Lilletromme", notes: ["snerrer med, når bassen spiller", "stemt, lyder som 1987 på den gode måde"] },
      { source: "Bas", notes: ["DI er fin, forstærkeren er Lemmy-høj", "bunden æder rummet"] },
      { source: "Guitar", notes: ["skru ned, ja, så meget", "for skarp i toppen, dæmpet ved 6 kHz"] },
      { source: "Sang", notes: ["hyl ved 2 kHz fjernet", "sangeren vil have mere rumklang end en domkirke"] },
      { source: "Monitorer", notes: ["trommeslageren vil kun høre koklokke", "monitor 2 brummer i drop D"] },
    ],
  },
  sv: {
    crew: {
      tourManager: "Turnéledare",
      frontOfHouse: "PA-tekniker",
      monitors: "Monitortekniker",
      drumTech: "Trumtekniker",
      merch: "Merchförsäljare",
    },
    soundcheck: [
      { source: "Baskagge", notes: ["mer klick, mindre Bonham", "bullrar vid 80 Hz, drog ner lite"] },
      { source: "Virvel", notes: ["skallrar med när basen spelar", "stämd, låter 1987 på ett bra sätt"] },
      { source: "Bas", notes: ["DI:n är bra, förstärkaren är Lemmy-stark", "botten äter upp rummet"] },
      { source: "Gitarr", notes: ["skruva ner, ja, så mycket", "vass i toppen, dämpad vid 6 kHz"] },
      { source: "Sång", notes: ["rundgång vid 2 kHz bortfiltrerad", "sångaren vill ha mer reverb än en domkyrka"] },
      { source: "Monitorer", notes: ["trummisen vill bara höra koskälla", "monitor 2 brummar i drop D"] },
    ],
  },
};
