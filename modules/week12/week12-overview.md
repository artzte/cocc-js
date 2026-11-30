## Overview of Week 12: Final Project

Welcome to Finals Week. There is no new reading, no lecture, no quiz, and no weekly programming
assignment this week. Your only focus is finishing, testing, deploying, and getting approval on your
Final Project.

As covered in the [Week 4 Exam Writeup](../week4/week4-exam-writeup.md), the Final Project is our
final exam. It accounts for 40% of your course grade across four equal milestones, and Milestone 4
brings together everything from the term: ES modules, ES6 classes, DOM rendering, event handling,
asynchronous `fetch` calls, Vitest unit tests, and automated deployment to CloudFront.

---

### Finals Week Schedule

Unlike earlier milestones, Milestone 4 uses a review-and-approval schedule during Finals Week so we
have time for feedback and revisions before the term ends on Friday, December 11:

- **Monday, December 7, 2026 (11:59 PM) — Initial Pull Request**: Open your Pull Request against
  `main`, tag **artzte** as reviewer, confirm `npm run check` passes, and make sure your app is live
  at `https://d2zap10oyizxcd.cloudfront.net/<your-last-name>`. Submit your PR URL on Canvas.
- **Wednesday, December 9, 2026 — Instructor Review**: I will post initial code review comments on
  your Pull Request by Wednesday.
- **Friday, December 11, 2026 — Revisions & Final Approval**: Address the review comments, push your
  fixes, confirm the deployment workflow stays green, and get final PR approval from me by Friday.

> **Late work reminder:** Per the [syllabus](../syllabus/syllabus.md), I accept late work without
> penalty up until exam week. If you still have any missing weekly assignments or quizzes — or need
> to wrap up Week 11's Quiz 11 and Weather Search assignment (also due Monday, December 7) — please
> get those submitted right away. Remember that your one-time "bye week" applies to a weekly
> assignment only; all quizzes and all four Final Project milestones are required.

---

### Week 12 Activities & Materials

1. **Final Project Milestone 4 — Final Submission**:
   - Read the full requirements, checklist, and rubric in
     [Final Project Milestone 4: Final Submission](week12-assignment-final-project.md).
   - Open your initial PR by **Monday, December 7, 2026 at 11:59 PM**, and submit the PR URL on
     Canvas.
   - Address review feedback and secure PR approval by **Friday, December 11, 2026**.
2. **Reference Materials**:
   - [V&A Art Browser Final Project Example](../../examples/final-project/README.md) — my own
     completed project, as a reference for module layout, `fetch` error handling, loading state, and
     stubbed Vitest tests.
   - [Final Project Hosting and Deployment Guide](../../infra/README.md) — how the GitHub Actions
     workflow builds, checks, and deploys `projects/final` to CloudFront, including routing with
     `import.meta.env.BASE_URL`.
   - [Week 9 Test Deployment Instructions](../week9/week9-assignment-test-deployment.md) — if you
     still need to pull the deployment workflow from the course template or update `package.json`
     and `eslint.config.js`.
   - [Course Class Project Directory](https://d2zap10oyizxcd.cloudfront.net/) — where every
     student's deployed app is linked.
3. **Need Help?**:
   - Don't wait until Thursday night if you're stuck on a bug, a failing check, or a deployment
     issue. Email me at [eartzt2@cocc.edu](mailto:eartzt2@cocc.edu), drop into Zoom office hours
     (Tue/Thu 10–11am), or reach out to schedule a quick 1:1.

---

### Steps to Complete

1. Finish your application in `projects/final/` and update `projects/final/README.md` so it matches
   what you actually built.
2. Run `npm run check` locally (`lint`, `format:check`, `test`, and `build`) until all four pass.
3. Push your branch, confirm the **Deploy Final Project** GitHub Action succeeds, and test your app
   live at `https://d2zap10oyizxcd.cloudfront.net/<your-last-name>`.
4. Open a Pull Request against `main` with **artzte** tagged as reviewer and submit the PR URL on
   Canvas by **Monday, December 7 at 11:59 PM**.
5. Check your PR for my review comments on **Wednesday, December 9**, push your revisions, and get
   final approval by **Friday, December 11**.
6. Submit any remaining late weekly assignments or quizzes before the end of the term.

---

### Course Outcomes Supported

The Final Project demonstrates all four course outcomes:

- **CO1**: Implement scripts that rely on knowledge of Document Object Model (DOM) architecture and
  includes methods for manipulating DOM objects.
- **CO2**: Construct functions that effectively utilize variables, conditionals, loops, and arrays.
- **CO3**: Generate scripts that process user input and provide meaningful output.
- **CO4**: Plan and create scripts utilizing events and event handlers that respond to user inputs.
