import AppKit

/// Bridges AppState (ObservableObject, ScreenshotItem) to the value-based
/// Shot/ShotActions API shared by ShotCubbyPopover.swift and
/// ShotCubbySpotlight.swift. Actions go through AppState's own methods
/// rather than ShotActions.live(...), so the in-memory `screenshots` array
/// stays in sync with rename/delete — nothing else watches the ~/ShotCubby
/// vault folder itself for those changes. Shared by PopoverHost and
/// AppDelegate's SpotlightController so both surfaces act on the same data.
enum ShotBridge {
    static func toShot(_ item: ScreenshotItem) -> Shot {
        Shot(url: item.url, date: item.createdAt, source: item.source == .clipboard ? .clipboard : .file)
    }

    static func actions(for appState: AppState,
                        openSettings: @escaping () -> Void,
                        openSpotlight: @escaping () -> Void) -> ShotActions {
        ShotActions(
            open: { find($0, in: appState).map(appState.openScreenshot) },
            copy: { shots in appState.copyToClipboard(shots.compactMap { find($0, in: appState) }) },
            reveal: { find($0, in: appState).map(appState.revealInFinder) },
            delete: { find($0, in: appState).map(appState.deleteScreenshot) },
            rename: { shot, newName in
                find(shot, in: appState).map { appState.renameScreenshot($0, to: newName) }
            },
            openSpotlight: openSpotlight,
            openPrivacySettings: appState.openPrivacySettings,
            relaunch: appState.relaunch,
            chooseFolder: appState.chooseCustomFolder,
            openSettings: openSettings,
            quit: { NSApp.terminate(nil) }
        )
    }

    private static func find(_ shot: Shot, in appState: AppState) -> ScreenshotItem? {
        appState.screenshots.first { $0.url == shot.url }
    }
}
