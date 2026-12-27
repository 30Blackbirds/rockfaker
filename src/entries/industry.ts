import { IndustryModule } from "../modules/industry.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/industry.js";
export type { IndustryModule };

/** The industry module on its own, seeded like a full faker. */
export function createIndustry(options?: ModuleOptions): IndustryModule {
  const { engine, locale } = setup(options);
  return new IndustryModule(engine, locale);
}
