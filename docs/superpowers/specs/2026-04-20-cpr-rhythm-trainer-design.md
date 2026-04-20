# CPR Rhythm Trainer Design

## Goal

Build a browser-based safety education app for grade 5-6 PE classes that helps students practice the CPR chest-compression rhythm of 100-120 compressions per minute.

## Audience

- Students: need a large, forgiving, physical-feeling interaction.
- Teachers: need an easy-to-run app that works from a local file or simple web server.
- Classroom context: quick explanation, repeated practice rounds, visible feedback from a distance.

## Recommended Approach

Use a static HTML/CSS/JavaScript app. This keeps the project portable, avoids setup friction, and makes the rhythm logic easy to test with Node's built-in test runner.

Alternatives considered:

1. Vite/React app: better component structure, but unnecessary setup for this small tool.
2. Canvas/game engine: expressive, but it would make accessibility and text feedback harder than needed.

## Product Design

The first screen is the trainer itself, not a landing page. A large heart-shaped button sits at the center with a count, current BPM, and simple feedback text around it.

Visual thesis: clear school safety poster energy with a responsive heartbeat surface.

Content plan:

- Main trainer: heart button, compression count, BPM, feedback.
- Rhythm band: target range and current status.
- Teacher note: short classroom-safe reminder that the app is for rhythm practice, not medical certification.

Interaction thesis:

- Each press creates a quick heart-compression animation.
- The page color shifts by rhythm status: blue for slow, green for target, red for fast.
- Feedback updates in an `aria-live` region so screen-reader users receive the same status changes.

## Behavior

- Spacebar, mouse click, and touch/pointer activation all count as a compression.
- The first press starts the session.
- BPM is calculated from recent press intervals, using a short rolling window so feedback reacts quickly without becoming chaotic.
- Inputs closer than 160ms are ignored as accidental duplicates rather than realistic CPR compressions.
- Feedback states:
  - No rhythm yet: ready state.
  - Below 100 BPM: "조금 더 빠르게!"
  - 100-120 BPM: "완벽해요!"
  - Above 120 BPM: "너무 빨라요!"
- Reset clears count, BPM, status, and timing data.

## Accessibility & UX Constraints

- Use a real `button` for the heart control.
- Provide visible focus states and keyboard operation.
- Do not disable browser zoom.
- Use semantic layout, a skip link, and hierarchical headings.
- Honor `prefers-reduced-motion`.
- Keep text short and readable on mobile and classroom projector sizes.

## Test Plan

- Unit-test the rhythm analyzer:
  - no intervals returns ready state.
  - 90 BPM returns slow.
  - 110 BPM returns target.
  - 130 BPM returns fast.
  - reset returns initial state.
- Smoke-test the UI in a browser by checking that the main page loads and keyboard/click input updates visible count and feedback.

## Risks

- CPR guidance can be sensitive. The UI must say it trains rhythm only and does not replace certified instruction.
- Touch and keyboard events can double-count if handled carelessly, so all input should flow through one activation path.
- Large responsive controls need stable sizing so text and the heart button do not shift during practice.
