# Specification

## Summary
**Goal:** Fix the root causes of the prior build/deployment failure so a clean build and deploy completes successfully.

**Planned changes:**
- Identify and fix the underlying build/deployment error(s) affecting frontend and/or backend canisters (code/config changes, not retries).
- Resolve TypeScript build-breaking issues in the frontend, including removing unused imports that fail under strict settings (e.g., unused React import in `frontend/src/App.tsx`), without changing UI content/layout.
- Ensure the backend canister compiles and produces a valid Candid interface; if needed, add a minimal stable public query method (e.g., returns `"ok"`) in `backend/main.mo`.
- Verify all statically referenced generated assets (including Open Graph image references in `frontend/index.html`) exist under `frontend/public/assets/generated` and are included in build output to prevent 404s.

**User-visible outcome:** The app deploys successfully and loads without build errors or missing generated-asset 404s.
