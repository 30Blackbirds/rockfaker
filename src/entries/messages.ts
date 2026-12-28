import { MessagesModule } from "../modules/messages.js";
import { setup, type ModuleOptions } from "./setup.js";

export type { ModuleOptions };
export type * from "../modules/messages.js";
export type { MessagesModule };

/** The messages module on its own, seeded like a full faker. */
export function createMessages(options?: ModuleOptions): MessagesModule {
  const { engine, locale, refDate } = setup(options);
  return new MessagesModule(engine, () => locale, refDate);
}
