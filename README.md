# Edexcel Economics Examiner AI

A web app that marks Edexcel A-Level Economics (9EC0) exam answers the way an examiner would, then turns the feedback into a revision plan.

It was shared informally with around 20 A-Level students (tutees and friends) and is no longer maintained.

## Features

**Marking**
- Marks against the 9EC0 level descriptors for every valid tariff (4, 5, 8, 10, 12, 15 and 25 marks)
- AO1-AO4 breakdown with feedback tied to specific sentences
- An "examiner thinking" mode that walks through the answer paragraph by paragraph
- Flags common weaknesses (12 types), then writes a model answer and explains what it would take to reach the next level

**Revision**
- 87 topics covering all four themes of the spec, each with key terms, analysis chains, evaluation points and common exam traps
- Diagrams for the core models (AD/AS, externalities, monopsony, Lorenz curve, Phillips curve and others)
- Downloadable revision PDFs for each theme (`revision-pdfs/`)

**Tracking**
- Red / amber / green confidence rating per topic
- A priority list that ranks what to revise next using confidence, how often a topic comes up and weaknesses from marked essays
- Weakness history across all submissions

## Tech stack

- Next.js 15, React 19, TypeScript and Tailwind
- Supabase for auth and the database (schema in `supabase/migrations/`)
- LLM APIs for marking (Anthropic, Google Gemini and Groq)
- Recharts for the analytics views

## Running it locally

```bash
npm install
cp .env.example .env.local   # fill in the Supabase and API keys
npm run dev
```

Then open http://localhost:3000. To set up the database, run `supabase/migrations/0001_initial.sql` in the Supabase SQL editor and add `http://localhost:3000/auth/callback` as a redirect URL under Authentication settings.

To deploy, push to Vercel and add the same environment variables there. Never commit `.env` or `.env.local`.

## Project structure

```
src/app/(app)/   pages: practice, mock, revision, tracker, weaknesses, analytics
src/app/api/     marking, submissions, tracker and upload endpoints
src/lib/         marking logic, prompts and revision content
supabase/        database schema
revision-pdfs/   generated theme PDFs
```
