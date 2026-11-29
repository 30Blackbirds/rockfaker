import type { Engine } from "../core/engine.js";
import type { RockstarLocale } from "../core/types.js";
import { PersonModule } from "./person.js";

export interface CourseFixture {
  id: string;
  slug: string;
  title: string;
  moduleTitle: string;
  subject: string;
  instructor: string;
}

export interface OrganisationFixture {
  id: string;
  slug: string;
  name: string;
  hostname: string;
}

export type MemberRole = "admin" | "teacher" | "learner";

export interface MemberFixture {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
}

export interface LessonFixture {
  id: string;
  courseId: string;
  title: string;
  slug: string;
  body: string;
  order: number;
}

export interface QuizFixture {
  id: string;
  lessonId: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface AttemptFixture {
  learnerId: string;
  quizId: string;
  correct: boolean;
  answeredAt: string;
}

export interface DemoBundleOptions {
  organisations?: number;
  admins?: number;
  teachers?: number;
  learners?: number;
  courses?: number;
  lessons?: number;
  attemptRate?: number;
}

/** Lowercase ASCII slug; Danish letters are transliterated. */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export class EducationModule {
  private person: PersonModule;

  constructor(
    private engine: Engine,
    private locale: RockstarLocale,
  ) {
    this.person = new PersonModule(engine, locale);
  }

  courseTitle(): string {
    return this.engine.pickFrom(this.locale.education.courseTitle);
  }

  moduleTitle(): string {
    return this.engine.pickFrom(this.locale.education.moduleTitle);
  }

  subject(): string {
    return this.engine.pickFrom(this.locale.education.subject);
  }

  course(index: number): CourseFixture {
    const ordinal = index + 1;
    return {
      id: `course-${ordinal}`,
      slug: `course-${ordinal}`,
      title: this.courseTitle(),
      moduleTitle: this.moduleTitle(),
      subject: this.subject(),
      instructor: this.person.fullName(),
    };
  }

  courses(count: number): CourseFixture[] {
    return Array.from({ length: count }, (_, index) => this.course(index));
  }

  private need<T>(value: T | undefined, what: string): T {
    if (value === undefined) {
      throw new Error(`locale "${this.locale.code}" has no demo education data (${what})`);
    }
    return value;
  }

  /** Organisations with `.localhost` hostnames (resolve to loopback, safe for local demos). */
  organisations(count: number): OrganisationFixture[] {
    const pool = this.engine.shuffle(this.need(this.locale.education.organisation, "organisation"));
    return Array.from({ length: count }, (_, index) => {
      const base = pool[index % pool.length];
      const round = Math.floor(index / pool.length);
      const slug = round === 0 ? base.slug : `${base.slug}-${round + 1}`;
      return {
        id: `org-${index + 1}`,
        slug,
        name: round === 0 ? base.name : `${base.name} ${round + 1}`,
        hostname: `${slug}.localhost`,
      };
    });
  }

  /** Members of an organisation (world-famous musician names by default); emails sit under `<org slug>.example.test` (reserved TLD). */
  members(
    org: Pick<OrganisationFixture, "id" | "slug">,
    counts: { admins: number; teachers: number; learners: number },
    options: { names?: "world" | "locale" } = {},
  ): MemberFixture[] {
    const roles: MemberRole[] = [
      ...Array<MemberRole>(counts.admins).fill("admin"),
      ...Array<MemberRole>(counts.teachers).fill("teacher"),
      ...Array<MemberRole>(counts.learners).fill("learner"),
    ];
    const used = new Set<string>();
    const world = (options.names ?? "world") === "world" ? this.locale.person.worldNames : undefined;
    const pool = world ? this.engine.shuffle(world) : undefined;
    return roles.map((role, index) => {
      const name = pool ? pool[index % pool.length] : this.person.fullName();
      const local = slugify(name).replace(/-/g, ".") || "member";
      let candidate = local;
      for (let n = 2; used.has(candidate); n++) candidate = `${local}${n}`;
      used.add(candidate);
      return {
        id: `${org.id}-user-${index + 1}`,
        name,
        email: `${candidate}@${org.slug}.example.test`,
        role,
      };
    });
  }

  /** Lessons for a course, in order, with short markdown bodies. */
  lessons(courseId: string, count: number): LessonFixture[] {
    const titles = this.engine.shuffle(this.need(this.locale.education.lessonTitle, "lessonTitle"));
    const bodies = this.engine.shuffle(this.need(this.locale.education.lessonBody, "lessonBody"));
    return Array.from({ length: count }, (_, index) => {
      const title = titles[index % titles.length];
      return {
        id: `${courseId}-lesson-${index + 1}`,
        courseId,
        title,
        slug: slugify(title),
        body: bodies[index % bodies.length],
        order: index + 1,
      };
    });
  }

  /** One multiple-choice quiz for a lesson (3-4 options, shuffled, correct index recorded). */
  quiz(lessonId: string): QuizFixture {
    const template = this.engine.pickFrom(this.need(this.locale.education.quiz, "quiz"));
    const distractors = this.engine.shuffle(template.distractors).slice(0, this.engine.int(2, 3));
    const options = this.engine.shuffle([template.answer, ...distractors]);
    return {
      id: `${lessonId}-quiz`,
      lessonId,
      question: template.question,
      options,
      correctIndex: options.indexOf(template.answer),
    };
  }

  /**
   * Quiz attempts so dashboards show partial progress. `rate` is the share of
   * learner/quiz pairs attempted; `correctRate` the share answered correctly.
   * Timestamps are derived from `since` (fixed default), never from the clock.
   */
  attempts(
    learners: Pick<MemberFixture, "id">[],
    quizzes: Pick<QuizFixture, "id">[],
    options: { rate?: number; correctRate?: number; since?: string } = {},
  ): AttemptFixture[] {
    const rate = options.rate ?? 0.6;
    const correctRate = options.correctRate ?? 0.7;
    const since = Date.parse(options.since ?? "2026-01-05T08:00:00.000Z");
    const result: AttemptFixture[] = [];
    for (const learner of learners) {
      for (const quiz of quizzes) {
        if (this.engine.next() >= rate) continue;
        result.push({
          learnerId: learner.id,
          quizId: quiz.id,
          correct: this.engine.next() < correctRate,
          answeredAt: new Date(since + this.engine.int(0, 60 * 24 * 30) * 60_000).toISOString(),
        });
      }
    }
    return result;
  }

  /** Whole demo dataset: organisations with members, courses, lessons, quizzes and attempts. */
  demoBundle(options: DemoBundleOptions = {}) {
    const { admins = 1, teachers = 2, learners = 12, lessons = 3, attemptRate = 0.6 } = options;
    const courseCount = options.courses ?? 4;
    const organisations = this.organisations(options.organisations ?? 2).map((org) => {
      const members = this.members(org, { admins, teachers, learners });
      const teacherNames = members.filter((m) => m.role === "teacher").map((m) => m.name);
      const courses = this.courses(courseCount).map((course, index) => {
        const id = `${org.id}-${course.id}`;
        const courseLessons = this.lessons(id, lessons).map((lesson) => ({
          ...lesson,
          quiz: this.quiz(lesson.id),
        }));
        return {
          ...course,
          id,
          slug: `${org.slug}-${course.slug}`,
          instructor: teacherNames.length > 0 ? teacherNames[index % teacherNames.length] : course.instructor,
          lessons: courseLessons,
        };
      });
      const quizzes = courses.flatMap((c) => c.lessons.map((l) => l.quiz));
      const attempts = this.attempts(
        members.filter((m) => m.role === "learner"),
        quizzes,
        { rate: attemptRate },
      );
      return { ...org, members, courses, attempts };
    });
    return { organisations };
  }
}
