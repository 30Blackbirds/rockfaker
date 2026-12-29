import type { Engine } from "../core/engine.js";
import { forkStream } from "../core/fork-stream.js";
import type { RockstarLocale } from "../core/types.js";
import { CompanyModule, type Company } from "./company.js";
import { EventsModule, type CalendarEvent } from "./events.js";
import { MessagesModule, type Message } from "./messages.js";
import { UsersModule, type User } from "./users.js";

/** One company with its people and what they send and plan: every reference points inside the set. */
export interface Workspace {
  company: Company;
  /** E-mail addresses are on the company's domain; the first user is an admin. */
  users: User[];
  /** E-mail and chat between two of the users, newest first. */
  messages: Message[];
  /** Organized and attended by the users, soonest first. */
  events: CalendarEvent[];
}

export interface WorkspaceOptions {
  users?: number;
  messages?: number;
  events?: number;
}

const DEFAULTS = { users: 8, messages: 20, events: 10 };

/**
 * A linked data set for apps with several tables. It reuses the company, users, messages and events
 * modules on its own stream, so it changes none of their output.
 */
export class WorkspaceModule {
  private stream: () => Engine;

  constructor(
    parent: Engine,
    private locale: () => RockstarLocale,
    private refDate: Date,
  ) {
    this.stream = forkStream(parent, "workspace");
  }

  private get engine(): Engine {
    return this.stream();
  }

  workspace(options: WorkspaceOptions = {}): Workspace {
    const size = { ...DEFAULTS, ...options };
    for (const key of ["users", "messages", "events"] as const) {
      const lowest = key === "users" ? 2 : 0;
      if (!Number.isInteger(size[key]) || size[key] < lowest) {
        throw new Error(`Off beat: ${key} must be an integer of at least ${lowest}`);
      }
    }
    const engine = this.engine;
    const parts = [engine, this.locale, this.refDate] as const;
    const company = new CompanyModule(...parts).company();
    const host = company.email.slice(company.email.indexOf("@") + 1);

    const users = new UsersModule(...parts).users(size.users).map((user, index) => ({
      ...user,
      email: user.email.replace(/@.*$/, `@${host}`),
      role: index === 0 ? ("admin" as const) : user.role,
    }));
    const person = ({ name, email }: User) => ({ name, email });

    const mail = new MessagesModule(...parts);
    const draft = (): Message => {
      const [from, to] = engine.shuffle(users) as [User, User];
      const channel = engine.bool(0.6) ? "email" : "chat";
      const message = mail.message({ channel });
      const party = (user: User) => ({ name: user.name, address: channel === "email" ? user.email : user.handle });
      // The template greets an invented name; greet the real recipient instead.
      // A first name can be two words, so try the longest start of the invented name first.
      const words = message.to.name.split(" ");
      const invented = words.map((_, i) => words.slice(0, words.length - 1 - i).join(" ")).find((part) => part && message.body.includes(part));
      return {
        ...message,
        from: party(from),
        to: party(to),
        body: invented ? message.body.replace(invented, () => to.firstName) : message.body,
      };
    };
    const byId = <T extends { id: string }>(make: () => T, count: number) =>
      count === 0 ? [] : engine.unique(make, { count, maxAttempts: count * 10, key: (item) => item.id });
    const messages = byId(draft, size.messages).sort((a, b) => b.sentAt.localeCompare(a.sentAt));

    const calendar = new EventsModule(...parts);
    const plan = (): CalendarEvent => {
      const event = calendar.event();
      const [organizer, ...others] = engine.shuffle(users) as [User, ...User[]];
      const invited = others.slice(0, Math.max(1, Math.min(event.attendees.length, others.length)));
      const attendees = invited.map((user, i) => ({
        ...person(user),
        response: event.attendees[i % event.attendees.length]!.response,
      }));
      return {
        ...event,
        organizer: person(organizer),
        attendees,
        capacity: attendees.length + (event.capacity - event.attendees.length),
      };
    };
    const events = byId(plan, size.events).sort((a, b) => a.startsAt.localeCompare(b.startsAt));

    return { company, users, messages, events };
  }
}
