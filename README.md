<div align="center">
  <img src="assets/banner.png" alt="BloodWhite" width="100%" />

  <br/><br/>

  <img src="assets/logo.png" alt="BloodWhite Logo" width="108" />

  <h1>BloodWhite</h1>

  <p><strong>A lightweight PC cleaner, bulk file manager &amp; cross-OS software updater powered by a 2.3 MB native <a href="https://github.com/anomalyco/blood">Blood</a> engine.</strong></p>
  <p>Two-pane obsidian desktop UI. Single-prompt elevated cleanup. Bulk FreeDesktop Trash. Zero telemetry.</p>

  <p>
    <a href="https://github.com/Vassity/BloodWhite/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Vassity/BloodWhite/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI Status" /></a>
    <a href="https://github.com/anomalyco/blood"><img src="https://img.shields.io/badge/Engine-Blood%20v0.0.28-dc2626?style=for-the-badge" alt="Engine Blood v0.0.28" /></a>
    <img src="https://img.shields.io/badge/Version-v0.4.0-16191f?style=for-the-badge" alt="Version v0.4.0" />
    <img src="https://img.shields.io/badge/Tests-30%20Passing-10b981?style=for-the-badge" alt="30 Tests Passing" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-f8fafc?style=for-the-badge" alt="MIT License" /></a>
  </p>
</div>

---

## What's New in v0.4.0

- **Redesigned Obsidian Workbench UI**: Clean two-pane desktop shell (`Overview`, `Cleaner`, `Large Files`, `Tools`, `Memory`, `Updates`, `Activity`), `Ctrl+K` Command Palette, contextual sticky bottom action bar, collapsible live `Logs` drawer, and in-app confirmation modals.
- **Single-Prompt Elevated Cleanup (`pkexec`)**: System categories (`Old App Installers`, `Old System Logs`, `Crash Reports`, `Unused Helper Apps`, `Old Backup Snapshots`) are checkable and execute inside **one single OS `pkexec` prompt** using `paccache -rk2`, `journalctl --vacuum-time=7d`, non-recursive coredump cleanup, `pacman -Rns` orphan removal, and `snapper cleanup number`.
- **Bulk Multi-Select Large Files & Broken Shortcuts**: Search, folder/type/age filters, duplicate size hints, **Shift+Click range selection**, smart presets (`> 1 GB`, `> 30d`, `All matching`), and streamed FreeDesktop Trash (`gio trash` / `.trashinfo` fallback) with zero silent truncation.
- **Per-Item Cleaner Selection**: Expand any user-space category and uncheck individual files/folders to keep them safe (`--exclude-list`).
- **Hardened & Upgraded**: Migrated to **Blood `v0.0.28`**, unified version `0.4.0`, zero inline `onclick` handlers, offline-safe typography, CSRF/path-traversal guards, and **30 passing tests**.

---

## Real App Screenshots

These are sanitized captures of the previous **v0.3.1** interface using demo data — no personal paths or system info. *(New v0.4.0 screenshots coming soon.)*

### 1. Home (2-Step Clean & Update)
Clear two-step flows: click **`SCAN`** → switches to **`CLEAN`** with the exact MB/GB found; click **`CHECK`** → switches to **`UPDATE`** to install all pending apps in bulk. Flanked by dual precision dials, live progress ticker, and a live **Memory Available** summary tile.

<p align="center">
  <img src="assets/view-cockpit.png" alt="BloodWhite v0.3.1 Home View" width="100%" />
</p>

### 2. Junk Files, File Inspector & Quick Maintenance
Every checkbox actually drives the compiled Blood engine (`--categories <csv>`). Expand any category to inspect exact files, sizes, and safety tags. Includes **Docker leftovers**, **Broken app shortcuts**, **Large files** (500 MB+ default, reversible **Move to Trash**), and **6 one-click Quick Maintenance buttons** (`Font cache`, `App shortcuts`, `DNS cache`, `Trim SSD`, `Search index`, `Drop file cache`).

<p align="center">
  <img src="assets/view-cleaner.png" alt="BloodWhite v0.3.1 Junk Files & Maintenance View" width="100%" />
</p>

### 3. Memory Manager (RAM, Running Apps & Stuck Processes)
Live RAM & Swap usage bars parsed straight from `/proc/meminfo`, grouped running apps sorted by memory with polite **Close (`×`)** and **Force Close (`⚡`)** buttons, protected desktop/session services (refused inside Blood itself), and zombie process detection.

<p align="center">
  <img src="assets/view-memory.png" alt="BloodWhite v0.3.1 Memory Manager View" width="100%" />
</p>

### 4. Two-Step App Updater
BloodWhite never updates blindly. It checks **Flatpak**, **Pacman (`checkupdates`)**, **AUR (`yay`/`paru`)**, **Homebrew**, and **Winget** first, streams every outdated package with `current → target` versions, and only invokes `pkexec` elevation when you explicitly opt in.

<p align="center">
  <img src="assets/view-updater.png" alt="BloodWhite v0.3.1 Updater View" width="100%" />
</p>

### 5. Opt-In Mobile Companion (LAN + PIN Auth)
Mobile operating systems (iOS/Android) sandbox apps from deleting other apps' caches or running OS package managers. BloodWhite solves this honestly: toggle **PHONE** in the desktop top bar to spin up an opt-in LAN bridge protected by a **cryptographically random 4-digit session PIN** (`X-BloodWhite-Pin`, returning `401` on wrong/missing PIN).

<p align="center">
  <img src="assets/view-mobile.png" alt="BloodWhite v0.3.1 Mobile Companion" width="320" />
</p>

---

## Why BloodWhite?

BloodWhite is the complete evolution of [Vassity/EasyClean](https://github.com/Vassity/EasyClean), rewritten in **[Blood](https://github.com/anomalyco/blood)** (`v0.0.28`) to eliminate bloated runtimes, adware, blind deletions, and silent background behavior:

- **Live NDJSON Streaming (`--stream`)**: Nothing freezes. Every folder scanned, file removed/skipped, and app update discovered streams line-by-line into the UI over Server-Sent Events (SSE).
- **Disjoint Category Isolation**: Cleaning `User caches` (`~/.cache`) **explicitly skips** nested subdirectories owned by separate categories (`yay`, `paru`, `pip`, `uv`, `go-build`, `yarn`, `pnpm`, `bun`, `huggingface`, `ms-playwright`, `puppeteer`, `Cypress`, `electron`). Unchecking a category actually protects it.
- **Browser & Credential Guardrails**: Never deletes entries matching `google-chrome`, `chromium`, `firefox`, `brave`, `edge`, `safari`, `.ssh`, `.gnupg`, `.config`, `passwords`, `autofill`, `keychain`, `wallet`, `cookies`, or `login`.
- **Live `/tmp` Runtime Protection**: Automatically skips active desktop sockets and locks (`.X11-unix`, `.ICE-unix`, `.XIM-unix`, `.font-unix`, `systemd-private-*`, `dbus-*`, `wayland-*`, `pulse-*`, `hypr*`, `ssh-*`, `sddm-*`, `gdm-*`, `xauth_*`, `*.lock`, `*.sock`, `*.pid`).
- **Dry-Run Preview First**: Preview exact paths and reclaimable megabytes/gigabytes before deleting a single byte.
- **Zero Telemetry**: No analytics, no tracking, no background daemons unless you enable **PHONE**.

---

## Architecture

```mermaid
flowchart LR
    UI["Digital Cockpit UI\n(web/cockpit.html)"] <-->|"SSE + Selected IDs"| Bridge["Local Bridge\n(scripts/bloodwhite-app)"]
    Mobile["Mobile Companion\n(web/index.html)"] <-->|"LAN + Random 4-Digit PIN"| Bridge
    Bridge <-->|"NDJSON --stream"| Engine["Blood v0.0.28 Engine\n(2.3 MB Native Binary)"]
    Engine --> Cleaner["Disjoint Cleaner\n+ Runtime/Browser Guards"]
    Engine --> Updater["Two-Step Updater\n(check → pkexec apply)"]
```

| Layer | File | Responsibility |
|---|---|---|
| JSON Escaper | [src/json.blood](src/json.blood) | Safe string escaping & single-line NDJSON emission |
| Platform Detection | [src/platform.blood](src/platform.blood) | OS, distro package manager, and elevation helper (`pkexec`/`osascript`) |
| Safe Cleaner | [src/cleaner.blood](src/cleaner.blood) | 10 disjoint categories, 4-level size scanner, file inspector, runtime/browser guards |
| Two-Step Updater | [src/updater.blood](src/updater.blood) | Real parsers for `checkupdates`, `yay`/`paru`, `flatpak`, `brew`, and `winget` |
| Ignition Audio | [src/sound.blood](src/sound.blood) | Pure Blood WAV synthesis (`pkg/audio`) for optional ignition sound |
| Memory Manager | [src/memory.blood](src/memory.blood) | `/proc/meminfo` parser, `ps` app grouping, zombie detection, protected-service kill guard |
| Maintenance Tools | [src/maintenance.blood](src/maintenance.blood) | 6 one-click tools: Font cache, App shortcuts, DNS cache, Trim SSD, Search index, Drop file cache |
| Extra Disk Tools | [src/extras.blood](src/extras.blood) | Docker check, Broken `.desktop` shortcut finder, Large Files finder (500 MB+ default), reversible Move to Trash |
| Native UI Shell | [src/ui.blood](src/ui.blood) | `pkg/ui` desktop definition (requires `wgpu-native` v29 in `/usr/local`) |
| CLI Entrypoint | [main.blood](main.blood) | `--scan`, `--inspect`, `--clean`, `--check-updates`, `--update`, `--dry-run`, `--stream`, `--json` |
| Desktop Bridge | [scripts/bloodwhite-app](scripts/bloodwhite-app) | Loopback SSE streamer + opt-in PIN-authenticated LAN companion + Chromium `--app=` launcher |

---

## Cross-OS Matrix

| OS | Safe Cleanup Paths | Package Check & Update |
|---|---|---|
| **Linux** | `~/.cache` (disjoint), `/tmp` & `/var/tmp` (runtime-safe), dev caches, `yay`/`paru`, Trash, `LOCKED` `pacman`/journal/coredumps | `flatpak remote-ls --updates`, `checkupdates`, `yay -Qua` / `paru -Qua` → `flatpak update -y`, optional `pkexec pacman -Syu` |
| **macOS** | `~/Library/Caches`, `/tmp`, `/private/var/tmp`, Homebrew cache, Trash, `DiagnosticReports` | `brew outdated --verbose` → `brew update && brew upgrade` |
| **Windows** *(experimental in Blood `0.x`)* | `%TEMP%`, `INetCache`, WinGet temp, Recycle Bin, `LOCKED` `Windows\Temp` & `CrashDumps` | `winget upgrade --include-unknown` → `winget upgrade --all --accept-source-agreements --accept-package-agreements` |
| **Mobile (Phone)** | Remote preview & monitoring over LAN | Live pending-update list paired via 4-digit PIN |

---

## Installation (Linux)

### Requirements
- [Blood `v0.0.28`](https://github.com/anomalyco/blood) (`~/.blood/bin/blood`)
- Clang 19+, Python 3 (stdlib only — zero pip packages), and Chromium/Chrome/Brave (for the standalone `--app=` window)

### Build & Install into Your App Launcher

```sh
git clone https://github.com/Vassity/BloodWhite.git
cd BloodWhite

# Verify all 30 unit tests & typecheck
make test && make check

# Build the 2.3 MB native Blood engine
make build

# Install binary, launcher, UI assets, icon & .desktop entry
install -Dm755 dist/bloodwhite ~/.local/bin/bloodwhite-engine
install -Dm755 scripts/bloodwhite-app ~/.local/bin/bloodwhite-app
ln -sf ~/.local/bin/bloodwhite-app ~/.local/bin/bloodwhite
mkdir -p ~/.local/share/bloodwhite/web
cp web/cockpit.html web/index.html ~/.local/share/bloodwhite/web/
install -Dm644 assets/logo.png ~/.local/share/icons/hicolor/256x256/apps/bloodwhite.png
```

Create `~/.local/share/applications/bloodwhite.desktop`, run `update-desktop-database ~/.local/share/applications`, and launch **BloodWhite** directly from your Linux app search.

---

## CLI Reference

Every UI action maps directly to a scriptable CLI command on `~/.local/bin/bloodwhite-engine`:

```sh
# Inspect permissions & helper availability (pkexec, gio, paccache, snapper)
bloodwhite-engine --permissions

# Scan all 10 categories (human, JSON, or live NDJSON stream)
bloodwhite-engine --scan
bloodwhite-engine --scan --json
bloodwhite-engine --scan --stream

# Inspect every exact file/folder inside a category
bloodwhite-engine --inspect user_caches

# Dry-run clean ONLY selected categories (including system categories safely)
bloodwhite-engine --clean --categories user_caches,package_cache,system_logs --dry-run --stream

# Live clean selected categories (add --elevate to run checked system categories in ONE pkexec prompt)
bloodwhite-engine --clean --categories user_caches,build_caches,package_cache --elevate --stream

# Exclude specific items when cleaning (newline-delimited path list)
bloodwhite-engine --clean --categories developer_caches --exclude-list keep.txt --stream

# Bulk move many large files or broken shortcuts safely to FreeDesktop Trash
bloodwhite-engine --trash-list files.txt --stream

# Check pending app updates across Flatpak, Pacman, and AUR
bloodwhite-engine --check-updates
bloodwhite-engine --check-updates --stream

# Apply updates (add --elevate to use pkexec for system packages)
bloodwhite-engine --update --sources flatpak,pacman --elevate --stream
```

---

## Safety & FAQ

- **Does BloodWhite delete browser logins, cookies, or passwords?**
  No. `is_protected_name` skips any entry matching browser profiles, cookies, logins, autofill, `.ssh`, `.gnupg`, `.config`, keychains, or wallets.
- **If I uncheck Developer Caches or Downloaded Models, can User Caches still delete them?**
  No. `is_owned_by_other_category` isolates `~/.cache/{yay,paru,pip,uv,go-build,yarn,pnpm,bun,huggingface,ms-playwright,puppeteer,Cypress,electron}` from `User caches`.
- **Why does `LOCKED` require elevation?**
  System package caches (`/var/cache/pacman/pkg`), `systemd` journals, coredumps, orphan packages, and snapshots belong to `root`. BloodWhite never runs them silently.
- **Is Blood production-ready?**
  Blood `v0.0.28` is pre-alpha software (Windows `x86_64` is experimental). BloodWhite mitigates filesystem risk with `std.sys.MemFs` unit tests, dry-run preview mode, and strict category isolation.

---

## License

MIT License — Copyright (c) 2026 Vassity. See [LICENSE](LICENSE) and [CHANGELOG.md](CHANGELOG.md).
