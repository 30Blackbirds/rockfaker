import { TourModule } from "../modules/tour.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/tour.js";
export type { TourModule };

/** The tour module on its own, seeded like a full faker. */
export function createTour(options?: ModuleOptions): TourModule {
  const { engine, locale, refDate } = setup(options);
  return new TourModule(engine, () => locale, refDate);
}
