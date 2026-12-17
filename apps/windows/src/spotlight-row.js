import { el, relativeLabel, thumbnailUrl } from "./shared.js";
import { enableFileDrag } from "./file-drag.js";
import { tickButton } from "./tick-button.js";

/**
 * One result row in the Spotlight list: thumbnail + name (or an inline
 * rename field) + relative time + tick box. `callbacks` is `{ onClick, onTick,
 * onSelect, onOpen, onCommitRename, onCancelRename, onContextMenu }`, all called
 * with no extra bookkeeping — the caller owns `render()`.
 */
export function renderRow(shot, isSelected, isRenaming, callbacks) {
  const row = el("div", isSelected ? "row selected" : "row");
  row.dataset.id = shot.id;
  if (!isRenaming) enableFileDrag(row, shot);
  row.addEventListener("click", (e) => callbacks.onClick(shot, e.ctrlKey || e.metaKey));
  row.addEventListener("dblclick", (e) => callbacks.onOpen(e.ctrlKey || e.metaKey));
  row.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    callbacks.onSelect(shot);
    callbacks.onContextMenu(shot, e.clientX, e.clientY);
  });

  const thumb = el("div", "thumb");
  thumbnailUrl(shot.path, 56).then((url) => {
    if (url) thumb.appendChild(el("img")).src = url;
  });
  row.appendChild(thumb);

  const meta = el("div", "meta");
  if (isRenaming) {
    const nameBox = el("div", "name");
    const input = document.createElement("input");
    input.value = shot.name;
    input.spellcheck = false;
    nameBox.appendChild(input);
    meta.appendChild(nameBox);
    setTimeout(() => {
      input.focus();
      input.select();
    });
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") callbacks.onCommitRename(shot, input.value);
      if (e.key === "Escape") callbacks.onCancelRename();
    });
  } else {
    meta.appendChild(el("div", "name", shot.name));
  }
  meta.appendChild(el("div", "when", relativeLabel(shot.created_at)));
  row.appendChild(meta);
  row.appendChild(tickButton(() => callbacks.onTick(shot)));
  return row;
}
