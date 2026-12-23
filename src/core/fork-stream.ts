import type { Engine } from "./engine.js";

/** A module's own forked stream, started over whenever the parent engine is reseeded. */
export function forkStream(parent: Engine, label: string): () => Engine {
  let stream: Engine | undefined;
  let generation = -1;
  return () => {
    if (!stream || generation !== parent.generation) {
      stream = parent.fork(label);
      generation = parent.generation;
    }
    return stream;
  };
}
