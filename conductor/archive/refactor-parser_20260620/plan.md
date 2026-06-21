# Implementation Plan - Refactor FormatMechanics Parser

This plan follows the Test-Driven Development (TDD) workflow and Storybook isolation testing guidelines defined in `conductor/workflow.md`.

## Phase 1: Test & Story Setup (Red)
- [x] Task: Create Vitest unit tests for the parser and component behavior.
    - [x] Write unit tests verifying tokenization accuracy for mixed text (preventing collisions on "page 206" and "TN 13").
    - [x] Write component tests verifying correct HTML popover structure and badge rendering.
- [x] Task: Setup Storybook stories for parser edge cases.
    - [x] Create stories in `src/components/FormatMechanics.stories.tsx` representing mixed texts and edge cases.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Test & Story Setup (Red)' (Protocol in workflow.md)

## Phase 2: Parser & Component Implementation (Green)
- [x] Task: Implement the tokenization and AST parsing utility.
    - [x] Create a `parser.ts` utility that processes the rule text into an array of structured tokens.
    - [x] Implement collision resolution: reference patterns match first, followed by mechanics, and then dice.
- [x] Task: Refactor FormatMechanics to use the parser.
    - [x] Integrate `parser.ts` into `FormatMechanics.tsx` to drive the React element tree generation.
    - [x] Ensure nested tooltips render correctly without React hydration or nesting warnings.
- [x] Task: Conductor - User Manual Verification 'Phase 2: Parser & Component Implementation (Green)' (Protocol in workflow.md)

## Phase 3: Validation & Polish (Refactor)
- [x] Task: Verify types and tests.
    - [x] Run typescript checks (`pnpm run types`) and vitest run (`pnpm run test`).
- [x] Task: Build checks.
    - [x] Validate production build (`pnpm run build`) and Storybook build (`pnpm run build-storybook`).
- [x] Task: Conductor - User Manual Verification 'Phase 3: Validation & Polish (Refactor)' (Protocol in workflow.md)
