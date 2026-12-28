import { CompanyModule } from "../modules/company.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/company.js";
export type { CompanyModule };

/** The company module on its own, seeded like a full faker. */
export function createCompany(options?: ModuleOptions): CompanyModule {
  const { engine, locale, refDate } = setup(options);
  return new CompanyModule(engine, () => locale, refDate);
}
