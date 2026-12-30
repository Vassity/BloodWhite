# Contributing to BloodWhite

Thanks for helping make BloodWhite safer, faster, and cleaner.

## Prerequisites

- [Blood `v0.0.28`](https://github.com/anomalyco/blood) installed at `~/.blood/bin/blood`
- Clang 16+ (Clang 19+ recommended)
- Python 3 (standard library only — zero pip dependencies)
- Optional: Chromium / Chrome / Brave for running the desktop window and screenshot generator

## Development Workflow

```sh
git clone https://github.com/Vassity/BloodWhite.git
cd BloodWhite

# Verify Blood lockfile, unit tests, typecheck & native binary
blood pkg fetch
make test
make check
make build

# Syntax-check the local desktop bridge
python3 -m py_compile scripts/bloodwhite-app
```

## Regenerating README Screenshots

Never commit captures containing real personal paths, filenames, or system details. Use the sanitized demo-data script instead:

```sh
node scripts/capture-demo-assets.cjs
```

## Pull Request Guidelines

1. Keep changes focused and small.
2. Add or update `std.sys.MemFs` / unit tests in the relevant `src/*.blood` module for engine changes.
3. Never weaken `is_protected_name`, `is_runtime_temp_name`, `is_owned_by_other_category`, or `is_safe_trash_path` guardrails.
4. Keep `web/cockpit.html` free of inline `onclick` handlers, external font/tracking requests, and native `alert()`/`confirm()` popups.
5. Pass all checks (`make test`, `make check`, `python3 -m py_compile scripts/bloodwhite-app`) before opening a PR.
