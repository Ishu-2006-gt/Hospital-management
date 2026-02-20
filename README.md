<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1WC_lHc5F0y8lNvphquqKVNP9xfTwfkui

## Run Locally

**Prerequisites:** Node.js and MySQL (8+ recommended)


1. Install dependencies:
   `npm install`
2. Create an env file from `.env.example`:
   - `copy .env.example .env.local` (Windows)
   - Update MySQL credentials in `.env.local`
3. Start frontend + backend together:
   `npm run dev:full`
4. Or run separately:
   - Backend API: `npm run server`
   - Frontend: `npm run dev`

## MySQL Notes

- The backend auto-creates the database (`MYSQL_DATABASE`) and the `app_state` table on startup.
- API health endpoint: `http://localhost:4000/api/health`
- Current persistence model stores the app data snapshot as JSON in MySQL (`app_state` table).

## Frontend-only mode (old behavior)

If the backend is not running or MySQL is unreachable, the app falls back to built-in initial demo data.
   `npm run dev`
