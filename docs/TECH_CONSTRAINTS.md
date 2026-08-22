# Tech Constraints

Frontend: React + Vite, React Three Fiber + drei for 3D
Backend: Node.js + Express, REST API
Database: PostgreSQL via Supabase
Hosting: Vercel (frontend), Render (backend)

Rules:
- No API keys or secrets committed. All secrets in .env, .env in .gitignore.
- .env.example holds placeholder keys only.
- database\schema.sql is the source of truth for the DB schema — write it
  before writing any insert/query code.
- Each major feature (Hero, About, Skills, Work Experience, Projects, Contact,
  backend API, cursor/audio) lives in its own component/file — no monolithic files.
- Content lives in data files (projects.json, experience.json), not hardcoded
  in components — adding new entries later should never require a code change.