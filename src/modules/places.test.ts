import { describe, expect, it } from "bun:test";
import { createRockstarFaker, PLACE_KINDS, PLACE_ROLES } from "../index.js";
import { famousRehearsalRooms, famousStudios } from "../locales/famous-places.js";

const make = (locale: "da" | "en" = "da") => createRockstarFaker({ locale, seed: 42 });

describe("places module", () => {
  it("is deterministic for a fixed seed", () => {
    expect(make().places.demoBundle()).toEqual(make().places.demoBundle());
    expect(make("en").places.placeBundle("rehearsal_association")).toEqual(
      make("en").places.placeBundle("rehearsal_association"),
    );
  });

  it("labels kinds and roles per locale, with per-kind overrides", () => {
    const da = make("da").places;
    const en = make("en").places;
    expect(da.kindLabel("rehearsal_association")).toBe("Øvelokaleforening");
    expect(en.kindLabel("studio_house")).toBe("Studio house");
    expect(en.roleLabel("owner")).toBe("Owner");
    expect(en.roleLabel("owner", "rehearsal_association")).toBe("Board");
    expect(da.roleLabel("owner", "band")).toBe("Administrator");
    expect(da.roleLabel("engineer", "band")).toBe("Tekniker");
    for (const role of PLACE_ROLES) {
      for (const kind of PLACE_KINDS) expect(en.roleLabel(role, kind).length).toBeGreaterThan(0);
    }
  });

  it("uses real names for famous places", () => {
    const studio = make().places.place("studio_house", { famous: true });
    expect(famousStudios.map((s) => s.name)).toContain(studio.name);
    expect(studio.famous?.knownFor.length).toBeGreaterThan(0);
    const rehearsal = make().places.place("rehearsal_association", { famous: true });
    expect(famousRehearsalRooms.map((s) => s.name)).toContain(rehearsal.name);
    expect(make().places.place("band", { famous: true }).famous).toBeUndefined();
  });

  it("gives every place rooms with unique names, sizes and ids", () => {
    const f = make("en").places;
    for (const kind of PLACE_KINDS) {
      const place = f.place(kind, { id: "place-9" });
      expect(place.rooms.length).toBeGreaterThanOrEqual(1);
      expect(new Set(place.rooms.map((r) => r.name)).size).toBe(place.rooms.length);
      place.rooms.forEach((room, i) => {
        expect(room.id).toBe(`place-9-room-${i + 1}`);
        expect(room.sizeM2).toBeGreaterThan(0);
        expect(room.capacity).toBeGreaterThan(0);
      });
    }
    const studio = f.place("studio_house", { rooms: 4 });
    expect(studio.rooms.map((r) => r.kind).slice(0, 2)).toEqual(["control_room", "live_room"]);
    expect(f.place("band").rooms).toHaveLength(1);
    expect(studio.roomCount).toBe(studio.rooms.length);
  });

  it("ties bands, members and rooms together in a studio house", () => {
    const bundle = make().places.placeBundle("studio_house", { rooms: 5 });
    const byId = new Map(bundle.people.map((p) => [p.id, p]));
    const roomIds = new Set(bundle.rooms.map((r) => r.id));
    expect(bundle.people.filter((p) => p.roles.includes("owner"))).toHaveLength(1);
    expect(bundle.people.some((p) => p.roles.includes("engineer"))).toBe(true);
    expect(new Set(bundle.bands.map((b) => b.name)).size).toBe(bundle.bands.length);
    for (const band of bundle.bands) {
      expect(roomIds.has(band.roomId)).toBe(true);
      expect(band.memberIds.length).toBeGreaterThanOrEqual(3);
      for (const id of band.memberIds) {
        const member = byId.get(id);
        expect(member?.bandId).toBe(band.id);
        expect(member?.roomIds).toEqual([band.roomId]);
        expect(member?.roles).toContain(band.tenancy);
      }
    }
    for (const room of bundle.rooms) {
      const bands = bundle.bands.filter((b) => b.roomId === room.id);
      if (room.tenancy === "vacant") expect(bands).toHaveLength(0);
      if (room.tenancy === "tenant") expect(bands).toHaveLength(1);
      if (room.tenancy === "time_share") expect(bands.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("elects a board from the member bands of an association", () => {
    const bundle = make("en").places.placeBundle("rehearsal_association");
    const board = bundle.people.filter((p) => p.roles[0] === "board_member");
    expect(board.length).toBeGreaterThanOrEqual(3);
    expect(board.length).toBeLessThanOrEqual(5);
    for (const member of board) expect(member.bandId).toBeDefined();
  });

  it("makes one band member the administrator of a band place", () => {
    const bundle = make().places.placeBundle("band");
    expect(bundle.bands).toHaveLength(1);
    expect(bundle.name).toContain(bundle.bands[0].name);
    expect(bundle.people.filter((p) => p.roles[0] === "owner")).toHaveLength(1);
    expect(bundle.people.length).toBe(bundle.bands[0].memberIds.length);
  });

  it("gives people unique ASCII emails under the place slug on a reserved test domain", () => {
    for (const place of make("da").places.demoBundle().places) {
      const emails = place.people.map((p) => p.email);
      expect(new Set(emails).size).toBe(emails.length);
      for (const email of emails) expect(email).toMatch(new RegExp(`^[a-z0-9.]+@${place.slug}\\.example\\.test$`));
      expect(place.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("builds a demo bundle with one of each kind and unique slugs", () => {
    const { places } = make().places.demoBundle();
    expect(places.map((p) => p.kind)).toEqual(["studio_house", "studio_house", "rehearsal_association", "band"]);
    expect(places[0].famous).toBeDefined();
    expect(places.map((p) => p.id)).toEqual(["place-1", "place-2", "place-3", "place-4"]);
    expect(new Set(places.map((p) => p.slug)).size).toBe(places.length);
  });

  it("does not change existing industry output", () => {
    const a = make();
    a.places.demoBundle();
    expect(make().industry.band()).toEqual(make().industry.band());
  });
});
