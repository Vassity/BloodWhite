#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

echo "==> Checking BloodWhite tests & typecheck..."
blood pkg fetch
make test
make check

echo "==> Building native Blood engine..."
make build

echo "==> Installing into ~/.local ..."
install -Dm755 dist/bloodwhite "$HOME/.local/bin/bloodwhite-engine"
install -Dm755 scripts/bloodwhite-app "$HOME/.local/bin/bloodwhite-app"
ln -sf "$HOME/.local/bin/bloodwhite-app" "$HOME/.local/bin/bloodwhite"

mkdir -p "$HOME/.local/share/bloodwhite/web"
cp web/cockpit.html web/index.html "$HOME/.local/share/bloodwhite/web/"
install -Dm644 assets/logo.png "$HOME/.local/share/icons/hicolor/256x256/apps/bloodwhite.png"
install -Dm644 scripts/bloodwhite.desktop "$HOME/.local/share/applications/bloodwhite.desktop"

if command -v update-desktop-database >/dev/null 2>&1; then
  update-desktop-database "$HOME/.local/share/applications" >/dev/null 2>&1 || true
fi

echo "==> Installed BloodWhite! Run 'bloodwhite' or launch it from your app menu."
