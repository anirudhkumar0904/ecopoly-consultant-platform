# Ecopoly Net Zero Consultant Maintenance System - Database Architecture

## 1. Executive Summary & Design Principles

To support **1000+ consultants** globally while maintaining strict data integrity, the schema transitions from the flat, in-memory arrays to a fully normalized **PostgreSQL** relational database.

### Core Recommendations
- **Primary Keys (UUIDs)**: All tables should use `UUID v4` as their absolute Primary Key (`id`). The current string IDs (e.g., `ECO-NZC-2026-000001`) should be stored as `display_id` with a `UNIQUE` constraint. This prevents enumeration attacks and supports distributed scalability.
- **Timestamp Columns**: Every table must include `created_at` and `updated_at` (managed by DB triggers).
- **Soft Deletes**: Use a `deleted_at` (TIMESTAMP NULL) column on core entities (`consultants`, `clients`, `projects`, `products`).
- **Audit Tables**: Financial tables (`wallets`, `transactions`) should have mirror audit tables (`wallets_audit`) to track row-level changes (who changed it, when, before/after JSON).
- **Row-Level Security (RLS)**: PostgreSQL RLS must be enforced so a consultant can only query `SELECT * FROM clients WHERE owning_consultant_id = current_user_id()`.

---

## 2. Enumerations (ENUMs)

To enforce strict data types and prevent string-based errors, the following ENUMs must be created:

- `enum_consultant_status`: 'Pending', 'Accepted', 'Suspended', 'Terminated'
- `enum_learning_status`: 'Not Started', 'In Progress', 'Completed'
- `enum_project_status`: 'Open', 'In Progress', 'Completed', 'Cancelled'
- `enum_task_status`: 'Open', 'Accepted', 'Submitted', 'Approved', 'Rejected'
- `enum_order_status`: 'Pending', 'Completed & Paid', 'Refunded'
- `enum_funnel_stage`: 'Prospect / Lead', 'Active', 'Closed'
- `enum_transaction_type`: 'Task Milestone', 'Eco Mall Commission', 'Project Payout', 'Withdrawal'

---

## 3. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    CONSULTANTS ||--o| WALLETS : "has one"
    CONSULTANTS ||--o{ CLIENTS : "owns many"
    CONSULTANTS ||--o{ TASKS : "assigned to"
    CONSULTANTS ||--o{ ORDERS : "facilitates"
    
    WALLETS ||--o{ TRANSACTIONS : "contains"
    
    PROJECTS ||--o{ TASKS : "contains"
    PROJECTS ||--o{ CLIENT_PROJECTS : "enrolled in"
    
    CLIENTS ||--o{ CLIENT_PROJECTS : "enrolled in"
    CLIENTS ||--o{ CLIENT_PRODUCTS : "purchased"
    CLIENTS ||--o{ ORDERS : "makes"
    
    PRODUCTS ||--o{ ORDERS : "ordered in"
    PRODUCTS ||--o{ CLIENT_PRODUCTS : "purchased by"
```

---

## 4. Complete Table Definitions

### 4.1. `consultants`
Maps to: `consultantsStore`
- `id` (UUID, PK)
- `display_id` (VARCHAR, UNIQUE, INDEX) - e.g. "ECO-NZC-2026-000001"
- `appointment_id` (VARCHAR, UNIQUE)
- `kit_number` (VARCHAR, UNIQUE, NULLABLE)
- `name` (VARCHAR, NOT NULL)
- `email` (VARCHAR, UNIQUE, NOT NULL, INDEX)
- `mobile` (VARCHAR, UNIQUE, NOT NULL)
- `profession` (VARCHAR)
- `status` (`enum_consultant_status`, DEFAULT 'Pending')
- `learning_status` (`enum_learning_status`, DEFAULT 'Not Started')
- `learning_progress_percentage` (INT, DEFAULT 0, CHECK >=0 AND <=100)
- `digital_signature` (VARCHAR, NULLABLE)
- `ip_address` (INET)
- `created_at`, `updated_at`, `deleted_at`, `accepted_at`

### 4.2. `wallets`
Maps to: `walletsStore` (Parent)
- `id` (UUID, PK)
- `consultant_id` (UUID, FK -> `consultants.id`, UNIQUE)
- `total_balance` (DECIMAL(12,2), DEFAULT 0.00)
- `pending_payouts` (DECIMAL(12,2), DEFAULT 0.00)
- `total_earned_to_date` (DECIMAL(12,2), DEFAULT 0.00)
- `total_green_credits` (INT, DEFAULT 0)
- `created_at`, `updated_at`

### 4.3. `transactions`
Maps to: `walletsStore.transactions` (Ledger Entries)
- `id` (UUID, PK)
- `display_id` (VARCHAR, UNIQUE) - e.g. "TXN-170000000"
- `wallet_id` (UUID, FK -> `wallets.id`, INDEX)
- `type` (`enum_transaction_type`)
- `description` (TEXT)
- `amount` (DECIMAL(12,2), NOT NULL)
- `green_credits` (INT, DEFAULT 0)
- `reference_id` (VARCHAR, INDEX) - polymorphic relation to tasks/orders
- `created_at` (TIMESTAMP) *(immutable)*

### 4.4. `projects`
Maps to: `projectsStore`
- `id` (UUID, PK)
- `display_id` (VARCHAR, UNIQUE)
- `title` (VARCHAR, NOT NULL)
- `category` (VARCHAR)
- `status` (`enum_project_status`, DEFAULT 'Open')
- `total_budget` (DECIMAL(12,2))
- `green_credits_reward` (INT)
- `deadline` (DATE)
- `created_at`, `updated_at`, `deleted_at`

### 4.5. `tasks`
Maps to: `tasksStore`
- `id` (UUID, PK)
- `display_id` (VARCHAR, UNIQUE)
- `project_id` (UUID, FK -> `projects.id`, INDEX)
- `consultant_id` (UUID, FK -> `consultants.id`, NULLABLE, INDEX)
- `client_id` (UUID, FK -> `clients.id`, NULLABLE, INDEX)
- `title` (VARCHAR, NOT NULL)
- `status` (`enum_task_status`, DEFAULT 'Open')
- `payout_amount` (DECIMAL(12,2))
- `green_credits` (INT)
- `submission_notes` (TEXT, NULLABLE)
- `proof_document_url` (VARCHAR, NULLABLE)
- `created_at`, `updated_at`, `submitted_at`, `approved_at`

### 4.6. `clients`
Maps to: `clientAccountsStore`
- `id` (UUID, PK)
- `display_id` (VARCHAR, UNIQUE)
- `owning_consultant_id` (UUID, FK -> `consultants.id`, NOT NULL, INDEX)
- `client_name` (VARCHAR, NOT NULL)
- `company_name` (VARCHAR)
- `funnel_stage` (`enum_funnel_stage`, DEFAULT 'Prospect / Lead')
- `total_billing_revenue` (DECIMAL(12,2), DEFAULT 0)
- `green_credits_generated` (INT, DEFAULT 0)
- `created_at`, `updated_at`, `deleted_at`

### 4.7. `client_projects` (Junction Table)
Maps to: `ClientAccount.enrolledProjectIds`
- `client_id` (UUID, FK -> `clients.id`)
- `project_id` (UUID, FK -> `projects.id`)
- *Composite PK (`client_id`, `project_id`)*
- `enrolled_at` (TIMESTAMP, DEFAULT NOW())

### 4.8. `products`
Maps to: `ecoMallProductsStore`
- `id` (UUID, PK)
- `display_id` (VARCHAR, UNIQUE)
- `title` (VARCHAR, NOT NULL)
- `price` (DECIMAL(12,2), NOT NULL)
- `consultant_income` (DECIMAL(12,2), NOT NULL)
- `green_credits` (INT, DEFAULT 0)
- `in_stock` (BOOLEAN, DEFAULT true)
- `created_at`, `updated_at`, `deleted_at`

### 4.9. `orders`
Maps to: `ecoMallOrdersStore`
- `id` (UUID, PK)
- `display_id` (VARCHAR, UNIQUE)
- `product_id` (UUID, FK -> `products.id`, INDEX)
- `consultant_id` (UUID, FK -> `consultants.id`, INDEX)
- `client_id` (UUID, FK -> `clients.id`, INDEX)
- `sale_amount` (DECIMAL(12,2))
- `status` (`enum_order_status`)
- `created_at`, `updated_at`

### 4.10. `digital_assets`
Maps to: `digitalKitLibraryStore`
- `id` (UUID, PK)
- `title` (VARCHAR, NOT NULL)
- `category` (VARCHAR)
- `format` (VARCHAR)
- `target_project_id` (UUID, FK -> `projects.id`, NULLABLE)
- `downloads_count` (INT, DEFAULT 0)
- `s3_object_key` (VARCHAR, NOT NULL)
- `created_at`, `updated_at`

### 4.11. `notifications`
Maps to: `notificationsLog`
- `id` (UUID, PK)
- `recipient` (VARCHAR, NOT NULL)
- `channel` (VARCHAR, NOT NULL) - e.g., 'Email', 'WhatsApp'
- `subject` (VARCHAR)
- `status` (VARCHAR) - e.g., 'Queued', 'Delivered', 'Failed'
- `created_at` (TIMESTAMP)

---

## 5. Indexes and Constraints

### Constraints
- **Foreign Keys**: Configured with `ON DELETE RESTRICT` for financial records (`wallets`, `transactions`, `orders`) to prevent accidental deletion of ledgers.
- **Checks**: `learning_progress_percentage` must be `BETWEEN 0 AND 100`. Balances in `wallets` cannot fall below zero (unless negative balances are explicitly allowed by business rules).

### Indexes
- **Email Lookups**: `CREATE UNIQUE INDEX idx_consultants_email ON consultants(email) WHERE deleted_at IS NULL;`
- **Ownership Queries**: `CREATE INDEX idx_clients_owning_consultant ON clients(owning_consultant_id);`
- **Ledger Sorting**: `CREATE INDEX idx_transactions_wallet_date ON transactions(wallet_id, created_at DESC);`
- **Task Dispatching**: `CREATE INDEX idx_tasks_project_status ON tasks(project_id, status);`

---

## 6. Migration Order (Execution Plan)

Because of foreign key dependencies, tables must be created in the following order:

1. Create ENUMs.
2. Create `consultants`.
3. Create `projects`.
4. Create `products`.
5. Create `digital_assets`.
6. Create `clients` (Depends on `consultants`).
7. Create `client_projects` (Depends on `clients`, `projects`).
8. Create `wallets` (Depends on `consultants`).
9. Create `tasks` (Depends on `projects`, `consultants`, `clients`).
10. Create `orders` (Depends on `products`, `consultants`, `clients`).
11. Create `transactions` (Depends on `wallets`).
12. Create `notifications` (Independent logging table).
