# Code Standards

## General

- Keep modules small and single-purpose
- Fix root causes, do not layer workarounds
- Do not mix unrelated concerns in one controller or service
- Follow the MVC pattern consistently: Route > Controller > Service > Repository

## JavaScript / Node.js

- Use ES6+ syntax (async/await, destructuring, arrow functions)
- Strict mode is enabled throughout the project
- Avoid `var` — use `const` by default, `let` only when reassignment is needed
- Validate unknown external input at system boundaries before trusting it
- Use `Error` subclasses or consistent error objects for predictable error handling

## Express / API

- Keep route handlers focused on a single responsibility
- Follow the pattern: Route > Validator > Middleware > Controller
- Controllers handle request/response only — delegate logic to services
- Services contain business logic — no direct database access
- Repositories encapsulate database queries using Mongoose
- Use consistent JSON response shapes: `{ success: boolean, data?: any, error?: string }`

## Styling (Tailwind CSS)

- Use Tailwind utility classes exclusively — no custom CSS files unless unavoidable
- Follow a consistent spacing and color palette via Tailwind config
- Use Recharts for all charting — no other chart libraries

## API Routes

- Validate and parse request input before any logic runs
- Enforce JWT auth and ownership before any mutation
- Return consistent, predictable response shapes
- Use HTTP status codes appropriately (200, 201, 400, 401, 404, 500)
- Paginate list endpoints with limit/offset or cursor-based pagination

## Data and Storage

- All application metadata belongs in MongoDB
- Use Mongoose schemas with proper validation and indexes
- Add compound unique indexes for idempotency (e.g., ROI history)
- Use `.lean()` for read-only queries to improve performance
- Use aggregation pipelines for complex stats (dashboard)
- Do not store large blobs in MongoDB (not applicable for MVP)
- Always use projection to limit returned fields

## File Organization

- `server/src/models/` — Mongoose model definitions
- `server/src/controllers/` — Request/response handlers
- `server/src/services/` — Business logic
- `server/src/repositories/` — Query logic
- `server/src/routes/` — Route definitions
- `server/src/middlewares/` — Express middleware
- `server/src/validators/` — Input validation schemas
- `server/src/jobs/` — Scheduled tasks
- `server/src/utils/` — General utilities
- `server/src/constants/` — Configuration constants
- `client/src/api/` — API client functions
- `client/src/pages/` — Page components
- `client/src/components/` — Reusable components
- `client/src/hooks/` — Custom hooks
- `client/src/features/` — Feature modules
- `client/src/services/` — Client-side helpers
- `client/src/utils/` — Client utilities
