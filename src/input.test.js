import test from "node:test";
import assert from "node:assert/strict";

import { shouldRegisterSpacePress } from "./input.js";

test("registers space when focus is outside controls", () => {
  assert.equal(
    shouldRegisterSpacePress({ code: "Space", isTypingTarget: false, isControlTarget: false }),
    true
  );
});

test("ignores non-space keys", () => {
  assert.equal(
    shouldRegisterSpacePress({ code: "Enter", isTypingTarget: false, isControlTarget: false }),
    false
  );
});

test("ignores space while typing", () => {
  assert.equal(
    shouldRegisterSpacePress({ code: "Space", isTypingTarget: true, isControlTarget: false }),
    false
  );
});

test("lets focused buttons use native keyboard activation", () => {
  assert.equal(
    shouldRegisterSpacePress({ code: "Space", isTypingTarget: false, isControlTarget: true }),
    false
  );
});
