import { describe, expect, it } from "bun:test";
import { createRockstarFaker } from "../index.js";
import en from "../locales/en/index.js";
import { Engine } from "../core/engine.js";
import { EducationModule } from "./education.js";

describe("education module", () => {
  it("produces stable courses for a fixed seed", () => {
    const a = createRockstarFaker({ locale: "da", seed: 42 });
    const b = createRockstarFaker({ locale: "da", seed: 42 });
    expect(a.education.courses(3)).toEqual(b.education.courses(3));
  });

  it("includes instructor and subject on each course", () => {
    const faker = createRockstarFaker({ locale: "da", seed: 1 });
    const [course] = faker.education.courses(1);
    expect(course.instructor.length).toBeGreaterThan(0);
    expect(course.subject.length).toBeGreaterThan(0);
    expect(course.id).toBe("course-1");
  });
});

describe("education demo data", () => {
  const make = () => createRockstarFaker({ locale: "da", seed: 42 });

  it("is deterministic for a fixed seed", () => {
    expect(make().education.demoBundle()).toEqual(make().education.demoBundle());
  });

  it("builds organisations with .localhost hostnames", () => {
    const orgs = make().education.organisations(2);
    expect(orgs).toHaveLength(2);
    for (const org of orgs) expect(org.hostname).toBe(`${org.slug}.localhost`);
    expect(new Set(orgs.map((o) => o.slug)).size).toBe(2);
  });

  it("builds members with roles and reserved test-domain emails", () => {
    const f = make();
    const [org] = f.education.organisations(1);
    const members = f.education.members(org, { admins: 1, teachers: 2, learners: 12 });
    expect(members.filter((m) => m.role === "admin")).toHaveLength(1);
    expect(members.filter((m) => m.role === "teacher")).toHaveLength(2);
    expect(members.filter((m) => m.role === "learner")).toHaveLength(12);
    for (const m of members) expect(m.email.endsWith(".example.test")).toBe(true);
    expect(new Set(members.map((m) => m.email)).size).toBe(members.length);
  });

  it("uses world-famous names with ASCII emails by default", () => {
    const f = make();
    const [org] = f.education.organisations(1);
    const members = f.education.members(org, { admins: 1, teachers: 2, learners: 12 });
    const names = new Set(members.map((m) => m.name));
    expect(names.size).toBe(members.length);
    for (const m of members) {
      expect(m.email).toMatch(/^[a-z0-9.]+@[a-z0-9-]+\.example\.test$/);
    }
    const danish = createRockstarFaker({ locale: "da", seed: 42 }).education.members(org, { admins: 0, teachers: 0, learners: 5 }, { names: "locale" });
    expect(danish).toHaveLength(5);
  });

  it("builds quizzes with 3-4 options and a valid correctIndex", () => {
    const f = make();
    for (let i = 0; i < 30; i++) {
      const quiz = f.education.quiz(`lesson-${i}`);
      expect(quiz.options.length).toBeGreaterThanOrEqual(3);
      expect(quiz.options.length).toBeLessThanOrEqual(4);
      expect(quiz.correctIndex).toBeGreaterThanOrEqual(0);
      expect(quiz.correctIndex).toBeLessThan(quiz.options.length);
    }
  });

  it("produces partial progress and stable timestamps", () => {
    const bundle = make().education.demoBundle();
    for (const org of bundle.organisations) {
      const learners = org.members.filter((m) => m.role === "learner").length;
      const quizzes = org.courses.reduce((n, c) => n + c.lessons.length, 0);
      expect(org.attempts.length).toBeGreaterThan(0);
      expect(org.attempts.length).toBeLessThan(learners * quizzes);
      for (const a of org.attempts) expect(a.answeredAt >= "2026-01-05T08:00:00.000Z").toBe(true);
    }
  });

  it("has demo data in every locale", () => {
    for (const locale of ["en", "da", "sv"] as const) {
      expect(createRockstarFaker({ locale, seed: 1 }).education.demoBundle().organisations).toHaveLength(2);
    }
  });

  it("throws a clear error for a locale without demo data", () => {
    const bare = { ...en, education: { ...en.education, organisation: undefined } };
    const education = new EducationModule(new Engine(1), bare);
    expect(() => education.organisations(1)).toThrow(/no demo education data/);
  });
});
