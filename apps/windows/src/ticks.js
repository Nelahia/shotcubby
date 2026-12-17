import { t } from "./i18n.js";

/**
 * The screenshots ticked to be copied together, in the order they were ticked.
 * A screenshot's id is its path. `onChange` runs after every change.
 */
export function createTicks(onChange) {
  let ids = [];
  const set = (next) => {
    ids = next;
    onChange();
  };

  return {
    ids: () => [...ids],
    count: () => ids.length,
    has: (id) => ids.includes(id),
    toggle: (id) => set(ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]),
    add: (...more) => set([...new Set([...ids, ...more])]),
    clear: () => set([]),
    /** A renamed screenshot gets a new id and must stay ticked. */
    rename: (oldId, newId) => set(ids.map((id) => (id === oldId ? newId : id))),
    /** Drops the ticks of screenshots that no longer exist. */
    keepOnly: (shots) => set(ids.filter((id) => shots.some((shot) => shot.id === id))),
  };
}

/**
 * Shows the ticks on the `[data-id]` elements of `container` by changing their
 * classes only: rebuilding them would make every thumbnail flicker.
 */
export function paintTicks(container, ticks) {
  container.classList.toggle("ticking", ticks.count() > 0);
  for (const node of container.querySelectorAll("[data-id]")) {
    const ticked = ticks.has(node.dataset.id);
    node.classList.toggle("ticked", ticked);
    const button = node.querySelector(".tick");
    button.setAttribute("aria-pressed", String(ticked));
    button.title = ticked ? t("Deselect") : t("Select");
  }
}
