import { FestivalModule } from "../modules/festival.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/festival.js";
export type { FestivalModule };

/** The festival module on its own, seeded like a full faker. */
export function createFestival(options?: ModuleOptions): FestivalModule {
  const { engine, locale } = setup(options);
  return new FestivalModule(engine, () => locale);
}
