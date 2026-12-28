import { LoremModule } from "../modules/lorem.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/lorem.js";
export type { LoremModule };

/** The lorem module on its own, seeded like a full faker. */
export function createLorem(options?: ModuleOptions): LoremModule {
  const { engine, locale } = setup(options);
  return new LoremModule(engine, () => locale);
}
