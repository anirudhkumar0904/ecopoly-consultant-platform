# Frontend Authentication Architecture

The Ecopoly Consultant Platform leverages `react-router-dom` combined with a central `AuthContext` to secure the UI against unauthorized access.

## Context & State Management
- **`AuthProvider`**: Wraps the entire application tree. On initial mount, it polls `/api/auth/me` to automatically restore the session via HTTP-only cookies without requiring the user to re-authenticate.
- **`useAuth()`**: A custom hook exposing `user`, `isLoading`, `isAuthenticated`, `role`, `refreshSession`, and `login/logout` triggers to any component in the tree.

## Routing System
The app has successfully migrated from legacy state-based routing (`activeTab`) to `<BrowserRouter>` and URL-path navigation.

### Public Routes
- **`/login`**: A robust, responsive authentication portal handling email/password inputs with validation and loading states. Unauthenticated users are redirected here.

### Protected Route Wrappers
- **`<ProtectedRoute>`**: Blocks any unauthorized access to underlying routes. Unauthenticated users are instantly redirected to `/login` via `<Navigate replace />`.
- **`<RoleRoute>`**: A specialized higher-order component checking the `role` property (mapped from Supabase app_metadata or DB). 
  - Admin users possess the `admin` role.
  - Standard users possess the `consultant` role.

### Defined Boundaries
- **`/learning`**, **`/tasks`**, **`/ai`**: Accessible by `consultants` and `admins`.
- **`/admin`**, **`/crm`**, **`/workflow`**, **`/code`**: Accessible **only** by `admins`.

## Dynamic Navigation
The `SidebarNav` component was fully refactored.
- It consumes `useAuth()` to check the user's role.
- It dynamically filters out navigation tabs that the user is not authorized to see.
- It provides a native `LogOut` button that destroys the HTTP-only cookies on the Express server and forces a hard redirect back to `/login`.
