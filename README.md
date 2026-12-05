<p align="center">
  <img src="images/ntpure-logo.png" alt="NTPure logo" width="96">
</p>

# NTPure — Minimalist Customisable New Tab Page

NTPure is a lightweight, mobile-first New Tab Page. Keep your favourite websites within reach with a flexible shortcut grid, personalised icons and your choice of background. No built-in search bar or unnecessary clutter.

**[Open NTPure](https://slim5hady68.github.io/NTPure/)**

## Screenshots

<p align="center">
  <a href="images/readme-icon-styles.webp"><img src="images/readme-icon-styles.webp" alt="Smoke &amp; Glass, Full Tiles and Floating Icons" width="48%"></a>
  <a href="images/readme-grid-layout.webp"><img src="images/readme-grid-layout.webp" alt="Shortcut Grid Layout" width="48%"></a>
</p>
<p align="center"><sub>Icon style comparison · Shortcut Grid Layout</sub></p>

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
- **Minimal settings:** A discreet, size- and colour-customisable cog opens a two-page, swipeable slide-up settings panel with Shortcuts and General tabs.
- **Backup and restore:** Save shortcuts, folders, pages, images and preferences to a JSON file.
- **Local storage and caching:** Your configuration stays in your browser, with persistent favicon caching where browser storage permits and versioned application resources.

## Getting started

Open [NTPure](https://slim5hady68.github.io/NTPure/) in your browser.

### Using your browser's custom URL setting

If your browser supports a custom new tab URL, set it to:

`https://slim5hady68.github.io/NTPure/`

Save and open a new tab. A custom homepage setting alone does not replace the new tab page.

### NTPure extension

If your browser does not support a custom new tab URL, or NTPure does not work correctly using that setting, install the dedicated [NTPure v2.4 extension](extension/NTPure-2.4.crx).

1. Download the CRX file.
2. Install it using your browser's extension installation feature (direct CRX installation must be supported).
3. Open a new tab. NTPure loads automatically, with no URL or additional configuration required.

The extension is distributed through GitHub and is designed for compatible browsers such as BareBrowser on Android. Standard Chrome may restrict direct CRX installation. Disable any other new tab override before installing. Website updates do not require an extension update.

## Shortcuts and folders

- **Add:** Tap an empty **+** slot, choose Shortcut, enter a name and URL, then save.
- **Edit or remove:** Open Settings → **Edit shortcuts**, then tap a shortcut. Tap **Done** when finished.
- **Rearrange:** Press and hold a shortcut or folder, drag it to another position and release.
- **Create a folder:** Tap an empty slot, choose Folder and enter a name. Open the folder and use its management controls to add or move shortcuts into it. Empty a folder before deleting it. Alternatively, long-press and drag a shortcut onto a folder or another shortcut, wait for the highlight, then release. Drag within an open folder to reorder, or outside it onto an empty visible grid slot to move out.
- **Switch pages:** Swipe horizontally or tap the page indicator dots. The dots are hidden when fewer than two pages contain shortcuts or folders; empty pages remain accessible by swiping.

## Personalise your layout

Tap the small cog to open Settings. Choose an icon style:

| Style | Appearance |
| --- | --- |
| Floating | Clean, borderless icons |
| Smoke & Glass | Circular smoked glass icons with polished edges, adjustable smoke intensity and custom shine colour |
| Full Tiles | Full-tile backgrounds, contrast-aware artwork and optional custom tile colours |

When Smoke & Glass is selected, adjust smoke intensity and choose the edge shine colour using the colour picker or manual HEX entry.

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

Use **Export backup** in Settings → Shortcuts to save a JSON file containing your shortcuts, folders, pages, uploaded images and preferences. Select **Restore backup** to import it. Restoring replaces your current configuration, so export a backup first if needed.

NTPure stores your configuration locally using browser storage. Your personal shortcut configuration is not uploaded to GitHub. Website favicons may be fetched from Kiwi Browser's logo service or Google's fallback favicon service, or directly from the shortcut website. Clearing site data can remove your configuration; keep a backup before changing browsers or clearing data.

## What’s new?

- **Custom controls:** Settings cog size (12–32 px) plus colour picker and manual HEX entry.
- **Balanced settings pages:** Backup and restore is at the bottom of Shortcuts, with a more compact General page.
- **Sense Quick Access:** Optional movable statistics icon and its independent colour control when the compatible Sense extension is installed.
- **Smarter folders:** Miniature icon previews that match your chosen style, with drag and drop to create, organise and manage folders.
- **Theme presets:** Save, apply, rename and delete your favourite appearances without changing your shortcuts or folders.
- **Wallpaper dimming:** Adjust wallpaper darkness with a live preview.
- **Refined Smoke & Glass:** Fuller circular icons, smoky shading, polished edges and adjustable smoke intensity and shine colour, including manual HEX entry.
- **Improved icons and performance:** Better favicon retrieval, clearer BBC artwork, persistent icon caching where supported, fewer unnecessary grid rebuilds and more efficient cache writes.
- **Reliable updates:** Versioned application resources help keep website updates current.

Theme presets are stored locally and are not included in JSON backups; export your active appearance before clearing site data.

## Credits

- **DrumDestroyer** – Icon concept inspiration.
- **d3ward** – Kiwi icon retrieval inspiration.

*Minimalist by design. Personalised by you.*

<p align="center">
  <img src="images/jt26ai-logo.png" alt="JT26~ai" width="80">
</p>
