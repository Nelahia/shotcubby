/** Keys of an open menu drawn inside the panel: it takes them all. */
function handleMenuKey(e, ctrl, footer) {
  if (e.key === "ArrowDown") footer.moveHighlight(1);
  else if (e.key === "ArrowUp") footer.moveHighlight(-1);
  else if (e.key === "Enter") footer.runHighlighted();
  else if (e.key === "Escape" || (ctrl && e.key.toLowerCase() === "k")) footer.close();
  else return;
  e.preventDefault();
}

/**
 * The Spotlight's keyboard. `actions` holds what each key runs; `singleOnly`
 * ones act on one screenshot, so they do nothing while several are ticked:
 * which one they would act on is not clear.
 */
export function listenToSpotlightKeys({ footer, contextMenu, isRenaming, isTicking, hasSelectedText, actions }) {
  const singleOnly = {
    Enter: actions.preview,
    "ctrl+enter": actions.preview,
    "ctrl+k": footer.toggle,
    "ctrl+r": actions.reveal,
    "ctrl+e": actions.rename,
    "ctrl+backspace": actions.trash,
  };

  document.addEventListener("keydown", (e) => {
    if (isRenaming()) return; // the row's own input handles Enter/Escape

    const ctrl = e.ctrlKey || e.metaKey;

    if (contextMenu.isOpen()) {
      if (e.key === "Escape") {
        e.preventDefault();
        contextMenu.hide();
      }
      return;
    }

    if (footer.isOpen()) {
      handleMenuKey(e, ctrl, footer);
      return;
    }

    const combo = ctrl ? `ctrl+${e.key.toLowerCase()}` : e.key;
    if (combo in singleOnly) {
      e.preventDefault();
      if (!isTicking()) singleOnly[combo]();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const delta = e.key === "ArrowDown" ? 1 : -1;
      if (e.shiftKey) actions.extend(delta);
      else actions.move(delta);
    } else if (e.key === "Escape") {
      e.preventDefault();
      actions.escape();
    } else if (combo === "ctrl+c" && !hasSelectedText()) {
      e.preventDefault();
      actions.copy();
    } else if (combo === "ctrl+,") {
      e.preventDefault();
      actions.settings();
    }
  });
}
