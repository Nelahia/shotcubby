# Changelog

What changed in each release, and why. The newest version is first. Fixes are
kept here with their cause so the same problem is not fixed twice.

Versions are the tags of this repository; both apps (macOS and Windows) are
released together unless a note says otherwise.

Every version has its own entry, written before the tag is created: one short,
precise bullet per change the user can see, and for a fix the symptom and its
cause. The full rules are in [CLAUDE.md](CLAUDE.md).

## 2.5.0 — 2026-12-17

### Added
- **Copy several screenshots at once** (macOS and Windows), from the search and from
  the menu-bar or tray popover. Point at a screenshot and click the round tick, or
  hold Ctrl (⌘ on macOS) and click it; from then on a plain click ticks or unticks.
  Ctrl+C (⌘C) or the Copy button at the bottom copies them all.
- Several screenshots are copied as files: they paste in a folder, a mail or a chat
  that takes files, but not in an image editor. A single one is still copied as a
  picture.
- In the search, Shift+↓ and Shift+↑ tick from the keyboard. Ticks are kept when you
  search for something else, and the ticked screenshots show under the preview; click
  one there to remove it.
- Esc unticks everything before it closes the window. While screenshots are ticked,
  Preview, Rename, Open Folder, Move to Trash and the Actions menu are off.
- The popover now confirms a copy at the bottom, and the message after a copy from
  the search says how many screenshots were copied.

### Fixed
- macOS in French: right-clicking a screenshot in the search also listed Settings.
  The entry was left out by its English name.

## 2.4.5 — 2026-11-09

### Fixed
- Windows: clicking the tray icon while the popover was open did not close it:
  it closed and opened again at once. The click takes the focus first, so the
  popover closed on losing it, and the click that followed found it closed and
  opened it. A click right after that closing is now ignored, so the icon closes
  the popover.
- Windows: on a keyboard where "/" needs Shift (French, German, Spanish…), the
  default search shortcut said Ctrl + / but was really Ctrl + the key that prints
  ":" there, so Ctrl + / did nothing. The shortcut is bound to a physical key, and
  the one that prints "/" on a US keyboard prints something else on those
  keyboards. The default is now Ctrl plus the key that types "/" on your keyboard
  (with Shift where it needs it), and still reads "Ctrl + /". A shortcut you set
  yourself is untouched.
- macOS: on those keyboards the default search shortcut was shown as ⌘⇧ plus a
  key. It is the same shortcut, the one that types "/", and it now reads ⌘/ in
  Settings and in the menu, as it does on a US keyboard.

## 2.4.4 — 2026-10-29

### Fixed
- Windows: after dragging a screenshot, putting it back on the search or the
  popover closed that window. It counted as a drop, and the window closes after
  any drop. A drop on the window it came from now does nothing and leaves it
  open, as on macOS. Dropping anywhere else still closes the window.

## 2.4.3 — 2026-10-29

### Fixed
- macOS: dragging a screenshot out of the search moved the whole search window
  instead of the file. The panel was set to move when pressed on any part of its
  background, and that won over the file drag. It now moves only when you drag its
  search bar, and a press on a screenshot carries that screenshot.

## 2.4.2 — 2026-10-29

### Fixed
- Windows: the picture that follows the cursor while you drag a screenshot was
  still missing over the search and the popover (2.4.1 did not fix it). The
  picture is drawn by the window under the cursor, and the one Tauri puts over
  these two windows to catch dropped files never draws it. That drop target is
  now off on both, which changes nothing else: they never took dropped files.

## 2.4.1 — 2026-10-29

### Fixed
- Windows: the picture that follows the cursor while you drag a screenshot was
  hidden as long as the cursor was over the search or the popover, and only
  appeared once it left them. Both windows stay above every other one, and the
  drag picture passed under them. They now step down for the length of the drag
  and go back to the top at the end.

## 2.4.0 — 2026-10-29

### Added
- **Drag a screenshot out of ShotCubby** (macOS and Windows). In the menu-bar or
  tray popover and in the search list, press a screenshot and move the pointer a
  few pixels: you carry the file itself and can drop it on the desktop, in a
  folder, in a chat, a mail or any app that takes files. It is a copy: the
  original stays in your ShotCubby folder. A plain click or double-click still
  opens or renames it.
- Windows: the search and the popover stay open while you drag and close once the
  file is dropped. Esc cancels the drag and keeps them open.
- macOS: the search stays open after a drop until you press Esc or click away.

## 2.3.1 — 2026-10-27

### Fixed
- macOS: on a keyboard where "/" needs Shift (French, German, Spanish…), the
  default search shortcut was ⌘= instead of ⌘/, which took "zoom in" from every
  app. The shortcut is saved as a physical key, and the key that prints "/" on a
  US keyboard prints "=" on a French one. The default is now the combination that
  types "/" on your keyboard: ⌘/ where "/" has a key of its own (US, UK), and
  ⌘⇧ plus the key that types it with Shift on a French, German or Spanish
  keyboard. A shortcut you set yourself is untouched.
- macOS: the Dock option's description no longer names ⌘ / as the search
  shortcut.

## 2.3.0 — 2026-10-27

### Added
- **French**: ShotCubby now speaks French (menus, popover, search, Settings,
  messages and alerts) when the system language is French, and English for every
  other language. macOS follows the app language set in System Settings →
  General → Language & Region → Applications. Windows follows Windows' display
  language, and Settings → General → Language can force Auto, English or Français
  (the tray menu and every open window switch at once).

### Fixed
- Windows: settings could go back to their defaults after an update (AI naming
  turned off although it had been on). The settings file was written in place and
  read without any protection, so a read during a write, a write cut short, or two
  changes at the same moment could leave it empty, and the app then started from
  the defaults. It is now written to a temporary file and swapped in, reads and
  writes take turns, and the last good copy is kept next to it as `config.json.bak`
  and used if the file is ever unreadable. The exact trigger of the reset seen
  after an update was not reproduced.

## 2.2.36 — 2026-10-25

### Changed
- Settings has its own title bar on macOS and Windows, in the app colors, instead of
  the system one: Minimize and Close, and the whole top strip drags the window.
  The window keeps its fixed size, so there is no Maximize button.
- The ShotCubby logo in the Settings sidebar is larger and now a steel-blue
  square with a light glyph, so it no longer looks black on the dark theme.

## 2.2.35 — 2026-10-25

### Changed
- macOS: the Dock switch in Settings → General is now named "Show in the Dock and
  app switcher" and says what turning it off does: ShotCubby stays in the menu bar
  only, is no longer listed by ⌘ Tab, and search stays on ⌘ /. The option itself
  and its default (on) are unchanged.
- The open-at-login switch is now named "Open ShotCubby at session start" (macOS
  and Windows) and is **on by default**: it is turned on the first time this
  version runs, once. Turning it off in Settings stays off.

## 2.2.34 — 2026-10-25

### Added
- **Light and dark look**: a Light / Dark switch in Settings → General, light by
  default. (macOS and Windows)
- **Open at login**: a switch in Settings → General to start ShotCubby when you
  log in. Off by default. (macOS and Windows)

### Changed
- New navy color palette across both apps (popover, search, toasts and Settings),
  replacing the grey and turquoise. The accent is now a soft steel blue.
- The apps no longer follow the system's light/dark setting: the look is the one
  picked in Settings, light until you change it.
- macOS: the Settings sidebar is redrawn so its selection follows the palette
  instead of the system accent color.

## 2.2.33 — 2026-10-25

### Fixed
- **Windows: the whole app froze** (tray, windows and every shortcut dead until
  it was killed). The shortcut plugin holds its lock while it runs a shortcut,
  and the region-capture shortcut opened the Snipping Tool from there. Opening
  it waits by dispatching window messages, so a second shortcut pressed in the
  meantime asked for the lock the same thread already held. The two capture
  shortcuts now leave the handler at once and run on their own thread.

## 2.2.32 — 2026-10-24

### Fixed
- **AI naming skipped some screenshots.** Haiku 5.5 thinks by default, and
  thinking is paid out of `max_tokens`: on a busy screenshot all 300 tokens went
  to reasoning and the answer had no text. Thinking is now off for the title
  request and the ceiling is 1024. OpenAI's ceiling is 1024 too, an empty answer
  counts as no title, and Settings shows why it failed.
- **Windows: a manual rename sometimes did nothing.** A fresh capture can still
  be held by Defender, the indexer or the app that took it. The rename is
  retried, and a failure is shown instead of leaving the row stuck.
- **Two selected rows, arrows stuck.** Two clipboard captures taken in the same
  second shared one file name: the second overwrote the first and the list got
  two entries with the same id. Names are now unique. (macOS and Windows)

## 2.2.29 – 2.2.31 — 2026-10-16

### Added
- **AI naming**: rename screenshots with your own Anthropic or OpenAI key.
  Nothing is sent anywhere until you turn it on and save a key.
- New Settings look, with the real logo colors in the sidebar.

### Changed
- OpenAI naming uses `gpt-5-nano`, the price equivalent of Haiku.

## 2.2.21 – 2.2.28 — 2026-10-12

### Added
- Screenshots live in `Documents\ShotCubby`, and the folder can be moved.
- Past days are filed into `YYYY-MM-DD` folders (Settings → File past days).
- Settings sidebar with General, Screenshots and Shortcuts on both platforms.
- macOS: in-app updates with Sparkle and a Check for Updates button; ShotCubby
  also sits in the Dock and a click opens the search.
- Windows: only one copy runs; launching it again opens the search.
- Windows: every shortcut, capture ones included, can be rebound.

### Changed
- The repository is split into `apps/macos` and `apps/windows`.
- Releases are started on an existing tag, and each platform publishes on its
  own.

### Fixed
- macOS: the Spotlight closed right after opening, and Esc did not reach the
  popover.
- macOS: ShotCubby swallowed paste in other apps.
- Windows: Quit now really quits, and dev builds no longer update themselves.

## Before 2.2.21

See the [commit history](https://github.com/Nelahia/shotcubby/commits/main) and
the [releases](https://github.com/Nelahia/shotcubby/releases).
