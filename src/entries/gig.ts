import { GigModule } from "../modules/gig.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/gig.js";
export type { GigModule };

/** The gig module on its own, seeded like a full faker. */
export function createGig(options?: ModuleOptions): GigModule {
  const { engine, locale, refDate } = setup(options);
  return new GigModule(engine, () => locale, refDate);
}
