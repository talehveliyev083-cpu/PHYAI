# PHYAI — Phase 1

A single-owner YouTube channel management workspace built with Next.js, TypeScript, Tailwind CSS and Supabase-ready architecture.

## Requirements
- Node.js 20.9+
- npm
- (Optional in Phase 1) Supabase project

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The dashboard currently runs in demo mode. It does **not** connect to YouTube or an AI model yet. All chart values and recommendations are illustrative and explicitly labeled.

## Supabase setup (optional)
1. Create a Supabase project.
2. Copy the project URL and anon/public key into `.env.local`.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Do not put service-role keys or OAuth client secrets in `NEXT_PUBLIC_` variables.

## Phase 1 scope
- Responsive dashboard shell
- Sidebar navigation
- AI chat interaction preview
- Demo analytics visualization
- Supabase schema and browser client helper

## Next phases
- Phase 2: Google OAuth and YouTube API
- Phase 3: secure server-side LLM integration and analytics insights
- Phase 4: approval-based automation and scheduling

## Security
Never commit `.env.local`. Keep OAuth refresh tokens and server secrets encrypted and server-side. Require explicit confirmation for publishing, deleting, or other consequential channel actions.
