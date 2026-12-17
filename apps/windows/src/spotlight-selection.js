import { createSelectionBar } from "./selection-bar.js";
import { renderStrip } from "./spotlight-strip.js";
import { createTicks, paintTicks } from "./ticks.js";

/**
 * The screenshots ticked in the Spotlight, shown on the rows, in the strip under
 * the preview and in the bar that replaces the footer. They stay ticked from one
 * search to the next, so several can be gathered from different searches.
 */
export function createSpotlightSelection({ getShots, onCopy }) {
  const list = document.getElementById("list");
  const strip = document.getElementById("strip");
  const hints = document.getElementById("hints");

  const ticks = createTicks(show);
  const bar = createSelectionBar(document.getElementById("selection-bar"), { onClear: ticks.clear, onCopy });

  function show() {
    const shots = getShots();
    const ticked = ticks.ids().flatMap((id) => shots.find((shot) => shot.id === id) ?? []);
    paintTicks(list, ticks);
    renderStrip(strip, ticked, (shot) => ticks.toggle(shot.id));
    bar.show(ticks.count());
    hints.hidden = ticks.count() > 0;
  }

  return { ...ticks, isTicking: () => ticks.count() > 0, paintRows: () => paintTicks(list, ticks) };
}
