import { StringModule } from "../modules/string.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/string.js";
export type { StringModule };

/** The string module on its own, seeded like a full faker. */
export function createString(options?: ModuleOptions): StringModule {
  const { engine } = setup(options);
  return new StringModule(engine);
}
