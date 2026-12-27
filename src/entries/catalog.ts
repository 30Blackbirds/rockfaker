import { CatalogModule } from "../modules/catalog.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/catalog.js";
export type { CatalogModule };

/** The catalog module on its own, seeded like a full faker. */
export function createCatalog(options?: ModuleOptions): CatalogModule {
  const { engine, locale, refDate } = setup(options);
  return new CatalogModule(engine, () => locale, refDate);
}
