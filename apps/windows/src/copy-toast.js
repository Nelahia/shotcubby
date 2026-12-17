import { listen, svgIcon, ICONS } from "./shared.js";
import { copiedLabel } from "./copied-label.js";

const pill = document.getElementById("pill");
pill.innerHTML = `${svgIcon(ICONS.check)}<span></span>`;

listen("copy-toast-show", ({ payload: count }) => {
  pill.querySelector("span").textContent = copiedLabel(count);
  pill.classList.remove("flash");
  void pill.offsetWidth; // restart the animation when copies happen back-to-back
  pill.classList.add("flash");
});
