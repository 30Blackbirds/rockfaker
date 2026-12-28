import { DateModule } from "../modules/date.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/date.js";
export type { DateModule };

/** The date module on its own, seeded like a full faker. */
export function createDate(options?: ModuleOptions): DateModule {
  const { engine, refDate } = setup(options);
  return new DateModule(engine, refDate);
}
