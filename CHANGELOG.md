# Changelog

## v0.4.0 — 2026-12-30
Complete desktop workbench redesign, single-prompt elevated system cleanup, bulk multi-select Trash manager, and Blood `0.0.28` migration.

### UI & UX Redesign
- **Obsidian Two-Pane Desktop Shell (`web/cockpit.html`)**: Replaced the noisy carbon-weave top-bar layout and circular dials with a calm, high-contrast two-pane workbench (fixed left sidebar rail, compact top bar with active-only hairline progress bar, scrollable main pane, contextual sticky bottom action bar, and collapsible Terminal-style live `Logs` drawer).
- **7 Dedicated Views**: `Overview`, `Cleaner`, `Large Files`, `Tools`, `Memory`, `Updates`, and `Activity`.
- **Command Palette (`Ctrl+K`) & In-App Modals**: Replaced all native browser `confirm()` dialogs with accessible in-app confirmation modals, toast notifications, Permissions & System Helpers dialog, and a redesigned Phone Remote modal.
- **Zero External Font Pings**: Uses crisp local/system sans & monospace stacks with `tabular-nums`, inline SVG icons, and offline-safe rendering.
- **Security & Performance Fixes**: Removed all inline `onclick` string-interpolated handlers in favor of `esc()` + delegated `data-*` listeners; eliminated layout-thrashing `pointermove` `getBoundingClientRect()` calls; reused a single `AudioContext`; added CSRF `Sec-Fetch-Site` check, body size cap, and slug validation in `scripts/bloodwhite-app`.

### Elevated Cleanup & Per-Item Selection
- **Checkable Password-Protected Categories**: System categories (`Old App Installers`, `Old System Logs`, `Crash Reports`, `Unused Helper Apps`, `Old Backup Snapshots`) are now checkable whenever `pkexec` is available.
- **Single Batched `pkexec` Prompt**: All checked privileged categories run inside **one single OS `pkexec` invocation** using hardcoded safe snippets (`paccache -rk2` / `-ruk0`, `journalctl --vacuum-time=7d --vacuum-size=100M`, non-recursive coredump cleanup, `pacman -Rns` for orphans with Omarchy guard awareness, and `snapper cleanup number`).
- **Accurate Read-Only System Scanning**: Uses `paccache -dk2`, `journalctl --disk-usage`, `pacman -Qdtq` + `pacman -Qi`, and honest `needs_permission` / `not_installed` status reporting for snapshots.
- **Per-Item Selection in Cleaner**: Expanded user-space categories expose individual item checkboxes (`--exclude-list`) so users can keep specific files/folders without unchecking the whole category.
- **Cleaner Precision Fixes**: Token-boundary matching for `edge` and `login` avoids false positives on `knowledge`, `ledger`, `bridge`, and `elogind`; skips browser keyword filtering on `/var/cache/pacman/pkg` package archives; empties FreeDesktop Trash `info/` and `expunged/` alongside `files/`; raised deep directory sizing depth from 3 to 5.

### Bulk Large Files & FreeDesktop Trash
- **Dedicated `Large Files` Manager**: Full search, folder dropdown, file type chips (`Video`, `Archive`, `Disk Image`, `AI Model`, `Audio`, `Installer`, `Other`), size threshold (`100 MB+` to `5 GB+`), age filter (`>7d` / `>30d` / `>90d` / `>180d`), sort order, exact-size duplicate candidate hints, **Shift+Click range selection**, `Select all shown`, `Select all matching`, `Select > 1 GB`, `Select > 30d`, `Invert`, `Reveal in folder`, and **no silent 25-file truncation**.
- **Streamed Batch Trash (`--trash-list`)**: Moves dozens or hundreds of selected large files or broken shortcuts in one streamed request via `gio trash` (with collision-safe rename + `.trashinfo` fallback), enforcing strict `home/` boundary and rejecting `..` traversal segments.
- **Faster Sorting**: Upgraded both `src/extras.blood` and `src/memory.blood` from $O(N^2)$ selection sort to Shell sort.

### Toolchain & Tests
- Upgraded `package.blood` and GitHub Actions CI from Blood `0.0.22` to **`0.0.28`**, dropped unused `http` and `walk` dependencies, added `motion`, unified version string (`bloodwhite.platform.APP_VERSION = "0.4.0"`), and expanded to **30 passing unit tests** (`make test && make check && make build`).

## v0.3.1 — 2026-12-25
- Enlarged tachometer dials (`256px` outer / `168px` button) and shortened inner button labels (`SCAN`, `CLEAN`, `CHECK`, `UPDATE`, `AGAIN`) so text never overflows.
- Upgraded typography to `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`.
- Privacy cleanup: replaced all live screenshots with 100% sanitized demo captures, removed legacy `777Business` references, and scrubbed git history.
- Pinned Blood toolchain `0.0.22` in `package.blood` and fixed GitHub Actions CI.

## v0.3.0 — 2026-12-25

Added a full **Memory Manager**, **3 new disk tools**, and **6 one-click Quick Maintenance buttons**.

- **Memory Manager (`src/memory.blood` + `Memory` tab)**: Live RAM & Swap bars (`used · cache · total`, `available now`), running apps grouped by name & sorted by RAM, polite **Close (`×`)** & **Force Close (`⚡`)** buttons, protected system/session process guard enforced inside Blood, optional 4s auto-refresh, and **Stuck Processes (zombie)** detector.
- **3 New Disk Tools (`src/extras.blood`)**:
  - **Docker Leftovers** (cleanly shows `Not installed` when absent).
  - **Broken App Shortcuts** (scans `.desktop` entries with missing `Exec=` targets, reversible Move to Trash).
  - **Large Files Finder** (default **500 MB+**, switchable `250 MB / 500 MB / 1 GB / 5 GB`, review-only with one-by-one reversible Move to Trash including cross-device `/tmp` fallback).
- **6 Quick Maintenance Buttons (`src/maintenance.blood`)**: **Font cache**, **App shortcuts**, **DNS cache**, **Trim SSD**, **Search index**, and **Drop file cache**.
- **Protected Blood Compiler Cache**: Added `blood` (`~/.cache/blood`) to the protected reserve list inside `is_owned_by_other_category` so cleaning User Caches never wipes Blood's own provenance cache.
- **Tests**: Expanded to **24 passing unit tests** (`make test`).

## v0.2.1 — 2026-12-25

Fixed the core 2-step Clean & Update workflows, real bulk updating, exit-code reporting, and simplified language for everyday users.

- **Real Cleaning by Default**: `Preview only (don't delete)` is now OFF by default so clicking **Clean Now** actually cleans instead of staying stuck in dry-run preview.
- **Clear 2-Step CCleaner-Style Flows**:
  - **Clean PC**: Starts ready on **`SCAN PC`** → monitors progress live → transitions to **`CLEAN NOW`** with total junk size → finishes with green **`All clean!`** state.
  - **Update Apps**: Starts ready on **`CHECK APPS`** → finds & lists pending apps → transitions to **`UPDATE ALL`** → updates all sources in bulk automatically.
- **Real Bulk Updating Fixed**: `src/updater.blood` now runs `flatpak update -y`, `pkexec pacman -Syu --noconfirm`, and `yay --sudo pkexec -Sua --noconfirm` (or `paru`) instead of silently falling back to read-only `checkupdates` / `yay -Qua`.
- **Accurate Exit Status & Busy File Reporting**: `run_update_plan` now inspects real `std.sys.Exit` codes (catching password cancellation `126`/`127`), and `clean_directory_safe` reports `in_use` skipped items instead of silently ignoring errors.
- **Plain, Non-Technical Wording**: Simplified labels across tabs (`Home`, `Junk Files`, `App Updates`, `History`), categories (`Temp & App Junk`, `Coding Tool Caches`, `Old App Setup Files`, `Recycle Bin / Trash`), and badges (`Admin Password`, `No Password`, `Kept safe`, `In use`, `Review first`).

## v0.2.0 — 2026-12-25

Full rework addressing real-world usability, safety isolation, streaming responsiveness, UI craftsmanship, and repository quality.

### Engine (`Blood v0.0.22`)
- Added `src/json.blood` with full JSON string escaping (`\`, `"`, `\n`, `\r`, `\t`, control chars) and line-by-line NDJSON emission (`--stream`).
- Fixed category overlap bug: `UserCaches` (`~/.cache`) now explicitly skips nested folders owned by Developer Caches, Build Caches, and Models & Browsers.
- Added `/tmp` and `/var/tmp` live runtime protection (`.X11-unix`, `.ICE-unix`, `systemd-private-*`, `dbus-*`, `wayland-*`, `pulse-*`, `hypr*`, `*.lock`, `*.sock`, `*.pid`).
- Added `--categories <csv>` selection honoring UI checkboxes, `--inspect <slug>` per-file listing, and depth-4 directory sizing.
- Upgraded `src/updater.blood` to a two-step workflow with real parsers for `checkupdates`, `yay`/`paru`, `flatpak remote-ls --updates`, `brew outdated --verbose`, and `winget upgrade`, plus optional `pkexec` elevation.
- Expanded `std.sys.MemFs` unit tests from 11 to **17 passing tests**.

### Desktop Bridge & Mobile Companion
- Replaced blocking `subprocess.run` calls with real-time **Server-Sent Events (SSE)** streaming.
- Fixed Mobile Companion to bind opt-in to `0.0.0.0:<port>` with a cryptographically random 4-digit session PIN enforced via `X-BloodWhite-Pin` (`401` on invalid PIN).

### UI & GitHub Repo
- Full Ferrari SF90-inspired digital cockpit rework (`web/cockpit.html`): carbon-weave chassis, brushed titanium cards, mouse-tracking specular highlights, dual live SVG tachometer dials, tactile Engine Start buttons, segmented 4-view navigation (`Cockpit`, `Cleaner`, `Updater`, `Activity`), expandable File Inspector, Dry-Run Preview, and real app-update version table.
- Replaced flat SVG mockups with real headless Chromium captures of all 4 views + Mobile Companion.
- Rewrote `README.md` with real architecture, safety guarantees, CLI reference, and FAQ.

## v0.1.0 — 2026-12-24
- Initial port of `Vassity/EasyClean` from Python/PySide6 into Blood `v0.0.22`.
