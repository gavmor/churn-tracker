# Development Workflow: Churn Tracker

## 1. Core Methodology: Test-Driven Development (TDD)
We adhere to a strict Test-Driven Development (TDD) cycle for all logical and behavioral changes:
1.  **Red (Write Test)**: Create unit or component tests in `*.test.tsx` (or `*.test.ts`) that fail or define story assertions.
2.  **Green (Implement)**: Implement the minimum required code in components or utilities to pass the tests.
3.  **Refactor (Clean Up)**: Refactor code for optimal performance, readability, and adherence to style guides while keeping tests green.

## 2. Component & UI Design Workflow
For UI components, the workflow incorporates isolated development via Storybook:
1.  **Isolate (Storybook Story)**: Create a story file (`*.stories.tsx`) for the component outlining all relevant visual states (e.g. states for different severity levels or open tooltips).
2.  **Verify UI states**: Ensure the component renders cleanly without React warnings (such as invalid nested tags, hydration errors, or missing key attributes).
3.  **Test Accessibility**: Run Storybook tests to verify basic accessibility (aria states, button labels, focus loops).

## 3. Verification & Validation Protocol
Before any track is marked as complete, the following commands must execute successfully:
- **TypeScript Typecheck**: `pnpm run types` (runs `tsc` on the workspace)
- **Unit & Story Tests**: `pnpm run test` (runs all vitest checks)
- **Production Build**: `pnpm run build` (builds the output target to `dist/`)
- **Storybook Compile Check**: `pnpm run build-storybook` (guarantees story assets compile)

## 4. Phase Completion Protocol
For each implementation Phase outlined in a track's `plan.md` plan:
1.  **Verify Phase Tasks**: Ensure all checklist items (`- [ ]`) in the current phase are fully implemented.
2.  **Run Verifications**: Confirm that unit tests and typescript compiling run without errors.
3.  **Commit Checkpoint**: Create a Git commit for the phase's work with a descriptive conventional commit message (e.g., `feat(ui): implement DialProgress component`).
