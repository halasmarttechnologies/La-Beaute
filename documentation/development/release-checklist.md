# Release Checklist

Every change that reaches the live site goes through all seven stages below. `main` is the
production branch: Vercel deploys each push to it straight to `https://www.la-beaute.co.uk`.
Nothing is pushed to `main` directly, and nothing is merged or deployed without the owner's
approval.

Tick the stages in the pull request description. A stage that genuinely does not apply is
written down as "not applicable, because …" rather than skipped quietly.

---

## 1. Local development and code quality

- [ ] Work happens on a branch off `main`: `feature/<short-name>`, `fix/<short-name>` or
      `chore/<short-name>`. Never a commit on `main`.
- [ ] The change follows the existing architecture — content in `frontend/src/constants/`,
      wording in `frontend/src/i18n/messages/en.ts`, components stay presentational — and the
      [coding standards](coding-standards.md) and [naming conventions](naming-conventions.md).
- [ ] No dead code, commented-out blocks, unused exports, unused files or unused assets.
      `tests/constants/photos.test.ts` and `tests/constants/videos.test.ts` fail on an unused
      file in `public/images/` or `public/videos/` — keep it that way.
- [ ] No new dependency unless it earns its place; it is justified in the pull request.
      Install into the workspace that needs it (`npm install <pkg> --workspace=frontend`).
- [ ] No `console.log`, `console.debug`, `debugger`, `.only` or `.skip` left in the diff:

      ```bash
      git diff main... -- '*.ts' '*.tsx' | grep -nE '^\+.*(console\.(log|debug|trace)|debugger|\.(only|skip)\()'
      ```

- [ ] `npm run lint` and `npm run typecheck` pass with no errors and no new warnings.

## 2. Frontend testing

Run the site (`npm run dev`) and walk it. Automated tests do not replace this.

- [ ] **Pages** — every route renders: `/`, `/about`, `/services`, each of the 15
      `/services/<slug>` pages, `/blogs` and each post, `/book`, `/contact`, `/faq`,
      `/privacy`, `/terms`, `/accessibility`, and the 404 page.
- [ ] **Navigation** — navbar links, the Services mega-menu, the search drop-down, the
      small-screen menu (open, Escape, outside tap, follow a link), footer links, and the
      announcement bar.
- [ ] **Interactive elements** — carousels and their arrows, `<details>` disclosures, the
      gallery videos' play/pause, hover states on service cards.
- [ ] **Forms** — contact form (required fields, invalid email, invalid phone, image
      attachments, too many images, a disguised file, the confirmation state), the booking
      form on `/book` and from a service page link, and the newsletter sign-up. Check the
      error text, the kept values and the loading state of each.
- [ ] **Responsiveness** — 375 px (phone), 768 px (tablet), 1024 px (laptop) and 1440 px
      (desktop). Nothing overflows, nothing overlaps, tap targets stay reachable.
- [ ] **Browsers** — Chrome, Firefox, Safari and Edge. Check the hero video, the gallery
      videos and the sticky navbar in each; Safari is the one that breaks video.
- [ ] **Performance and images** — every photo goes through `next/image` with a declared
      width and height; below-the-fold media is lazy; videos keep to the limits in
      [frontend-architecture.md](../architecture/frontend-architecture.md) (60 s, 2 Mbit/s,
      `moov` first). Replacing a photo or video means **a new file name**.
- [ ] **Accessibility** — semantic landmarks, one `<h1>` per page, labelled form fields,
      alt text on meaningful images and `aria-hidden` on decorative ones, visible focus,
      the whole page reachable by keyboard, and reduced-motion respected.
- [ ] **SEO** — title and description present, unique and within length; canonical URL
      correct; Open Graph preview image; JSON-LD valid; new routes appear in `sitemap.xml`.
- [ ] **Console** — no errors or warnings on any page.

## 3. Security checks

- [ ] No API key, password, token or `.env` value in the diff. Only `.env.example` files are
      tracked; `NEXT_PUBLIC_` is only for values safe to show every visitor.

      ```bash
      git diff main... | grep -niE '(api[_-]?key|secret|password|token|bearer|private[_-]?key)'
      ```

- [ ] `npm audit --omit=dev` reports no vulnerabilities in production dependencies.
      Development-only advisories are recorded in the
      [deployment guide](../deployment/deployment-guide.md) rather than ignored silently.
- [ ] Every input is validated and length-limited **on the server**, in the Server Action or
      `src/lib/`, not only in the browser. Uploads are checked by real file contents, not by
      their extension.
- [ ] Nothing sensitive is logged or returned to the client in an error message.
- [ ] Any new third-party script, font, embed or widget is added to the matching
      Content-Security-Policy directive in `frontend/next.config.ts`, and
      `tests/config/next-config.test.ts` is updated to match. A script that needs the CSP
      loosened is a decision for the owner, not a quiet edit.
- [ ] The security headers test still passes (it covers CSP, HSTS, COOP/CORP, frame and
      sniffing protection).

## 4. Automated checks and build

From the repo root:

```bash
npm run verify
```

That runs, in order:

| Step             | Command                | Must be                     |
| ---------------- | ---------------------- | --------------------------- |
| Formatting       | `npm run format:check` | clean                       |
| ESLint           | `npm run lint`         | no errors, no new warnings  |
| TypeScript       | `npm run typecheck`    | no errors                   |
| Unit tests       | `npm test`             | every test passing          |
| Production build | `npm run build`        | succeeds, every route built |

- [ ] `npm run verify` passes end to end.
- [ ] A behaviour change comes with a test — written failing first, as in
      [testing-strategy.md](../testing/testing-strategy.md).
- [ ] Browser tests: **Playwright is not configured yet** (see "Gaps" below). Until it is,
      stage 2 is done by hand and recorded in the pull request.

## 5. GitHub workflow

- [ ] The branch is pushed to `origin` — never `main`.
- [ ] A pull request is open against `main` with: what changed, why, how it was tested, any
      new dependency, and screenshots for anything visual.
- [ ] The GitHub Actions `CI` check (`.github/workflows/ci.yml`) is green.
- [ ] Review comments are resolved, not dismissed.
- [ ] **The owner has approved.** Claude never merges a pull request and never enables
      auto-merge.

`main` is protected on GitHub, so this is enforced rather than merely agreed:

| Rule                                     | Effect                                 |
| ---------------------------------------- | -------------------------------------- |
| Pull request required                    | No direct push to `main`, by anyone    |
| `CI / Format, lint, types, tests, build` | Must pass before merge                 |
| `CI / Production dependency audit`       | Must pass before merge                 |
| Branch must be up to date                | Bring `main` in before merging         |
| Conversations must be resolved           | No merging over an open review comment |
| Force pushes and branch deletion         | Blocked                                |
| Applies to administrators                | Yes — the owner is not exempt          |

Approving reviews are **not** required, because a sole maintainer cannot approve their own
pull request: the owner's approval is the act of merging. Raise
`required_approving_review_count` to 1 once a second person can review. In a real emergency
an administrator can turn protection off in Settings → Branches, fix `main` and turn it back
on — a deliberate, logged act, not a shortcut.

## 6. Staging and production verification

- [ ] The Vercel **preview deployment** for the branch has been opened and tested — this is
      the staging environment. Testing localhost is not testing the deployment.
- [ ] Walk the preview with stage 2's list again, at least for the pages the change touches
      plus the home page.
- [ ] Nothing that already worked has broken: navigation, booking, contact, search.
- [ ] No broken page, failing request, console error or layout break.
- [ ] Environment variables are right for production: `NEXT_PUBLIC_SITE_URL` is
      `https://www.la-beaute.co.uk`, `COMING_SOON` is off, `GOOGLE_SITE_VERIFICATION` is set.
      Preview deployments are `noindex` — confirm the production one is not.

## 7. Production deployment

- [ ] Note the current production deployment in Vercel first, so it can be promoted back
      (Vercel → Deployments → the previous production build → Promote). That is the rollback.
- [ ] Merge the approved pull request; Vercel deploys `main` automatically.
- [ ] Open the live site straight away: home, a service page, `/book`, `/contact`. Submit
      nothing live that would reach a real inbox unless that is the point of the change.
- [ ] Watch the Vercel deployment logs and the browser console for errors.
- [ ] Confirm the critical paths: booking link to WhatsApp, contact form, phone and email
      links, search, navigation.
- [ ] If anything is wrong, promote the previous deployment back first and fix afterwards.

---

## Gaps to close

These are part of the standard but are not in place yet. Until they are, the checklist says
so rather than pretending otherwise.

| Gap                                  | Status                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------ |
| Playwright / browser tests           | Not configured. Stage 2 is manual. `testing-strategy.md` has it planned. |
| Error monitoring (Sentry or similar) | Not installed. Stage 7 relies on Vercel logs and a manual check.         |
| Lighthouse / performance budget      | Not automated. Performance is checked by eye against the caching notes.  |
