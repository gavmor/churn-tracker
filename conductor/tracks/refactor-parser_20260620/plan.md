# Implementation Plan - Refactor FormatMechanics Parser

This plan follows the Test-Driven Development (TDD) workflow and Storybook isolation testing guidelines defined in `conductor/workflow.md`.

## Phase 1: Test & Story Setup (Red)
- [ ] Task: Create Vitest unit tests for the parser and component behavior.
    - [ ] Write unit tests verifying tokenization accuracy for mixed text (preventing collisions on "page 206" and "TN 13").
    - [ ] Write component tests verifying correct HTML popover structure and badge rendering.
- [ ] Task: Setup Storybook stories for parser edge cases.
    - [ ] Create stories in `src/components/FormatMechanics.stories.tsx` representing mixed texts and edge cases.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Test & Story Setup (Red)' (Protocol in workflow.md)

## Phase 2: Parser & Component Implementation (Green)
- [ ] Task: Implement the tokenization and AST parsing utility.
    - [ ] Create a `parser.ts` utility that processes the rule text into an array of structured tokens.
    - [ ] Implement collision resolution: reference patterns match first, followed by mechanics, and then dice.
- [ ] Task: Refactor FormatMechanics to use the parser.
    - [ ] Integrate `parser.ts` into `FormatMechanics.tsx` to drive the React element tree generation.
    - [ ] Ensure nested tooltips render correctly without React hydration or nesting warnings.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Parser & Component Implementation (Green)' (Protocol in workflow.md)

## Phase 3: Validation & Polish (Refactor)
- [ ] Task: Verify types and tests.
    - [ ] Run typescript checks (`pnpm run types`) and vitest run (`pnpm run test`).
- [ ] Task: Build checks.
    - [ ] Validate production build (`pnpm run build`) and Storybook build (`pnpm run build-storybook`).
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Validation & Polish (Refactor)' (Protocol in workflow.md)
