import { FansModule } from "../modules/fans.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/fans.js";
export type { FansModule };

/** The fans module on its own, seeded like a full faker. */
export function createFans(options?: ModuleOptions): FansModule {
  const { engine, locale, refDate } = setup(options);
  return new FansModule(engine, () => locale, refDate);
}
