# TODO — getyoursitelive

## Audit trail — bugdetect

Written by `bugdetect`, which audits this app from /Users/Shared/bugdetector.
Each line is a machine-made change or a recorded decision, not a task.

- 2026-11-09 — oxlint safe-fix applied by bugdetect to 3 file(s): src/app/admin/leads/print-utils.ts, src/app/developer/duplicates/page.tsx, src/components/ui/password-input.tsx. Not verified against this app's tests.

## Audit findings — bugdetect

Open findings this app's own audit judged REAL and left standing, written
here by `bugdetect` (the auditor at /Users/Shared/bugdetector) because
Rule 25 makes this file the home of this app's findings. **This section is
yours from now on** — tick, reword, split or delete freely; a re-run only
ever appends findings this file does not already name, matching on the fid
in each line's comment, and never edits a line it wrote. The judgement is
truncated; `/Users/Shared/bugdetector/bugdetect brief getyoursitelive` has it in full.

Not a complete bill of health: ten rules need the code read and no probe
attempts them.

- [ ] **high** `deadweight` — `undeclared-dependency:.:@vercel/blob` — @vercel/blob is imported but not declared in package.json — a clean install would not have it <!-- bugdetect:fid getyoursitelive/deadweight/undeclared-dependency:.:@vercel/blob -->
      - judged 2026-11-16: True as stated — scripts/seed-blob.mjs:13 imports { put } from "@vercel/blob" and the package is in neither dependencies nor devDependencies, so `npm ci` leaves the script broken. But the right fix is deletion, not declaration: the script u…
- [ ] **high** `gate` — `ships-with-no-tests` — Has a deploy path and no first-party tests at all — it ships with nothing behind it. <!-- bugdetect:fid getyoursitelive/gate/ships-with-no-tests -->
      - judged 2026-11-16: Confirmed on both halves rather than taken from the probe. Zero test files: `git ls-files` matched nothing against .test./.spec./__tests__/tests/. Live deploy path: .github/workflows/deploy.yml runs on push to main and goes checkout → npm c…
- [ ] **high** `scanner` — `VG012:src/app/[slug]/page.tsx:191` — VG012 XSS via innerHTML <!-- bugdetect:fid getyoursitelive/scanner/VG012:src/app/[slug]/page.tsx:191:628705 -->
      - judged 2026-11-16: REAL, and a different pattern from the six VG012 sinks already ruled false-positive — do not carry that reasoning over. Those were innerHTML assignments whose values passed through esc()/escapeHtml(). These two are JSON serialized into a <s…
- [ ] **high** `scanner` — `VG012:src/app/[slug]/page.tsx:211` — VG012 XSS via innerHTML <!-- bugdetect:fid getyoursitelive/scanner/VG012:src/app/[slug]/page.tsx:211:628705 -->
      - judged 2026-11-16: REAL, and a different pattern from the six VG012 sinks already ruled false-positive — do not carry that reasoning over. Those were innerHTML assignments whose values passed through esc()/escapeHtml(). These two are JSON serialized into a <s…
- [ ] **high** `scanner` — `VG1047:package.json:19` — VG1047 Next.js Middleware/SSRF/DoS Cluster May 2026 (CVE-2026-44573 through CVE-2026-45109) <!-- bugdetect:fid getyoursitelive/scanner/VG1047:package.json:19:7b404d -->
      - judged 2026-11-16: Real, and considerably worse than the rule states — this is the one finding in the report I would fix first. next is pinned exact at 16.2.4. `npm audit` against the live advisory DB (2026-11-16) returns ~30 advisories for this version, seve…
- [ ] **medium** `deadweight` — `unused-dependency:.:clsx` — clsx is declared in package.json and never imported — shipped weight and attack surface for nothing <!-- bugdetect:fid getyoursitelive/deadweight/unused-dependency:.:clsx -->
      - judged 2026-11-16: Both confirmed by `git grep` across the whole tracked tree: `clsx` and `react-day-picker` appear only in package.json and package-lock.json — no import, no `cn()` helper, no shadcn Calendar, nothing that takes them as a peer. Remove both de…
- [ ] **medium** `deadweight` — `unused-dependency:.:react-day-picker` — react-day-picker is declared in package.json and never imported — shipped weight and attack surface for nothing <!-- bugdetect:fid getyoursitelive/deadweight/unused-dependency:.:react-day-picker -->
      - judged 2026-11-16: Both confirmed by `git grep` across the whole tracked tree: `clsx` and `react-day-picker` appear only in package.json and package-lock.json — no import, no `cn()` helper, no shadcn Calendar, nothing that takes them as a peer. Remove both de…
- [ ] **medium** `gitstate` — `unpushed-commits` — 2 commits on HEAD are not pushed — the remote is behind this disk. <!-- bugdetect:fid getyoursitelive/gitstate/unpushed-commits -->
      - judged 2026-11-16: Real: `git rev-list --count @{upstream}..HEAD` is 2 — 1d69336 'oxlint safe fixes in 3 file(s)' and e100d3f 'Work in progress, committed to unblock bugdetect fixes'. The remote (github.com/murtazaozdemir/getyoursitelive) is the only off-disk…
- [ ] **medium** `scanner` — `VG142:src/app/admin/leads/print-utils.ts:904` — VG142 External Script Without Subresource Integrity <!-- bugdetect:fid getyoursitelive/scanner/VG142:src/app/admin/leads/print-utils.ts:904:c08a47 -->
      - judged 2026-11-16: Real as stated. print-utils.ts:904 is `<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>` with no integrity/crossorigin attribute, written into a window.open('', '_blank') document via document.write at showLeadsMap. T…
- [ ] **medium** `size` — `over-500-lines:src/app/admin/leads/print-utils.ts` — src/app/admin/leads/print-utils.ts is 1287 lines — over the 500-line smoke alarm. <!-- bugdetect:fid getyoursitelive/size/over-500-lines:src/app/admin/leads/print-utils.ts -->
      - judged 2026-11-16: Unlike the five stylesheets and two append-only ledgers already waived, these four are ordinary TS/TSX with natural seams. print-utils.ts (1287) is six independent exported print-document generators and splits cleanly along them — and print…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):scripts/fix-hero-image.mjs` — eslint(no-unused-vars) Identifier 'Readable' is imported but never used. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):scripts/fix-hero-image.mjs -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):scripts/seed-prospects.mjs` — eslint(no-unused-vars) Identifier 'mkdirSync' is imported but never used. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):scripts/seed-prospects.mjs -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/app/[slug]/page.tsx` — eslint(no-unused-vars) Variable 'dayMap' is declared but never used. Unused variables should start with a '_'. — 2 occurrences at lines 41, 103, NOT all the same: line 103: eslint(no-unused-vars) Variable 'tagline' is declared but never use… <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/app/[slug]/page.tsx -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/app/admin/filter-bar.tsx` — eslint(no-unused-vars) Variable 'curZip' is declared but never used. Unused variables should start with a '_'. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/app/admin/filter-bar.tsx -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/app/admin/leads/[slug]/prospect-actions.tsx` — eslint(no-unused-vars) Identifier 'RemoveLockButton' is imported but never used. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/app/admin/leads/[slug]/prospect-actions.tsx -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/app/api/admin/migrate/route.ts` — eslint(no-unused-vars) Identifier 'NextRequest' is imported but never used. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/app/api/admin/migrate/route.ts -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/app/developer/duplicates/duplicates-view.tsx` — eslint(no-unused-vars) Parameter 'keepSlug' is declared but never used. Unused parameters should start with a '_'. — 2 occurrences at lines 63, 63, NOT all the same: line 63: eslint(no-unused-vars) Parameter 'status' is declared but never u… <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/app/developer/duplicates/duplicates-view.tsx -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/lib/site-renderer.ts` — eslint(no-unused-vars) Type 'DaySchedule' is imported but never used. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/lib/site-renderer.ts -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/lib/templates/barber.ts` — eslint(no-unused-vars) Identifier 'Clock' is imported but never used. — 2 occurrences at lines 5, 14, NOT all the same: line 14: eslint(no-unused-vars) Identifier 'defaultHoursSchedule' is imported but never used. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/lib/templates/barber.ts -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `oxlint` — `eslint(no-unused-vars):src/lib/templates/plumber.ts` — eslint(no-unused-vars) Identifier 'defaultHoursSchedule' is imported but never used. <!-- bugdetect:fid getyoursitelive/oxlint/eslint(no-unused-vars):src/lib/templates/plumber.ts -->
      - judged 2026-11-16: All ten verified by reading, not by trusting oxlint: scripts/fix-hero-image.mjs:7 Readable (only occurrence in the file), scripts/seed-prospects.mjs:8 mkdirSync, [slug]/page.tsx:41 dayMap (dead — the inline literal at 48-50 is what the dayO…
- [ ] **low** `scanner` — `VG405:next.config.ts:24` — VG405 Missing Security Headers in Next Config <!-- bugdetect:fid getyoursitelive/scanner/VG405:next.config.ts:24:c9e2a1 -->
      - judged 2026-11-16: Half the probe's claim is wrong and the other half is real, so it stays open on the real half. Wrong: X-Frame-Options IS set (next.config.ts:14), along with X-Content-Type-Options, Referrer-Policy and Permissions-Policy. The rule's regex ca…
- [ ] **low** `size` — `over-500-lines:src/app/admin/leads/search/zip-search.tsx` — src/app/admin/leads/search/zip-search.tsx is 941 lines — over the 500-line smoke alarm. <!-- bugdetect:fid getyoursitelive/size/over-500-lines:src/app/admin/leads/search/zip-search.tsx -->
      - judged 2026-11-16: Unlike the five stylesheets and two append-only ledgers already waived, these four are ordinary TS/TSX with natural seams. print-utils.ts (1287) is six independent exported print-document generators and splits cleanly along them — and print…
- [ ] **low** `size` — `over-500-lines:src/app/admin/tasks/[id]/task-detail-client.tsx` — src/app/admin/tasks/[id]/task-detail-client.tsx is 659 lines — over the 500-line smoke alarm. <!-- bugdetect:fid getyoursitelive/size/over-500-lines:src/app/admin/tasks/[id]/task-detail-client.tsx -->
      - judged 2026-11-16: Unlike the five stylesheets and two append-only ledgers already waived, these four are ordinary TS/TSX with natural seams. print-utils.ts (1287) is six independent exported print-document generators and splits cleanly along them — and print…
- [ ] **low** `size` — `over-500-lines:src/app/developer/envelope/envelope-margins-editor.tsx` — src/app/developer/envelope/envelope-margins-editor.tsx is 519 lines — over the 500-line smoke alarm. <!-- bugdetect:fid getyoursitelive/size/over-500-lines:src/app/developer/envelope/envelope-margins-editor.tsx -->
      - judged 2026-11-16: Unlike the five stylesheets and two append-only ledgers already waived, these four are ordinary TS/TSX with natural seams. print-utils.ts (1287) is six independent exported print-document generators and splits cleanly along them — and print…

- [ ] **low** `docs` — `claude-md-does-not-point-at-todo` — CLAUDE.md never names the path TODO.md, so the next session need not find it. A `## TODO` heading inside CLAUDE.md does not count -- that is a second list, not a pointer at the first. TODO.md was written by `bugdetect record`, not by this a… <!-- bugdetect:fid getyoursitelive/docs/claude-md-does-not-point-at-todo -->
      - judged 2026-11-26: Confirmed by reading: `grep -n 'TODO\.md' CLAUDE.md AGENTS.md` returns nothing. CLAUDE.md does carry '# 📋 TODO — Future Phases' and a 'Cleanup tasks' list, but per the probe's own text that is a second list rather than a pointer at the firs…
- [ ] **low** `gitstate` — `dirty-worktree` — 1 uncommitted change(s) in the working tree. <!-- bugdetect:fid getyoursitelive/gitstate/dirty-worktree -->
      - judged 2026-11-26: Still true at the moment of judging: `git status --porcelain` is ` M TODO.md`, one file. Left open rather than waived because the fixing pass will commit it as a matter of course -- and because the dirty file is the audit record itself, whi…

## Judgement + fix pass — bugdetect, 2026-12-25 (judged_by: claude-opus-5)

Brief measured at `1d69336`; all 22 open findings judged against the code and
fixed here unless noted. Verdicts are recorded in `AUDIT-REPLY.json` (tracked).
`AUDIT-BRIEF.md` is now gitignored — it is a map of this app's weak points and
this repo is public.

**The reply has NOT been ingested yet.** `ListAgents` on 2026-12-25 showed no
session whose name starts `bugdetector`, so nothing could run
`./bugdetect reply getyoursitelive`. Per HANDOFF.md step 5 that is fine and is
why this is a file rather than a conversation: `AUDIT-REPLY.json` is complete
and committed, and will be ingested whenever an auditor session opens. Until
then these findings will keep being raised, because nothing there can tell an
undecided finding from an unseen one.

**Verification run for this pass:** `npx tsc --noEmit` exit 0 · `npm test`
32/32 pass · `npm audit` 44 advisories → 30, critical 3 → 1, and `next` itself
0. `npx next build` could NOT be completed here: all 7 Turbopack errors are
`next/font/google` failing to fetch from fonts.googleapis.com, because the
sandbox proxy is not used by Turbopack's own fetcher. That is environmental and
predates this pass (`src/app/layout.tsx` was not touched); everything else in
the tree compiled, which is evidence the bump compiles but is NOT a verified
build. **Run `npx @opennextjs/cloudflare build` locally before deploying.**

### Fixed

- [x] **high** `VG012` XSS — `src/app/[slug]/page.tsx:191,211`. Real, and the
      worst thing in the report. `JSON.stringify` escapes neither `<` nor `/`,
      so a literal `</script>` in any owner-editable field (or in a prospect row
      seeded from Google Places) closed the tag and the rest parsed as HTML —
      stored XSS against every visitor to that public page. Fixed with
      `src/lib/serialize-script.ts` (`\u003c`, not `&lt;`, so the data still
      round-trips through `JSON.parse`), applied to both the JSON-LD and the
      `window.__BUSINESS=` sinks, with 5 regression tests. The three
      `biome-ignore` comments asserting "not user input" were the mistaken
      premise and now state the actual reason.
      Checked for siblings: these were the only two. The delivered client
      template writes `content.json` and fetches it, so it never inlines
      business data into a script.
      <!-- fids: scanner/VG012:src/app/[slug]/page.tsx:191:628705, :211:628705 -->
- [x] **high** `VG1047` Next.js cluster — `package.json:19`. Real and worse than
      the 2026-12-02 note could confirm. Measured today: `next@16.2.4` carried
      38 advisories including **3 criticals** (unauthenticated RCE in the image
      optimizer via SVG and via AVIF, RCE in `use cache`) and six middleware /
      proxy bypasses — which matter here because `src/middleware.ts` is the only
      authentication gate on `/admin/*` and `/{slug}/admin/*`. Bumped
      `next` 16.2.4 → **16.5.3** (today's floor is 16.4.5; npm's own fix target
      is 16.5.3), `react`/`react-dom` 19.2.4 → 19.3.1, and
      `@opennextjs/cloudflare` ^1.19.4 → ^1.21.2, which clears
      GHSA-2vc4-c4r6-p6v6 — cache interception bypassing middleware for encoded
      paths, the same attack surface. `next` now reports zero advisories.
      <!-- fid: scanner/VG1047:package.json:19:7b404d -->
- [x] **high** `ships-with-no-tests`. Real on both halves. **This app now has a
      test suite and a gate.** `tests/` holds 32 tests over the pure logic —
      `serialize-script` (the XSS fix), `hours` (open/closed, midnight-spanning
      spans, day-range collapsing), `business-validation`, `templates/registry`
      — run by Node's built-in runner through the `tsx` already in the manifest,
      so **no new dependency**. `npm test` and `npm run typecheck` now run in
      `deploy.yml` *before* the build, so a failure stops the deploy.
      `npm run lint` is deliberately **not** in the gate: eslint reports 34
      pre-existing errors, and a gate that is red on the first push gets
      ignored. See "Still open" below.
      <!-- fid: gate/ships-with-no-tests -->
- [x] **high** `undeclared-dependency:@vercel/blob`. Real, and the fix was
      deletion, as the 2026-12-02 note argued: `scripts/seed-blob.mjs` uploaded
      `data/` to Vercel Blob, a storage layer this app abandoned in the
      Cloudflare migration. Nothing referenced it (no package script, no
      workflow, no doc) and the storage modules it belonged to are long gone.
      Declaring the package would have re-introduced a Vercel dependency into a
      Cloudflare app. Script removed; no `@vercel` reference remains.
      <!-- fid: deadweight/undeclared-dependency:.:@vercel/blob -->
- [x] **medium** `VG142` missing SRI — `print-utils.ts:903-904`. Real. Both
      leaflet 1.9.4 tags now carry `integrity` + `crossorigin`, with hashes
      computed from the bytes unpkg actually serves today, not copied from
      memory. This mattered more than "medium" suggests: the document is written
      into a `window.open("", "_blank")`, which inherits the opener's origin, so
      a tampered unpkg response would have run same-origin with the admin
      session.
      <!-- fid: scanner/VG142:src/app/admin/leads/print-utils.ts:904:c08a47 -->
- [x] **medium** `unused-dependency` — `clsx`, `react-day-picker`. Real;
      re-confirmed each had exactly one hit in the tracked tree (its own line in
      `package.json`). Both removed. The probe's stated consequence is still
      half wrong — an unimported package is not bundled by OpenNext, so there is
      no "shipped weight" — but the install-and-build surface is real.
      <!-- fids: deadweight/unused-dependency:.:clsx, :.:react-day-picker -->
- [x] **low** `eslint(no-unused-vars)` × 10. All real, all verified by reading,
      and both traps in the brief were live. Deleted the dead bindings;
      **kept** `prospect-actions.tsx:16`'s re-export (the lead-detail page
      renders it) and **kept** `defaultHoursScheduleWeekdayOnly` in
      `barber.ts`/`plumber.ts`. `dayMap` was dead because a second inline
      literal did the work, so the two were collapsed into one module-level
      `SCHEMA_DAY_NAMES`. `duplicates-view.tsx:63` kept its signature symmetry
      with `confirmTransferAndDelete` via `_` prefixes.
      Two of those fixes *manufactured* new eslint findings, both fixed in the
      same pass — the shape HANDOFF warning 3 describes, arriving from
      TypeScript rather than from shared-scope scripts: removing `curZip` made
      `config.filterZip` an unnecessary `useMemo` dependency, and the `_`
      prefixes tripped `@typescript-eslint/no-unused-vars`, whose ignore pattern
      in `eslint-config-next` turns out to accept bare `_` only, **not** a `_`
      prefix (correcting what the 2026-11-12 `account-actions.tsx` note
      assumed). `eslint.config.mjs` now sets `argsIgnorePattern: "^_"`, so the
      project's linter honours the convention oxlint's own message asks for.
      <!-- fids: all ten oxlint/eslint(no-unused-vars):* -->
- [x] **low** `claude-md-does-not-point-at-todo`. Real and the drift was live:
      `CLAUDE.md`'s own "📋 TODO — Future Phases" is a stale phase backlog, so a
      session reading only that file saw the wrong list. `CLAUDE.md` now opens
      with a section naming `TODO.md` and saying which of the two is current.
      <!-- fid: docs/claude-md-does-not-point-at-todo -->
- [x] **low** `dirty-worktree`. Committed.
      <!-- fid: gitstate/dirty-worktree -->
- [x] **medium** `unpushed-commits`. Resolved: `main` pushed to
      `origin/main` at `06ba625` on 2026-12-25, `git status -sb` now reads
      `## main...origin/main` with no divergence. **But read the next item
      before pushing anything from this repo again.**
      <!-- fid: gitstate/unpushed-commits -->

### Near-miss caught while pushing — a 202 MB D1 dump in a public repo

`db/backups/getyoursitelive-db-2026-09-12.sql` was committed in `e100d3f`
(2026-11-09) and sat in local, unpushed history for six weeks. This repo is
**public** (confirmed: the unauthenticated GitHub API returns 200). The dump
holds the live `users` table **including `password_hash`**, the
`password_resets` and `invitations` bearer-token tables, **56,748
`prospect_visits` rows each carrying a visitor IP**, 1,946 `prospects` contact
records and 1,996 `audit_log` rows.

The `.gitignore` written *in that same commit* says precisely this must never
happen — "R2 dumps of the live tables ... This repo is PUBLIC — these must
never be committed" — but it only covered `r2-backup/`, never `db/backups/`.

- **Nothing was exposed.** Before the rewrite, `git ls-remote` showed only
  `main` @ `04af15b` and `backup-2026-04-24`, and the file was in neither.
  Confirmed absent from `origin/main` after the push too. **No credential
  rotation is needed.** It would also have been rejected anyway: 202 MB is over
  GitHub's 100 MB per-file limit.
- Removed from all four unpushed commits with `git filter-branch`, keeping
  `e100d3f`'s own `.gitignore` improvement. Verified the only difference against
  the pre-rewrite tree was the dump itself.
- `filter-branch` resets the working tree, so it **deleted the 202 MB backup
  from disk**. Restored from the `pre-dump-rewrite` tag, byte-identical
  (211,486,039 bytes, sha256 `4da032da...faa559`), and `db/backups/` is now
  gitignored so it cannot be re-staged.
- The local tag `pre-dump-rewrite` still points at the old history and keeps the
  blob alive in `.git`. It was never pushed. Delete it (`git tag -d
  pre-dump-rewrite`) and run `git gc --prune=now` once you are satisfied, to
  reclaim the ~200 MB.
- **For the auditor, and this is a gap in the rules rather than in this app:**
  `bugdetect` saw this exact file and recorded it false-positive on 2026-11-12,
  correctly — for the *size* probe ("a D1 dump, not source; a line-count alarm
  has no meaning here"). No probe anywhere asks whether a **committed artifact
  contains live credentials or personal data**, or whether the repo it sits in
  is public. A 78k-line dump of `users.password_hash` and 56k visitor IPs read
  to all fifteen probes as a tidy, well-judged non-finding. **Confirmed by the
  cleartoship session on 2026-12-25**, so this is measured rather than inferred:
  no rule covers it — `.sql` files *are* read, and a small dump with a `users`
  table holding `password_hash` plus an `INSERT` produced no finding at all.
  Whether it earns a rule is that repo's decision, not ours; per
  `/Users/Shared/CLAUDE.md` its rule set must not be shaped around this
  portfolio. Worth raising in `reusable/TODO.md` as a rules gap.


### Found by the new tests, not by any probe

- [x] **`/admin/business/new` could never succeed.** The form collected name,
      slug, category and theme; `buildBlankBusiness` leaves `address` and
      `phone` empty; `createBusinessAction` validates before saving and
      `validateBusiness` requires both. So every "Create business" returned
      *"Address is required."* The very first test written against
      `business-validation` caught it. Fixed by collecting Address and Phone on
      that form, and the contract is now pinned from both sides in
      `tests/business-validation.test.ts`. No probe in the brief looks at this,
      and no probe could — it needs the logic read.

### Still open — decided, not forgotten

- [ ] **low** `VG405` missing security headers — `next.config.ts`. **Left open
      on the real half.** `X-Frame-Options` *is* set (`DENY`), as are
      `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`;
      confirmed live after this deployed — `curl -sSI https://getyoursitelive.com/`
      returns `x-frame-options: DENY`.
      The rule bug was **reproduced by the cleartoship session on 2026-12-25**,
      which also corrected my first description of it. Their measurement, not
      mine: the vendored pattern's lookahead reads forward only from `return [`,
      so headers declared above it — or imported, mapped, or spread — are
      invisible; it fires only when *none* of X-Frame-Options, HSTS or CSP
      appears after that point; and its text is a **fixed list of all three**,
      not a per-header verdict. That narrows my claim: on *this* file, with CSP
      and HSTS genuinely absent, VG405 would have fired anyway and with exactly
      the same words. The defect is that the fixed sentence names
      X-Frame-Options as missing when it is set — and, more seriously for other
      users, that a config hoisting all three above `return [` is reported as
      having none of them. Filed through the reply, which that session says is
      cleartoship's only inbound queue; nothing of theirs was edited from here.
      Done this pass: `Strict-Transport-Security: max-age=31536000`, without
      `includeSubDomains` and without `preload`, because both are effectively
      irreversible for the cache lifetime and whether every
      `*.getyoursitelive.com` host serves HTTPS was not verifiable from here.
      **Still missing: Content-Security-Policy**, and it is not a one-line add.
      A useful policy must allow the two inline `<script>` bodies in
      `[slug]/page.tsx` and `unpkg.com` for the leads-map popup, and it applies
      to 90+ live client preview sites with no way to check a browser from this
      environment. Do it as `Content-Security-Policy-Report-Only` first, watch
      the reports, then enforce. Note HSTS may also be set at the Cloudflare
      zone (SSL/TLS → Edge Certificates) — check before relying on two places.
      <!-- fid: scanner/VG405:next.config.ts:24:c9e2a1 -->
- [ ] **34 pre-existing eslint errors** block adding `npm run lint` to the CI
      gate. Mostly `react-hooks/set-state-in-effect` and
      `react-hooks/static-components` across ~14 files (`filter-bar.tsx:180`,
      `zip-search.tsx`, `task-detail-client.tsx`, `home-chrome.tsx:63-64`,
      `editable-text.tsx:40`, `admin-header.tsx:34`, …). Clear them, then add
      the lint step. Error count was 34 both before and after this pass — none
      added, none removed.
- [ ] **`wrangler` is pinned `~4.170.0`, not `^4.177.0`.** 4.177 hard-requires
      Node ≥ 22.19.0 and this Mac runs 22.14.0, where it refuses to start — which
      would break the documented manual deploy fallback. CI is unaffected
      (`setup-node` with `'22'`). Raise the pin once local Node is ≥ 22.19.
- [ ] **Remaining `npm audit` advisories are build-time only** (30, 1 critical):
      `cross-spawn`, `brace-expansion`, `js-yaml`, `browserslist`,
      `source-map-js` via the eslint/wrangler/miniflare toolchain, plus
      `undici`/`ws` under miniflare. None is directly declared and none is in
      the shipped Worker's runtime path. The one remaining
      `@opennextjs/cloudflare` moderate offers only a downgrade to 0.2.1 as its
      "fix", which is not one.

## Stock photos, invented staff and invented reviews on public prospect pages (found 2026-12-07)

Found while auditing image licensing from `/Users/Shared/imagesearch`. Nothing was changed in the app.

1. **Invented staff with stock faces, on real businesses' public pages.** Every template seeds a
   named team member with a Pexels photo: "Mike — Owner & Lead Mechanic, 15+ years" on 92 auto
   shops (photo 4489743), "Tony — Owner & Head Barber" (`barber.ts`, 3998415), "Chef Ana — Head Chef"
   (`restaurant.ts`, 3814446), "Ms. Sarah — Director", "Ms. Linda", "Mr. James" (`daycare.ts`,
   3184360 / 774909 / 1239291), and a default "Technician" using a photo of doctors reading an X-ray
   (`technicians-section.tsx`, 2182972). The Pexels and Pixabay licenses bar implying that people
   shown endorse or are affiliated with you, and presenting a stranger as a shop's owner misleads
   that shop's customers.
2. **Invented testimonials.** "John D." and "Maria L." (and "Carlos R.") with identical quotes appear
   on 85+ of 92 businesses. Fabricated reviews are exactly what the FTC's 2024 rule on fake reviews
   targets; get a legal view before these stay public.
3. **These pages are public and indexed.** `robots.ts` allows everything but admin, and
   `sitemap.ts` lists every business slug, so prospect demos carrying (1) and (2) appear in search
   under real businesses' names.
4. **Three plumber template images are already dead (HTTP 404):** Pexels 6816829, 6419099, 6419073
   in `src/lib/templates/plumber.ts`.
5. **All 50 template photos are hotlinked from images.pexels.com.** Allowed by the Pexels license, but
   they break when Pexels moves them (see 4). Copy the ones kept to the existing R2 bucket and point
   the templates and D1 rows at those copies.
6. **Other photos worth a second look:** a real shop's name on signage ("PELUQUERIA FENIX", 8867553;
   "CUT barbershop", 4625644, both in `barber.ts`); a Ferrari logo on a brake disc (3642618,
   `auto-repair.ts`), where Pixabay/Pexels terms bar commercial use of trademarks; close-up
   identifiable children in `daycare.ts` (8613089, 8535230, 207653, 1001914, 3662770).

Suggested order: noindex prospect pages that the business hasn't claimed (or drop them from the
sitemap), remove the default team members and testimonials (empty sections hidden until the owner
adds real ones), replace the 404s and flagged photos (`imagesearch` finds free ones), then move the
kept photos to R2.
