# NTPure — Minimalist Customisable New Tab Page

**Version 2.3.1** · **Authored by JT26~ai**

NTPure is a lightweight, mobile-first New Tab Page. Keep your favourite websites within reach with a flexible shortcut grid, personalised icons and your choice of background. No built-in search bar or unnecessary clutter.

**[Open NTPure](https://slim5hady68.github.io/NTPure/)**

## Screenshots

<p align="center">
  <a href="images/smoked-glass.png"><img src="images/smoked-glass.png" alt="NTPure Smoked Glass shortcuts" width="30%"></a>
  <a href="images/settings.png"><img src="images/settings.png" alt="NTPure settings with expandable Shortcut Grid Layout controls" width="30%"></a>
  <a href="images/shortcut-editor.png"><img src="images/shortcut-editor.png" alt="NTPure shortcut editor" width="30%"></a>
</p>
<p align="center"><sub>Smoked Glass icons · Grid layout settings · Shortcut editor (tap an image for full size)</sub></p>

## Features

- **Flexible layout:** 4–6 columns, 1–3 rows, up to five swipeable shortcut pages, adjustable spacing and vertical position.
- **Shortcut folders:** Organise related websites into folders containing up to 24 shortcuts each.
- **Personalised icons:** Three icon styles, website favicons or uploaded images, adjustable icon size (30–90 px, subject to grid width) and optional labels.
- **Drag and drop:** Rearrange shortcuts and folders within the grid.
- **Clock and date:** Optional display with adjustable clock size and colour.
- **Custom backgrounds:** Choose a solid colour or upload a wallpaper with adjustable darkness, zoom and positioning.
- **Minimal settings:** A discreet cog opens a slide-up settings panel.
- **Backup and restore:** Save shortcuts, folders, pages, images and preferences to a JSON file.
- **Local storage and caching:** Your configuration stays in your browser, with service-worker caching for repeat visits.

## What's New in v2.3.1

- Up to five swipeable shortcut pages with page indicators.
- Shortcut folders with up to 24 websites per folder and a simplified Shortcut or Folder creation menu.
- Adjustable icon sizing from 30–90 px, subject to grid width.
- Independent horizontal and vertical shortcut spacing, with bottom-anchored rows and adjustable vertical positioning.
- Custom background colours and adjustable clock size and colour.
- Live wallpaper adjustment with pinch-to-zoom, drag positioning, Fit, Reset and a zoom slider. Uploading a photo opens the editor automatically.
- Consistent settings menus and expandable controls.
- Updated backup and restore support for shortcut pages and folders, with compatibility for older backups.

## Getting started

Open [NTPure](https://slim5hady68.github.io/NTPure/) in your browser.

### BareBrowser on Android

1. Install or enable the [Custom New Tab URL extension](https://chromewebstore.google.com/detail/custom-new-tab-url/llpkgglbglhcmccbkihpkeckfdlfbopa).
2. Set the new tab URL to `https://slim5hady68.github.io/NTPure/`.
3. Save and open a new tab.

Other browsers may provide different ways to configure a custom New Tab Page.

## Shortcuts and folders

- **Add:** Tap an empty **+** slot, choose Shortcut, enter a name and URL, then save.
- **Edit or remove:** Open Settings → **Edit shortcuts**, then tap a shortcut. Tap **Done** when finished.
- **Rearrange:** Press and hold a shortcut or folder, drag it to another position and release.
- **Create a folder:** Tap an empty slot, choose Folder and enter a name. Open the folder and use its management controls to add or move shortcuts into it. Empty a folder before deleting it.
- **Switch pages:** Swipe horizontally or tap the page indicator dots. The dots are hidden when only one page is enabled.

## Personalise your layout

Tap the small cog to open Settings. Choose an icon style:

| Style | Appearance |
| --- | --- |
| Floating | Clean, borderless icons |
| Uniform Rounded Tiles | Consistent rounded-square backgrounds |
| Smoked Glass | Glossy, smoky circular icons with highlights and depth |

Use the icon size slider and label visibility setting to customise shortcuts. Individual icons can use website favicons or uploaded PNG, JPG or WebP images.

Expand **Shortcut Grid Layout** to adjust columns, rows, pages, horizontal and vertical spacing, and vertical position. Rows stack upwards from the bottom by default. Reducing the number of rows or pages hides extra shortcuts rather than deleting them.

## Background and wallpaper

Open **Settings → Background** to select a solid background colour or upload a JPG, PNG or WebP wallpaper. True black is available for AMOLED displays.

Uploading a wallpaper opens the adjustment screen automatically. To reposition an existing wallpaper, select **Adjust wallpaper**.

- Pinch to zoom and drag to reposition the photograph.
- Use **Fit** to display the entire image, or use the zoom slider for finer control.
- **Reset** restores centred, full-screen coverage.
- **Save** keeps your adjustments; **Cancel** discards framing changes, not the uploaded photograph.

Use the wallpaper darkness slider to improve shortcut visibility. Available browser storage determines how much image data can be saved.

## Backup and privacy

Use **Export backup** in Settings to save a JSON file containing your shortcuts, folders, pages, uploaded images and preferences. Select **Restore backup** to import it. Restoring replaces your current configuration, so export a backup first if needed.

NTPure stores your configuration locally using browser storage. Your personal shortcut configuration is not uploaded to GitHub. Website favicons may be fetched from Google's favicon service. Clearing site data can remove your configuration; keep a backup before changing browsers or clearing data.

## Credits

**NTPure v2.3.1** · **JT26~ai**  
Icon concept credit: **DrumDestroyer**

*Minimalist by design. Personalised by you.*
