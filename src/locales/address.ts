import type { LocaleCode } from "../core/types.js";

/** Invented street names, all music wordplay. */
export const streetNames: Record<LocaleCode, string[]> = {
  en: [
    "Paranoid Boulevard", "Stairway Lane", "Cowbell Court", "Feedback Road", "Encore Avenue", "Power Chord Street",
    "Backbeat Terrace", "Vinyl Crescent", "Soundcheck Row", "Middle Eight Mews", "Overdrive Drive", "Fade Out Close",
  ],
  da: [
    "Riffgade", "Koklokkevej", "Feedbackstræde", "Ekstranummervej", "Trommesolo Allé", "Omkvædsgade",
    "Baglinjen", "Vinylvænget", "Lydprøvevej", "Mellemstykket", "Fuzzpedalvej", "Sidste Akkord",
  ],
  sv: [
    "Riffgatan", "Koskällevägen", "Rundgångsgränd", "Extranummervägen", "Trumsoloallén", "Refränggatan",
    "Baktaktsbacken", "Vinylstigen", "Ljudprovsvägen", "Mellanspelsgränd", "Fuzzpedalsvägen", "Sista Ackordet",
  ],
};

/** `#` is a digit. */
export const postalPatterns: Record<LocaleCode, string> = { en: "#####", da: "####", sv: "### ##" };
