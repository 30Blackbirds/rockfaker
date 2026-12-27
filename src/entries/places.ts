import { PlacesModule } from "../modules/places.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/places.js";
export type { PlacesModule };

/** The places module on its own, seeded like a full faker. */
export function createPlaces(options?: ModuleOptions): PlacesModule {
  const { engine, locale } = setup(options);
  return new PlacesModule(engine, locale);
}
