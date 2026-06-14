import test from "node:test";
import assert from "node:assert/strict";

import { createSummaryFields, createSummaryUrl, formatAverageBpm, formatDuration, readSummaryFields } from "./summary.js";

test("formats zero practice time clearly", () => {
  assert.equal(formatDuration(0), "0초");
});

test("formats short practice time below one second", () => {
  assert.equal(formatDuration(650), "1초 미만");
});

test("formats minutes and seconds for longer sessions", () => {
  assert.equal(formatDuration(61000), "1분 1초");
});

test("formats average bpm when a session average exists", () => {
  assert.equal(formatAverageBpm(112), "112 BPM");
});

test("formats average bpm placeholder before enough presses", () => {
  assert.equal(formatAverageBpm(null), "측정 전");
});

test("creates summary fields for the results page", () => {
  assert.deepEqual(
    createSummaryFields({
      elapsedMs: 42000,
      count: 58,
      averageBpm: 111
    }),
    {
      duration: "42초",
      count: "58회",
      averageBpm: "111 BPM"
    }
  );
});

test("creates a summary url with encoded practice values", () => {
  const summaryUrl = createSummaryUrl("https://example.com/cpr/", {
    elapsedMs: 42000,
    count: 58,
    averageBpm: 111
  });

  assert.equal(
    summaryUrl,
    "https://example.com/cpr/summary.html?duration=42%EC%B4%88&count=58%ED%9A%8C&averageBpm=111+BPM"
  );
});

test("reads fallback values when query params are missing", () => {
  const fields = readSummaryFields(new URLSearchParams());

  assert.deepEqual(fields, {
    duration: "0초",
    count: "0회",
    averageBpm: "측정 전"
  });
});
