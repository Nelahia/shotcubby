import { t } from "./i18n.js";

/** What the app says once `count` screenshots are on the clipboard. */
export function copiedLabel(count) {
  return count > 1 ? t("{count} screenshots copied", { count }) : t("Copied");
}
