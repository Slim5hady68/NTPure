> **Test build only:** Install the signed CRX from this archive. The launcher still uses the live 3.1 website; the bundled website files are unchanged and must not be uploaded as a release. See [PREVIEW-NOTES.md](PREVIEW-NOTES.md).

# <img src="images/ntpure-logo.png" alt="" width="36" height="36"> NTPure 3.2 Performance Preview 16

**Rediscover, Resume, Personalise.**

A lightweight, mobile-first New Tab Page that makes everyday browsing simpler. Personalise your shortcuts, organise favourite websites and create a clean space that feels like your own.

With the optional **NTPure-Recall**, returning to a page is just as easy as opening a favourite website. Pick up an unfinished article, revisit a product you were comparing or find a page you closed earlier — without searching through a long browser history.

No built-in search bar, unnecessary widgets or mandatory browsing tracking. Just the features you choose to use.

**[Open NTPure](https://slim5hady68.github.io/NTPure/)**

## <img src="images/ntpure-recall-logo.png" alt="" width="28" height="28"> NTPure-Recall

**Pick up where you left off**

Recall is an optional feature of the NTPure extension designed to make returning to recently visited pages quicker and more organised.

- **Rediscover pages:** Automatically remember up to 200 recently visited non-home pages for 14 days, with the most recently visited sites shown first. There is no need to bookmark every page you may want to revisit.
- **Keep related pages together:** Multiple pages from the same website are grouped into expandable cards. Ideal for comparing products, following discussions or researching a topic across several pages.
- **Find the right page:** Compact page titles and available product colour or size labels help distinguish similar pages. Common tracking-only URL variations are consolidated while meaningful page variants are retained.
- **Resume without unnecessary tabs:** Return to an existing matching tab when available, or reopen the saved page if it has been closed.
- **Remember reading position:** An additional opt-in setting remembers scroll positions and attempts to restore them when you return. A dedicated icon identifies pages with a saved position. Supported product pages can also supply selected colour and size labels.
- **Quick and uncluttered:** All remembered website groups appear automatically, most recent first, in a scrollable two-column layout.

Whether you are reading an article, comparing products or switching between tasks, Recall helps you find your way back without manually maintaining a reading list.

Reading-position memory requires optional website access. Restoration and product details depend on browser and website support; dynamic pages may not return to exactly the same position, and product selections can only be restored when represented in the saved URL. Recall still works without this additional permission.


## One access point. Your choice of features.

Install the NTPure extension and open **NTPure Settings → General → Optional features** to enable Recall. Reading-position memory can be enabled separately when Recall is active.

The discreet N icon opens a compact menu containing NTPure Settings and only the optional features you have enabled. Recall has its own dedicated panel. If Recall is disabled, the N opens General settings directly.

Recall is off by default on a fresh installation. It operates locally and excludes incognito browsing. Turning off Recall clears saved pages and reading positions.

## Screenshots

<p align="center">
  <a href="images/readme-recall-group.webp"><img src="images/readme-recall-group.webp" alt="Recall with expanded website group and saved reading positions" width="48%"></a>
  <a href="images/readme-general-settings.webp"><img src="images/readme-general-settings.webp" alt="General settings with optional Recall features" width="48%"></a>
</p>
<p align="center"><sub>NTPure-Recall · General settings (on-device Preview 10 screenshots)</sub></p>

<p align="center">
  <a href="images/readme-shortcuts-settings.webp"><img src="images/readme-shortcuts-settings.webp" alt="Shortcut grid layout settings" width="48%"></a>
  <a href="images/readme-shortcut-editor.webp"><img src="images/readme-shortcut-editor.webp" alt="Themed shortcut editor" width="48%"></a>
</p>
<p align="center"><sub>Shortcut settings · Shortcut editor</sub></p>

<p align="center">
  <a href="images/readme-icon-styles.webp"><img src="images/readme-icon-styles.webp" alt="Three icon styles" width="48%"></a>
  <a href="images/readme-wallpaper-adjustment.webp"><img src="images/readme-wallpaper-adjustment.webp" alt="Live wallpaper adjustment" width="48%"></a>
</p>
<p align="center"><sub>Three icon styles · Live wallpaper adjustment</sub></p>

## Lightweight by design

**A compact, event-driven extension** with no periodic background heartbeat. Recall limits local history to 200 pages for 14 days. RAM and battery usage vary by browser and device; the memory footprint of this preview is being evaluated on-device.

**Just 41.4 KB** compressed — approximately 34% smaller than the first performance preview (62.3 KB). Lightweight code, optional features and no background polling for usage statistics.

## Features

- **Flexible layout:** 4–6 columns, 1–3 rows, up to five swipeable shortcut pages, adjustable spacing and vertical position.
- **Shortcut folders:** Organise related websites into folders containing up to 24 shortcuts each.
- **Personalised icons:** Three icon styles, website favicons or uploaded images, adjustable icon size (30–90 px, subject to grid width) and optional labels.
- **Drag and drop:** Rearrange shortcuts and folders within the grid.
- **Clock and date:** Optional display with adjustable clock size and colour.
- **Custom backgrounds:** Choose a solid colour or upload a wallpaper with adjustable darkness, zoom and positioning.
- **Minimal settings:** A discreet, size- and colour-customisable N icon opens settings or the single Quick Access menu when the extension is installed. The standalone website retains its settings control.
- **Optional Recall:** Recently visited pages and reading-position memory, available through the extension.
- **Backup and restore:** Save shortcuts, folders, pages, images and preferences to a JSON file.
- **Local storage and caching:** Your configuration stays in your browser, with persistent favicon caching where browser storage permits and versioned application resources.

## Getting started

Open [NTPure](https://slim5hady68.github.io/NTPure/) in your browser.

### Using your browser's custom URL setting

If your browser supports a custom new tab URL, set it to:

`https://slim5hady68.github.io/NTPure/`

Save and open a new tab. A custom homepage setting alone does not replace the new tab page.

### NTPure extension

If your browser does not support a custom new tab URL, if NTPure does not work correctly using that setting, or if you want to use Recall, install the dedicated NTPure extension.


1. [Download Preview 16 (CRX)](extension/NTPure-3.2-Preview16.crx).
2. Install it using your browser's extension installation feature (direct CRX installation must be supported).
3. Open a new tab. NTPure loads automatically, with no URL or additional configuration required.

The extension is distributed through GitHub and is designed for compatible browsers such as BareBrowser on Android. Standard Chrome may restrict direct CRX installation. Disable any other new tab override before installing. Most website updates do not require an extension update.

**Preview testing:** Install over earlier 3.2 previews without uninstalling. Downgrading may require uninstalling, which can erase Recall data.

[Extension source ZIP](extension/NTPure-3.2-Preview16-source.zip).

## Shortcuts and folders

- **Add:** Tap an empty **+** slot, choose Shortcut, enter a name and URL, then save.
- **Edit or remove:** Open Settings → **Edit shortcuts**, then tap a shortcut. Tap **Done** when finished.
- **Rearrange:** Press and hold a shortcut or folder, drag it to another position and release.
- **Create a folder:** Tap an empty slot, choose Folder and enter a name. Open the folder and use its management controls to add or move shortcuts into it. Empty a folder before deleting it. Alternatively, long-press and drag a shortcut onto a folder or another shortcut, wait for the highlight, then release. Drag within an open folder to reorder, or outside it onto an empty visible grid slot to move out.
- **Switch pages:** Swipe horizontally or tap the page indicator dots. The dots are hidden when fewer than two pages contain shortcuts or folders; empty pages remain accessible by swiping.

## Personalise your layout

Tap the N icon (or the cog on the standalone website) and choose NTPure Settings if the Quick Access menu appears. Choose an icon style:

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

NTPure stores your configuration locally using browser storage. Your personal shortcut configuration is not uploaded to GitHub. Website favicons may be fetched from Kiwi Browser's logo service or Google's fallback favicon service, or directly from the shortcut website. Clearing site data can remove your configuration; keep a backup before changing browsers or clearing data. Theme presets are stored locally and are not included in JSON backups; export your active appearance before clearing site data. Recall pages and reading positions are separate from website backups. The extension stores these locally and does not upload them. Recall may retain private information contained in page titles or URLs; common sensitive destinations are excluded, but not every sensitive page can be identified. Disable Recall to clear its saved data. See the [privacy policy](PRIVACY.md) for details.

## What’s new in Performance Preview 16?

- Avoided an unnecessary history refresh when opening the embedded Recall menu, rejected stale background scroll reports before reading saved history, and removed per-entry sorting allocations for already ordered history. No change to the menu appearance or Recall retention.

- Reduced temporary history allocations using a single-pass sorted update and entry-level comparison instead of full-history JSON strings. Memory footprint is still under investigation on Android.

- Reduced repeated history validation on foreground navigation, skipped unnecessary background-tab collection and avoided duplicate successful scroll-loading checks.
- Expanded Recall groups reuse compact labels and count duplicate titles in one pass; visible layout remains identical.
- In a synthetic full-history test, a two-page collection needed 203 URL constructions instead of 1,007. These are local test results, not Android performance measurements.

- Swipe from the Recall title on the left or the top handle, with gentler dismissal animation and refresh suppression while Recall is open.

- Settings and Shortcuts tab headers use a touch-aware swipe-to-dismiss gesture, with pull-to-refresh suppression while the panel is open.

- Swipe down from the Settings header to dismiss; swipe down on the Recall handle to dismiss or slowly drag to resize. Close buttons remain.
- Unpaired Recall cards fill their row, preserving every saved group and its most-recent-first order.

- Version labels removed from Recall and the extension popup header; version remains in Settings. Recall header spacing reduced by 2 CSS pixels, retaining the original 44px button targets.

- The shortcut editor now matches the blue settings theme, including the icon dropdown and Save, Cancel and Refresh buttons. Remove retains its red danger colour.

- Shortcut Grid Layout now uses a continuous blue-bordered card, with consistent background and a subtle divider.

- Smoked Glass controls are grouped within the selected style card, with compact spacing and no separate divider.

- Recall retains up to 200 pages for 14 days, removing the oldest pages as either limit is reached.

- Recall displays all remembered website groups by default, with scrolling as needed. Removed Show all / Show less and the duplicate Recall heading.

- Smoked Glass intensity and edge shine colour now live inside the Icon style disclosure.
- Matching blue-bordered groups for background, clock, controls, icon size and labels, backup, and Recall settings.
- Settings UI is adapted by the extension on the existing hosted 3.1 page; the live site is unchanged.

- Themed Quick Access disclosure matching the existing settings controls.
- Wider Recall cards, smaller initial panel height and automatic resizing.
- Settings footer identifies both the hosted website and extension version.
- Icon pack importer omitted; individual custom images remain supported.

- Event-driven background processing without a periodic heartbeat.
- Optional direct Recall access: General → Optional features → Quick Access. The menu remains the default. A cog in the Recall header opens full NTPure Settings in direct mode. When Recall is disabled, N opens Settings.
- Removed the alarms permission and unused extension artwork.
- Reduced repeated URL parsing during Recall pruning and grouping.
- Avoided unnecessary settings reads, dashboard redraws and inactive-window tab queries.
- Retained Preview 1 improvements, the original extension ID and existing Recall storage keys.

## Credits

- **d3ward** – Kiwi icon retrieval inspiration.
- **DrumDestroyer** – Icon concept inspiration.

*Minimalist by design. Personalised by you.*

<p align="center">
  <img src="images/jt26ai-logo.png" alt="JT26~ai" width="80">
</p>
