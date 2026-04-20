# CPR Rhythm Trainer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static CPR rhythm trainer that counts compressions and gives real-time feedback for the 100-120 BPM target range.

**Architecture:** Keep the timing logic in a small JavaScript module and test it independently. Keep the UI in `index.html`, `styles.css`, and `src/app.js`, with all input paths calling the same compression handler.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript modules, Node.js built-in test runner.

---

## File Structure

- Create: `package.json` for test and local server scripts.
- Create: `index.html` for semantic app markup.
- Create: `styles.css` for responsive visual design, state colors, focus states, and reduced motion.
- Create: `src/rhythm.js` for pure rhythm calculation.
- Create: `src/rhythm.test.js` for unit tests.
- Create: `src/input.js` for keyboard input decision logic.
- Create: `src/input.test.js` for keyboard input tests.
- Create: `src/app.js` for DOM wiring and input handling.
- Create: `README.md` for classroom use and project commands.

### Task 1: Rhythm Analyzer

**Files:**
- Create: `src/rhythm.test.js`
- Create: `src/rhythm.js`
- Create: `package.json`

- [ ] **Step 1: Write failing tests**

Add Node tests that assert ready, slow, target, fast, and reset behavior.

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test`
Expected: FAIL because `src/rhythm.js` is missing.

- [ ] **Step 3: Implement minimal analyzer**

Create a `RhythmAnalyzer` class that stores recent timestamps, calculates interval-based BPM, classifies status, and supports `reset()`.

- [ ] **Step 4: Run tests to verify pass**

Run: `npm test`
Expected: PASS.

### Task 2: Trainer UI

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `src/app.js`

- [ ] **Step 1: Build semantic markup**

Add skip link, `main`, heading hierarchy, heart button, metrics, feedback region, and reset button.

- [ ] **Step 2: Wire interactions**

Import `RhythmAnalyzer`; handle heart button activation and reset; avoid double counting by relying on button click plus document-level Space handling only when focus is outside controls.

- [ ] **Step 3: Apply responsive styling**

Add large heart shape, stable metric layout, blue/green/red themes, visible focus states, and reduced-motion overrides.

### Task 3: Documentation & Verification

**Files:**
- Create: `README.md`
- Review: `index.html`, `styles.css`, `src/app.js`

- [ ] **Step 1: Add project documentation**

Document purpose, grade/subject fit, local run commands, and the classroom safety note.

- [ ] **Step 2: Run automated checks**

Run: `npm test`
Expected: PASS.

- [ ] **Step 3: Run local smoke check**

Run: `npm run serve`
Expected: app is available at `http://127.0.0.1:4173/`.

- [ ] **Step 4: Review against web interface guidelines**

Check interactive elements, focus states, `aria-live`, semantic markup, reduced motion, and text overflow handling.
