## Final Project Milestone 4: Final Submission

This is the final milestone of your CIS 133JS capstone project (and our course final exam). Across
the term you wrote a [proposal](../week4/week4-assignment-project-proposal.md), planned your
[design and module layout](../week7/week7-assignment-design-document.md), and verified your
[test deployment to CloudFront](../week9/week9-assignment-test-deployment.md). Now you will submit
your complete, tested, and deployed application for code review and approval.

If you want a reference for how all the pieces fit together, look at my
[Victoria and Albert Museum Art Browser](../../examples/final-project/README.md). Your project
doesn't need to look like mine, and it doesn't need routing if a single view fits your app better,
but it should show the same habits around modules, error handling, loading state, and tests.

Submit the URL of your Pull Request on Canvas by **Monday, December 7, 2026 at 11:59 PM**, and tag
**artzte** as reviewer.

---

### Finals Week Review Schedule

Milestone 4 has three dates during Finals Week:

1. **Monday, December 7, 2026 (11:59 PM) — Initial Pull Request**:
   - Open your Pull Request against `main` with your complete, working application in
     `projects/final/`.
   - Tag **artzte** as reviewer.
   - Make sure your live app is running at `https://d2zap10oyizxcd.cloudfront.net/<your-last-name>`.
   - Submit the PR URL on Canvas.
2. **Wednesday, December 9, 2026 — Instructor Review Comments**:
   - I will review your code and your deployed app and leave comments on your Pull Request by
     Wednesday.
3. **Friday, December 11, 2026 — Revisions & Final PR Approval**:
   - Push commits to your PR branch addressing the review feedback, reply to comments where helpful,
     and confirm `npm run check` and the CloudFront deployment are still green.
   - Final PR approval from me is required by Friday, December 11.

---

### Requirements

Your submitted application in `projects/final/` must meet all of the following:

1. **Vanilla JavaScript**:
   - No UI frameworks (React, Vue, Svelte, Angular, etc.).
   - Small utility libraries for other jobs, such as a client-side router (for example, Navigo), are
     fine, but rendering the DOM and handling user interactions must be your own vanilla JS.
2. **ES Modules (minimum 4 modules)**:
   - Organize your code under `src/` into at least four ES modules with clear separation of concerns
     (for example: API client, data model/class, rendering helpers, and main app/event wiring).
   - No leaking globals; share code explicitly with `import` and `export`.
3. **ES6 Class (minimum 1 class)**:
   - Include at least one ES6 `class` modeling a meaningful entity or stateful service in your app.
4. **Public API via `fetch`**:
   - Make at least one `fetch` call to a real public API that works directly from the browser (open
     CORS, no local dev proxy required).
   - Always check `response.ok` before parsing the response body, and handle failures with
     `try/catch`.
5. **Event-Driven UI (minimum 3 distinct user interactions)**:
   - Support at least three distinct user interactions (for example: submitting a search form,
     filtering or sorting results, clicking an item to view details, toggling favorites, or
     resetting a view).
   - Use clean event handling (`addEventListener`, `preventDefault()` on forms, event delegation
     where elements are re-rendered).
6. **Loading, Empty, and Error States**:
   - Account for loading in some way so the user isn't confused by a pending request and overlapping
     async requests can't race (for example, show a loading indicator and ignore new input while a
     request is running).
   - Handle empty results distinctly from errors, and show a clear error message in the DOM if a
     network request fails or returns a non-OK status.
7. **Unit Tests (Vitest)**:
   - Write Vitest tests covering your non-DOM business logic (data transformations, URL builders,
     class methods, validation, state helpers, and your fetch wrapper).
   - Tests must not call the live API. Stub `fetch` (for example with `vi.stubGlobal()`) or mock
     your API module, as we did in Week 11.
8. **Build & Quality Checks**:
   - Your project must run with `npm start` (or `npm run dev`), `npm run build`, and `npm test`.
   - All four checks in `npm run check` must pass cleanly:
     - `npm run lint`
     - `npm run format:check`
     - `npm test`
     - `npm run build`
9. **Live Deployment on CloudFront**:
   - Your app must deploy via `.github/workflows/deploy-final.yml` and work at
     `https://d2zap10oyizxcd.cloudfront.net/<your-last-name>`.
   - If you use a client-side router such as Navigo, pass `import.meta.env.BASE_URL` as the root so
     routes work both locally and under `/<your-last-name>/` (see
     [`infra/README.md`](../../infra/README.md)).
10. **Updated `projects/final/README.md`**:
    - Update your README so it accurately describes what you built. If you dropped a feature or
      changed your design from Milestones 1 and 2, add a short note explaining what changed (see the
      note at the top of the [V&A Art Browser README](../../examples/final-project/README.md) for an
      example).
    - The deployment workflow publishes your README at
      `https://d2zap10oyizxcd.cloudfront.net/<your-last-name>/readme.html`, and the
      [class directory](https://d2zap10oyizxcd.cloudfront.net/) links to it, so your classmates can
      read about what you built.

---

### Pre-Submission Checklist

Before opening your Pull Request, walk through these quick checks:

- **Run `npm run check` locally** from inside `projects/final/`:
  ```bash
  cd projects/final
  npm run check
  ```
  If formatting fails, run `npm run format`. If linting fails, fix the reported ESLint issues (or
  try `npm run lint:fix`) and run `npm run check` again.
- **Test the live CloudFront URL, not just `localhost`:**
  - Open `https://d2zap10oyizxcd.cloudfront.net/<your-last-name>` in Chrome with DevTools open.
  - Check the **Console** tab for uncaught errors or warnings and the **Network** tab for 404s on
    assets or failed API requests.
  - Exercise every user interaction, an empty search/result state, and (if possible) a failed
    request.
  - If you use a client-side router, reload the page on a sub-route and try the browser Back and
    Forward buttons.
- **Run a GitHub Copilot PR review (optional, encouraged):**
  - As noted in the [syllabus](../syllabus/syllabus.md), you're encouraged to request a GitHub
    Copilot review on your PR before tagging me. Use its feedback to spot bugs or cleanup
    opportunities, and make the edits yourself.

---

### Steps to Complete & Submit

1. **Pull the latest course template and make sure your branch is up to date with `main`**:
   - The template has an updated `.github/workflows/deploy-final.yml` and a new
     `scripts/render-readme.mjs`, which publish your README with your app. Pull them onto `main` the
     same way you did in Week 9:
     ```bash
     git checkout main
     git pull origin main
     git fetch template
     git checkout template/main -- :/
     git commit -m "updates from course template"
     git push origin main
     ```
   - If you're working on a final project branch (such as `final` or `final-project`), merge `main`
     into it:
     ```bash
     git checkout <your-final-branch>
     git merge main
     ```
2. **Verify everything locally**:
   ```bash
   cd projects/final
   npm install
   npm run check
   npm start
   ```
3. **Commit and push your final changes**:
   ```bash
   git add projects/final
   git commit -m "feat(final): complete final project for Milestone 4 review"
   git push -u origin <your-final-branch>
   ```
4. **Verify the CloudFront deployment**:
   - Open your repository's **Actions** tab on GitHub and confirm **Deploy Final Project** finished
     with a green check mark. (If needed, run it manually from **Actions** → **Deploy Final
     Project** → **Run workflow** with your branch selected.)
   - Open `https://d2zap10oyizxcd.cloudfront.net/<your-last-name>` and test your live app.
5. **Open your Pull Request**:
   - On GitHub, open a Pull Request comparing your final project branch against `main`.
   - In the PR description, include your live CloudFront URL
     (`https://d2zap10oyizxcd.cloudfront.net/<your-last-name>`) and a brief summary of what works
     (plus any notes on how you departed from your design doc, if applicable).
   - Tag **artzte** as reviewer.
6. **Submit on Canvas**:
   - Paste your Pull Request URL into the Canvas assignment submission box by **Monday, December 7,
     2026 at 11:59 PM**.
7. **Complete the Finals Week review cycle**:
   - Watch for my initial review comments by **Wednesday, December 9**.
   - Push commits to the same PR branch to address the feedback, verify `npm run check` and the
     CloudFront deployment pass, and reply on the PR so I can approve it by **Friday, December 11**.

---

### Milestone 4 Rubric (100 Points)

| Criteria                          | Points | Description                                                                                                                          |
| :-------------------------------- | :----- | :----------------------------------------------------------------------------------------------------------------------------------- |
| **Architecture & Code Structure** | 20 pts | Vanilla JS (no UI frameworks), ≥4 ES modules with clear separation of concerns, ≥1 ES6 `class`, no leaking globals, updated README.  |
| **Public API & Async Handling**   | 25 pts | Live `fetch` integration with `response.ok` checks and `try/catch`, loading state preventing overlapping races, empty & error views. |
| **Interactivity & UX**            | 20 pts | ≥3 distinct event-driven user interactions, clean event handling, usable layout, and no console errors during normal use.            |
| **Testing & Build Checks**        | 20 pts | Vitest tests cover non-DOM logic with stubbed `fetch` (no live API calls), and `npm run check` passes cleanly.                       |
| **Deployment & Review Workflow**  | 15 pts | Live app works on CloudFront, initial PR opened by Mon Dec 7 with `artzte` tagged, review feedback addressed, approved by Fri 12/11. |

---

### Academic Integrity Reminder

As stated in the [syllabus](../syllabus/syllabus.md), all application code and tests in your Final
Project must be your own original work written for this course. You may use GitHub Copilot to review
your Pull Request and you may use AI tools for local IT/environment issues (Git, Node, WSL, etc.),
but you may not use generative AI to write your application or tests. If you're stuck on anything,
reach out to me at [eartzt2@cocc.edu](mailto:eartzt2@cocc.edu) — I'm glad to help.
