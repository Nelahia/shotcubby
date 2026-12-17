import { el, svgIcon, ICONS } from "./shared.js";
import { t } from "./i18n.js";

/**
 * The bar that takes the place of a window's footer while screenshots are
 * ticked: how many, a cross to untick them all, and the Copy button.
 */
export function createSelectionBar(bar, { onClear, onCopy }) {
  const clear = el("button", "selection-clear");
  clear.innerHTML = svgIcon(ICONS.close);
  clear.title = t("Cancel");
  clear.addEventListener("click", onClear);

  const label = el("span", "selection-count");

  const copy = el("button", "selection-copy");
  copy.innerHTML = svgIcon(ICONS.copy);
  copy.append(el("span", "", t("Copy")), el("span", "selection-keys", "Ctrl C"));
  copy.addEventListener("click", onCopy);

  bar.append(clear, label, copy);

  return {
    show(count) {
      bar.hidden = count === 0;
      label.textContent = count === 1 ? t("1 selected") : t("{count} selected", { count });
    },
  };
}
