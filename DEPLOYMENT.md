# Deployment Instructions

This project consists of a React (Vite) frontend and a Node.js (Express) backend. They can be deployed separately to Vercel and Render for free.

## Backend (Render)
We use Render to host the Node.js API securely.
1. Create a free account at [Render](https://render.com).
2. Click **New** -> **Blueprint**.
3. Connect your GitHub repository.
4. Render will automatically detect the `render.yaml` file in the root.
5. In the Render dashboard, it will prompt you for the environment variables (`SUPABASE_URL` and `SUPABASE_ANON_KEY`). Provide the actual values from your Supabase dashboard.
6. Click **Apply**. Render will install dependencies inside the `backend/` directory and start the Express server.
7. Once deployed, note the live URL (e.g. `https://portfolio-backend-xxxx.onrender.com`).

## Frontend (Vercel)
We use Vercel to host the optimized React single-page application.
1. Create a free account at [Vercel](https://vercel.com).
2. Click **Add New** -> **Project**.
3. Import your GitHub repository.
4. **Important configuration during import:**
   - **Root Directory:** Set this to `frontend`.
   - **Framework Preset:** Vercel will auto-detect "Vite".
5. **Environment Variables:**
   - Add `VITE_API_URL` and set its value to your new Render backend URL (e.g. `https://portfolio-backend-xxxx.onrender.com/api`).
6. Click **Deploy**. Vercel will use the `frontend/vercel.json` to handle client-side routing properly.

## Database (Supabase)
Ensure your Supabase project is active and the `messages` table is correctly created (using the `database/schema.sql` script provided previously).
