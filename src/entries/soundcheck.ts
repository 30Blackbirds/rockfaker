import { SoundcheckModule } from "../modules/gig.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/gig.js";
export type { SoundcheckModule };

/** The soundcheck module on its own, seeded like a full faker. */
export function createSoundcheck(options?: ModuleOptions): SoundcheckModule {
  const { engine, locale } = setup(options);
  return new SoundcheckModule(engine, () => locale);
}
