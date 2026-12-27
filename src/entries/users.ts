import { UsersModule } from "../modules/users.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/users.js";
export type { UsersModule };

/** The users module on its own, seeded like a full faker. */
export function createUsers(options?: ModuleOptions): UsersModule {
  const { engine, locale, refDate } = setup(options);
  return new UsersModule(engine, () => locale, refDate);
}
