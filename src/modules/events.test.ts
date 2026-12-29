import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";
import { EVENT_TYPES, type EventType } from "./events.js";

const LOCALES = ["da", "en", "sv"] as const;
const faker = (locale: (typeof LOCALES)[number] = "en") => createRockstarFaker({ seed: 42, locale, refDate: "2026-01-01" });

describe("events", () => {
  test("lists are soonest first, unique and upcoming", () => {
    for (const locale of LOCALES) {
      const list = faker(locale).events.events(50);
      expect(new Set(list.map((e) => e.id)).size).toBe(50);
      expect(list.map((e) => e.startsAt)).toEqual(list.map((e) => e.startsAt).sort());
      for (const event of list) {
        expect(event.startsAt > "2026-01-01").toBe(true);
        expect(event.startsAt < "2026-04-02").toBe(true);
        expect(event.endsAt > event.startsAt).toBe(true);
      }
    }
  });

  test("people are distinct, reach only example.test and fit the room", () => {
    for (const event of faker("da").events.events(30)) {
      const emails = [event.organizer, ...event.attendees].map((p) => p.email);
      expect(new Set(emails).size).toBe(emails.length);
      for (const email of emails) expect(email).toEndWith("@example.test");
      expect(event.attendees.length).toBeGreaterThanOrEqual(2);
      expect(event.capacity).toBeGreaterThanOrEqual(event.attendees.length);
    }
  });

  test("a type can be asked for", () => {
    const { events } = faker("sv");
    for (const type of EVENT_TYPES) expect(events.event({ type }).type).toBe(type);
    expect(events.title({ type: "meeting" }).length).toBeGreaterThan(1);
    expect(events.location().length).toBeGreaterThan(1);
  });

  test("an unknown type is refused", () => {
    expect(() => faker().events.event({ type: "nap" as EventType })).toThrow("Off beat");
    expect(() => faker().events.title({ type: "nap" as EventType })).toThrow("Off beat");
  });
});
