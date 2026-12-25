# Changelog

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
