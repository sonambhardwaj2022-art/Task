# RM Command Centre — prototype 0.1

A mobile-responsive prototype for a branch-based RM productivity and customer commitment workspace.

## Product decisions reflected in this build

- Version 1 user scope: Relationship Manager + Branch Manager.
- Manager span of control: one branch.
- Existing CRM and core banking remain systems of record; this app is an execution layer.
- Primary problem: missed customer follow-ups and commitments.
- Capture model: quick structured entry plus custom commitments.
- Manager experience: exception-led, rather than activity surveillance.

## Included in this prototype

- Manager and RM view switch.
- Branch commitment overview and exception queue.
- Create customer commitments with owner, due date, category, priority and context.
- Search and filter commitments.
- Mark commitments completed.
- Reschedule commitments and track reschedule count.
- Local browser persistence using `localStorage`.
- Responsive layout for desktop and mobile.
- Fictional customer and RM data only.

## Not implemented / not production-ready

- No live CRM, core banking or service-system integration.
- No authentication, role enforcement or server-side database.
- No push notifications, background reminders or automated SLA engine.
- No real customer data should be entered.
- Manager/RM mode switching is a prototype preview, not an access-control boundary.

This is a functional front-end prototype, not a production banking application. Before any pilot with real users or data, implement approved identity and access management, server-side authorization, audit logging, encryption, data retention controls, security testing, and bank-approved integrations.

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build check

```bash
npm run build
npm start
```

## GitHub

```bash
git init
git add .
git commit -m "Initial RM Command Centre prototype"
git branch -M main
git remote add origin https://github.com/YOUR-ORG/rm-command-centre.git
git push -u origin main
```

## Vercel deployment

1. Push this repository to GitHub.
2. In Vercel, select **Add New → Project** and import the repository.
3. Keep the detected Next.js framework preset.
4. No environment variables are required for this local-data prototype.
5. Deploy.

For a persistent multi-user deployment, connect an approved backend (for example, a bank-approved PostgreSQL/Supabase environment) and replace localStorage with authenticated server-side APIs. Configure secrets only in Vercel project settings, never in source code.

## Suggested next build increments

1. Discovery validation with RMs and Branch Managers.
2. Persistent database, authentication and role-based access.
3. Auditable manager interventions and reassignment rules.
4. Configurable commitment templates and SLA policies.
5. Approved CRM/core banking integration adapters.
6. Automated tests, accessibility review and security assessment.
