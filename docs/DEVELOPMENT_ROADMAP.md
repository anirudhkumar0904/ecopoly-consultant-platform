# Development Roadmap

## Phase 1: MVP Optimization (Current)
- [x] Initial architecture definition
- [x] CRM Mock Engine
- [x] Task Dispatcher Simulator
- [x] AI Assistant Integration (Gemini 3.6 Flash)

## Phase 2: Database Migration
- [ ] Spin up Supabase instance
- [ ] Migrate `consultantsStore` to `consultants` table
- [ ] Migrate `projectsStore` and `tasksStore` to normalized tables
- [ ] Migrate `walletsStore` to highly-available ledger tables
- [ ] Implement Row-Level Security (RLS) policies

## Phase 3: Authentication & Security
- [ ] Implement Supabase Auth (Magic Links / OAuth)
- [ ] Move hardcoded tokens to secure JWT flows
- [ ] Enforce protected API routes in Express backend

## Phase 4: Production Release
- [ ] UI Polish & Tailwind styling enhancements
- [ ] Vercel/Render CI/CD Pipeline
- [ ] Load testing for 1000+ concurrent consultants
- [ ] Launch Ecopoly Consultant Platform V1
