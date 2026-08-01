# Ecopoly Consultant Platform MVP

Welcome to the **Ecopoly Net Zero Consultant Maintenance System**. This platform serves as a centralized hub for managing Ecopoly's global network of sustainability consultants, facilitating client on-boarding, real-time task dispatching, and green credits wallet management.

## 🚀 Features

- **Consultant CRM & Onboarding**: Seamless registration, OTP-based appointment acceptance, and digital kit distribution.
- **Real-Time Task Dispatcher**: Assign and track carbon audit tasks, with automated green credits and monetary payouts upon completion.
- **Wallet & Green Credits Ledger**: Track consultant earnings and environmental impact scores in real-time.
- **Client Portfolio Management**: Build long-term consultant-client relationships and track multi-project decarbonization journeys.
- **AI Strategy Assistant**: Integrated with Gemini 3.6 Flash to provide consultants with real-time ESG advisory and pitch strategies.

## 🛠️ Technology Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Express.js (Node.js)
- **AI Integration**: `@google/genai` (Gemini API)
- **Database Architecture**: Prepared for PostgreSQL and Supabase migration.

## ⚙️ Local Development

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

3. Configure Environment Variables:
   Copy `.env.example` to `.env` and fill in your keys:
   ```bash
   cp .env.example .env
   ```
   *Note: Ensure your `GEMINI_API_KEY` is configured to enable AI features.*

4. Start the Development Server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

## 🔒 Security Note
This repository does not commit `.env`, `.env.local`, or any private keys. Ensure your local secrets remain out of version control.
