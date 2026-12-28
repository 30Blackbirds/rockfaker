import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";
import { MESSAGE_CHANNELS, type MessageChannel } from "./messages.js";

const LOCALES = ["da", "en", "sv"] as const;
const faker = (locale: (typeof LOCALES)[number] = "en") => createRockstarFaker({ seed: 42, locale, refDate: "2026-01-01" });

describe("messages", () => {
  test("e-mails have a subject and reach only example.test", () => {
    for (const locale of LOCALES) {
      for (const message of faker(locale).messages.messages(30, { channel: "email" })) {
        expect(message.subject).not.toBeNull();
        expect(message.body).not.toContain("{name}");
        expect(message.body).toContain(message.to.name.split(" ")[0]);
        expect(message.from.address).toEndWith("@example.test");
        expect(message.to.address).toEndWith("@example.test");
      }
    }
  });

  test("chat and text messages have no subject", () => {
    const { messages } = faker();
    expect(messages.message({ channel: "chat" }).subject).toBeNull();
    expect(messages.message({ channel: "sms" }).from.address).toContain("555-01");
  });

  test("lists are newest first, unique and in the past", () => {
    const list = faker().messages.messages(50);
    expect(new Set(list.map((m) => m.id)).size).toBe(50);
    expect(list.map((m) => m.sentAt)).toEqual(list.map((m) => m.sentAt).sort().reverse());
    for (const message of list) {
      expect(MESSAGE_CHANNELS).toContain(message.channel);
      expect(message.sentAt < "2026-01-01").toBe(true);
    }
  });

  test("notifications and single values", () => {
    const { messages } = faker("sv");
    const notification = messages.notification();
    expect(notification.id).toMatch(/^ntf-\d{6}$/);
    expect(notification.createdAt < "2026-01-01").toBe(true);
    for (const value of [messages.subject(), messages.text(), notification.title, notification.body]) expect(value.length).toBeGreaterThan(1);
  });

  test("an unknown channel is refused", () => {
    expect(() => faker().messages.message({ channel: "pigeon" as MessageChannel })).toThrow("Off beat");
  });
});
