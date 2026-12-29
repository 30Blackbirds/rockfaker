import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

describe("workspace", () => {
  for (const locale of ["en", "da", "sv"] as const) {
    test(`${locale}: every reference points inside the set`, () => {
      for (let seed = 1; seed <= 50; seed++) {
        const faker = createRockstarFaker({ seed, locale });
        const { company, users, messages, events } = faker.workspace.workspace({ users: 5 });
        const host = company.email.split("@")[1]!;
        const emails = new Set(users.map((u) => u.email));
        const byAddress = new Map(users.flatMap((u) => [[u.email, u.name], [u.handle, u.name]] as const));
        expect(users).toHaveLength(5);
        expect(users[0]!.role).toBe("admin");
        expect(users.every((u) => u.email.endsWith(`@${host}`))).toBe(true);
        for (const message of messages) {
          expect(message.from.name).not.toBe(message.to.name);
          expect(byAddress.has(message.from.address)).toBe(true);
          expect(byAddress.has(message.to.address)).toBe(true);
          const greeting = /^(?:Hi|Hej) (.+?),/.exec(message.body);
          if (greeting) expect(message.to.name.startsWith(greeting[1]!)).toBe(true);
        }
        for (const event of events) {
          expect(emails.has(event.organizer.email)).toBe(true);
          expect(event.attendees.every((a) => emails.has(a.email) && a.email !== event.organizer.email)).toBe(true);
          expect(event.capacity).toBeGreaterThanOrEqual(event.attendees.length);
        }
      }
    });
  }

  test("sizes can be chosen and the same seed gives the same set", () => {
    const make = () => createRockstarFaker({ seed: 9 }).workspace.workspace({ users: 2, messages: 3, events: 0 });
    const set = make();
    expect([set.users.length, set.messages.length, set.events.length]).toEqual([2, 3, 0]);
    expect(make()).toEqual(set);
    expect(() => createRockstarFaker().workspace.workspace({ users: 1 })).toThrow("users");
  });
});
