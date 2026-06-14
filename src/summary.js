export function formatDuration(elapsedMs) {
  if (elapsedMs <= 0) {
    return "0초";
  }

  if (elapsedMs < 1000) {
    return "1초 미만";
  }

  const totalSeconds = Math.round(elapsedMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes === 0) {
    return `${seconds}초`;
  }

  return `${minutes}분 ${seconds}초`;
}

export function formatAverageBpm(averageBpm) {
  return averageBpm === null ? "측정 전" : `${averageBpm} BPM`;
}

export function createSummaryFields(summary) {
  return {
    duration: formatDuration(summary.elapsedMs),
    count: `${summary.count}회`,
    averageBpm: formatAverageBpm(summary.averageBpm)
  };
}

export function createSummaryUrl(baseUrl, summary) {
  const summaryFields = createSummaryFields(summary);
  const url = new URL("summary.html", baseUrl);

  for (const [key, value] of Object.entries(summaryFields)) {
    url.searchParams.set(key, value);
  }

  return url.toString();
}

export function readSummaryFields(searchParams) {
  return {
    duration: searchParams.get("duration") || "0초",
    count: searchParams.get("count") || "0회",
    averageBpm: searchParams.get("averageBpm") || "측정 전"
  };
}
