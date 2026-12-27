import { EducationModule } from "../modules/education.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/education.js";
export type { EducationModule };

/** The education module on its own, seeded like a full faker. */
export function createEducation(options?: ModuleOptions): EducationModule {
  const { engine, locale } = setup(options);
  return new EducationModule(engine, locale);
}
