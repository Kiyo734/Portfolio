# Build Log

(Antigravity: append a new dated entry after each step. Never delete or
rewrite past entries. Format:)

## [Step N] — [short title] — [date]
What was built:
Why it was built this way (1-2 sentences):
Files added/changed:
Anything the user needs to do manually (e.g. paste real API keys):

## [Step 1] — Orientation — 2026-08-22
What was built: Reviewed project documentation, summarized tech stack, design constraints, and planned folder structure.
Why it was built this way (1-2 sentences): To ensure alignment with the project brief and tech constraints before scaffolding any code.
Files added/changed: `docs/PROGRESS.md`, `docs/EXECUTION.md`
Anything the user needs to do manually: None.

## [Step 2] — Scaffold — 2026-08-22
What was built: Scaffolded a React + Vite project in `frontend` and a Node + Express project in `backend`. Installed React Three Fiber dependencies in frontend, and Express, Postgres, Cors, and Dotenv dependencies in backend.
Why it was built this way (1-2 sentences): To set up the foundational environments defined in the tech constraints before writing feature code.
Files added/changed: `frontend/*`, `backend/*`, `docs/PROGRESS.md`, `docs/EXECUTION.md`
Anything the user needs to do manually: None right now.

## [Step 3] — Hero scene — 2026-08-22
What was built: Implemented the Hero scene using React Three Fiber. Added an abstract wireframe icosahedron that softly responds to mouse movement without aggressive autoplay animations. Created the global theme CSS and set up the hero overlay text.
Why it was built this way (1-2 sentences): To deliver on the subtle, atmospheric 3D requirement defined in DESIGN_SYSTEM.md while keeping the React components clean and focused.
Files added/changed: `frontend/src/components/HeroScene.jsx`, `frontend/src/styles/theme.css`, `frontend/src/App.jsx`, `frontend/src/App.css`, `frontend/src/index.css`
Anything the user needs to do manually: None right now.

## [Step 4] — About, Skills, Work Experience, Projects, Contact sections — 2026-08-22
What was built: Implemented About, Skills, WorkExperience, Projects, and Contact components. Added `experience.json` and `projects.json` as the single sources of truth for content. Created clean, dark-themed responsive styles mapping to DESIGN_SYSTEM.md.
Why it was built this way (1-2 sentences): To ensure content separates from code, as required by the constraints, while maintaining the atmospheric, dark-themed aesthetic.
Files added/changed: `frontend/src/data/experience.json`, `frontend/src/data/projects.json`, `frontend/src/components/*.jsx`, `frontend/src/App.jsx`, `frontend/src/styles/theme.css`
Anything the user needs to do manually: None right now.

## [Step 4b] — Project image carousel — 2026-08-22
What was built: Updated `projects.json` to support multiple images per project. Replaced the static image placeholder in `Projects.jsx` with a simple, functional carousel (prev/next arrows and dot indicators). Ensured single-image projects render without broken controls.
Why it was built this way (1-2 sentences): To support multi-image projects without relying on bloated third-party carousel libraries, adhering to the minimal, bounce-free styling constraints.
Files added/changed: `frontend/src/data/projects.json`, `frontend/src/components/Projects.jsx`, `frontend/src/styles/theme.css`
Anything the user needs to do manually: None right now.

## [Step 5] — Backend + DB schema — 2026-08-22
What was built: Designed the PostgreSQL `messages` table schema in `database/schema.sql`. Implemented the Node + Express backend with a `POST /api/contact` route that validates input and uses `@supabase/supabase-js` to insert the data. Configured `.env` and `.env.example` securely.
Why it was built this way (1-2 sentences): To follow the tech constraints ensuring secrets remain out of source control and the database schema is explicitly documented before running code.
Files added/changed: `database/schema.sql`, `backend/index.js`, `backend/.env`, `backend/.env.example`, `backend/.gitignore`, `.env.example`
Anything the user needs to do manually: Provide actual `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `backend/.env` (and optionally create the table in Supabase by running the SQL).

## [Step 6] — Contact form wiring — 2026-08-23
What was built: Wired the frontend `Contact.jsx` form to securely submit data to the backend API (`POST /api/contact`). Implemented UI states (loading, success, error) to provide user feedback. Configured a `VITE_API_URL` environment variable for flexible deployment.
Why it was built this way (1-2 sentences): To connect the frontend directly to the backend logic without hardcoding localhost, ensuring a smooth transition to production in Step 8.
Files added/changed: `frontend/src/components/Contact.jsx`, `frontend/.env`, `frontend/.env.example`, `frontend/.gitignore`
Anything the user needs to do manually: When deploying to Vercel, ensure `VITE_API_URL` is set to the live backend URL.
## [Step 7] - Cursor + Jingle - 2026-08-25
What was built: Implemented \CustomCursor.jsx\ displaying an SVG 3-point ring that follows the mouse, rotates based on velocity, and creates a soft crimson glow on click. It gracefully disables itself on touch devices. Implemented \AudioController.jsx\ (Play/Mute) that manually triggers a non-looping intro jingle located at \rontend/public/audio/jingle-intro.mp3\.
Why it was built this way (1-2 sentences): To satisfy the premium visual polish constraints with a velocity-sensitive SVG cursor, and providing an accessible, manually-triggered jingle without bypassing browser autoplay policies.
Files added/changed: \rontend/src/components/CustomCursor.jsx\, \rontend/src/components/AudioController.jsx\, \rontend/src/App.jsx\, \docs/INFO.md\
Anything the user needs to do manually: Place the actual audio file at \rontend/public/audio/jingle-intro.mp3\.

