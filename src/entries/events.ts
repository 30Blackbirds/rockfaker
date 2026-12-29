import { EventsModule } from "../modules/events.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/events.js";
export type { EventsModule };

/** The events module on its own, seeded like a full faker. */
export function createEvents(options?: ModuleOptions): EventsModule {
  const { engine, locale, refDate } = setup(options);
  return new EventsModule(engine, () => locale, refDate);
}
