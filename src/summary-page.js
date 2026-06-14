import { readSummaryFields } from "./summary.js";

const summaryFields = readSummaryFields(new URLSearchParams(window.location.search));

document.querySelector("#summaryDurationValue").textContent = summaryFields.duration;
document.querySelector("#summaryCountValue").textContent = summaryFields.count;
document.querySelector("#summaryAverageBpmValue").textContent = summaryFields.averageBpm;
