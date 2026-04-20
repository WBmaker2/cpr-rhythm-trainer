export function shouldRegisterSpacePress({ code, isTypingTarget, isControlTarget }) {
  return code === "Space" && !isTypingTarget && !isControlTarget;
}
