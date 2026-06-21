# Tech Stack: Churn Tracker

## 1. Core Technologies
- **Language**: TypeScript (`typescript` version `^6.0.3`) for type-safe static development.
- **Frontend library**: React 19 (`react` & `react-dom` version `^19.2.7`) as the component rendering layer.
- **Styling**: Tailwind CSS v4 (`tailwindcss` and `@tailwindcss/vite` version `^4.3.1`) for CSS utilities and `@layer base` browser element styling resets.
- **Build tool & Dev server**: Vite (`vite` version `^8.0.16`) for bundling assets and hot-module reloading.

## 2. Supporting Libraries
- **Icons**: Lucide React (`lucide-react` version `^1.21.0`) for clean, responsive vector graphics.

## 3. Development & Testing
- **Unit & Integration Tests**: Vitest (`vitest` version `^4.1.9`) configured with JSDOM environment for React testing library.
- **Storybook**: Storybook 10 (`storybook` version `^10.4.6`) and `@storybook/react-vite` presets for visual isolation testing of components.
- **Integration/E2E Testing**: Playwright (`playwright` version `^1.61.0`) for E2E headless browser flows.
