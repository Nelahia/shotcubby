import { el, thumbnailUrl } from "./shared.js";
import { t } from "./i18n.js";

const MAX_THUMBS = 6;

/**
 * The ticked screenshots, small, under the preview: a search can hide them from
 * the list, and they are copied all the same. A click on one unticks it.
 */
export function renderStrip(strip, shots, onRemove) {
  strip.hidden = shots.length === 0;
  strip.textContent = "";
  for (const shot of shots.slice(0, MAX_THUMBS)) {
    const thumb = el("button", "strip-thumb");
    thumb.title = t("Remove “{name}”", { name: shot.name });
    thumb.addEventListener("click", () => onRemove(shot));
    thumbnailUrl(shot.path, 56).then((url) => {
      if (url) thumb.appendChild(el("img")).src = url;
    });
    strip.appendChild(thumb);
  }
  if (shots.length > MAX_THUMBS) strip.appendChild(el("span", "strip-more", `+${shots.length - MAX_THUMBS}`));
}
