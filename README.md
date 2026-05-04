# Edexcel Economics Examiner AI — 9EC0

Senior Edexcel examiner AI + full revision engine. Marks A Level Economics answers like a real examiner and gives you a personalised A* revision plan.

---

## Setup (one-time)

### 1. Install Node.js
Download from https://nodejs.org (LTS version).

### 2. Install dependencies
```bash
cd edexcel-examiner-ai
npm install
```

### 3. Set environment variables
Copy `.env.example` to `.env.local` for local development only and fill in:
```
NEXT_PUBLIC_SUPABASE_URL=      # From Supabase project settings
NEXT_PUBLIC_SUPABASE_ANON_KEY= # From Supabase API settings (client-safe anon key)
SUPABASE_SERVICE_ROLE_KEY=     # From Supabase API settings (secret)
ANTHROPIC_API_KEY=             # From console.anthropic.com
GOOGLE_API_KEY=                # Server-only Google API key
GROQ_API_KEY=                  # Optional server-only Groq API key
```

### 4. Set up Supabase database
- Create a new project at supabase.com
- Go to SQL Editor → New query
- Paste the contents of `supabase/migrations/0001_initial.sql`
- Run it

### 5. Configure Supabase Auth
- Go to Authentication → URL Configuration
- Site URL: `http://localhost:3000`
- Redirect URLs: `http://localhost:3000/auth/callback`

### 6. Run the development server
```bash
npm run dev
```
Open http://localhost:3000

---

## Deploy to Vercel
```bash
npm install -g vercel
vercel deploy
```
Add the same environment variables in the Vercel dashboard.
Set `GOOGLE_API_KEY` in Vercel Environment Variables. Do not commit `.env` or `.env.local`.

---

## What's built

### Marking Engine
- Marks using real Edexcel 9EC0 mark schemes and level descriptors
- AO1-AO4 breakdown with sentence-specific feedback
- Examiner thinking mode (paragraph-by-paragraph monologue)
- Weakness detection (12 types)
- Full A* model rewrite with per-AO explanation
- Path to next level

### Revision Resource Engine
- 87 topics across Themes 1-4 (full 9EC0 spec)
- Key terms, core analysis chains, evaluation points, exam traps
- SVG economics diagrams (monopsony, AD/AS, externalities, Lorenz, Phillips, etc.)
- A* revision mode for each topic
- Paper 3 synoptic links built in

### Topic Tracker
- Rate each topic: Red / Amber / Green
- Persisted per user in Supabase
- Gap analysis view

### Priority Engine
- Computes highest-ROI revision order
- Weights: confidence rating + exam frequency + Paper 3 importance + weaknesses from essays
- "A* blockers" view: the exact topics stopping your A*

### Weakness Tracker
- Tracks recurring weaknesses across all submissions
- Bar chart of weakness frequency
- Most recent example + fix for each weakness type

---

## Key spec rules
- Valid mark tariffs: **4, 5, 8, 10, 12, 15, 25** (NO 20-markers)
- Papers: Paper 1 (Micro), Paper 2 (Macro), Paper 3 (Synoptic)
- AI model: `claude-sonnet-4-6`

---

## 2025/26 Predicted Topics
Based on examiner frequency analysis:
- ⚡ **Monopsony** — highly predicted for 2025/26
- Minimum wage (synoptic: micro + macro)
- Inflation + monetary policy
- Market structures (monopoly, oligopoly)
- Fiscal policy and trade-offs
- Current account and exchange rates
"# edexcel-examiner-ai" 
