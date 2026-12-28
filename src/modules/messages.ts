import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import { slugify } from "../core/text.js";
import type { LocaleCode, RockstarLocale } from "../core/types.js";
import { messageWords, type MessageWords } from "../locales/messages.js";
import { inventHandle } from "./handle.js";
import { inventPhone } from "./phone.js";

export type MessageChannel = "email" | "chat" | "sms";

export const MESSAGE_CHANNELS: MessageChannel[] = ["email", "chat", "sms"];

export interface MessageParty {
  name: string;
  /** An e-mail address under example.test, a chat handle or a phone number that reaches no one. */
  address: string;
}

export interface Message {
  id: string;
  channel: MessageChannel;
  from: MessageParty;
  to: MessageParty;
  /** Null for chat and text messages. */
  subject: string | null;
  body: string;
  /** ISO 8601, within the 30 days before `refDate`. */
  sentAt: string;
  read: boolean;
}

export interface Notification {
  id: string;
  level: MessageWords["notifications"][number]["level"];
  title: string;
  body: string;
  /** ISO 8601, within the 30 days before `refDate`. */
  createdAt: string;
  read: boolean;
}

const MONTH_SECONDS = 30 * 86_400;

/**
 * E-mails, chat and text messages and notifications for any app: musicians write about soundchecks and
 * setlists. The module draws from its own stream.
 */
export class MessagesModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "messages");
  }

  private get engine(): Engine {
    return this.stream();
  }

  /** One message; e-mail is the most common channel. */
  message(options: { channel?: MessageChannel } = {}): Message {
    const engine = this.engine;
    const locale = this.locale();
    if (options.channel !== undefined && !MESSAGE_CHANNELS.includes(options.channel)) {
      throw new Error(`Off beat: unknown channel "${options.channel}"`);
    }
    const channel =
      options.channel ??
      engine.weightedPick<MessageChannel>([
        { value: "email", weight: 5 },
        { value: "chat", weight: 3 },
        { value: "sms", weight: 2 },
      ]);
    const words = messageWords[locale.code as LocaleCode];
    const from = inventParty(engine, locale, channel);
    const to = inventParty(engine, locale, channel);
    const mail = channel === "email" ? engine.pick(words.emails) : null;
    return {
      id: `msg-${engine.pattern("######")}`,
      channel,
      from: from.party,
      to: to.party,
      subject: mail?.subject ?? null,
      body: mail ? mail.body.replace("{name}", () => to.firstName) : engine.pick(words.short),
      sentAt: before(engine, this.refDate),
      read: engine.bool(0.7),
    };
  }

  /** A list of messages with unique ids, newest first. */
  messages(count = 10, options: { channel?: MessageChannel } = {}): Message[] {
    return this.engine
      .unique(() => this.message(options), { count, maxAttempts: count * 10, key: (m) => m.id })
      .sort((a, b) => b.sentAt.localeCompare(a.sentAt));
  }

  /** An e-mail subject. */
  subject(): string {
    return this.engine.pick(messageWords[this.locale().code as LocaleCode].emails).subject;
  }

  /** A short chat or text message. */
  text(): string {
    return this.engine.pick(messageWords[this.locale().code as LocaleCode].short);
  }

  /** An in-app notification. */
  notification(): Notification {
    const engine = this.engine;
    const words = messageWords[this.locale().code as LocaleCode];
    const { level, title, body } = engine.pick(words.notifications);
    return {
      id: `ntf-${engine.pattern("######")}`,
      level,
      title,
      body,
      createdAt: before(engine, this.refDate),
      read: engine.bool(0.5),
    };
  }
}

function inventParty(engine: Engine, locale: RockstarLocale, channel: MessageChannel): { firstName: string; party: MessageParty } {
  const firstName = engine.pickFrom(locale.person.firstName);
  const name = `${firstName} ${engine.pickFrom(locale.person.lastName)}`;
  const address =
    channel === "email"
      ? `${slugify(name).replace(/-/g, ".") || "roadie"}@example.test`
      : channel === "chat"
        ? inventHandle(engine, locale)
        : inventPhone(engine, locale);
  return { firstName, party: { name, address } };
}

/** An ISO 8601 time in the 30 days before `refDate`. */
function before(engine: Engine, refDate: Date): string {
  return new Date(refDate.getTime() - engine.int(1, MONTH_SECONDS) * 1000).toISOString();
}
