import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { RockstarLocale } from "../core/types.js";
import { fanWords, type ChatRoomKind } from "../locales/fans.js";
import { inventHandle } from "./handle.js";

export type { ChatRoomKind };

export interface ForumThread {
  title: string;
  category: string;
  author: string;
  replies: number;
  minutesAgo: number;
  pinned: boolean;
}

export interface RoomChat {
  room: ChatRoomKind;
  author: string;
  text: string;
  minutesAgo: number;
}

const ROOMS: ChatRoomKind[] = ["tour", "label", "fans"];

/** Forum threads and group chats outside the house; `intranet` covers the house itself. */
export class CommunityModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
  ) {
    this.stream = forkStream(parent, "community");
  }

  private get engine(): Engine {
    return this.stream();
  }

  thread(): ForumThread {
    const engine = this.engine;
    const locale = this.locale();
    const { category, titles } = engine.pick(fanWords[locale.code === "da" ? "da" : "en"].threads);
    return {
      title: engine.pick(titles),
      category,
      author: inventHandle(engine, locale),
      replies: engine.int(0, 99),
      minutesAgo: engine.int(1, 10_080),
      pinned: engine.bool(0.1),
    };
  }

  /** One message in a tour, label or fan chat. */
  message(room?: ChatRoomKind): RoomChat {
    const engine = this.engine;
    const locale = this.locale();
    const kind = room ?? engine.pick(ROOMS);
    if (!ROOMS.includes(kind)) throw new Error(`Off beat: unknown room kind "${kind}"`);
    return {
      room: kind,
      author: inventHandle(engine, locale),
      text: engine.pick(fanWords[locale.code === "da" ? "da" : "en"].chat[kind]),
      minutesAgo: engine.int(1, 1440),
    };
  }
}
