import { BandModule } from "../modules/band.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/band.js";
export type { BandModule };

/** The band module on its own, seeded like a full faker. */
export function createBand(options?: ModuleOptions): BandModule {
  const { engine, locale } = setup(options);
  return new BandModule(engine, locale);
}
