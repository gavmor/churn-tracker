# Specification - Refactor FormatMechanics Parser

## Overview
Refactor the linear regex matching pipeline in `FormatMechanics.tsx` to a robust, tokenization-based parsing engine. The goal is to eliminate regex parsing collisions and nested rendering issues (like matching inside tooltips or reference pages) while preserving the visual display and behavior of game mechanics, dice notations, and popover tooltips.

## Requirements
1. **Parsing Engine Refactor**:
   - Transition from linear, split-based regex matching to a single-pass tokenizer or recursive-descent AST parser.
   - Tokenize input text into structured nodes:
     - `TextNode`: Plain text.
     - `DiceNode`: Dice formula (e.g., `1d6`, `2d6+3`).
     - `MechanicNode`: Game mechanics (e.g., `Basic TN 13 Intelligence check`).
     - `ReferenceNode`: Page reference containing a tooltip (e.g., `see Suffocation, page 206`).
   - Prevent token collisions: Ensure page numbers inside references (e.g. `page 206`) or numbers inside mechanics (e.g. `TN 13`) are not incorrectly parsed as dice notations or separate mechanics.
2. **React Rendering**:
   - Render `ReferenceNode` as an anchor button with a native HTML popover (using `popoverTarget` and `positionAnchor` CSS properties) that recursively renders its reference contents with `isTooltip = true`.
   - Render `MechanicNode` as a styled inline badge (dark/light theme variant depending on `isTooltip`).
   - Render `DiceNode` using the existing `<DiceRoller>` component for JIT Click-to-Roll.
3. **Verification**:
   - Visual regression testing using Storybook stories covering all edge cases (nested references, mechanics without references, references without parentheses).
   - Unit/Component tests using Vitest to verify parsed output structure and correct React element rendering.
