import { Engine } from "../core/engine.js";
import { locales, parseRefDate } from "../core/options.js";
import type { LocaleCode } from "../core/types.js";

export interface ModuleOptions {
  locale?: LocaleCode;
  seed?: number;
  /** Date that relative dates are counted from. Defaults to DEFAULT_REF_DATE. */
  refDate?: Date | string;
}

export function setup(options: ModuleOptions = {}) {
  return {
    engine: new Engine(options.seed),
    locale: locales[options.locale ?? "en"],
    refDate: new Date(parseRefDate(options.refDate)),
  };
}
