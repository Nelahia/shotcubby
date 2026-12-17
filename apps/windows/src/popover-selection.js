import { invoke, listen, el, svgIcon, ICONS } from "./shared.js";
import { copiedLabel } from "./copied-label.js";
import { createSelectionBar } from "./selection-bar.js";
import { createTicks, paintTicks } from "./ticks.js";

const COPIED_MS = 1600;

/**
 * Ticking and copying in the popover. The bottom of the window shows one of
 * three things: the footer, the bar of the ticked screenshots, or for a moment
 * the confirmation of a copy.
 */
export function createPopoverSelection({ isRenaming }) {
  const groups = document.getElementById("groups");
  const footer = document.getElementById("footer");
  const status = document.getElementById("copy-status");
  let statusTimer = null;

  const ticks = createTicks(() => {
    paintTicks(groups, ticks);
    showBottom();
  });
  const copyTicked = () => copy(ticks.ids());
  const bar = createSelectionBar(document.getElementById("selection-bar"), { onClear: ticks.clear, onCopy: copyTicked });

  function showBottom() {
    if (ticks.count() > 0) status.hidden = true;
    bar.show(ticks.count());
    footer.hidden = ticks.count() > 0 || !status.hidden;
  }

  async function copy(paths) {
    await invoke("copy_screenshots", { paths });
    ticks.clear();
    status.innerHTML = svgIcon(ICONS.check);
    status.appendChild(el("span", "", copiedLabel(paths.length)));
    status.hidden = false;
    showBottom();
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      status.hidden = true;
      showBottom();
    }, COPIED_MS);
  }

  document.addEventListener("keydown", (e) => {
    if (isRenaming() || ticks.count() === 0) return;
    if (e.key === "Escape") ticks.clear();
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c") copyTicked();
    else return;
    e.preventDefault();
  });
  listen("popover-shown", ticks.clear);

  return { ticks, copy, paintTiles: () => paintTicks(groups, ticks) };
}
