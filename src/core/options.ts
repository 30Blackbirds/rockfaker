import da from "../locales/da/index.js";
import en from "../locales/en/index.js";
import sv from "../locales/sv/index.js";
import type { LocaleCode, RockstarLocale } from "./types.js";

export const locales: Record<LocaleCode, RockstarLocale> = { en, da, sv };

/** Default reference date for relative dates. Fixed, so seeded output never depends on today. */
export const DEFAULT_REF_DATE = "2026-01-01T00:00:00.000Z";

export function parseRefDate(refDate: Date | string = DEFAULT_REF_DATE): number {
  const time = new Date(refDate).getTime();
  if (Number.isNaN(time)) throw new Error(`Off beat: invalid refDate "${String(refDate)}"`);
  return time;
}
