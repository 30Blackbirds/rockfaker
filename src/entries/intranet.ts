import { IntranetModule } from "../modules/intranet.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/intranet.js";
export type { IntranetModule };

/** The intranet module on its own, seeded like a full faker. */
export function createIntranet(options?: ModuleOptions): IntranetModule {
  const { engine, locale } = setup(options);
  return new IntranetModule(engine, locale);
}
