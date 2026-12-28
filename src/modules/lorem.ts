import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { loremWords } from "../locales/lorem.js";
import { wholeNumber } from "./range.js";

/** Filler text made of music words in the locale's language; the module draws from its own stream. */
export class LoremModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
  ) {
    this.stream = forkStream(parent, "lorem");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** One word. */
  word(): string {
    return this.engine.pick(loremWords[this.locale().code as LocaleCode]);
  }

  /** Words separated by spaces. */
  words(count = 3): string {
    return Array.from({ length: wholeNumber(count, "count") }, () => this.word()).join(" ");
  }

  /** A sentence with a capital and a full stop; 4 to 10 words unless told otherwise. */
  sentence(wordCount?: number): string {
    const text = this.words(wordCount === undefined ? this.engine.int(4, 10) : wholeNumber(wordCount, "wordCount", 1));
    return `${text[0]!.toUpperCase()}${text.slice(1)}.`;
  }

  /** Sentences in a row. */
  paragraph(sentences = 3): string {
    return Array.from({ length: wholeNumber(sentences, "sentences") }, () => this.sentence()).join(" ");
  }
}
