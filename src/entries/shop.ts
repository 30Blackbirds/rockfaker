import { ShopModule } from "../modules/shop.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/shop.js";
export type { ShopModule };

/** The shop module on its own, seeded like a full faker. */
export function createShop(options?: ModuleOptions): ShopModule {
  const { engine, locale, refDate } = setup(options);
  return new ShopModule(engine, () => locale, refDate);
}
