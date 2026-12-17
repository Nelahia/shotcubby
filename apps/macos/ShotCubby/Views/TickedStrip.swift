import SwiftUI

/// The ticked screenshots, small, under the search preview: a search can hide
/// them from the list, and they are copied all the same. A click unticks one.
struct TickedStrip: View {
    let shots: [Shot]
    let remove: (Shot) -> Void

    private static let maxThumbs = 6
    @Environment(\.colorScheme) private var scheme

    var body: some View {
        let t = Theme.resolve(scheme)
        HStack(spacing: 6) {
            ForEach(shots.prefix(Self.maxThumbs)) { shot in
                let label = String(format: tr("Remove “%@”"), shot.name)
                Button { remove(shot) } label: {
                    SpotlightImage(url: shot.url, maxPoints: 56, fill: true)
                        .frame(width: 48, height: 36)
                        .clipShape(RoundedRectangle(cornerRadius: 5, style: .continuous))
                        .overlay(RoundedRectangle(cornerRadius: 5, style: .continuous).strokeBorder(t.accent, lineWidth: 1.5))
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .help(label)
                .accessibilityLabel(label)
            }
            if shots.count > Self.maxThumbs {
                Text(verbatim: "+\(shots.count - Self.maxThumbs)").foregroundStyle(t.muted)
            }
            Spacer(minLength: 0)
        }
        .padding(.top, 10)
        .overlay(alignment: .top) { Rectangle().fill(t.line).frame(height: 1) }
    }
}
