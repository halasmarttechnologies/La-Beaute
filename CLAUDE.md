# Working agreement

Read this before changing anything in this repository.

## `main` is production

Vercel deploys every push to `main` straight to the live site. **Never commit, push or
force-push to `main`, and never merge or deploy without the owner's approval.**

GitHub enforces this: `main` is a protected branch, so it takes a pull request with both CI
checks green, administrators included. Protection is a safety net, not the rule — the rule is
below.

Every change — however small — goes through
[the release checklist](documentation/development/release-checklist.md). The short version:

1. **Branch.** `feature/<short-name>`, `fix/<short-name>` or `chore/<short-name>` off `main`.
2. **Build it** to the existing architecture and
   [coding standards](documentation/development/coding-standards.md). Leave no dead code,
   unused dependency, `console.log` or debugger statement behind.
3. **Verify.** `npm run verify` at the repo root — Prettier, ESLint, TypeScript, Vitest and a
   production build. It must pass with no errors.
4. **Test in the browser.** Every page, link, button, form, validation message, loading and
   error state; phone, tablet, laptop and desktop widths; console clean; images lazy-loaded;
   keyboard navigation and labels; metadata and canonicals correct.
5. **Security pass.** No keys, credentials or `.env` values in the diff; `npm audit --omit=dev`
   clean; input validated on the server; third-party scripts checked against the CSP.
6. **Pull request.** Push the branch, open a PR describing the change, let the GitHub Actions
   checks finish green.
7. **Staging.** Test the Vercel preview deployment of that branch, not just localhost.
8. **Approval.** The owner reviews and approves. Only then is the PR merged.
9. **After merge.** Verify the live site and watch for errors.

Ask first, in plain words, before merging a pull request, deploying, or putting anything on
`main`. Never deploy unfinished or untested work.

## Commands (repo root)

| Command             | Purpose                                               |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Frontend dev server                                   |
| `npm run verify`    | Format check, lint, typecheck, test, build — the gate |
| `npm run lint`      | ESLint in every workspace                             |
| `npm run typecheck` | `tsc --noEmit` in every workspace                     |
| `npm test`          | Vitest in every workspace                             |
| `npm run format`    | Write Prettier formatting                             |

## Where things live

| Topic                                   | Document                                                                        |
| --------------------------------------- | ------------------------------------------------------------------------------- |
| Release checklist                       | [release-checklist.md](documentation/development/release-checklist.md)          |
| Day-to-day workflow                     | [development-workflow.md](documentation/development/development-workflow.md)    |
| Coding standards and naming             | [coding-standards.md](documentation/development/coding-standards.md)            |
| Frontend structure, photos and video    | [frontend-architecture.md](documentation/architecture/frontend-architecture.md) |
| Tests and what each one covers          | [testing-strategy.md](documentation/testing/testing-strategy.md)                |
| Hosting, env vars, headers, coming-soon | [deployment-guide.md](documentation/deployment/deployment-guide.md)             |

Site content lives in `frontend/src/constants/`; interface wording in
`frontend/src/i18n/messages/en.ts`. Change the data, not the components, to change the site.

`frontend/AGENTS.md` applies to all frontend code: this is Next.js 16, so read the guide in
`frontend/node_modules/next/dist/docs/` before relying on remembered Next.js APIs.
