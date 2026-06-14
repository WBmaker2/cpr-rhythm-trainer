import { createSummaryUrl } from "./summary.js";
import { shouldRegisterSpacePress } from "./input.js";
import { RhythmAnalyzer } from "./rhythm.js";

const analyzer = new RhythmAnalyzer();
const SUMMARY_POPUP_FEATURES = "popup=yes,width=460,height=640,resizable=yes,scrollbars=yes";

const elements = {
  body: document.body,
  heartButton: document.querySelector("#heartButton"),
  endButton: document.querySelector("#endButton"),
  resetButton: document.querySelector("#resetButton"),
  count: document.querySelector("#count"),
  heartCount: document.querySelector("#heartCount"),
  bpm: document.querySelector("#bpm"),
  feedback: document.querySelector("#feedback")
};
let summaryPopupWindow = null;

function render(state) {
  elements.body.dataset.status = state.status;
  elements.count.textContent = String(state.count);
  elements.heartCount.textContent = String(state.count);
  elements.heartButton.setAttribute("aria-label", `심장 압박 ${state.count}회`);
  elements.bpm.textContent = state.bpm === null ? "--" : String(state.bpm);
  elements.feedback.textContent = state.message;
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

function openSummaryPopup() {
  const summaryUrl = createSummaryUrl(window.location.href, analyzer.getSessionSummary());

  if (summaryPopupWindow && !summaryPopupWindow.closed) {
    summaryPopupWindow.location.replace(summaryUrl);
    summaryPopupWindow.focus();
    return;
  }

  summaryPopupWindow = window.open(summaryUrl, "cpr-summary-popup", SUMMARY_POPUP_FEATURES);

  if (!summaryPopupWindow) {
    window.alert("결과 팝업을 열 수 없어요. 팝업을 허용한 뒤 다시 눌러 주세요.");
    return;
  }

  summaryPopupWindow.focus();
}

function isTypingTarget(target) {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement;
}

elements.heartButton.addEventListener("click", registerCompression);
elements.endButton.addEventListener("click", openSummaryPopup);
elements.resetButton.addEventListener("click", resetTrainer);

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
