import { createSummaryFields } from "./summary.js";
import { shouldRegisterSpacePress } from "./input.js";
import { RhythmAnalyzer } from "./rhythm.js";

const analyzer = new RhythmAnalyzer();

const elements = {
  body: document.body,
  heartButton: document.querySelector("#heartButton"),
  endButton: document.querySelector("#endButton"),
  summaryForm: document.querySelector("#summaryForm"),
  summaryAverageBpm: document.querySelector("#summaryAverageBpm"),
  summaryCount: document.querySelector("#summaryCount"),
  summaryDuration: document.querySelector("#summaryDuration"),
  resetButton: document.querySelector("#resetButton"),
  count: document.querySelector("#count"),
  heartCount: document.querySelector("#heartCount"),
  bpm: document.querySelector("#bpm"),
  feedback: document.querySelector("#feedback")
};

function render(state) {
  elements.body.dataset.status = state.status;
  elements.count.textContent = String(state.count);
  elements.heartCount.textContent = String(state.count);
  elements.heartButton.setAttribute("aria-label", `심장 압박 ${state.count}회`);
  elements.bpm.textContent = state.bpm === null ? "--" : String(state.bpm);
  elements.feedback.textContent = state.message;
  syncSummaryFields();
  pulseFeedback();
}

function pulseFeedback() {
  elements.feedback.classList.remove("is-live");
  window.requestAnimationFrame(() => {
    elements.feedback.classList.add("is-live");
  });
}

function registerCompression() {
  const state = analyzer.recordCompression();
  render(state);
  animateHeart();
}

function animateHeart() {
  elements.heartButton.classList.remove("is-pressed");
  window.requestAnimationFrame(() => {
    elements.heartButton.classList.add("is-pressed");
    window.setTimeout(() => {
      elements.heartButton.classList.remove("is-pressed");
    }, 130);
  });
}

function resetTrainer() {
  render(analyzer.reset());
  elements.heartButton.focus();
}

function syncSummaryFields() {
  const summaryFields = createSummaryFields(analyzer.getSessionSummary());
  elements.summaryDuration.value = summaryFields.duration;
  elements.summaryCount.value = summaryFields.count;
  elements.summaryAverageBpm.value = summaryFields.averageBpm;
}

function isTypingTarget(target) {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement;
}

elements.heartButton.addEventListener("click", registerCompression);
elements.endButton.addEventListener("click", syncSummaryFields);
elements.resetButton.addEventListener("click", resetTrainer);
elements.summaryForm.addEventListener("submit", syncSummaryFields);

document.addEventListener("keydown", (event) => {
  const isControlTarget =
    event.target === elements.heartButton ||
    event.target === elements.resetButton ||
    event.target === elements.endButton;
  if (
    !shouldRegisterSpacePress({
      code: event.code,
      isTypingTarget: isTypingTarget(event.target),
      isControlTarget
    })
  ) {
    return;
  }

  event.preventDefault();
  registerCompression();
});

render(analyzer.getState());
