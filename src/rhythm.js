const READY_MESSAGE = "준비됐어요!";
const SLOW_MESSAGE = "조금 더 빠르게!";
const TARGET_MESSAGE = "완벽해요!";
const FAST_MESSAGE = "너무 빨라요!";

export class RhythmAnalyzer {
  constructor({ sampleSize = 6, minTargetBpm = 100, maxTargetBpm = 120, minIntervalMs = 160 } = {}) {
    this.sampleSize = sampleSize;
    this.minTargetBpm = minTargetBpm;
    this.maxTargetBpm = maxTargetBpm;
    this.minIntervalMs = minIntervalMs;
    this.count = 0;
    this.startedAt = null;
    this.totalIntervalMs = 0;
    this.totalIntervals = 0;
    this.timestamps = [];
  }

  recordCompression(timestamp = Date.now()) {
    const previousTimestamp = this.timestamps.at(-1);
    if (previousTimestamp !== undefined && timestamp - previousTimestamp < this.minIntervalMs) {
      return this.getState();
    }

    if (this.count === 0) {
      this.startedAt = timestamp;
    }

    if (previousTimestamp !== undefined) {
      this.totalIntervalMs += timestamp - previousTimestamp;
      this.totalIntervals += 1;
    }

    this.timestamps.push(timestamp);
    this.count += 1;

    const maxTimestamps = this.sampleSize + 1;
    if (this.timestamps.length > maxTimestamps) {
      this.timestamps = this.timestamps.slice(-maxTimestamps);
    }

    return this.getState();
  }

  reset() {
    this.count = 0;
    this.startedAt = null;
    this.totalIntervalMs = 0;
    this.totalIntervals = 0;
    this.timestamps = [];
    return this.getState();
  }

  getSessionSummary(timestamp = Date.now()) {
    return {
      count: this.count,
      elapsedMs: this.startedAt === null ? 0 : Math.max(timestamp - this.startedAt, 0),
      averageBpm: this.calculateAverageBpm()
    };
  }

  getState() {
    const bpm = this.calculateBpm();
    const status = this.classify(bpm);

    return {
      count: this.count,
      bpm,
      status,
      message: messageForStatus(status)
    };
  }

  calculateBpm() {
    if (this.timestamps.length < 2) {
      return null;
    }

    const intervals = [];
    for (let index = 1; index < this.timestamps.length; index += 1) {
      intervals.push(this.timestamps[index] - this.timestamps[index - 1]);
    }

    const averageInterval = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
    if (averageInterval <= 0) {
      return null;
    }

    return Math.round(60000 / averageInterval);
  }

  calculateAverageBpm() {
    if (this.totalIntervals === 0 || this.totalIntervalMs <= 0) {
      return null;
    }

    return Math.round(60000 / (this.totalIntervalMs / this.totalIntervals));
  }

  classify(bpm) {
    if (bpm === null) {
      return "ready";
    }

    if (bpm < this.minTargetBpm) {
      return "slow";
    }

    if (bpm > this.maxTargetBpm) {
      return "fast";
    }

    return "target";
  }
}

export function messageForStatus(status) {
  switch (status) {
    case "slow":
      return SLOW_MESSAGE;
    case "target":
      return TARGET_MESSAGE;
    case "fast":
      return FAST_MESSAGE;
    default:
      return READY_MESSAGE;
  }
}
