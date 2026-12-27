import { TimeModule } from "../modules/time.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/time.js";
export type { TimeModule };

/** The time module on its own, seeded like a full faker. */
export function createTime(options?: ModuleOptions): TimeModule {
  const { engine, refDate } = setup(options);
  return new TimeModule(engine, refDate);
}
