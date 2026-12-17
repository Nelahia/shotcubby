import SwiftUI

/// Bridges AppState to the value-based PopoverView API (see ShotBridge).
struct PopoverHost: View {
    @ObservedObject var appState: AppState
    let ticks: ShotTicks
    let openSettings: () -> Void
    let openSpotlight: () -> Void

    var body: some View {
        PopoverView(
            shots: appState.screenshots.map(ShotBridge.toShot),
            accessFailure: appState.accessFailure,
            watchedFolder: URL(fileURLWithPath: appState.screenshotDirectory),
            keepFolder: appState.vaultURL,
            ticks: ticks,
            actions: ShotBridge.actions(for: appState, openSettings: openSettings, openSpotlight: openSpotlight)
        )
    }
}
