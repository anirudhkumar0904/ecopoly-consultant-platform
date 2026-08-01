# Server Analysis: `server.ts`

## 1. In-Memory Data Structures
The backend operates entirely on in-memory arrays and objects seeded from `mockData.ts`. These represent tables that would normally exist in a relational database.
- `consultantsStore`: Array of `Consultant` objects (CRM).
- `projectsStore`: Array of `NetZeroProject` objects.
- `tasksStore`: Array of `RealTimeTask` objects (Dispatch Engine).
- `ecoMallProductsStore`: Array of `EcoMallProduct` objects (Catalog).
- `walletsStore`: Key-value record (`Record<string, ConsultantWallet>`) mapping Consultant IDs to their wallets and transaction ledgers.
- `ecoMallOrdersStore`: Array of `EcoMallOrder` objects representing purchases.
- `clientAccountsStore`: Array of `ClientAccount` objects representing the funnel/portfolio of clients.
- `digitalKitLibraryStore`: Array of `DigitalKitLibraryItem` representing assets/documents.
- `notificationsLog`: Array of `NotificationLog` simulating sent emails and WhatsApp messages.

## 2. Helper Functions
- `padZero(num: number, size: number): string`: Adds leading zeroes to numbers for generating consistent ID formats (e.g., `ECO-NZC-2026-000001`).
- `generateToken(length = 64): string`: Generates a random alphanumeric token used for secure URLs during the consultant acceptance phase.

## 3. Business Rules
- **Consultant ID Generation**: Auto-incremented pattern `ECO-NZC-2026-XXXXXX`.
- **Unique Emails**: Registration fails if an email already exists in `consultantsStore`.
- **Acceptance Process**: A consultant starts as `Pending`. Once they accept via the URL token, they move to `Accepted`, their `kitReleased` boolean turns `true`, and they receive an auto-generated `kitNumber`.
- **Permanent Client Ownership**: Once a client is assigned to a consultant in the funnel, that client remains permanently tied to them. Multi-project enrollments automatically credit earnings to the owning consultant.
- **Wallet Ledgering**: Payouts and Green Credits are appended as discrete transactions into the consultant's `walletsStore` record, avoiding mere simple additions.
- **Eco Mall Commission**: E-commerce commissions are automatically calculated (defaulting to 15%) and credited instantly to the consultant's wallet upon order placement.
- **Bulk Assignments**: Admins can assign a single task definition to an array of consultants at once, generating separate task instances for each.

## 4. Notification Flow
Because this is a simulation, notifications are not sent through real SMTP or SMS gateways.
Instead, when a business event occurs (e.g., Registration, Acceptance, Task Assignment, Client Account Creation), an object is `.unshift()`-ed to the `notificationsLog` array with details like `recipient`, `messagePreview`, and the simulated `channel` (`Gmail API` or `WhatsApp Business API`). 
**Examples:**
- **Registration**: Sends a "Welcome/Appointment" email and WhatsApp with the acceptance URL.
- **Acceptance**: Sends a "Digital Kit Released" confirmation.
- **Task Assignment**: Alerts the consultant of a new job and potential payout.

## 5. OTP Flow
- **Endpoint**: `POST /api/consultants/otp/send`
- **Behavior**: It accepts a mobile number but entirely mocks the OTP generation by returning a hardcoded success code (`582914`). It does not actually verify the code in the subsequent acceptance endpoint, relying only on the token and standard inputs.

## 6. Wallet Updates
Wallets are updated in three specific locations:
1. **Task Approval (`POST /api/tasks/:id/approve`)**: Upon admin approval, the task's `payoutAmount` and `greenCredits` are added to the consultant's wallet. A transaction record is pushed.
2. **Eco Mall Order (`POST /api/eco-mall/orders`)**: When an order is placed, the consultant earns `consultantIncome` and `greenCredits`.
3. **Multi-Project Client Enrollment (`POST /api/client-accounts/:id/enroll-project`)**: Enrolling an existing client in a new project grants the owning consultant `additionalEarnings` and `additionalGreenCredits`.

## 7. Task Updates
- **Creation (`POST /api/tasks`)**: Creates an `Open` task. If assigned immediately, status becomes `Accepted`.
- **Bulk Creation (`POST /api/tasks/bulk-assign`)**: Generates multiple `Accepted` tasks.
- **Consultant Acceptance (`POST /api/tasks/:id/accept`)**: Changes task to `Accepted` and updates the parent project status to `In Progress`.
- **Submission (`POST /api/tasks/:id/submit`)**: Consultant submits proof (URL) and notes. Status moves to `Submitted`.
- **Approval (`POST /api/tasks/:id/approve`)**: Admin approves. Status moves to `Approved`, triggering wallet updates.

## 8. CRM Updates
- **Creation (`POST /api/client-accounts`)**: Adds a lead to the funnel, initializing revenue and green credits.
- **Stage Update (`POST /api/client-accounts/:id/update-stage`)**: Modifies the `funnelStage` string (e.g., Lead -> Active).
- **Expansion (`POST /api/client-accounts/:id/enroll-project`)**: Adds `projectId` and `productId` to the client's arrays, incrementing overall billing metrics and rewarding the owning consultant.

## 9. AI Endpoint
- **`POST /api/ai/consultant-guide`**: Interfaces with the `@google/genai` library.
  - **Request**: `{ profession, city, prompt }`
  - **Logic**: If `GEMINI_API_KEY` is missing, it returns a hardcoded fallback string. If present, it queries the `gemini-3.6-flash` model using a highly specific system instruction ("You are Ecopoly AI Strategy Director...").
  - **Response**: `{ text }` containing the AI's advice.

---

## 10. API Table Reference

| METHOD | ENDPOINT | PURPOSE | REQUEST BODY | RESPONSE BODY |
|---|---|---|---|---|
| GET | `/api/health` | System health check | - | `{ status, timestamp }` |
| GET | `/api/consultants` | Fetch CRM consultant list | - | `{ consultants }` |
| GET | `/api/notifications` | Fetch mock notification logs | - | `{ notifications }` |
| POST | `/api/consultants/register` | Register new consultant | `{ name, email, mobile, address, city, state, country, profession, referralCode }` | `{ success, message, consultant, acceptanceUrl }` |
| GET | `/api/consultants/token/:token` | Fetch consultant details for Acceptance portal | - | `{ consultant }` or `404 Error` |
| POST | `/api/consultants/otp/send` | Mock OTP trigger | `{ mobile }` | `{ success, message, mockCode }` |
| POST | `/api/consultants/accept` | Verify and accept appointment | `{ token, typedName, signatureBase64, ipAddress, userAgent, location }` | `{ success, message, consultant }` |
| POST | `/api/learning/progress` | Update module progress | `{ consultantId, progress, creditsToAdd }` | `{ success, consultant }` |
| GET | `/api/projects` | Fetch all open/active projects | - | `{ projects }` |
| POST | `/api/projects` | Create a new Net Zero Project | `{ title, clientName, category, location, totalBudget, greenCreditsReward, ... }` | `{ success, project }` |
| GET | `/api/tasks` | Fetch task dispatcher list | - | `{ tasks }` |
| POST | `/api/tasks` | Create a single task | `{ projectId, title, payoutAmount, greenCredits, consultantId, consultantName, ... }` | `{ success, task }` |
| POST | `/api/tasks/bulk-assign` | Assign task to multiple consultants | `{ projectId, title, payoutAmount, consultantsList: [{id, name}], ... }` | `{ success, count, tasks }` |
| POST | `/api/tasks/:id/accept` | Consultant accepts assigned task | `{ consultantId, consultantName }` | `{ success, task }` |
| POST | `/api/tasks/:id/submit` | Consultant uploads proof of work | `{ submissionNotes, proofDocumentUrl, metricsSubmitted }` | `{ success, task }` |
| POST | `/api/tasks/:id/approve` | Admin approves task for payout | `{ adminFeedback }` | `{ success, task, wallet }` |
| GET | `/api/eco-mall/products` | Fetch catalog | - | `{ products }` |
| POST | `/api/eco-mall/products` | Add catalog item | `{ title, category, price, consultantIncome, greenCredits, ... }` | `{ success, product }` |
| GET | `/api/eco-mall/orders` | Fetch orders | - | `{ orders }` |
| POST | `/api/eco-mall/orders` | Place order & credit commission | `{ productId, consultantId, clientName, clientMobile }` | `{ success, order, wallet }` |
| GET | `/api/wallet/:consultantId` | Fetch consultant wallet ledger | - | `{ wallet }` |
| GET | `/api/client-accounts` | Fetch client portfolio | - | `{ clientAccounts }` |
| POST | `/api/client-accounts` | Add client to funnel | `{ clientName, owningConsultantId, initialProjectId, ... }` | `{ success, clientAccount }` |
| POST | `/api/client-accounts/:id/update-stage` | Move client in funnel | `{ funnelStage, notes }` | `{ success, clientAccount }` |
| POST | `/api/client-accounts/:id/enroll-project` | Multi-product expansion | `{ projectId, productId, additionalEarnings, additionalGreenCredits, ... }` | `{ success, clientAccount, wallet }` |
| GET | `/api/digital-kit-library` | Fetch digital assets | - | `{ library }` |
| POST | `/api/digital-kit-library` | Upload digital asset | `{ title, category, format, targetProjectId, ... }` | `{ success, item, library }` |
| POST | `/api/digital-kit-library/:id/increment-download` | Track asset downloads | - | `{ success, item }` |
| DELETE| `/api/digital-kit-library/:id` | Delete digital asset | - | `{ success, library }` |
| POST | `/api/admin/wipe-sample-data` | Factory reset server state | - | `{ success, message, ...emptyStores }` |
| POST | `/api/ai/consultant-guide` | Request AI pitch generation | `{ profession, city, prompt }` | `{ text }` |

---

## 11. Database Integration Requirements
Because this application is currently stateful solely via in-memory arrays, **EVERY SINGLE ENDPOINT** that mutates or reads data requires database integration for production use. 

Specific domain tables needed:
1. **Users/Consultants Table**: All endpoints under `/api/consultants`.
2. **Projects & Tasks Tables**: All endpoints under `/api/projects` and `/api/tasks`. Requires relational foreign keys (Task belongs to Project, Task belongs to Consultant).
3. **Wallet & Ledgers Table**: All wallet credit operations in `/api/tasks/:id/approve`, `/api/eco-mall/orders`, and `/api/client-accounts/:id/enroll-project`. The ledger requires a strict ACID-compliant database (like PostgreSQL) to prevent race conditions when updating `totalBalance`.
4. **CRM (Client Accounts)**: Requires a mapping table linking Clients to Consultants (Many-to-One).
5. **Logs**: Notifications (`notificationsLog`) should ideally be piped to a NoSQL database or logging service like CloudWatch rather than a standard relational DB, to handle high volume insert-only loads.
