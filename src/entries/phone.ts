import { PhoneModule } from "../modules/phone.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/phone.js";
export type { PhoneModule };

/** The phone module on its own, seeded like a full faker. */
export function createPhone(options?: ModuleOptions): PhoneModule {
  const { engine, locale } = setup(options);
  return new PhoneModule(engine, () => locale);
}
