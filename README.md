# NTPure — Minimalist Customisable New Tab Page

**Version 2.3.1** · **Authored by JT26~ai**

NTPure is a lightweight, customisable New Tab Page with an optional true-black AMOLED background or your own wallpaper. Keep your favourite websites within reach, arrange shortcuts your way, and enjoy a clean interface without a built-in search bar or unnecessary clutter.

**Try NTPure:** https://slim5hady68.github.io/NTPure/

## Screenshots

<p align="center">
  <a href="images/smoked-glass.png"><img src="images/smoked-glass.png" alt="NTPure Smoked Glass shortcuts" width="30%"></a>
  <a href="images/settings.png"><img src="images/settings.png" alt="NTPure settings with expandable Shortcut Grid Layout controls" width="30%"></a>
  <a href="images/shortcut-editor.png"><img src="images/shortcut-editor.png" alt="NTPure shortcut editor" width="30%"></a>
</p>
<p align="center"><sub>Smoked Glass icons · Grid layout settings · Shortcut editor (tap an image for full size)</sub></p>

## Features

- **Three icon styles:** Floating (borderless), Uniform Rounded Tiles, and Smoked Glass with glossy reflections and dimensional shading.
- **Customisable shortcut icons:** Personalise each shortcut icon individually using its website favicon or your own PNG/JPG/WebP image.
- **Flexible shortcut grid:** Choose 4, 5 or 6 columns and 1, 2 or 3 rows, automatically stack rows upwards from the bottom and fine-tune the grid height with a vertical position slider, and adjust icon size and optional website labels.
- **Drag-and-drop ordering:** Press and hold a shortcut to rearrange it.
- **Optional clock and date:** Show or hide them in Settings.
- **Discreet settings panel:** A 12px grey cog opens a slide-up panel; close it using × or by tapping outside.
- **Backup and restore:** Export shortcuts, icon choices, uploaded icon images, wallpapers, and preferences to a JSON file.
- **Custom wallpaper:** Upload a JPG, PNG or WebP background image, and adjust its darkness with a slider; AMOLED black remains the default.
- **Local storage and caching:** Your setup stays in your browser, while service-worker caching can improve repeat load times.

## Getting Started

Open **https://slim5hady68.github.io/NTPure/**.

### Use with BareBrowser on Android

1. Install or enable the **Custom New Tab URL** extension.
2. Set its URL to `https://slim5hady68.github.io/NTPure/`.
3. Save and open a new tab.

Other browsers may offer different ways to configure a custom New Tab Page.

## How to Use

### Add, edit, or remove shortcuts

- **Add:** Tap an empty **+** position, enter a website name and URL, then save.
- **Edit:** Open Settings → **Edit shortcuts**, then tap the shortcut you want to change. Tap **Done** to return to normal browsing.
- **Remove:** Open the shortcut editor and choose **Remove**.
- **Rearrange:** Press and hold a shortcut, move it to another position, then release.

### Choose a custom icon

In the shortcut editor, select an icon source:

1. **Website favicon** — use the website's automatically retrieved icon.
2. **Upload image** — choose a PNG, JPG, or WebP file from your device. NTPure resizes uploaded icons to 96 × 96 pixels and stores them locally.

You can switch back to the website favicon at any time. Uploaded icons are stored locally and can be included in your backups.

### Change the appearance

Tap the small grey cog in the bottom-right corner. Under **Icon style**, choose:

| Style | Appearance |
| --- | --- |
| **Floating** | Clean, borderless icons over any background |
| **Uniform Rounded Tiles** | Consistent rounded-square icon backgrounds |
| **Smoked Glass** | Glossy, smoky circular icons with highlights and depth |

Open **Shortcut Grid Layout** under **Shortcut appearance** to expand the layout controls. Choose **4, 5 or 6 columns**, **1, 2 or 3 rows**, and use the **Vertical position** slider to raise the shortcut grid from its default bottom position. Additional rows build upwards without moving the bottom row. Choosing fewer rows hides extra shortcuts without deleting them. Tap the layout box again to collapse it.

You can also change icon size, label visibility, and clock/date display. Your choices are saved automatically.

### Back up and restore

Open Settings and choose **Export backup** to download a JSON file. Use **Restore backup** to import a saved configuration.

Backups include your shortcut order, preferences, uploaded icon images, and wallpaper image data. **Restoring a backup replaces the current configuration**, so export your existing setup first if you want to keep it.

## Privacy and Storage

NTPure stores shortcuts, uploaded icons, and preferences locally in your browser using `localStorage`. Your personal shortcut configuration is not uploaded to GitHub.

Website favicons may be fetched from Google's favicon service.

Clearing browser site data can remove your saved shortcuts and settings. Keep a JSON backup, especially before changing browsers or clearing data.

## Custom Wallpapers

Open **Settings → Background** and tap **Upload wallpaper** to choose a JPG, PNG or WebP image from your device. Use the **Wallpaper darkness** slider (0–90%) to adjust its appearance, or select **AMOLED black** to remove the wallpaper.

There is no fixed 3 MB upload limit. Original images are saved when browser storage permits; larger images may be resized and compressed automatically to fit. Available browser storage still limits the saved image size. If resizing is blocked by your browser or storage is full, try a smaller image.

Wallpapers are stored locally in your browser and included in exported JSON backups. Keep a backup before clearing browser data.

## Release Highlights — v2.3 Preview

- Bottom-anchored shortcut grid with automatic upward stacking.
- A single vertical position slider for a simpler layout.
- Wallpaper uploads without a fixed 3 MB limit.

## Credits

**NTPure v2.3 Preview**  
**Authored by JT26~ai**  
**Icon concept credit: DrumDestroyer**

*Minimalist by design. Personalised by you.*

## 2.3 preview
- Up to five shortcut pages (swipe or tap page dots). Each page retains its own 18 slots; reducing rows or pages hides rather than deletes shortcuts.
- Spacing and pages are in Shortcut Grid Layout; clock and background controls are in their respective sections. Adjust wallpaper opens a live pinch-to-zoom and drag preview with Save, Reset and Cancel.
- Backups include all pages; older backups can be imported. Export a backup before upgrading.
- Preview build: device testing required.

### Preview 4
Icon size slider (30–90 px, limited by grid width). Create folders from an empty shortcut slot; use Manage folder to add or move shortcuts. Folders support up to 24 shortcuts and are included in backups.

### Preview 5
Choose Shortcut or Folder at the top of the empty-slot editor. Folder creation only requires a name; use Manage folder to populate it.

### 2.3.1 wallpaper fix
Upload a photo to open the live editor automatically. Pinch, drag, use Fit or the zoom slider, then Save. Cancel discards framing changes, not the uploaded photo.
