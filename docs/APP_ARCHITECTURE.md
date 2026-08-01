# App.tsx Architecture Review

## 1. Overall Responsibility of App.tsx
`App.tsx` serves as the central monolithic container for the entire React application. Its primary responsibilities include:
- **Global State Management**: It holds the top-level state for all consultants and the current user context.
- **Routing/Navigation Engine**: It dictates which page/component is rendered based on a simple string state (`activeTab`).
- **Data Fetching**: It initiates the initial load of consultant data from the backend.
- **Event Orchestration**: It defines and passes down callbacks that handle cross-component workflows (e.g., transitioning from registration to acceptance).
- **Layout Structure**: It defines the permanent application shell (Sidebar on the left, main content area on the right, global footer).

## 2. React State Variables
- **`activeTab`** (`string`, default: `'registration'`): Controls the current view/page being displayed to the user.
- **`consultants`** (`Consultant[]`, default: `INITIAL_CONSULTANTS`): The global directory of all consultants. 
- **`selectedTokenForAcceptance`** (`string`, default: `''`): Temporarily stores the unique token generated during registration so the `AcceptancePortal` knows which consultant is accepting their appointment.
- **`currentConsultant`** (`Consultant | null`, default: `INITIAL_CONSULTANTS[0]`): Tracks the specific consultant that the user is currently acting as (used for Learning Hub and Task Engine).

## 3. useEffect Hooks
There is exactly one `useEffect`:
```typescript
useEffect(() => {
  fetchConsultants();
}, []);
```
- **Purpose**: Runs exactly once when the application mounts to fetch the live list of consultants from the backend, replacing the initial mock data.

## 4. API Calls
- **`fetch('/api/consultants')`**: Called inside the `fetchConsultants` helper. It retrieves the complete array of registered consultants from the Express backend and updates the `consultants` state.

## 5. Helper Functions
- **`fetchConsultants`**: An async function that executes the fetch request to `/api/consultants` and updates the state if data is returned.
- **`handleRegistrationSuccess(newConsultant, acceptanceUrl)`**: Pushes a newly registered consultant to the top of the `consultants` array, updates the `selectedTokenForAcceptance`, and sets the `currentConsultant`.
- **`handleGoToAcceptance(token)`**: Updates the token state and switches the `activeTab` to `'acceptance'`.
- **`handleAcceptanceSuccess(acceptedConsultant)`**: Finds the accepted consultant in the array and replaces them with the updated object, while also updating the `currentConsultant` context.

## 6. How Navigation Works
Navigation is handled entirely through **Conditional Rendering** driven by local state, bypassing standard browser routing (like `react-router-dom`):
1. `SidebarNav` receives `activeTab` and `setActiveTab`.
2. When a user clicks a sidebar link, `setActiveTab` is called with a new string (e.g., `'learning'`).
3. `App.tsx` re-renders.
4. The `main` tag contains multiple `{activeTab === 'something' && <Component />}` blocks. Only the component matching the `activeTab` string is mounted and rendered.

## 7. How Consultant Data Flows
- **Initialization**: Data starts as mock data, then is overwritten by the `fetchConsultants` API call.
- **Top-Down Flow (Props)**: The `consultants` array is passed down as props to components that need a global view (`TaskEngineAndMall`, `AdminDashboard`).
- **Contextual Flow**: A single `currentConsultant` object is passed down to components that operate on a per-user basis (`LearningHub`, `TaskEngineAndMall`).
- **Bottom-Up Flow (Callbacks)**: When a child component mutates data (e.g., a registration form submits), it calls a prop function (e.g., `onRegistrationSuccess`). `App.tsx` updates its state, which trickles back down to all children via new props.

## 8. Which Child Components Receive Props
- **`SidebarNav`**: `activeTab`, `setActiveTab`, `pendingCount` (derived state).
- **`RegistrationStep`**: `onRegistrationSuccess`, `goToAcceptance`.
- **`AcceptancePortal`**: `tokenFromProps` (`selectedTokenForAcceptance`), `onAcceptanceSuccess`, `goToLearningHub` (inline function).
- **`LearningHub`**: `currentConsultant`.
- **`TaskEngineAndMall`**: `consultants`, `currentConsultant`.
- **`AdminDashboard` (CRM mode)**: `mode`, `consultants`, `onConsultantsUpdate`, `goToAcceptance`.
- **`AdminDashboard` (Admin mode)**: `mode`, `consultants`, `onConsultantsUpdate`, `goToAcceptance`.
- **`AIAssistant`, `WorkflowDiagram`, `CodeExporter`**: Receive no props.

## 9. State Ownership vs. Controlled Components
- **`App.tsx`**: **Owns State**. It is the absolute source of truth for routing and global data.
- **`SidebarNav`**: **Controlled**. It does not own the routing state; it merely reflects `activeTab` and calls `setActiveTab`.
- **Child Views (e.g., `AdminDashboard`, `RegistrationStep`)**: **Semi-Controlled / Hybrid**. They are controlled regarding the global `consultants` list, but they almost certainly manage their own local state (form inputs, selected rows, modal visibility).

## 10. Component Hierarchy

```mermaid
graph TD
    App[App.tsx]
    
    App --> SidebarNav
    
    App --> MainContent[Main Content Area]
    MainContent --> RegistrationStep
    MainContent --> AcceptancePortal
    MainContent --> LearningHub
    MainContent --> TaskEngineAndMall
    MainContent --> AdminDashboard_CRM[AdminDashboard mode='crm']
    MainContent --> AdminDashboard_Admin[AdminDashboard mode='admin']
    MainContent --> AIAssistant
    MainContent --> WorkflowDiagram
    MainContent --> CodeExporter
    
    App --> Footer[Global Footer]
```

---

## Architectural Critique

### What responsibilities should remain inside `App.tsx`?
- The fundamental application shell (Sidebar + Main Content Layout).
- Top-level providers (e.g., Context Providers, Query Providers, Router Providers).
- Global layout structures like the Footer.

### Which responsibilities should be moved elsewhere?
- **Global State Management**: The `consultants` and `currentConsultant` state should be moved to a React Context (e.g., `ConsultantContext`) or a state management library (Zustand/Redux). This prevents prop drilling.
- **Navigation/Routing**: The `activeTab` state should be replaced with a real routing library like `react-router-dom`. This allows for deep linking, browser history (back/forward buttons), and cleaner separation of views.
- **API Calls & Data Fetching**: `fetchConsultants` should be moved into a custom hook (e.g., `useConsultants`) or managed via a library like React Query or SWR to handle loading, error states, and caching out-of-the-box.
- **Workflow Orchestration**: Logic like `handleRegistrationSuccess` should live in the specific components or a specialized Context/Hook, rather than cluttering the root component.

### Which parts violate separation of concerns?
- **Routing and State Coupling**: `App.tsx` dictates *how* navigation works, *what* the global data is, and *how* that data gets fetched. A component should ideally do one thing well.
- **Prop Drilling**: Passing `consultants`, `setConsultants`, and transition callbacks deeply into components couples the children directly to the root component's implementation.
- **Business Logic in Layout**: `App.tsx` is calculating derived state (`pendingCount = consultants.filter(...)`) and handling token passing. Layout components should focus purely on rendering UI trees, leaving business logic to hooks or state managers.
