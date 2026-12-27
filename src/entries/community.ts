import { CommunityModule } from "../modules/community.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/community.js";
export type { CommunityModule };

/** The community module on its own, seeded like a full faker. */
export function createCommunity(options?: ModuleOptions): CommunityModule {
  const { engine, locale } = setup(options);
  return new CommunityModule(engine, () => locale);
}
