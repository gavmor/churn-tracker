# Product Definition: Churn Tracker

## 1. Initial Concept
A web-based tracker for "The Churn", designed to help Game Masters manage tension pools and random events during tabletop roleplaying sessions (inspired by *The Expanse RPG*).

## 2. Product Vision & Goals
The Churn Tracker provides a seamless, distraction-free companion app for Game Masters running tabletop roleplaying games. It automates the tension pool tracking and rolling mechanics, reducing cognitive load and letting GMs focus on narration rather than reference lookups and manual math.

## 3. Target Audience
- **Tabletop Game Masters**: Primary target users who need a fast, low-friction tool at the game table to track tension and roll complications during live play.

## 4. Rules & Core Mechanics (Standard Expanse rules)
- **Tension Pool**: A dynamic pool ranging from 0 to 30.
- **Tension Milestones**:
  - **10 Points**: A tension milestone roll (1d6) is triggered. On a 1-3, a Minor event occurs.
  - **20 Points**: A tension milestone roll (1d6) is triggered. On a 1-3, a Major event occurs; on a 4-6, a Minor event occurs.
  - **30 Points**: An Epic event occurs automatically, and the Churn pool resets to 0.

## 5. Core Interactive Features
- **Interactive Tension Dial**: A visual tracker representing current tension (0 to 30) with quick controls to add/subtract tension and auto-roll milestones.
- **Session Log**: A chronological feed displaying the last 5 events, showing triggered cards and resolved outcomes.
- **Just-In-Time (JIT) Click2Roll**: Dice notations (like `1d6` or `3d6`) are parsed dynamically in log cards and rule definitions, rendering as interactive buttons that GM can click to roll in real-time.
- **Native Glossary Tooltips**: Keywords (e.g. *Exposure*, *Suffocation*, *Vacuum*) render as dashed underlined links. Hovering/clicking triggers a native HTML Popover anchored via CSS positioning, displaying the detailed rules inline.

## 6. User Interface & Experience Guidelines
- **Mobile-First Design**: Optimized for single-column mobile layouts (phones and tablets) to fit easily behind a GM screen.
- **TTRPG Aesthetics**: Dark theme (slate, cyan, amber, orange, red accents) reflecting the sci-fi tone of The Expanse.
- **Fast Interaction**: Minimizes clicks, traps focus, and leverages native browser APIs (Popover, Anchor Positioning) for smooth, layout-safe rules lookup.
