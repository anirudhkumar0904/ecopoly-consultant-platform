# Ecopoly Consultant Platform MVP

Welcome to the **Ecopoly Net Zero Consultant Maintenance System**. This platform serves as a centralized hub for managing Ecopoly's global network of sustainability consultants, facilitating client on-boarding, real-time task dispatching, and green credits wallet management.

## Project Overview
The Ecopoly Consultant Platform is a unified CRM, task dispatcher, and e-commerce portal built to scale a global network of Net Zero consultants. It allows consultants to receive digital toolkits, accept field audit tasks, sell eco-products, and manage their client portfolios while earning commissions and "Green Credits."

## Features
- **Consultant CRM & Onboarding**: Seamless registration, OTP-based appointment acceptance, and digital kit distribution.
- **Real-Time Task Dispatcher**: Assign and track carbon audit tasks, with automated green credits and monetary payouts upon completion.
- **Wallet & Green Credits Ledger**: Track consultant earnings and environmental impact scores in real-time.
- **Client Portfolio Management**: Build long-term consultant-client relationships and track multi-project decarbonization journeys.
- **AI Strategy Assistant**: Integrated with Gemini 3.6 Flash to provide consultants with real-time ESG advisory and pitch strategies.

## Architecture
The application currently operates as a monolith utilizing React and Express.
- The React application (`App.tsx`) acts as the state manager and routing engine for the user interface.
- The Node.js/Express backend (`server.ts`) provides simulated RESTful endpoints, currently leveraging in-memory data structures.
- For deep dives into the application architecture, server endpoints, and database schemas, please review the documentation in the `/docs` folder.

## Tech Stack
- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Express.js (Node.js)
- **AI Integration**: `@google/genai` (Gemini API)
- **Database**: Preparing for PostgreSQL migration via Supabase (`@supabase/supabase-js`)

## Folder Structure
- `/src`: Frontend React components, types, and mock data.
- `/docs`: Architectural documentation, database schemas, and roadmaps.
- `/database`: Future home for database migration scripts and seed files.
- `/scripts`: Future home for deployment and utility scripts.
- `server.ts`: The monolithic backend Express server.

## Local Development

### Prerequisites
- Node.js (v18+)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/anirudhkumar0904/ecopoly-consultant-platform.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables
Copy `.env.example` to `.env` and fill in your keys:
```bash
cp .env.example .env
```
Ensure your `GEMINI_API_KEY` is configured to enable AI features, and `VITE_SUPABASE_URL` is set for database connectivity.

### Running the App
Start the Development Server:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## Deployment
Currently, the application runs locally using a monolithic Vite/Express configuration. Production deployment architecture (e.g., separating the React frontend and Node backend on Vercel/Render) is actively being planned.

## Roadmap
Please refer to `docs/DEVELOPMENT_ROADMAP.md` for our upcoming milestones, which include a full PostgreSQL migration and Supabase Auth implementation.

## Security Note
This repository does not commit `.env`, `.env.local`, or any private keys. Ensure your local secrets remain out of version control.
