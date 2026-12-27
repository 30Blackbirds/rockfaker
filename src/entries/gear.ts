import { GearModule } from "../modules/gear.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/gear.js";
export type { GearModule };

/** The gear module on its own, seeded like a full faker. */
export function createGear(options?: ModuleOptions): GearModule {
  const { engine, locale, refDate } = setup(options);
  return new GearModule(engine, () => locale, refDate);
}
