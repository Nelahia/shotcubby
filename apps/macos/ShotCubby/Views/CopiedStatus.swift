import SwiftUI

/// The popover's confirmation of a copy, shown for a moment in place of its footer.
struct CopiedStatus: View {
    let count: Int
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        let t = Theme.resolve(scheme)
        HStack(spacing: 8) {
            Image(systemName: "checkmark").font(.system(size: 12, weight: .bold))
            Text(ScreenshotPasteboard.copiedLabel(count)).font(.system(size: 13, weight: .medium))
        }
        .foregroundStyle(t.ink)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(t.panel)
    }
}
