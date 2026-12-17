import AppKit

/// What Copy puts on the clipboard. One screenshot is copied as a picture, so it
/// can be pasted into an image editor. Most apps only paste the first picture of
/// several, so several are copied as files, the way the Finder does it.
enum ScreenshotPasteboard {
    static func objects(for urls: [URL]) -> [NSPasteboardWriting] {
        guard urls.count == 1 else { return urls.map { $0 as NSURL } }
        guard let image = NSImage(contentsOf: urls[0]) else { return [] }
        return [image]
    }

    /// What the app says once `count` screenshots are on the clipboard.
    static func copiedLabel(_ count: Int) -> String {
        count > 1 ? String(format: tr("%lld screenshots copied"), count) : tr("Copied")
    }
}
