import test from "node:test";
import assert from "node:assert/strict";

import { RhythmAnalyzer } from "./rhythm.js";

test("starts in the ready state before two compressions", () => {
  const analyzer = new RhythmAnalyzer();

  const first = analyzer.recordCompression(0);

  assert.equal(first.count, 1);
  assert.equal(first.status, "ready");
  assert.equal(first.bpm, null);
  assert.equal(first.message, "준비됐어요!");
});

test("classifies 90 BPM as slow", () => {
  const analyzer = new RhythmAnalyzer();

  analyzer.recordCompression(0);
  const result = analyzer.recordCompression(667);

  assert.equal(result.status, "slow");
  assert.equal(result.bpm, 90);
  assert.equal(result.message, "조금 더 빠르게!");
});

test("classifies 110 BPM as target", () => {
  const analyzer = new RhythmAnalyzer();

  analyzer.recordCompression(0);
  const result = analyzer.recordCompression(545);

  assert.equal(result.status, "target");
  assert.equal(result.bpm, 110);
  assert.equal(result.message, "완벽해요!");
});

test("classifies 130 BPM as fast", () => {
  const analyzer = new RhythmAnalyzer();

  analyzer.recordCompression(0);
  const result = analyzer.recordCompression(462);

  assert.equal(result.status, "fast");
  assert.equal(result.bpm, 130);
  assert.equal(result.message, "너무 빨라요!");
});

test("ignores duplicate presses inside the debounce window", () => {
  const analyzer = new RhythmAnalyzer({ minIntervalMs: 160 });

  analyzer.recordCompression(0);
  const result = analyzer.recordCompression(80);

  assert.equal(result.count, 1);
  assert.equal(result.status, "ready");
  assert.equal(result.bpm, null);
});

test("uses recent intervals so feedback can recover", () => {
  const analyzer = new RhythmAnalyzer({ sampleSize: 3 });

  analyzer.recordCompression(0);
  analyzer.recordCompression(400);
  analyzer.recordCompression(800);
  analyzer.recordCompression(1345);
  analyzer.recordCompression(1890);
  const result = analyzer.recordCompression(2435);

  assert.equal(result.status, "target");
  assert.equal(result.bpm, 110);
});

test("keeps the visible count growing after the bpm sample window rolls", () => {
  const analyzer = new RhythmAnalyzer({ sampleSize: 3 });

  analyzer.recordCompression(0);
  analyzer.recordCompression(500);
  analyzer.recordCompression(1000);
  analyzer.recordCompression(1500);
  analyzer.recordCompression(2000);
  const result = analyzer.recordCompression(2500);

  assert.equal(result.count, 6);
  assert.equal(result.bpm, 120);
  assert.equal(analyzer.timestamps.length, 4);
});

test("returns session summary with elapsed time and overall average bpm", () => {
  const analyzer = new RhythmAnalyzer({ sampleSize: 2 });

  analyzer.recordCompression(1000);
  analyzer.recordCompression(1500);
  analyzer.recordCompression(2000);
  analyzer.recordCompression(2500);
  const summary = analyzer.getSessionSummary(3600);

  assert.deepEqual(summary, {
    count: 4,
    elapsedMs: 2600,
    averageBpm: 120
  });
});

test("session summary stays empty before any compressions", () => {
  const analyzer = new RhythmAnalyzer();

  assert.deepEqual(analyzer.getSessionSummary(5000), {
    count: 0,
    elapsedMs: 0,
    averageBpm: null
  });
});

test("reset clears count, bpm, status, and timing data", () => {
  const analyzer = new RhythmAnalyzer();

  analyzer.recordCompression(0);
  analyzer.recordCompression(545);
  const result = analyzer.reset();
  const summary = analyzer.getSessionSummary(1500);

  assert.equal(result.count, 0);
  assert.equal(result.status, "ready");
  assert.equal(result.bpm, null);
  assert.equal(result.message, "준비됐어요!");
  assert.deepEqual(summary, {
    count: 0,
    elapsedMs: 0,
    averageBpm: null
  });
});
