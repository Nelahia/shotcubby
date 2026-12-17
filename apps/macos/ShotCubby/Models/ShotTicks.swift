import Combine
import Foundation

/// The screenshots ticked to be copied together, in the order they were ticked.
/// The popover and the search panel each have their own.
final class ShotTicks: ObservableObject {
    @Published private(set) var ids: [URL] = []

    var isEmpty: Bool { ids.isEmpty }
    var count: Int { ids.count }

    func contains(_ shot: Shot) -> Bool { ids.contains(shot.id) }

    func toggle(_ shot: Shot) {
        if contains(shot) { ids.removeAll { $0 == shot.id } } else { ids.append(shot.id) }
    }

    func add(_ id: URL) {
        if !ids.contains(id) { ids.append(id) }
    }

    func clear() {
        if !ids.isEmpty { ids = [] }
    }

    /// A screenshot's id is its file, which a rename changes: it stays ticked.
    func rename(from old: URL, to new: URL) {
        if let index = ids.firstIndex(of: old) { ids[index] = new }
    }

    /// Drops the ticks of screenshots that no longer exist.
    func keepOnly(_ existing: [URL]) {
        let kept = ids.filter { existing.contains($0) }
        if kept != ids { ids = kept }
    }

    /// The ticked ones among `shots`, in the order they were ticked.
    func ticked(in shots: [Shot]) -> [Shot] {
        ids.compactMap { id in shots.first { $0.id == id } }
    }
}
