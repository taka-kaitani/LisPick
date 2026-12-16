# LisPick

An English listening quiz app where users identify words from audio pronunciation.

**Live App:** https://lispick.onrender.com/

## Tech Stack

- **Frontend:** React 18 + TypeScript, Vite, Tailwind CSS
- **Database:** Supabase (PostgreSQL) — stores the quiz question data

## Features

- Timed multiple-choice listening quizzes
- Audio pronunciation playback for each question
- Scoring and results summary at the end of each quiz

## Project Structure

```
LisPick/
├── frontend/   # React + Vite quiz app
├── database/   # SQL scripts for table creation and seed data
```

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Copy `frontend/.env.example` to `frontend/.env` and set your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Deployment

- **Frontend** — Static Site on [Render](https://render.com) (build command: `npm run build`, publish dir: `dist`)
- **Database** — [Supabase](https://supabase.com) (PostgreSQL, quiz question data)

## License

MIT
