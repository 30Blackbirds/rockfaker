import type { LocaleCode } from "../core/types.js";

/**
 * Numbers that reach no one. `#` is a digit.
 * en: 555-0100 to 555-0199 is reserved for fiction in North America; the area codes are music towns.
 * sv: 070-174 06 05 to 99 is set aside for fiction.
 * da: Danish subscriber numbers never start with 0.
 */
export const phonePatterns: Record<LocaleCode, string> = {
  da: "+45 00 ## ## ##",
  en: "+1-{area}-555-01##",
  sv: "+46 70 174 06 {nn}",
};

/** Detroit, Seattle, Austin, Nashville, Memphis, Cleveland, New York and Los Angeles. */
export const musicAreaCodes = ["313", "206", "512", "615", "901", "216", "212", "323"];
