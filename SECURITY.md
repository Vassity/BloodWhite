# Security Policy

BloodWhite manages local caches, user Trash, running processes, and privileged package commands, so security and safety boundaries are treated as first-class invariants.

## Reporting a Vulnerability

Please report security issues privately through GitHub Security Advisories on [Vassity/BloodWhite](https://github.com/Vassity/BloodWhite/security/advisories) rather than opening a public issue.

## Safety & Privilege Architecture

- **No password handling in UI or bridge**: BloodWhite never asks for, reads, caches, or stores user passwords. Privileged cleanup and system package updates delegate directly to OS-native `pkexec` (polkit) in a single batched invocation.
- **Hardcoded elevated commands**: `build_elevated_linux_script` in `src/cleaner.blood` emits only hardcoded safe snippets keyed by validated `CategoryId` values (`paccache -rk2`/`-ruk0`, `journalctl --vacuum-time=7d --vacuum-size=100M`, non-recursive coredump cleanup, `pacman -Rns` orphan removal, `snapper cleanup number`). User-supplied paths are never interpolated into privileged shell scripts.
- **Strict Trash boundaries**: `is_safe_trash_path` in `src/extras.blood` rejects `..` traversal segments, requires paths strictly inside `$HOME/` or `/tmp/`, refuses to move files already in Trash, and enforces `is_protected_name`.
- **Browser & credential protection**: `is_protected_name` protects browser profiles, cookies, logins, `.ssh`, `.gnupg`, `.config`, keychains, and wallets. `is_owned_by_other_category` isolates nested `~/.cache` subtrees.
- **Local bridge isolation**: `scripts/bloodwhite-app` binds strictly to `127.0.0.1`, blocks cross-site `Sec-Fetch-Site: cross-site` POST requests, caps JSON request bodies at 4 MB, validates category/tool slugs, and keeps the opt-in LAN Phone Remote locked behind a random 4-digit session PIN with write/destructive endpoints forbidden over LAN.
- **Zero XSS sinks & zero telemetry**: `web/cockpit.html` escapes all rendered strings via `esc()`, uses delegated `data-*` event handlers (no inline `onclick` interpolation), and makes zero outbound network or font requests.

## Supported Versions

| Version | Supported |
|---|---|
| `0.4.x` | Yes |
| `< 0.4` | Upgrade to latest release |
