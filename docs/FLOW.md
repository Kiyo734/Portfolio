# How This Site Works

## Codebase Guide
If you're a new developer jumping into this repository, here is how the code is structured and the recommended reading order:

1. **`frontend/src/main.jsx` & `App.jsx`**: Start here. `App.jsx` mounts the primary global components (`CustomCursor`, `AudioController`, `HeroScene`) and stacks the functional page sections (`About`, `WorkExperience`, `Projects`, `Skills`, `Contact`, `Footer`).
2. **`frontend/src/components/HeroScene.jsx` & `Starfield.jsx`**: Read these next to understand the 3D background. `HeroScene.jsx` establishes the React Three Fiber Canvas, and `Starfield.jsx` contains the raw WebGL shaders and point geometry logic.
3. **`frontend/src/data/*.json`**: The content for education, experience, and projects is statically driven by these JSON files. They feed into the UI components.
4. **`frontend/src/components/Contact.jsx`**: Explains how the frontend safely submits forms to the backend using `fetch` against `VITE_API_URL`.
5. **`backend/index.js`**: The minimal Express API. Read this to see how form data is validated and sent to Supabase.
6. **`database/schema.sql`**: Contains the table definitions for the PostgreSQL database (hosted on Supabase).

## Big picture
This is an interactive, 3D-enhanced portfolio website tailored for recruiters and engineers. The frontend is a static React Single Page Application (SPA) built with Vite and Three.js. It features a rich, universally persistent starfield background, a custom interactive cursor, and a cinematic jingle. A lightweight Node.js Express backend securely bridges the frontend contact form to a Supabase PostgreSQL database.

## Frontend
- **3D Background**: Powered by React Three Fiber (`Canvas` in `HeroScene.jsx`). It renders a custom WebGL `ShaderMaterial` (`Starfield.jsx`) across the entire screen, utilizing Additive Blending and a `requestAnimationFrame` loop for mouse-parallax and twinkling.
- **Sections**: UI sections (`About.jsx`, `Projects.jsx`, etc.) exist in `frontend/src/components` and are stacked natively inside `App.jsx`. They use CSS glassmorphism (`rgba` backgrounds and backdrop filters) to ensure the 3D scene shines through.
- **Content**: Static content (like the project list and work experience) is isolated in `frontend/src/data/projects.json` and `experience.json`, making it trivially easy to update without touching React code.

## Backend
- The Express server (`backend/index.js`) listens for POST requests on `/api/contact`.
- It validates the incoming name, email, and message.
- It leverages the Supabase JS client to insert the record securely into the cloud database, keeping database credentials entirely hidden from the browser.

## Database
- We use a single PostgreSQL table named `messages`.
- It securely stores incoming contact form submissions (`id`, `name`, `email`, `message`, `created_at`) so the owner can review inquiries directly in the Supabase dashboard without needing an external email service.

## Data flow diagram (describe in words, arrows as text)
User fills contact form → frontend POST /api/contact → backend validates →
backend inserts into Postgres → backend responds → frontend shows success/error