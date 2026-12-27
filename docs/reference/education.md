---
title: "Fake course, lesson and quiz data"
description: "Demo data for learning platforms: organisations, members, courses, lessons and quizzes."
---

# Education

Demo data for a learning platform, with a musical nod. Hostnames end in `.localhost` and e-mail in `example.test`.

## Courses, lessons and quizzes

Members carry famous musicians' names; quizzes are general music questions.

```ts
const [org] = faker.education.organisations(1);
faker.education.members(org, { admins: 1, teachers: 2, learners: 12 });
faker.education.lessons("course-1", 3);
faker.education.quiz("lesson-1");
faker.education.demoBundle();
```

<Try method="education.quiz" :args='["lesson-1"]' />
