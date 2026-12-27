import { HandleModule } from "../modules/handle.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/handle.js";
export type { HandleModule };

/** The handle module on its own, seeded like a full faker. */
export function createHandle(options?: ModuleOptions): HandleModule {
  const { engine, locale } = setup(options);
  return new HandleModule(engine, () => locale);
}
