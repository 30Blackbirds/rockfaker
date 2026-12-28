import { NumberModule } from "../modules/number.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/number.js";
export type { NumberModule };

/** The number module on its own, seeded like a full faker. */
export function createNumber(options?: ModuleOptions): NumberModule {
  const { engine } = setup(options);
  return new NumberModule(engine);
}
