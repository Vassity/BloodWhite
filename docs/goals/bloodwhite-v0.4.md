# Goal: bloodwhite-v0.4
Condition: BloodWhite is moved to `~/Workspace/Projects/BloodWhite`, upgraded to v0.4.0 with a polished two-pane obsidian desktop UI, checkable single-prompt elevated cleanup categories, bulk multi-select Move to Trash for Large Files & Broken Shortcuts (FreeDesktop `.trashinfo` compliant), per-item cleaner selection, bug/perf/security fixes, installed locally, verified by automated tests + Playwright DOM/E2E checks, and pushed to GitHub (`Vassity/BloodWhite` `main`).
Check: `make test && make check && make build && python3 -m py_compile scripts/bloodwhite-app && node e2e_verify.cjs && git status --porcelain == "" && git push origin main` (all exit 0).
Constraints:
- Never hard-delete personal files or run destructive real cleans during testing.
- Never read image files or take screenshots in automated checks.
- Never store or prompt for plaintext passwords in web UI/Python (always OS-native `pkexec`).
- Never leak personal paths, tokens, or secrets into git commits or docs.
- Keep `src/ui.blood` compiling cleanly.
Status: met
Turn: 2

## Progress log
- [turn 1] Located BloodWhite under scratch directory and moved to `~/Workspace/Projects/BloodWhite`. Baseline 25 Blood unit tests passed on 0.0.22. Audited codebase and live system helpers (`paccache`, `snapper`, `journalctl`, `coredump`, `gio`, `pkexec`).
- [turn 2] Migrated `package.blood` & CI to Blood `0.0.28` (dropped unused `http`/`walk`, added `motion`). Upgraded `src/platform.blood`, `src/cleaner.blood`, `src/extras.blood`, `src/memory.blood`, `src/updater.blood`, `src/ui.blood`, `main.blood`, `scripts/bloodwhite-app`, `web/cockpit.html`, `web/index.html`, `README.md`, and `CHANGELOG.md`. Verified: 30/30 Blood tests pass, `check` passes, native 2.3 MB binary built, live CLI & `--trash-list` FreeDesktop `.trashinfo` verified, `py_compile` passes, Playwright E2E + security + overflow + mobile suite passed with 0 errors.

## Negative knowledge
- `blood 0.0.28` rejects `package.blood` pins `< 0.0.26` without `BLOOD_TOOLCHAIN=0.0.22`.
- `paccache -ruk0 -d` fails because `paccache` rejects `-d` separated from `-ruk0`; use `paccache -duk0`.
- Inside Blood interpolated strings, literal shell `$` must be escaped as `$$`.
