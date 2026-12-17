import { el, svgIcon, ICONS } from "./shared.js";

/**
 * The round tick box of a screenshot. It only reports clicks: `paintTicks`
 * shows its state.
 */
export function tickButton(onToggle) {
  const button = el("button", "tick");
  const circle = el("span", "tick-circle");
  circle.innerHTML = svgIcon(ICONS.check);
  button.appendChild(circle);
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    onToggle();
  });
  // Two quick ticks must not count as the double-click that opens a screenshot.
  button.addEventListener("dblclick", (e) => e.stopPropagation());
  return button;
}
