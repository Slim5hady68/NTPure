<p align="center">
  <img src="images/ntpure-logo.png" alt="NTPure logo" width="96">
</p>

# NTPure 3.0 — Minimalist Customisable New Tab Page

NTPure is a lightweight, mobile-first, customisable New Tab Page designed with simplicity, privacy and personalisation in mind. Keep your favourite websites within reach with a flexible shortcut grid, personalised icons and your choice of background — without unnecessary clutter.

**[Open NTPure](https://slim5hady68.github.io/NTPure/)**

## Screenshots

<p align="center">
  <a href="images/readme-icon-styles.webp"><img src="images/readme-icon-styles.webp" alt="Three icon styles" width="48%"></a>
  <a href="images/readme-wallpaper-adjustment.webp"><img src="images/readme-wallpaper-adjustment.webp" alt="Live wallpaper adjustment" width="48%"></a>
</p>
<p align="center"><sub>Three icon styles · Live wallpaper adjustment</sub></p>

<p align="center">
  <a href="images/readme-general-settings.webp"><img src="images/readme-general-settings.webp" alt="General settings" width="48%"></a>
  <a href="images/readme-shortcuts-settings.webp"><img src="images/readme-shortcuts-settings.webp" alt="Shortcut settings" width="48%"></a>
</p>
<p align="center"><sub>General settings · Shortcut settings</sub></p>

<p align="center">
  <a href="images/readme-shortcut-editor.webp"><img src="images/readme-shortcut-editor.webp" alt="Shortcut editor" width="48%"></a>
  <a href="images/readme-sense.webp"><img src="images/readme-sense.webp" alt="NTPure-Sense statistics" width="48%"></a>
</p>
<p align="center"><sub>Shortcut editor · NTPure-Sense statistics</sub></p>

## Features

- **Flexible layout:** 4–6 columns, 1–3 rows, up to five swipeable shortcut pages, adjustable spacing and vertical position.
- **Shortcut folders:** Organise related websites into folders containing up to 24 shortcuts each.
- **Personalised icons:** Three icon styles, website favicons or uploaded images, adjustable icon size (30–90 px, subject to grid width) and optional labels.
- **Drag and drop:** Rearrange shortcuts and folders within the grid.
- **Clock and date:** Optional display with adjustable clock size and colour.
- **Custom backgrounds:** Choose a solid colour or upload a wallpaper with adjustable darkness, zoom and positioning.
- **Minimal settings:** A discreet, size- and colour-customisable cog opens a swipeable slide-up settings panel with General and Shortcuts tabs, plus Sense when the extension is installed.
- **Optional NTPure-Sense:** Private, on-device browsing-time insights, built into the NTPure extension and off by default.
- **Backup and restore:** Save shortcuts, folders, pages, images and preferences to a JSON file.
- **Local storage and caching:** Your configuration stays in your browser, with persistent favicon caching where browser storage permits and versioned application resources.

## Getting started

Open [NTPure](https://slim5hady68.github.io/NTPure/) in your browser.

### Using your browser's custom URL setting

If your browser supports a custom new tab URL, set it to:

`https://slim5hady68.github.io/NTPure/`

Save and open a new tab. A custom homepage setting alone does not replace the new tab page.

### NTPure extension

If your browser does not support a custom new tab URL, if NTPure does not work correctly using that setting, or if you want optional Sense insights, install the dedicated [NTPure 3.0 extension](extension/NTPure-3.0.crx).

1. Download the CRX file.
2. Install it using your browser's extension installation feature (direct CRX installation must be supported).
3. Open a new tab. NTPure loads automatically, with no URL or additional configuration required.

The extension is distributed through GitHub and is designed for compatible browsers such as BareBrowser on Android. Standard Chrome may restrict direct CRX installation. Disable any other new tab override before installing. If you previously installed a separate Sense extension, disable it to avoid duplicate recording and controls. Most website updates do not require an extension update. The extension source is available [here](extension/NTPure-3.0-source.zip).

## NTPure-Sense

<img src="images/ntpure-sense-logo.png" alt="NTPure-Sense logo" width="56" align="right">

Sense is a completely optional feature built into the NTPure 3.0 extension. It gives you a simple breakdown of estimated active browsing time and visits by website, without adding a widget or clutter to your new tab page.

- **Off by default:** Enable it only if you want to use it. NTPure works normally without Sense, including when using the website without an extension.
- **Useful insights:** See today, yesterday, the last week or month, with time spent on each site and the most visited website.
- **Quick access:** Open Sense from its settings tab or the extension menu. Optionally enable a movable quick-access icon and customise its size and colour. Long-press and drag to position it.
- **Private by design:** Statistics are stored locally in the extension, excluded from incognito browsing, and never uploaded to a server. Pause recording or reset the statistics whenever you wish.
- **Lightweight:** Device testing in BareBrowser on a Pixel 7 Pro observed around 25 MB of memory usage, 0% idle CPU in the browser's reading and negligible battery drain. These are observed test results, not guaranteed limits; usage can vary by device, browser and activity.

To enable it, install the NTPure extension, open the settings cog, select **Sense → Settings** and turn on **Enable NTPure-Sense**. The extra extension permissions (tabs, idle, storage and alarms) support local timing and statistics. No browsing-time samples are scheduled while Sense is disabled.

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
- **Reset** restores centred, full-screen coverage and the default dimming level.
- **Wallpaper dimming** adjusts darkness from 0–90% with a live preview.
- **Save** commits the wallpaper and all adjustments; **Cancel** restores the previous wallpaper or solid background, even when uploading a new image.

Available browser storage determines how much image data can be saved.

## Backup and privacy

Use **Export backup** in Settings → Shortcuts to save a JSON file containing your shortcuts, folders, pages, uploaded images and preferences. Select **Restore backup** to import it. Restoring replaces your current configuration, so export a backup first if needed.

NTPure stores your configuration locally using browser storage. Your personal shortcut configuration is not uploaded to GitHub. Website favicons may be fetched from Kiwi Browser's logo service or Google's fallback favicon service, or directly from the shortcut website. Clearing site data can remove your configuration; keep a backup before changing browsers or clearing data. Sense statistics are separate from website backups. See the [privacy policy](PRIVACY.md) for details.

## What’s new in 3.0?

- Integrated, opt-in **NTPure-Sense** with private local browsing insights and optional movable Quick Access.
- Reorganised General, Shortcuts and Sense settings with clearer section dividers and responsive menus.
- Customisable settings cog and Sense Quick Access colours and sizes.
- Live wallpaper positioning, zoom and dimming in a single editor, with true Save and Cancel.
- Smarter folders, drag-and-drop organisation and miniature folder previews.
- Theme presets to save and switch appearances.
- Refined Smoke & Glass, Full Tiles and Floating icons, improved favicon retrieval and local caching.

Theme presets are stored locally and are not included in JSON backups; export your active appearance before clearing site data.

## Credits

- **DrumDestroyer** – Icon concept inspiration.
- **d3ward** – Kiwi icon retrieval inspiration.

*Minimalist by design. Personalised by you.*

<p align="center">
  <img src="images/jt26ai-logo.png" alt="JT26~ai" width="80">
</p>
