import { WorldModule } from "../modules/world.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/world.js";
export type { WorldModule };

/** The world module on its own, seeded like a full faker. */
export function createWorld(options?: ModuleOptions): WorldModule {
  const { engine } = setup(options);
  return new WorldModule(engine);
}
