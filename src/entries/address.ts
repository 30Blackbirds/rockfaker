import { AddressModule } from "../modules/address.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/address.js";
export type { AddressModule };

/** The address module on its own, seeded like a full faker. */
export function createAddress(options?: ModuleOptions): AddressModule {
  const { engine, locale } = setup(options);
  return new AddressModule(engine, () => locale);
}
