# Step Prompts — paste into Antigravity in order

Closing line — every step prompt below already includes it, but if you ever
write a new one by hand, always append this:

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step N: <short description>"

---

## Step 1 — Orientation
Read every file in the docs\ folder before doing anything else. Summarize
back to me: the tech stack, the design constraints, and the folder structure
you plan to create. Do not write any code yet.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 1: orientation"

## Step 1 follow-up (only if summary is incomplete)
You didn't mention [X]. Confirm: [specific gap]. Do not proceed until answered.

## Step 2 — Scaffold only
Scaffold an empty React + Vite project inside frontend\, and an empty
Node + Express project inside backend\, per TECH_CONSTRAINTS.md. Install
dependencies but do not write feature code yet. Show me the file tree when done.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 2: scaffold frontend and backend"

## Step 3 — 3D hero scene
In frontend\, build the Hero section using React Three Fiber and drei.
Dark background per DESIGN_SYSTEM.md palette. A single abstract 3D object
(not a character) that responds subtly to mouse movement — no autoplay
animation that fights for attention. Keep it in its own component,
HeroScene.jsx.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 3: hero scene"

## Step 4 — Remaining sections
Build the About, Skills, Work Experience, Projects, and Contact sections as
separate components under frontend\src\components\, matching DESIGN_SYSTEM.md.
Work Experience reads from frontend\src\data\experience.json (create it per
the structure in PROJECT_BRIEF.md — confirm the Capgemini entry's exact title,
dates, and bullets with me before finalizing, do not invent specifics).
Projects reads from frontend\src\data\projects.json. Both sections must
render cleanly with one entry or many.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 4: about, skills, experience, projects, contact"

## Step 5 — Backend + DB schema
In backend\, build an Express REST API with one route: POST /api/contact,
which validates name/email/message and inserts into a Postgres "messages"
table via Supabase client. Write the table schema to database\schema.sql
before writing the insert logic. Use .env for the Supabase connection string,
add .env to .gitignore, and update .env.example with placeholder keys only.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 5: backend API and DB schema"

## Step 6 — Wire contact form to backend
Connect the Contact component's form submit to POST /api/contact.
Show a success/error state in the UI. Do not commit any real API keys.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 6: wire contact form"

## Step 7 — Cursor + jingle
Generate the cursor as SVG path data directly in code (a simple three-point
ring, per DESIGN_SYSTEM.md) — do not source an external image file. It
should rotate based on mouse velocity and show a brief soft red glow on
click. Add a small mute/unmute toggle that plays assets\audio\jingle-intro.mp3
on manual click only — never autoplay with sound. Update docs\INFO.md if
the audio file path differs from what's already documented.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 7: cursor and jingle"

## Step 8 — Deploy prep
Prepare frontend\ for Vercel deployment and backend\ for Render deployment.
Generate the necessary config files (vercel.json, render.yaml or equivalent)
and a README with deployment steps. Do not deploy automatically — show me
the steps first.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 8: deploy prep"

## Step 9 — Optimization pass (run once, last)
Review the full codebase for: duplicate logic that should be a shared
function/component, unused variables or files, inconsistent naming, and
any component over ~150 lines that should be split. Do not change any
visible behavior — this is a refactor pass only. Explain each change you
make in one line before making it. Finally, write a short "Codebase Guide"
section at the top of docs\FLOW.md: where a new developer should start
reading the code, and the order components/files depend on each other.

Before starting, check docs\PROGRESS.md — if this step is already marked
done, stop and tell me instead of redoing it. Mark this step "in progress"
now, and "done" only once it's fully working. After finishing, append an
entry to docs\EXECUTION.md, update docs\FLOW.md only if structure changed,
mark this step "done" in PROGRESS.md, then run:
git add . && git commit -m "Step 9: optimization pass"

## Resume-after-interruption (use anytime instead of restarting)
Read docs\PROGRESS.md, docs\EXECUTION.md, and docs\FLOW.md before doing
anything else. Tell me which step was last marked "in progress" or is
unstarted, and what state the code is in based on EXECUTION.md's last
entry. Do not write any code until I confirm you should continue from there.
