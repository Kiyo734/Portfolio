# Project Brief

Personal 3D portfolio for a data analyst / full-stack fresher (Piyush Shukla),
built and deployed as a live site.

## Sections
1. Hero — 3D scene, name, one-line role, subtle scroll cue
2. About — short bio, education (NIET Greater Noida, B.Tech 2026)
3. Skills — SQL, Python, Power BI/Tableau, React, Node, Docker
4. Work Experience — internships and jobs, reverse chronological (most recent first)
5. Projects — cards pulling from projects.json (StockFlow, this portfolio, etc.)
6. Contact — form (name, email, message), persists to Postgres

## Work Experience section — content rules
- Data source: frontend\src\data\experience.json (not hardcoded in the component,
  same pattern as projects.json) — adding a future job later is a data edit,
  not a code edit.
- Each entry: company, role, start date, end date (or "Present"), 2-3 bullet
  points on what was done, tech/tools used.
- Reverse chronological (most recent first).
- Current entry (Antigravity: confirm exact title, dates, and bullet details
  with the user before finalizing — do not invent specifics):
  {
    "company": "Capgemini",
    "role": "[confirm exact title with user]",
    "startDate": "[confirm]",
    "endDate": "[confirm, or 'Present' if ongoing/upcoming]",
    "bullets": ["[confirm 2-3 specifics with user]"],
    "tech": ["[confirm]"]
  }

## Behavior
- Contact form submits to backend, stores in DB, shows success/error state.
- Jingle plays only on manual user toggle, never autoplay-with-sound.
- Site must be fully usable and legible even with 3D/JS disabled (basic fallback).

## Non-goals
- No user accounts / auth.
- No CMS — content edited directly in code for now.