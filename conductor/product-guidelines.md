# Product Guidelines: Churn Tracker

## 1. Tone & Copy Style
- **Technical & Clinical**: Copy and event messages should be dry, rules-precise, and match the official *Expanse RPG* rulebook definitions.
- **Distilled Reference ("Say Less")**: Skip system basics (assume the GM knows the core system rules). Keep descriptions short, formatted for speed, and distilled into bulleted, skimmable highlights relevant only to immediate play.

## 2. Aesthetics & Branding
- **Visual Archetype**: **Scrappy Belter Industrial**. The interface should feel industrial, metallic, and "hacked together" by a ship's engineer.
- **Base theme**: Worn dark gray/slate base colors with high-fidelity metallic board elements.
- **Zonal Color Palette**:
  - **Green**: Calm/Safe states (e.g., Tension pool at 0-9, normal logs).
  - **Yellow**: Chaotic Core/Warning states (e.g., Tension pool at 10-19, Minor milestones).
  - **Orange/Red**: Risky Acceleration/Danger states (e.g., Tension pool at 20-30, Major and Epic milestones).

## 3. Micro-UX & Interactive Behaviors
- **Light Dismiss Popovers**: Glossaries and tooltips must use native HTML `popover="auto"` behavior to automatically dismiss on click-outside, Escape key press, or when another popover is triggered.
- **Tactile Feedbacks**: Interactive buttons (tension selectors, click-to-roll buttons) must scale down on click (e.g., `active:scale-95`) and transition colors on hover.
- **Hardware-Accelerated Transitions**: Popover rules must fade in smoothly using modern CSS styling (such as `@starting-style` or transitions).
- **Interactive Dice Spin**: Rollable dice triggers must show a spinning rotation animation to communicate roll execution tactilely.

## 4. Accessibility & UI Bounds
- **Omit Interactive Elements inside Popovers**: To prevent keyboard navigation loops, popover tooltips should strictly output static text, numbers, and badges. Do not place secondary buttons or links inside popovers.
- **Responsive Layout**: Designed mobile-first, ensuring high scannability and single-column layout safety for GM screens on phones and tablets.
