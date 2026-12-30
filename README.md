<div align="center">
  <img src="assets/banner.png" alt="BloodWhite v0.4.0 Banner" width="100%" />

  <br/><br/>

  <p><strong>A fast, honest PC cleaner, bulk Trash manager &amp; cross-OS software updater powered by a 2.3 MB native <a href="https://github.com/anomalyco/blood">Blood</a> engine.</strong></p>
  <p>Monochrome obsidian desktop UI · Single-prompt <code>pkexec</code> elevation · FreeDesktop Trash · Zero telemetry</p>

  <p>
    <a href="https://github.com/Vassity/BloodWhite/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Vassity/BloodWhite/ci.yml?branch=main&style=flat-square&label=CI" alt="CI Status" /></a>
    <a href="https://github.com/Vassity/BloodWhite/releases/latest"><img src="https://img.shields.io/github/v/release/Vassity/BloodWhite?style=flat-square&color=dc2626&label=Release" alt="Latest Release" /></a>
    <a href="https://github.com/anomalyco/blood"><img src="https://img.shields.io/badge/Engine-Blood%20v0.0.28-18181b?style=flat-square" alt="Engine Blood v0.0.28" /></a>
    <img src="https://img.shields.io/badge/Tests-30%20Passing-15803d?style=flat-square" alt="30 Tests Passing" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-3f3f46?style=flat-square" alt="MIT License" /></a>
  </p>

  <p>
    <a href="#interface-tour">Screenshots</a> ·
    <a href="#quick-install-linux">Install</a> ·
    <a href="#cli-reference">CLI</a> ·
    <a href="#safety--security">Safety</a> ·
    <a href="CHANGELOG.md">Changelog</a> ·
    <a href="CONTRIBUTING.md">Contributing</a>
  </p>
</div>

---

## Interface Tour (v0.4.0)

Every screenshot below is rendered directly from the real **BloodWhite v0.4.0** UI using 100% sanitized demo data via [`scripts/capture-demo-assets.cjs`](scripts/capture-demo-assets.cjs) — zero personal paths, filenames, or system info.

### Overview
Calm two-pane obsidian shell with a fixed navigation rail, live KPI summary cards (`Reclaimable Junk`, `Memory Available`, `Large Files`, `App Updates`), two-step cleanup and update workflow cards, largest-file preview, and recent activity feed.

<p align="center">
  <img src="assets/view-overview.png" alt="BloodWhite v0.4.0 Overview" width="100%" />
</p>

### Cleaner — Single-Prompt Admin & Per-Item Selection
Safe user-space caches and privileged system cleanup sit clearly separated. System categories (`Old App Installers`, `Old System Logs`, `Crash Reports`, `Unused Helper Apps`, `Old Backup Snapshots`) are **checkable** and execute inside **one single OS `pkexec` prompt**. Expand any user category to uncheck individual files or folders before cleaning.

<p align="center">
  <img src="assets/view-cleaner.png" alt="BloodWhite v0.4.0 Cleaner" width="100%" />
</p>

### Large Files — Bulk Multi-Select Trash Manager
Built so you never have to manually delete 1,000 files one by one. Filter by search text, folder, file type (`Video`, `Archive`, `Disk Image`, `AI Model`, `Audio`, `Installer`), size threshold (`100 MB+` to `5 GB+`), age (`>7d` / `>30d` / `>90d` / `>180d`), or exact-size duplicate hints. Use **Shift+Click range selection**, quick presets (`Select all matching`, `Select > 1 GB`, `Select > 30d`, `Invert`), and move everything to **FreeDesktop Trash** (with restore metadata) in one streamed batch.

<p align="center">
  <img src="assets/view-large-files.png" alt="BloodWhite v0.4.0 Large Files Manager" width="100%" />
</p>

### Tools & Memory Manager
| Tools (Broken Shortcuts, Maintenance & Docker) | Memory Manager (RAM, Swap & Running Apps) |
|---|---|
| <img src="assets/view-tools.png" alt="BloodWhite v0.4.0 Tools" width="100%" /> | <img src="assets/view-memory.png" alt="BloodWhite v0.4.0 Memory Manager" width="100%" /> |

### Updates & Command Palette (`Ctrl+K`)
| Bulk App Updater (Flatpak, Pacman & AUR) | Command Palette (`Ctrl+K`) |
|---|---|
| <img src="assets/view-updater.png" alt="BloodWhite v0.4.0 App Updater" width="100%" /> | <img src="assets/view-palette.png" alt="BloodWhite v0.4.0 Command Palette" width="100%" /> |

### Mobile Remote (Opt-In LAN + 4-Digit PIN)
Toggle **Phone** in the sidebar to start an opt-in local Wi-Fi companion protected by a cryptographically random 4-digit session PIN (`X-BloodWhite-Pin`, `401` on wrong/missing PIN). Destructive endpoints stay disabled over LAN for safety.

<p align="center">
  <img src="assets/view-mobile.png" alt="BloodWhite v0.4.0 Mobile Remote" width="320" />
</p>

---

## Highlights

| Capability | Typical Cleaner | BloodWhite v0.4.0 |
|---|---|---|
| Privileged system cleanup | Disabled or prompts repeatedly | **Checkable**, batched into **1× `pkexec`** prompt |
| Large files cleanup | Single-file delete or caps at 25 | **Full filter/sort + Shift+Click bulk Trash** |
| Deletion safety | Permanent `rm -rf` | **FreeDesktop `gio trash` + `.trashinfo` metadata** |
| Category isolation | Overlapping `~/.cache` wipes | **Disjoint rules** protect unchecked categories |
| Browser & key guardrails | Risk of clearing logins/cookies | **Hard-blocked** in engine (`is_protected_name`) |
| Per-item control | All-or-nothing checkboxes | **Uncheck individual items** (`--exclude-list`) |
| UI & privacy | Ads, telemetry, external fonts | **Zero telemetry, zero external requests, offline-safe** |
| Engine footprint | Electron / heavy runtime | **2.3 MB native Blood binary** + stdlib Python bridge |

---

## Architecture

```mermaid
flowchart LR
    UI["Obsidian Workbench UI\n(web/cockpit.html)"] <-->|"SSE + Loopback API"| Bridge["Local Bridge\n(scripts/bloodwhite-app)"]
    Mobile["Mobile Remote\n(web/index.html)"] <-->|"Opt-In LAN + 4-Digit PIN"| Bridge
    Bridge <-->|"NDJSON --stream"| Engine["Blood v0.0.28 Engine\n(2.3 MB Native Binary)"]
    Engine --> Cleaner["Disjoint Cleaner\n+ 1x pkexec Batch"]
    Engine --> Extras["Bulk Trash (gio)\n+ Large Files + Tools"]
    Engine --> Updater["Two-Step Updater\n(check -> apply)"]
    Engine --> Memory["Memory Telemetry\n+ Protected Kill Guard"]
```

| Layer | Path | Responsibility |
|---|---|---|
| Platform & version | [src/platform.blood](src/platform.blood) | Single version source (`0.4.0`), OS/tool detection (`pkexec`, `gio`, `paccache`, `snapper`, Omarchy guard) |
| Safe cleaner | [src/cleaner.blood](src/cleaner.blood) | 10 disjoint categories, `paccache`/`journalctl`/`pacman -Qdt` scanning, single-prompt `pkexec` script, `--exclude-list` |
| Extra disk tools | [src/extras.blood](src/extras.blood) | Large Files scanner (Shell sort, kind/age/duplicate tagging), broken `.desktop` finder, FreeDesktop batch Trash |
| Memory manager | [src/memory.blood](src/memory.blood) | `/proc/meminfo` parser, `ps` app grouping (Shell sort), zombie detection, protected desktop session guard |
| Maintenance tools | [src/maintenance.blood](src/maintenance.blood) | Font cache, app shortcuts, DNS cache, SSD trim, search index, drop file cache |
| App updater | [src/updater.blood](src/updater.blood) | Parsers & update plans for Flatpak, Pacman, AUR (`yay`/`paru`), Homebrew, and Winget |
| JSON & audio | [src/json.blood](src/json.blood), [src/sound.blood](src/sound.blood) | Safe NDJSON escaping and optional synthesized WAV audio |
| CLI entrypoint | [main.blood](main.blood) | Scriptable CLI flags for every UI operation |
| Desktop bridge | [scripts/bloodwhite-app](scripts/bloodwhite-app) | Loopback SSE server, CSRF/body/path checks, opt-in PIN LAN companion, Chromium `--app=` launcher |
| Web UI | [web/cockpit.html](web/cockpit.html), [web/index.html](web/index.html) | Two-pane desktop cockpit and read/preview-only LAN mobile remote |
| Installer & tools | [scripts/install-linux.sh](scripts/install-linux.sh), [scripts/capture-demo-assets.cjs](scripts/capture-demo-assets.cjs) | One-command Linux build/install + sanitized README screenshot generator |

---

## Quick Install (Linux)

### Requirements
- [Blood `v0.0.28`](https://github.com/anomalyco/blood) (`~/.blood/bin/blood`)
- Clang 16+ (19+ recommended)
- Python 3 (stdlib only — zero pip packages)
- Chromium, Google Chrome, or Brave (for the standalone desktop window)

```sh
git clone https://github.com/Vassity/BloodWhite.git
cd BloodWhite
./scripts/install-linux.sh
```

Launch **BloodWhite** from your application menu or run `bloodwhite` in a terminal.

> **Manual build**: `blood pkg fetch && make test && make check && make build` builds the native engine into `dist/bloodwhite`.

---

## CLI Reference

Every action in the UI maps directly to a headless CLI command on `bloodwhite-engine`:

```sh
# Version & detected helper permissions (pkexec, gio, paccache, snapper, docker)
bloodwhite-engine --version
bloodwhite-engine --permissions

# Scan all 10 categories (human, JSON, or live NDJSON stream)
bloodwhite-engine --scan
bloodwhite-engine --scan --json
bloodwhite-engine --scan --stream

# Inspect exact items inside one category
bloodwhite-engine --inspect developer_caches --json
bloodwhite-engine --inspect package_cache --json

# Dry-run clean selected safe + system categories without deleting anything
bloodwhite-engine --clean --categories user_caches,package_cache,system_logs --dry-run --stream

# Live clean (single batched pkexec prompt when system categories + --elevate are set)
bloodwhite-engine --clean --categories user_caches,build_caches,package_cache --elevate --stream

# Keep specific files/folders when cleaning (newline-delimited path list)
bloodwhite-engine --clean --categories developer_caches --exclude-list keep.txt --stream

# List large files & broken shortcuts (JSON) and bulk move to FreeDesktop Trash
bloodwhite-engine --extras --min-mb 500 --json
bloodwhite-engine --trash-list files.txt --stream

# Check & apply package updates
bloodwhite-engine --check-updates --stream
bloodwhite-engine --update --sources flatpak,pacman --elevate --stream

# Live memory telemetry
bloodwhite-engine --memory --json
```

---

## Cross-OS Support

| OS | Safe Cleanup Paths | Package Check & Update |
|---|---|---|
| **Linux** | `~/.cache` (disjoint), `/tmp` & `/var/tmp` (runtime-safe), dev caches, `yay`/`paru`, Trash (`files`/`info`/`expunged`), `pkexec`-batched `paccache`, journals, coredumps, orphans, `snapper` | `flatpak remote-ls --updates`, `checkupdates`, `yay -Qua` / `paru -Qua` → `flatpak update -y`, optional `pkexec pacman -Syu` |
| **macOS** | `~/Library/Caches`, `/tmp`, `/private/var/tmp`, Homebrew cache, Trash, `DiagnosticReports` | `brew outdated --verbose` → `brew update && brew upgrade` |
| **Windows** *(experimental in Blood `0.x`)* | `%TEMP%`, `INetCache`, WinGet temp, Recycle Bin | `winget upgrade --include-unknown` → `winget upgrade --all` |
| **Mobile (LAN)** | Dry-run preview only | Live pending-update list paired via 4-digit session PIN |

---

## Safety & Security

- **No password prompts in HTML/Python**: Privileged cleanup and system updates always go through OS-native `pkexec` in a single batched command with only hardcoded safe snippets — user paths are never interpolated into privileged scripts.
- **Browser & credential protection**: `is_protected_name` blocks browser profiles, cookies, logins, `.ssh`, `.gnupg`, `.config`, keychains, and wallets, with token-boundary checks so `knowledge`, `ledger`, `bridge`, and `elogind` aren't false-flagged. Package archives in `/var/cache/pacman/pkg` bypass browser-name filtering.
- **Reversible Trash**: `move_to_trash` / `trash_batch` uses `gio trash` (with collision-safe rename + `.trashinfo` fallback), rejects `..` traversal, and restricts paths strictly to `$HOME/` or `/tmp/`.
- **See [SECURITY.md](SECURITY.md)** for full threat boundaries and responsible disclosure.

---

## Contributing & License

Contributions, bug reports, and UI/OS refinements are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) and our issue templates under `.github/`.

MIT License — Copyright (c) 2026 Vassity. See [LICENSE](LICENSE) and [CHANGELOG.md](CHANGELOG.md).
