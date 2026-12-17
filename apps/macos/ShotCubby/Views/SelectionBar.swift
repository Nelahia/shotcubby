import SwiftUI

/// Takes the place of a window's footer while screenshots are ticked: how many,
/// a cross to untick them all, and the Copy button.
struct SelectionBar: View {
    let count: Int
    /// The Copy shortcut as shown on the button, e.g. "⌘C".
    let keys: String
    /// Set where the button itself must answer to the shortcut.
    var shortcut: KeyboardShortcut?
    let clear: () -> Void
    let copy: () -> Void

    @Environment(\.colorScheme) private var scheme

    var body: some View {
        let t = Theme.resolve(scheme)
        HStack(spacing: 4) {
            Button(action: clear) {
                Image(systemName: "xmark")
                    .font(.system(size: 12, weight: .medium))
                    .foregroundStyle(t.muted)
                    .frame(width: 30, height: 30)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .help(tr("Cancel"))
            .accessibilityLabel(tr("Cancel"))

            Text(count == 1 ? tr("1 selected") : String(format: tr("%lld selected"), count))
                .font(.system(size: 13, weight: .medium))
                .foregroundStyle(t.ink)
            Spacer()

            Button(action: copy) {
                HStack(spacing: 8) {
                    Image(systemName: "doc.on.doc").font(.system(size: 12, weight: .medium))
                    Text("Copy").font(.system(size: 13, weight: .semibold))
                    Text(keys).font(.system(size: 11, design: .monospaced))
                }
                .foregroundStyle(t.bg)
                .padding(.horizontal, 12)
                .frame(height: 30)
                .background(t.accent, in: RoundedRectangle(cornerRadius: 8, style: .continuous))
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .keyboardShortcut(shortcut)
        }
        .padding(.horizontal, 8)
        .frame(maxHeight: .infinity)
        .background(t.panel)
    }
}
