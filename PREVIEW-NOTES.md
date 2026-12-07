# NTPure 3.2 Performance Preview 16

Focused service-worker allocation and unnecessary-work audit. No changes to UI, permissions, retention, or hosted website. Preview 15 on the Pixel 7 Pro was observed at 36–53 MB with 0% sampled CPU, sometimes with the worker absent from Task Manager. This does not establish a leak or a fixed memory footprint.

Code review found no worker timers, heartbeat, persistent ports or indefinite background loops. History remains capped at 200 pages and injection bookkeeping at 200 entries. Chrome normally stops idle extension service workers; BareBrowser's device readings can vary.

Preview 16:
- Embedded settings/Recall views already read saved history, so omit their redundant worker refresh (the active NTPure home page is excluded from Recall). The toolbar popup still refreshes.
- Stale non-final background scroll reports are rejected before loading the history, preserving final hidden-page saves.
- Canonical ordered history is validated in one pass without entry-pair arrays or sorting. Unordered/legacy data takes the existing stable sort and metadata merge path without revalidating URLs. Tracking parameter removals allocate a list only when needed.
- Reuses the requested page identity when matching open tabs.

Local tests: ordered 200-page pruning avoided 200 Object.entries pairs and a second 200-pair sorting list; alphabetized storage produced 13 Object.entries pairs instead of 200. URL constructions remained 200. Twenty stale background reports made zero history reads, versus twenty previously. Synthetic timings vary; no Android RAM reduction is claimed. Original signing ID preserved. Install over Preview 15, with the same settings, and compare at similar tab counts after normal usage. The final build should be based on whichever preview proves stable.

Website files are unchanged and not intended for final release publication.

Signed CRX: 41,413 bytes. Manifest 3.2.0.17.
