import { BusinessModule } from "../modules/business.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/business.js";
export type { BusinessModule };

/** The business module on its own, seeded like a full faker. */
export function createBusiness(options?: ModuleOptions): BusinessModule {
  const { engine, locale, refDate } = setup(options);
  return new BusinessModule(engine, () => locale, refDate);
}
