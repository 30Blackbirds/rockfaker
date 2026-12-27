import { PersonModule } from "../modules/person.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/person.js";
export type { PersonModule };

/** The person module on its own, seeded like a full faker. */
export function createPerson(options?: ModuleOptions): PersonModule {
  const { engine, locale } = setup(options);
  return new PersonModule(engine, locale);
}
