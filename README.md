# The Churn Tracker

A web-based tracker for "The Churn", designed to help Game Masters manage tension pools and random events during tabletop roleplaying sessions (inspired by *The Expanse RPG*).

## Features

- **Interactive Churn Dial**: Visual representation of the current tension pool, climbing from 0 to 30.
- **Automated Milestones**: Rolls automatically to determine event severity (Minor, Major, Epic) when the Churn hits 10, 20, and 30.
- **Session Log**: Keeps track of recent Churn events, including severity, triggered cards, and descriptions.
- **Rules Reference**: Quick access to rules regarding Churn generation and milestone thresholds.
- **Mechanics Tooltips**: Hover over rule references (e.g., *Exposure*, *Suffocation*) to see the full mechanics without opening the core rulebook.

## Development

This project is built with React, TypeScript, and Vite.

### Setup

Install the dependencies:

```bash
pnpm install
```

### Running Locally

Start the development server:

```bash
pnpm exec vite
```

### Building for Production

To typecheck and build the app:

```bash
pnpm run build
# Or manually: pnpm exec tsc && pnpm exec vite build
```
