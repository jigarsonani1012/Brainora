# Brainora

Brainora is a modern AI SaaS operating system built as a Desktop monorepo with:

- `web/`: Next.js App Router frontend
- `server/`: Express + Prisma backend

## Core capabilities

- Dynamic AI agent workspaces at `/agents/[slug]`
- Universal floating assistant
- Multi-provider AI routing for OpenAI, Claude, Gemini, and Groq
- Streaming AI responses over SSE
- Premium dark-first SaaS UI with responsive layout
- Admin, billing, profile, settings, and dashboard screens
- JWT auth scaffolding
- Prisma/PostgreSQL data model
- Redis-ready utility layer
- Socket.io server wiring for realtime presence/events

## Run locally

1. Install dependencies
   - Frontend is already installed in `web/`
   - Backend is already installed in `server/`
2. Update keys in `server/.env`
3. Make sure PostgreSQL and Redis are available
4. Generate Prisma client:

```bash
npm run prisma:generate
```

5. Push schema:

```bash
npm run prisma:push
```

6. Seed starter data:

```bash
npm run prisma:seed
```

7. Start backend on `5051`:

```bash
npm run dev:server
```

8. Start frontend:

```bash
npm run dev:web
```

## Default local env

The backend `.env` is prefilled with this PostgreSQL pattern taken from your other project setup:

`postgresql://postgres:postgres@localhost:5432/ai_chatbot_saas?schema=public`

Update it if your actual local database name or credentials differ.

## Demo-safe behavior

If AI provider keys are missing, Brainora still works and streams a structured fallback reply so the UI, agent routing, and conversation flow remain usable during setup.
