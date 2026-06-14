import { readSummaryFields } from "./summary.js";

const summaryFields = readSummaryFields(new URLSearchParams(window.location.search));

document.querySelector("#summaryDurationValue").textContent = summaryFields.duration;
document.querySelector("#summaryCountValue").textContent = summaryFields.count;
document.querySelector("#summaryAverageBpmValue").textContent = summaryFields.averageBpm;

function focusTrainerWindow() {
  if (window.opener && !window.opener.closed) {
    window.opener.focus();
  }
}

document.querySelector("#closeSummaryButton").addEventListener("click", () => {
  focusTrainerWindow();
  window.close();
});

window.addEventListener("beforeunload", focusTrainerWindow);
