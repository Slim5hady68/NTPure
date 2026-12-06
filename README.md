# <img src="images/ntpure-logo.png" alt="" width="36" height="36"> NTPure 3.1

**Rediscover, Resume, Personalise.**

A lightweight, mobile-first New Tab Page that makes everyday browsing simpler. Personalise your shortcuts, organise favourite websites and create a clean space that feels like your own.

With the optional **NTPure-Recall**, returning to a page is just as easy as opening a favourite website. Pick up an unfinished article, revisit a product you were comparing or find a page you closed earlier — without searching through a long browser history. Optional **NTPure-Sense** gives you a straightforward view of the websites you visit and the time you spend on them.

No built-in search bar, unnecessary widgets or mandatory browsing tracking. Just the features you choose to use.

**[Open NTPure](https://slim5hady68.github.io/NTPure/)**

## <img src="images/ntpure-recall-logo.png" alt="" width="28" height="28"> NTPure-Recall

**Pick up where you left off**

Recall is an optional feature of the NTPure extension designed to make returning to recently visited pages quicker and more organised.

- **Rediscover pages:** Automatically remember up to 100 recently visited non-home pages for seven days, with the most recently visited sites shown first. There is no need to bookmark every page you may want to revisit.
- **Keep related pages together:** Multiple pages from the same website are grouped into expandable cards. Ideal for comparing products, following discussions or researching a topic across several pages.
- **Find the right page:** Compact page titles and available product colour or size labels help distinguish similar pages. Common tracking-only URL variations are consolidated while meaningful page variants are retained.
- **Resume without unnecessary tabs:** Return to an existing matching tab when available, or reopen the saved page if it has been closed.
- **Remember reading position:** An additional opt-in setting remembers scroll positions and attempts to restore them when you return. A dedicated icon identifies pages with a saved position. Supported product pages can also supply selected colour and size labels.
- **Quick and uncluttered:** The four most recently visited websites appear first. Select **Show all** to browse the remaining saved sites.

Whether you are reading an article, comparing products or switching between tasks, Recall helps you find your way back without manually maintaining a reading list.

Reading-position memory requires optional website access. Restoration and product details depend on browser and website support; dynamic pages may not return to exactly the same position, and product selections can only be restored when represented in the saved URL. Recall still works without this additional permission.

## <img src="images/ntpure-sense-logo.png" alt="" width="28" height="28"> NTPure-Sense

**Understand your browsing time**

Sense is an independently optional feature that shows the websites you have visited and your estimated active browsing time on each.

- View total browsing time and individual site durations.
- Choose Today, Yesterday, Week or Month.
- Compare time spent using simple visual bars, with the most-used sites listed first.

No complex productivity scores or unnecessary statistics. Sense gives you a simple way to see where your browsing time goes.

## One access point. Your choice of features.

Install the NTPure extension and open **NTPure Settings → General → Optional features** to enable Recall, Sense or both. Reading-position memory can be enabled separately when Recall is active.

The discreet N icon opens a compact menu containing NTPure Settings and only the optional features you have enabled. Recall and Sense each have their own dedicated panel. If both features are disabled, the N opens General settings directly.

Both features are off by default on a fresh installation. They operate locally, exclude incognito browsing and can be enabled or disabled independently. Turning off Recall clears its saved pages and reading positions; turning off Sense deletes its browsing statistics. You can also reset Sense statistics without affecting Recall.

## Screenshots

<p align="center">
  <a href="images/readme-recall.webp"><img src="images/readme-recall.webp" alt="Recall overview with recently visited websites" width="48%"></a>
  <a href="images/readme-recall-group.webp"><img src="images/readme-recall-group.webp" alt="Recall expanded website group with individual saved pages" width="48%"></a>
</p>
<p align="center"><sub>Recall overview · Expanded website group</sub></p>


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
  <a href="images/readme-sense.webp"><img src="images/readme-sense.webp" alt="NTPure-Sense browsing time statistics by website" width="48%"></a>
</p>
<p align="center"><sub>Shortcut editor · Sense browsing statistics</sub></p>

## Features

- **Flexible layout:** 4–6 columns, 1–3 rows, up to five swipeable shortcut pages, adjustable spacing and vertical position.
- **Shortcut folders:** Organise related websites into folders containing up to 24 shortcuts each.
- **Personalised icons:** Three icon styles, website favicons or uploaded images, adjustable icon size (30–90 px, subject to grid width) and optional labels.
- **Drag and drop:** Rearrange shortcuts and folders within the grid.
- **Clock and date:** Optional display with adjustable clock size and colour.
- **Custom backgrounds:** Choose a solid colour or upload a wallpaper with adjustable darkness, zoom and positioning.
- **Minimal settings:** A discreet, size- and colour-customisable N icon opens settings or the single Quick Access menu when the extension is installed. The standalone website retains its settings control.
- **Optional Recall and Sense:** Recently visited pages, reading-position memory and browsing-time statistics, available through the extension.
- **Backup and restore:** Save shortcuts, folders, pages, images and preferences to a JSON file.
- **Local storage and caching:** Your configuration stays in your browser, with persistent favicon caching where browser storage permits and versioned application resources.

## Getting started

Open [NTPure](https://slim5hady68.github.io/NTPure/) in your browser.

### Using your browser's custom URL setting

If your browser supports a custom new tab URL, set it to:

`https://slim5hady68.github.io/NTPure/`

Save and open a new tab. A custom homepage setting alone does not replace the new tab page.

### NTPure extension

If your browser does not support a custom new tab URL, if NTPure does not work correctly using that setting, or if you want to use Recall or Sense, install the dedicated NTPure 3.1 extension.


1. [Download NTPure 3.1 (CRX)](https://raw.githubusercontent.com/Slim5hady68/NTPure/main/extension/NTPure-3.1.crx).
2. Install it using your browser's extension installation feature (direct CRX installation must be supported).
3. Open a new tab. NTPure loads automatically, with no URL or additional configuration required.

The extension is distributed through GitHub and is designed for compatible browsers such as BareBrowser on Android. Standard Chrome may restrict direct CRX installation. Disable any other new tab override before installing. If you previously installed a separate Sense extension, disable it to avoid duplicate recording and controls. Most website updates do not require an extension update.

**Upgrading from a 3.2.x test build:** Back up your shortcuts, uninstall the test extension, then install the official 3.1 CRX. Uninstalling may clear locally stored Recall and Sense data.

[Extension source ZIP](https://raw.githubusercontent.com/Slim5hady68/NTPure/main/extension/NTPure-3.1-source.zip).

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

NTPure stores your configuration locally using browser storage. Your personal shortcut configuration is not uploaded to GitHub. Website favicons may be fetched from Kiwi Browser's logo service or Google's fallback favicon service, or directly from the shortcut website. Clearing site data can remove your configuration; keep a backup before changing browsers or clearing data. Theme presets are stored locally and are not included in JSON backups; export your active appearance before clearing site data. Recall pages, reading positions and Sense statistics are separate from website backups. The extension stores these locally and does not upload them. Recall may retain private information contained in page titles or URLs; common sensitive destinations are excluded, but not every sensitive page can be identified. Disable Recall to clear its saved data. See the [privacy policy](PRIVACY.md) for details.

## What’s new in 3.1?

- **Introducing NTPure-Recall:** Recent-page memory, grouped websites, compact page descriptions and optional reading-position restoration.
- **One N access point:** A single, conditional menu for Settings, Recall and Sense.
- **Simplified Sense:** Focused on websites visited and time spent, with clear date filters.
- **Cleaner settings:** General and Shortcuts, with optional feature controls grouped under General when the extension is installed.
- **Privacy controls:** Disabling either optional feature clears its own stored data.
- **Distinct visual identities:** Clear, recognisable icons for Settings, Recall and Sense.

## Credits

- **d3ward** – Kiwi icon retrieval inspiration.
- **DrumDestroyer** – Icon concept inspiration.

*Minimalist by design. Personalised by you.*

<p align="center">
  <img src="images/jt26ai-logo.png" alt="JT26~ai" width="80">
</p>
