<p align="center">
  <img src="images/ntpure-logo.png" alt="NTPure logo" width="96">
</p>

# NTPure — Minimalist Customisable New Tab Page

**Version 2.4** · **Authored by JT26~ai**

NTPure is a lightweight, mobile-first New Tab Page. Keep your favourite websites within reach with a flexible shortcut grid, personalised icons and your choice of background. No built-in search bar or unnecessary clutter.

**[Open NTPure](https://slim5hady68.github.io/NTPure/)**

## Screenshots

<p align="center">
  <a href="images/readme-full-tiles.webp"><img src="images/readme-full-tiles.webp" alt="Full Tiles homepage" width="48%"></a>
  <a href="images/readme-grid-layout.webp"><img src="images/readme-grid-layout.webp" alt="Shortcut Grid Layout" width="48%"></a>
</p>
<p align="center"><sub>Full Tiles homepage · Shortcut Grid Layout</sub></p>

<p align="center">
  <a href="images/readme-general-settings.webp"><img src="images/readme-general-settings.webp" alt="General settings" width="48%"></a>
  <a href="images/readme-shortcut-editor.webp"><img src="images/readme-shortcut-editor.webp" alt="Shortcut editor" width="48%"></a>
</p>
<p align="center"><sub>General settings · Shortcut editor</sub></p>

## Features

- **Flexible layout:** 4–6 columns, 1–3 rows, up to five swipeable shortcut pages, adjustable spacing and vertical position.
- **Shortcut folders:** Organise related websites into folders containing up to 24 shortcuts each.
- **Personalised icons:** Three icon styles, website favicons or uploaded images, adjustable icon size (30–90 px, subject to grid width) and optional labels.
- **Drag and drop:** Rearrange shortcuts and folders within the grid.
- **Clock and date:** Optional display with adjustable clock size and colour.
- **Custom backgrounds:** Choose a solid colour or upload a wallpaper with adjustable darkness, zoom and positioning.
- **Minimal settings:** A discreet cog opens a two-page, swipeable slide-up settings panel with Shortcuts and General tabs.
- **Backup and restore:** Save shortcuts, folders, pages, images and preferences to a JSON file.
- **Local storage and caching:** Your configuration stays in your browser, with normal browser caching for repeat visits.

## Getting started

Open [NTPure](https://slim5hady68.github.io/NTPure/) in your browser.

### BareBrowser on Android

1. Install or enable the [Custom New Tab URL extension](https://chromewebstore.google.com/detail/custom-new-tab-url/llpkgglbglhcmccbkihpkeckfdlfbopa).
2. Set the new tab URL to `https://slim5hady68.github.io/NTPure/`
3. Save and open a new tab.

Other browsers may provide different ways to configure a custom New Tab Page.

### Dedicated NTPure extension

The [NTPure launcher CRX](extension/NTPure-2.3.1.crx) is available for compatible browsers that support direct CRX installation. It loads the current hosted application, so website updates do not require an extension update. Chrome Web Store availability is pending. Alternatively, set NTPure as a custom homepage without an extension; this does not replace the browser’s new tab page.

## Shortcuts and folders

- **Add:** Tap an empty **+** slot, choose Shortcut, enter a name and URL, then save.
- **Edit or remove:** Open Settings → **Edit shortcuts**, then tap a shortcut. Tap **Done** when finished.
- **Rearrange:** Press and hold a shortcut or folder, drag it to another position and release.
- **Create a folder:** Tap an empty slot, choose Folder and enter a name. Open the folder and use its management controls to add or move shortcuts into it. Empty a folder before deleting it.
- **Switch pages:** Swipe horizontally or tap the page indicator dots. The dots are hidden when fewer than two pages contain shortcuts or folders; empty pages remain accessible by swiping.

## Personalise your layout

Tap the small cog to open Settings. Choose an icon style:

| Style | Appearance |
| --- | --- |
| Floating | Clean, borderless icons |
| Smoked Glass | Glossy, smoky circular icons with highlights and depth |
| Full Tiles | Full-tile backgrounds, contrast-aware artwork and optional custom tile colours |

Use the icon size slider and label visibility setting to customise shortcuts. Individual icons can use Automatic, Kiwi, Google, the website’s /favicon.ico, or uploaded PNG, JPG or WebP images. The editor previews the selected source before saving.

Expand **Shortcut Grid Layout** to adjust columns, rows, pages, horizontal and vertical spacing, and vertical position. Rows stack upwards from the bottom by default. Reducing the number of rows or pages hides extra shortcuts rather than deleting them.

## Background and wallpaper

Open **Settings → General → Background** to select a solid background colour or upload a JPG, PNG or WebP wallpaper. True black is available for AMOLED displays.

Uploading a wallpaper opens the adjustment screen automatically. To reposition an existing wallpaper, select **Adjust wallpaper**.

- Pinch to zoom and drag to reposition the photograph.
- Use **Fit** to display the entire image, or use the zoom slider for finer control.
- **Reset** restores centred, full-screen coverage.
- **Save** keeps your adjustments; **Cancel** discards framing changes, not the uploaded photograph.

Use the wallpaper darkness slider to improve shortcut visibility. Available browser storage determines how much image data can be saved.

## Backup and privacy

Use **Export backup** in Settings to save a JSON file containing your shortcuts, folders, pages, uploaded images and preferences. Select **Restore backup** to import it. Restoring replaces your current configuration, so export a backup first if needed.

NTPure stores your configuration locally using browser storage. Your personal shortcut configuration is not uploaded to GitHub. Website favicons may be fetched from Kiwi Browser's logo service or Google's fallback favicon service, or directly from the shortcut website. Clearing site data can remove your configuration; keep a backup before changing browsers or clearing data.

## What’s new in v2.4

- Full Tiles with contrast-aware backgrounds, optional custom colours and fine white outlines on known black tiles.
- Per-shortcut icon source selection and refresh, plus improved icon retrieval and local Greasy Fork artwork.
- Redesigned swipeable settings with AMOLED styling, blue action controls and NTPure branding.
- Shortcut page indicators hidden when fewer than two pages are populated.
- Retired the legacy service worker to improve update reliability. Offline loading is no longer guaranteed.

## Credits

- **DrumDestroyer** – Icon concept inspiration.
- **d3ward** – Kiwi icon retrieval inspiration.

*Minimalist by design. Personalised by you.*

<p align="center">
  <img src="images/jt26ai-logo.png" alt="JT26~ai" width="80">
</p>
