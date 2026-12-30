## Summary

-

## Checklist

- [ ] `make test` and `make check` pass
- [ ] `python3 -m py_compile scripts/bloodwhite-app` passes (if bridge changed)
- [ ] No personal paths, filenames, tokens, or secrets in code, logs, or screenshots
- [ ] UI changes avoid inline `onclick` handlers, native `confirm()`/`alert()`, and external requests
- [ ] Safety guardrails (`is_protected_name`, `is_safe_trash_path`, `pkexec` isolation) remain intact
