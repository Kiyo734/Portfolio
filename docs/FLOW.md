# How This Site Works

(Antigravity: update this file only when you change structure —
not on every small edit. Keep it under ~150 lines. Use plain language,
assume the reader is a beginner.)

## Big picture
[1-2 paragraphs: what the site does end to end, in plain English]

## Frontend
- What renders the 3D hero, and how
- How sections are organized
- Where content (text/project/experience list) lives and how to change it

## Backend
- What the one API route does, in plain English
- How it talks to the database

## Database
- What's stored, in which table, why

## Data flow diagram (describe in words, arrows as text)
User fills contact form → frontend POST /api/contact → backend validates →
backend inserts into Postgres → backend responds → frontend shows success/error