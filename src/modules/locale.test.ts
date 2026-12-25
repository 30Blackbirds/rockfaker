import { describe, expect, test } from "bun:test";
import { createRockstarFaker } from "../index.js";

describe("swedish locale", () => {
  test("every module method that works in Danish works in Swedish", () => {
    const run = (locale: "da" | "sv") => {
      const faker = createRockstarFaker({ locale, seed: 42 });
      return [
        faker.education.organisations(2),
        faker.education.lessons("course-1", 3),
        faker.education.quiz("lesson-1"),
        faker.places.demoBundle(),
        faker.intranet.notices(faker.places.placeBundle("studio_house"), []),
        faker.industry.band(),
        faker.catalog.discography(),
        faker.gear.rider(),
        faker.soundcheck.log(),
        faker.fans.merchOrder(),
        faker.community.message(),
      ];
    };
    expect(() => run("da")).not.toThrow();
    expect(() => run("sv")).not.toThrow();
  });

  test("speaks Swedish and reseeds the same way", () => {
    const faker = createRockstarFaker({ locale: "sv", seed: 1 });
    expect(faker.locale).toBe("sv");
    expect(faker.gear.rider()).toEqual(createRockstarFaker({ locale: "sv", seed: 1 }).gear.rider());
    expect(faker.places.kindLabel("rehearsal_association")).toBe("Replokalsförening");
    expect(faker.time.eraOf("Trallpunk")).toEqual({ genre: "Trallpunk", from: 1990, to: 2005 });
  });
});
