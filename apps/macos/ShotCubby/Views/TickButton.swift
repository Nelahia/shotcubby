import SwiftUI

/// The round tick box of a screenshot.
struct TickButton: View {
    let ticked: Bool
    /// Drawn over a picture, which can be any colour, rather than on the panel.
    var onPicture = false
    let action: () -> Void

    @Environment(\.colorScheme) private var scheme

    private var fill: Color {
        if ticked { return Theme.resolve(scheme).accent }
        return onPicture ? Color.black.opacity(0.45) : .clear
    }

    private var border: Color {
        if ticked { return Theme.resolve(scheme).accent }
        return onPicture ? .white : Theme.resolve(scheme).muted
    }

    var body: some View {
        Button(action: action) {
            ZStack {
                Circle().fill(fill)
                Circle().strokeBorder(border, lineWidth: 1.5)
                if ticked {
                    Image(systemName: "checkmark")
                        .font(.system(size: 9, weight: .heavy))
                        .foregroundStyle(Theme.resolve(scheme).bg)
                }
            }
            .frame(width: 18, height: 18)
            .padding(5)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .help(ticked ? tr("Deselect") : tr("Select"))
        .accessibilityLabel(ticked ? tr("Deselect") : tr("Select"))
        .accessibilityAddTraits(ticked ? .isSelected : [])
    }
}
