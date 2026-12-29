import { WorkspaceModule } from "../modules/workspace.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/workspace.js";
export type { WorkspaceModule };

/** The workspace module on its own, seeded like a full faker. */
export function createWorkspace(options?: ModuleOptions): WorkspaceModule {
  const { engine, locale, refDate } = setup(options);
  return new WorkspaceModule(engine, () => locale, refDate);
}
