# DBBL Idea Portal: system overview

What the system is, who uses it, everything it does, how it is built and run, and what is still open. This reflects the `dbbl-pilot` branch as of 22 Nov 2026. Page-by-page screen text is in [docs/pages/](pages/README.md).

---

## 1. What it is

The DBBL Idea Portal is a web app where Dutch-Bangla Bank employees submit improvement ideas, for DBBL or for Rocket.

1. Each idea is captured through a short guided form.
2. The answers are turned automatically into a pitch deck in the DBBL presentation template.
3. Employees follow what happens to their own ideas.
4. Superusers download every idea as an Excel file and manage who else is a superuser.

The app was built as **SparX**, a multi-customer (SaaS) idea platform with missions, a discussion forum, comments, reactions, scoring and dashboards. The `dbbl-pilot` branch turns it into a single-purpose DBBL tool:

- DBBL brand and logo throughout;
- one screen for employees;
- a small admin portal;
- everything else hidden or retired.

The older SparX code is still in the codebase, but its pages redirect.

## 2. Who uses it

| Role | In the app | What they can do |
|---|---|---|
| **Member** (employee) | `member` | Submit ideas, follow their own ideas and decisions, view their decks, change their password. They can't see anyone else's ideas. |
| **Superuser** | `org_admin` | Everything a member can, plus the admin portal: download all ideas as Excel, add or remove superusers. They can also record decisions on an idea's page. |
| **Approver** | named on an approval gate | Approve or reject ideas waiting at their gate (Approvals tab). Nobody holds this role today; see section 9. |
| **Platform operator** | staff account | The separate operator console at `/staff`, left over from the SaaS product. |

The organization in the system is named **DBBL**, with web address `/o/dbbl` and time zone Asia/Dhaka.

## 3. Everything the system does

### 3.1 Accounts and sign-in

- **Invitation only.** People join through an invitation link, sent by email or copied and shared. There is no self sign-up.
- **Sign-in:**
  - The sign-in page uses email and password, with the animated DBBL logo: the stripes draw in top to bottom, then the oval appears.
  - Superusers land in the admin portal; members land on their home screen.
- **Passwords:**
  - **Forgot password:** emails a one-time reset link. The reply is identical whether or not the address exists.
  - **Reset password:** resetting signs the person out everywhere.
  - **Change password:** signs out their other devices.
- **Accepting an invitation:**
  - Someone new creates an account (name and password) and joins.
  - Someone with an account signs in and accepts.
  - Used, withdrawn and expired links each get a clear message.
- **No organization yet:** someone signed in who isn't in DBBL sees a page with a ready-to-copy "please invite me" message.
- **Sessions** expire after 12 hours, or 2 hours idle (configurable). A sensitive action can require signing in again ("Confirm it's you").
- **Languages:** the whole interface is in English and Bangla, switched in the header.
- **Appearance:** light, dark or match the device.

### 3.2 Member home: the employee's single screen (`/o/dbbl`)

1. **Welcome and three counters:**
   - "Your ideas";
   - "Accepted" (their ideas with an Accepted decision);
   - "Ideas at DBBL" (all ideas, all-time).
2. **Submit Idea form:** a four-step guided form. See 3.3.
3. **Animated thank-you** after a submission:
   - rings in DBBL blue/red/green draw around a check, with confetti;
   - "Thank you! Your idea has been submitted…";
   - links to the pitch deck and to "Your ideas";
   - a fresh, empty form appears below.
4. **Your ideas:** the member's own ideas, newest first, with:
   - the decision status (Submitted · awaiting review / In review / Accepted / Not now / Declined, or Withdrawn / Hidden / Merged);
   - the reviewer's note;
   - a link to each idea.

Members have no tabs, no notification bell, no forum and no view of other people's ideas.

### 3.3 Submitting an idea (the pitch form)

| Step | Questions (* required) |
|---|---|
| 1. Basics | Your idea is for: **DBBL / Rocket** (radio)\* · Idea title\* · Your idea in one sentence\* · Your name: **Show my name / Post anonymously** (radio) |
| 2. Problem | What problem does it solve?\* · Who is affected? · How do you know it's a real problem? |
| 3. Solution | What is your idea?\* · How would it work? · Who benefits, and how? · Why now? · **Current process** |
| 4. Impact & plan | Main kind of impact (Saves money / Saves time / Better quality / Safer work / More revenue / Better experience) · Expected impact · How could we test it first? · How will we know it worked? · What do you need? · What could go wrong? · Who would work on it? |

**Behaviour:**

- **Limits:** up to 2,000 characters per answer and 160 for the title. There is no counter; a message appears only when a field goes over the limit.
- **Checks:** required fields are checked per step, and on submit the form jumps to the first step that needs attention.
- **Draft:** saved automatically in the browser tab until submitted. Nothing reaches the server before Submit.
- **Live deck preview:** shows the slide being written, beside an outline of the slides so far.
- **Safe resubmission:** submitting twice (e.g. after a network error) never creates a duplicate.
- **Summary:** before submitting, "Before you submit: Your name is shown / hidden".
- **Anonymous ideas:**
  - Nobody in DBBL sees the author's name, not even superusers, in the app, the deck or the Excel file.
  - The system keeps a protected link to the author only so they can edit or withdraw their own idea.

### 3.4 Idea page (`/o/dbbl/ideas/{id}`)

- **"What happened to this idea":** decision status, what it means, the reviewer's note, and earlier decisions.
- **The full idea and its pitch deck.**
- **For the author:**
  - a privacy note;
  - **Edit**, while editing is open;
  - **Turn into a pitch**, for old plain-text ideas;
  - **Show my name**, for an anonymous idea;
  - **Withdraw idea**.
- **For superusers:** a **Record a decision** form (In review / Accepted / Not now / Declined, plus a note to the contributor). The contributor is notified.

### 3.5 Pitch deck (`/o/dbbl/ideas/{id}/deck`)

- **Automatic:** built from the idea's answers. Optional answers add slides; unanswered ones are skipped.
- **DBBL template:**
  - every slide uses the background from `Slides/PPT Slide/Presentation Template.pptx` (sky, tricolour arcs, the "Dutch-Bangla Bank, Your Trusted Partner" signature, the blue/red/green bar);
  - the cover recreates the template's title slide: the idea title in a red banner inside a red frame, "— An idea for DBBL/Rocket —" in green, the summary in navy;
  - template colours: navy `#30368a`, red `#ea232a`, green `#0c8945`.
- **Slides:**
  1. Cover
  2. The problem
  3. Why we know it's real
  4. Your idea
  5. Who benefits
  6. Why now
  7. Current process vs. this idea
  8. Expected impact
  9. Pilot & next steps
  10. Risks
  11. The team
  12. What we need (closing, only when there is an ask)
- **Viewing:**
  - thumbnail strip;
  - full-screen **Present** mode with keyboard control;
  - **Print or save as PDF** (one widescreen slide per page).
- **Anonymity:** anonymous ideas never show a name on any slide.

### 3.6 Admin portal: superusers only (`/o/dbbl/admin`)

**Download all ideas:**

- one Excel file (`DBBL-ideas-{date}.xlsx`) with every idea at DBBL, one row per idea;
- columns: number, date and time (Dhaka), title, DBBL/Rocket, author (or "Anonymous"), status, decision note and date, one column per form answer, idea ID;
- frozen header row and filters;
- each download is written to the activity log;
- members are refused by the server, not just hidden from the page.

**Superusers:**

- list the current superusers;
- add one by work email: an existing user is promoted immediately; a new address gets an invitation (emailed, plus a link to copy);
- remove one (they become a normal member);
- withdraw pending invitations;
- nobody can remove themselves, and the database always keeps at least one superuser.

### 3.7 Notifications

- Superusers and approvers get a bell in the header. Everyone can open the Notifications page from the account menu.
- Notifications cover, among others, a decision on your idea and ideas waiting for your approval.
- Optional emails are sent by a background worker. Emails carry titles and links only, never idea text or reviewer notes.

### 3.8 Approvals (`/o/dbbl/approvals`)

- Up to three ordered approval gates per mission, each naming approvers by email.
- Each gate passes on "any one" or "all" approvals. A rejection declines the idea; passing the last gate accepts it.
- Votes are append-only.
- The page lists ideas waiting for you and where every gated idea stands.

This works but is currently unused (see section 9).

### 3.9 Shared layout

- **Header:**
  - DBBL logo with "Idea Portal";
  - tabs: superusers see Home and Admin portal; approvers also see Approvals;
  - bell, language switch, account menu (appearance, notifications & email, change password, sign out).
- **Footer:** "DBBL Idea Portal · Ideas from the people closest to the work · DBBL · Times shown in Asia/Dhaka".
- **Old addresses redirect.** `/submit`, `/mine`, `/feed`, `/dashboard`, `/overview`, `/missions`, `/members`, `/settings` and others go to the member home or the admin portal, so old links never break.
- **Error states:** not found, no access, couldn't load (with Try again), loading.
- **Phones:** works with no sideways scrolling, with focus handling and screen-reader labels throughout.

## 4. Privacy and security

- **Database-enforced privacy.** PostgreSQL row-level security decides who can read which idea. The app connects as a restricted role (`sparx_app`) that can't bypass it, and the server refuses to start with a more powerful connection.
- **Anonymity is structural.** Authors' names are read only through a database view that excludes anonymous ideas. The author link is visible only to the author.
- **Server-side permissions.** Every action is checked on the server against a fixed role-permission table (`shared/permissions.ts`). The browser only uses the list to decide which buttons to show.
- **Request protection:**
  - CSRF tokens on every change;
  - secure session cookies (HTTPS required in staging and production);
  - security headers (helmet);
  - rate limits on sign-in and on the API.
- **Activity log.** Role changes, removals, invitations, decisions and Excel downloads are recorded with who did them.
- **Safe Excel export.** All text is written as plain text, so a cell starting with "=" can't run as a formula (CSV-style formula injection).

## 5. How it is built

| Layer | Technology |
|---|---|
| Front end | React 19, React Router, TanStack Query, TypeScript, Vite. Typed English/Bangla text: a missing translation fails the build. |
| API | Fastify 5 (Node 24), Zod-validated requests and responses, shared contracts in `shared/contracts.ts` |
| Database | PostgreSQL 18 via Kysely; 26 migrations; row-level security and SECURITY DEFINER functions for counts and checks |
| Background worker | `server/src/worker`: email notifications and scheduled jobs |
| Email | `file` (local, writes `.eml`), `memory` (tests), or `smtp` |
| Excel | A small built-in writer (`server/src/http/xlsx.ts`), with no extra library |
| Deck | HTML/CSS slides that scale to any size; PDF through the browser's print |

### Main folders

| Folder | Contents |
|---|---|
| `src/` | Front end: `features/` (auth, ideas, admin, approvals, notifications, orgs…), `i18n/en.ts` and `i18n/bn.ts`, `components/` |
| `server/src/` | API: `modules/` (ideas, members, approvals, insights, notifications…), `db/migrations/`, `auth/`, `tenancy/` (per-request database context), `worker/` |
| `shared/` | Contracts, permissions, theme, pitch rules, used by both sides |
| `public/brand/` | DBBL logo and the deck background (`deck/dbbl-slide.jpg`, compressed from the template) |
| `docs/` | Architecture, deployment, decision register, and `pages/` (screen-by-screen text) |
| `e2e/` | Browser tests (Playwright) |
| `Slides/` | The original DBBL PowerPoint template, as reference only |

## 6. Work done on the `dbbl-pilot` branch

All uncommitted so far.

**Brand:**

- DBBL logo (SVG) as the app logo and favicon;
- page titles "DBBL Idea Portal";
- DBBL colour palette throughout (brand `#1e4296`, accent `#22b05e`);
- "SparX" replaced in the interface text, with a few exceptions (section 9).

**Sign-in:** a new animated DBBL logo.

**Submit form:**

- DBBL/Rocket radio choice (required);
- "Our ideas" renamed "Your ideas";
- "What happens today" renamed "Current process";
- named/anonymous radio moved to the end of step 1;
- "Who can see it" removed;
- limits raised to 2,000 characters, with no counter (a message only when over the limit);
- the form's thank-you step replaced by an animated thank-you after submission;
- the thank-you slide removed from the deck.

**Single-screen member experience:**

- the form became the landing page;
- My Dashboard and My Submissions merged into it;
- three counters added, with a new database function counting all DBBL ideas (migration `0026_org_idea_total`).

**Removed for members:** the discussion forum, comments, reactions, moderation, the bell, the 24/7 header strip, and seeing others' ideas.

**Organization:** "Demo Org" renamed DBBL (slug `dbbl`, time zone Asia/Dhaka) in the local database.

**Admin portal:**

- Excel export of all ideas: new endpoint `GET /api/orgs/{org}/ideas/export.xlsx` and new permission `ideas.export`;
- superuser management;
- the old admin pages redirect to it;
- superusers land on it after signing in.

**Pitch deck:** restyled into the DBBL PowerPoint template.

**Documentation:** `docs/pages/` (one file per page) and this file.

**Checks:**

- type check and lint clean;
- 271 automated tests passing, including new tests for the Excel export (superuser access, anonymity kept, audit, non-superusers refused) and for the Excel writer;
- every flow above verified in a real browser on desktop and phone.

## 7. Running it locally

```bash
# once: Node 24 via nvm, then npm install (the app runs from a copy at ~/sparx-local,
# because installing inside iCloud Drive is unreliable)
npm run dev:db       # embedded PostgreSQL on 127.0.0.1:54320
npm run db:migrate   # apply migrations
npm run dev:api      # API on http://localhost:8787
npm run dev:web      # web app on http://localhost:3000
```

Local test accounts (`AUTH_MODE=password`, local database only):

| Role | Email | Password |
|---|---|---|
| Superuser | `member@demo.example` | `Sparx-Demo-Admin-2026!` |
| Member | `employee@demo.example` | `Sparx-Demo-Member-2026!` |

Before a release: `npm run check` runs type check, lint, tests and build. Deployment details are in [deployment.md](deployment.md); a cPanel/Passenger start file is `cpanel-start.cjs`. Migration `0026` must be run on any database other than the local one.

## 8. Decisions and recommendations so far

- **Single-customer mode.** Run it as a DBBL solution, not SaaS: hide the multi-customer parts, with the staff console and billing as candidates for removal.
- **Admin portal over staff portal.** One app with two views (member and superuser) instead of a separate operator console.
- **Approval flow.** Keep the existing gate engine, but fixed: set DBBL's real stages once (e.g. Screening, then Committee, then Final) and let superusers change only who sits on each stage. Possibly a separate chain for Rocket ideas.

## 9. Open items

**Product decisions needed:**

1. **How employees get accounts.** Inviting regular employees is no longer reachable since the People page was retired. Options: superuser invitations, a bulk staff list, or bank single sign-on.
2. **Who decides on ideas.** Superusers can record decisions on an idea's page, but the portal doesn't list ideas or link to them. Members' "Accepted" counter stays at 0 until decisions are made. Likely fix: an ideas list with decisions in the admin portal.
3. **Approval process.** Gates can't be set up any more (mission pages retired), so nobody is an approver.

**Assets needed:**

4. **Rocket logo.** Not in the brand folder yet. Planned for the Rocket option on the form and the cover of Rocket ideas.

**Leftover wording to fix** (listed in [pages/README.md](pages/README.md)):

5. The "Mission" dropdown still shows on step 1 of the form.
6. "SparX" still appears in "How anonymity works" and in the network error message.
7. The form's example text comes from a garment factory, not a bank.
8. Several messages mention removed features (discussion, My submissions, missions, comments).
9. Invitations call superusers "Organization admin".

**Engineering:**

10. The browser (e2e) tests still describe the old screens and need rewriting.
11. Nothing on `dbbl-pilot` is committed yet. The 10.8 MB template in `Slides/` should stay out of git; the app uses the compressed copy.
