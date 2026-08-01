# Ecopoly Net Zero Consultant Maintenance System - Project Analysis

## 1. Directory and File Exploration

### Project Root
- `package.json` / `bun.lock`: Defines dependencies (React 19, Vite, Express, TailwindCSS v4, Google GenAI, Recharts, Framer Motion) and scripts for dev (`tsx server.ts`) and build (Vite + esbuild).
- `server.ts`: The Express backend handling API routes, in-memory data, and Gemini AI integration.
- `vite.config.ts`: Configuration for Vite bundler.
- `tsconfig.json`: TypeScript configuration.

### `/src` Directory
- `App.tsx`: The root React component orchestrating layout, state, and navigation.
- `main.tsx`: Entry point for React DOM rendering.
- `index.css`: Global styles (likely imports Tailwind).
- `types.ts`: TypeScript interfaces defining the data models (`Consultant`, `NetZeroProject`, etc.).
- **`/components`**: Contains all UI components (`SidebarNav`, `RegistrationStep`, `AcceptancePortal`, `LearningHub`, `TaskEngineAndMall`, `AdminDashboard`, `AIAssistant`, `WorkflowDiagram`, `CodeExporter`, etc.).
- **`/data`**: Contains `mockData.ts` which exports initial state arrays acting as a seeded database.
- **`/utils`**: Contains helper functions like `qrGenerator.ts`.

## 2. Overall Architecture

The project is built as a monolithic full-stack application using a **React SPA (Single Page Application)** for the frontend and an **Express.js server** for the backend, running together in a single repository.

- **Frontend**: Vite + React + TypeScript + Tailwind CSS.
- **Backend**: Express.js server running via `tsx` in development and bundled with `esbuild` for production. It serves JSON APIs to the frontend.
- **Data Layer**: Completely in-memory using arrays in `server.ts` (seeded from `mockData.ts`). Data is lost when the server restarts.

## 3. Pages, Components, Utilities, and Data Flow

### Components
- **`SidebarNav`**: Controls vertical navigation.
- **`RegistrationStep`**: Form for onboarding new consultants.
- **`AcceptancePortal`**: Page where consultants verify OTP and accept their appointment via token.
- **`LearningHub`**: Interface for consultants to access training materials and track progress.
- **`TaskEngineAndMall`**: A combined view for task management (assignments, submissions) and the Eco Mall (product purchasing).
- **`AdminDashboard`**: CRM interface for administrators to view consultants, track funnel stages, and manage the system.
- **`AIAssistant`**: Interactive UI for querying the Gemini AI model for pitch generation.
- **`WorkflowDiagram`**: Visualizes the business process.
- **`CodeExporter`**: Utility UI for exporting code.

### Utilities
- `qrGenerator.ts`: Handles QR code generation for digital kits or profiles.

### Data Flow
1. User interacts with a component (e.g., submits registration in `RegistrationStep`).
2. Component makes a `fetch` call to the Express backend (e.g., `POST /api/consultants/register`).
3. Express route updates the in-memory array (`consultantsStore`).
4. Express responds with JSON.
5. The top-level `App.tsx` state (`consultants`) is updated.
6. The updated state trickles down to child components via props, triggering a re-render.

## 4. Navigation

Navigation is handled via **conditional rendering** (Tab-based routing) inside `App.tsx`. 
There is no actual browser routing library (like `react-router-dom`). 
The `App` component holds an `activeTab` state (e.g., `'registration'`, `'acceptance'`, `'learning'`, `'admin'`). 
The `SidebarNav` component updates this state, and `App.tsx` renders the corresponding component based on the active tab.

## 5. Implemented Features

1. **Consultant Registration & Onboarding**: Lead capture and auto-generation of consultant IDs and tokens.
2. **Acceptance Portal**: Simulates a secure acceptance process with digital signatures, IP/Browser tracking, and OTP verification.
3. **Admin CRM**: View all consultants, track their statuses, and manage the user base.
4. **Learning & Digital Kit Hub**: Track consultant learning progress and provide digital assets.
5. **Real-time Task Engine**: Admins can bulk-assign tasks; consultants can accept and submit proof; admins can approve payouts and Green Credits.
6. **Eco Mall**: E-commerce module where consultants earn predefined income (commissions) by selling Net Zero hardware/software.
7. **Virtual Wallet System**: Tracks consultant earnings, pending payouts, and Green Credits with transaction logs.
8. **Client Account Funnel**: Permanent assignment of clients to consultants to track lifetime value and multi-project revenue.
9. **AI Assistant Co-Pilot**: Context-aware AI strategy generator for pitches.

## 6. Mock vs. Functional Implementations

### Functional
- **Frontend UI & State**: React components, transitions, and state sharing all function seamlessly.
- **API Communication**: The frontend successfully communicates with the Express backend via REST endpoints.
- **AI Integration**: The Gemini AI integration is a functional server-side API call.
- **Business Logic**: Earning credits, task assignment logic, and wallet ledger updates work correctly within the current session.

### Mock Implementations
- **Database**: In-memory JavaScript arrays.
- **Authentication/Security**: Tokens are passed in plain text via URLs, and there is no real JWT or session management. Admin dashboard has no login.
- **OTP Verification**: Hardcoded or simulated on the backend. No real SMS is sent.
- **Notifications**: Emails and WhatsApp messages are simply pushed to a `notificationsLog` array instead of using actual providers (like SendGrid or Twilio).
- **File Uploads**: "Proof of work" submissions just send mock URLs.

## 7. External APIs and Services

- **Google GenAI API**: Used via the `@google/genai` package to interface with Gemini 3.6 Flash.
- **Mocked APIs**: The codebase references Gmail API and WhatsApp Business API, but these are purely simulated in the logs.

## 8. Gemini Integration

The integration is implemented securely on the server side:
1. `server.ts` initializes the `GoogleGenAI` client using `process.env.GEMINI_API_KEY`.
2. The server exposes an endpoint (`POST /api/ai/consultant-guide`).
3. The frontend `AIAssistant` component gathers user inputs (Profession, City, Prompt) and sends them to this endpoint.
4. The server constructs a prompt, queries Gemini, and returns the generated text back to the frontend.

## 9. State Management

State is managed entirely using standard React Hooks (`useState`, `useEffect`).
- **Global State**: Lifted up to `App.tsx` (e.g., `consultants`, `activeTab`, `currentConsultant`).
- **Local State**: Managed within individual components (e.g., form inputs, loading states, toggle switches).
- **Backend Syncing**: Polling or specific triggers (`fetchConsultants`) are used to resync the frontend state with the backend memory.

## 10. Missing Backend Functionality

- Persistent Storage (Database connection).
- File storage for PDF generation and user document uploads (e.g., S3 integration).
- Background Job Processing (Queues for email/SMS delivery).
- Proper Error logging and Monitoring (e.g., Sentry).
- Pagination and filtering logic for API endpoints (currently returning full arrays).

## 11. Missing Authentication

- No Admin login gateway.
- No Consultant secure login (JWT, OAuth, or sessions).
- The Acceptance portal relies on a long string token in the URL, but there is no mechanism to invalidate tokens effectively or secure routes via middleware.
- Missing Role-Based Access Control (RBAC) middleware in Express.

## 12. Missing Database Integration

- The system completely lacks an ORM (like Prisma, TypeORM, or Drizzle) or direct database driver.
- Restarting the node server completely resets the state back to `mockData.ts`.

## 13. Hardcoded / Dummy Data

Found extensively in `src/data/mockData.ts` and `server.ts`:
- **`INITIAL_CONSULTANTS`**: Fictional profiles (e.g., Dr. Rajesh Sharma, Priya Verma).
- **`INITIAL_PROJECTS`**: Dummy carbon audit projects.
- **`INITIAL_TASKS`**: Sample tasks with fixed payouts.
- **`INITIAL_ECO_MALL_PRODUCTS`**: Products like "Net Zero Carbon Monitoring Node".
- **`INITIAL_WALLETS`**: Pre-filled wallet balances.
- **Mock OTP**: Hardcoded as `'582914'` in `server.ts`.

## 14. Suggested Production Architecture (Scaling to 1000+ Consultants)

To support 1,000+ active consultants and high transaction volumes securely, the architecture must transition from a monolith SPA to a modern distributed system.

### Frontend
- **Framework**: Migrate to **Next.js** for better SEO (if public pages are added), routing, and optimized bundle splitting. Alternatively, keep Vite/React but implement **React Router** for proper URL-based navigation.
- **State Management**: Introduce **Zustand** or **Redux Toolkit** for complex state, and **React Query** for caching API responses and managing loading/error states efficiently.
- **Hosting**: Deploy on **Vercel**, **AWS Amplify**, or an **S3 + CloudFront** setup.

### Backend
- **Framework**: Refactor the Express app to a structured framework like **NestJS** for dependency injection, robust validation, and scalability, OR maintain Express but implement a rigid MVC/Controller-Service-Repository pattern.
- **Deployment**: Dockerize the backend and deploy on a managed container service like **AWS ECS/Fargate** or **Google Cloud Run** behind a load balancer to handle concurrent traffic.

### Database & Caching
- **Primary Database**: **PostgreSQL** (hosted on AWS RDS or Supabase) for transactional integrity, relational mapping (Consultants -> Tasks -> Wallets), and complex CRM querying.
- **ORM**: Use **Prisma** or **Drizzle ORM** for type-safe database interactions.
- **Caching Layer**: **Redis** (ElastiCache) for rate limiting, caching AI responses, session storage, and holding heavily accessed data like the Eco Mall catalog.

### Authentication & Security
- Implement robust identity management using **Auth0**, **Firebase Auth**, or **Clerk**.
- Implement short-lived **JWTs** and secure HTTP-only cookies.
- Implement strictly enforced Role-Based Access Control (RBAC) separating Admin, Consultant, and Client roles.

### Asynchronous Processing (Message Queues)
- Use **AWS SQS** or **BullMQ + Redis** for offloading heavy tasks from the main thread:
  - Sending Emails (via SendGrid/AWS SES).
  - Sending WhatsApp Notifications (via Twilio/Meta API).
  - Processing heavy PDF report generation.
  - Interacting with Gemini APIs to avoid request timeouts.

### File Storage
- **AWS S3** or **Google Cloud Storage** for storing KYC documents, proof-of-work submissions, and Digital Kits, generating signed URLs for secure access.
