import { describe, expect, it } from "bun:test";
import { createRockstarFaker } from "../index.js";

const make = (locale: "da" | "en" = "da") => createRockstarFaker({ locale, seed: 42 });
const demo = (locale: "da" | "en" = "da") => {
  const places = make(locale).places.demoBundle().places;
  return { places, intranets: make(locale).intranet.demoBundle(places).intranets };
};

describe("intranet module", () => {
  it("is deterministic for a fixed seed", () => {
    expect(demo().intranets).toEqual(demo().intranets);
    expect(demo("en").intranets).toEqual(demo("en").intranets);
  });

  it("uses only ids the place fixture has", () => {
    const { places, intranets } = demo("en");
    intranets.forEach((intranet, i) => {
      const place = places[i];
      expect(intranet.placeId).toBe(place.id);
      const people = new Set(place.people.map((p) => p.id));
      const rooms = new Set([...place.rooms.map((r) => r.id), ...intranet.houseRooms.map((r) => r.id)]);
      for (const lease of intranet.leases) {
        expect(rooms.has(lease.roomId)).toBe(true);
        expect(people.has(lease.tenantId)).toBe(true);
      }
      for (const m of intranet.messages) {
        expect(rooms.has(m.roomId)).toBe(true);
        expect(people.has(m.authorId)).toBe(true);
      }
      for (const n of intranet.notices) {
        expect(people.has(n.authorId)).toBe(true);
        for (const id of n.roomIds) expect(rooms.has(id)).toBe(true);
      }
    });
  });

  it("gives only studio houses leases, one per studio let to one band", () => {
    const { places, intranets } = demo();
    intranets.forEach((intranet, i) => {
      if (places[i].kind !== "studio_house") expect(intranet.leases).toHaveLength(0);
      const roomIds = intranet.leases.map((l) => l.roomId);
      expect(new Set(roomIds).size).toBe(roomIds.length);
    });
  });

  it("puts a notice's end about three months ahead and a starting lease in the future", () => {
    for (const lease of demo().intranets.flatMap((x) => x.leases)) {
      if (lease.state === "notice") {
        expect(lease.endDayOffset).toBeGreaterThan(0);
        expect(lease.endDayOffset).toBeLessThanOrEqual(91);
      } else {
        expect(lease.endDayOffset).toBeUndefined();
      }
      expect(lease.startDayOffset > 0).toBe(lease.state === "starting");
    }
  });

  it("has pinned, urgent and audience-specific notices with channels", () => {
    const notices = demo().intranets[0].notices;
    expect(notices.some((n) => n.pinned && n.audience === "house")).toBe(true);
    expect(notices.some((n) => n.urgent && n.channels.includes("push"))).toBe(true);
    expect(notices.some((n) => n.audience === "tenants")).toBe(true);
    for (const n of notices) {
      expect(n.title).not.toMatch(/\{\w+\}/);
      expect(n.body).not.toMatch(/\{\w+\}/);
      expect(n.roomIds.length > 0).toBe(n.audience === "studios");
    }
  });

  it("versions the house rules with significant and minor changes", () => {
    const rules = make().intranet.rules();
    expect(rules.map((r) => r.version)).toEqual([1, 2, 3, 4]);
    expect(rules.map((r) => r.significant)).toEqual([true, false, true, false]);
    expect(new Set(rules.map((r) => r.text)).size).toBe(4);
  });

  it("writes messages oldest first and contact mail on example.test", () => {
    const { places, intranets } = demo();
    const ages = intranets[0].messages.map((m) => m.minutesAgo);
    expect([...ages].sort((a, b) => b - a)).toEqual(ages);
    expect(intranets[0].details.email).toBe(`kontakt@${places[0].slug}.example.test`);
  });
});
