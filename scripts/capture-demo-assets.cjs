#!/usr/bin/env node
/**
 * Captures 100% sanitized demo-data screenshots of BloodWhite v0.4.0 for the README.
 * Uses Playwright route interception so no personal filenames, paths, or system info appear.
 */
const fs = require('fs');
const path = require('path');

function loadPlaywright() {
  try { return require('playwright'); } catch (_) {}
  const globalPath = '/usr/lib/node_modules/playwright';
  if (fs.existsSync(globalPath)) return require(globalPath);
  const envPath = process.env.PLAYWRIGHT_PATH;
  if (envPath && fs.existsSync(envPath)) return require(envPath);
  throw new Error('Playwright not found. Set PLAYWRIGHT_PATH or install playwright.');
}

const { chromium } = loadPlaywright();
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const WEB = path.join(ROOT, 'web');

const nowS = Math.floor(Date.now() / 1000);
const daysAgo = (d) => nowS - d * 86400;

const DEMO_PERMS = {
  version: '0.4.0',
  os: 'Linux',
  elevation_tool: '/usr/bin/pkexec',
  can_elevate: true,
  gio: true,
  paccache: true,
  snapper: true,
  timeshift: false,
  docker: true,
  omarchy_guard: false,
};

const DEMO_MEM = {
  ram: {
    total_bytes: 32 * 1024 ** 3,
    available_bytes: 21.8 * 1024 ** 3,
    used_bytes: 10.2 * 1024 ** 3,
    cache_bytes: 6.4 * 1024 ** 3,
    swap_total_bytes: 8 * 1024 ** 3,
    swap_used_bytes: 0.4 * 1024 ** 3,
    percent: 32,
  },
  apps: [
    { name: 'chromium', count: 14, bytes: 3.1 * 1024 ** 3, size: '3.1 GB', protected: false },
    { name: 'code', count: 9, bytes: 2.2 * 1024 ** 3, size: '2.2 GB', protected: false },
    { name: 'obs', count: 2, bytes: 1.1 * 1024 ** 3, size: '1.1 GB', protected: false },
    { name: 'dockerd', count: 3, bytes: 640 * 1024 ** 2, size: '640.0 MB', protected: false },
    { name: 'discord', count: 4, bytes: 512 * 1024 ** 2, size: '512.0 MB', protected: false },
    { name: 'alacritty', count: 2, bytes: 198 * 1024 ** 2, size: '198.0 MB', protected: false },
    { name: 'pipewire', count: 2, bytes: 74 * 1024 ** 2, size: '74.0 MB', protected: true },
    { name: 'hyprland', count: 1, bytes: 142 * 1024 ** 2, size: '142.0 MB', protected: true },
    { name: 'systemd-journal', count: 1, bytes: 48 * 1024 ** 2, size: '48.0 MB', protected: true },
  ],
  zombies: [],
};

const DEMO_CATS = [
  { index: 0, id: 'user_caches', title: 'Temp & App Junk', subtitle: 'Leftover app caches, thumbnails & shaders. Safe to remove.', locked: false, check_first: false, enabled: true, bytes: 428 * 1024 ** 2, size: '428.0 MB', item_count: 14, protected_count: 4, status_note: '' },
  { index: 1, id: 'developer_caches', title: 'Coding Tool Caches', subtitle: 'Downloads from npm, pnpm, pip, uv, Go, Cargo & Gradle.', locked: false, check_first: false, enabled: true, bytes: 1.8 * 1024 ** 3, size: '1.8 GB', item_count: 6, protected_count: 0, status_note: '' },
  { index: 2, id: 'build_caches', title: 'Old App Setup Files', subtitle: 'Leftover build files from installing apps (yay & paru).', locked: false, check_first: false, enabled: true, bytes: 640 * 1024 ** 2, size: '640.0 MB', item_count: 9, protected_count: 0, status_note: '' },
  { index: 3, id: 'models_and_browsers', title: 'Big AI Models & Browsers', subtitle: 'Large downloads (Hugging Face, Playwright, Electron). Review before removing.', locked: false, check_first: true, enabled: false, bytes: 8.4 * 1024 ** 3, size: '8.4 GB', item_count: 4, protected_count: 0, status_note: '' },
  { index: 4, id: 'trash_bins', title: 'Recycle Bin / Trash', subtitle: 'Files you already deleted and moved to Trash (also clears metadata).', locked: false, check_first: false, enabled: false, bytes: 0, size: '0 B', item_count: 0, protected_count: 0, status_note: '' },
  { index: 5, id: 'package_cache', title: 'Old App Installers', subtitle: 'Old package versions in /var/cache/pacman/pkg (keeps 2 latest safely).', locked: true, check_first: false, enabled: true, bytes: 2.9 * 1024 ** 3, size: '2.9 GB', item_count: 142, protected_count: 0, status_note: 'keep_recent' },
  { index: 6, id: 'system_logs', title: 'Old System Logs', subtitle: 'Vacuum systemd journals older than 7 days / over 100 MB.', locked: true, check_first: false, enabled: true, bytes: 312 * 1024 ** 2, size: '312.0 MB', item_count: 1, protected_count: 0, status_note: '' },
  { index: 7, id: 'crash_reports', title: 'Crash Reports', subtitle: 'Old systemd coredump files in /var/lib/systemd/coredump.', locked: true, check_first: false, enabled: false, bytes: 184 * 1024 ** 2, size: '184.0 MB', item_count: 2, protected_count: 0, status_note: '' },
  { index: 8, id: 'orphan_packages', title: 'Unused Helper Apps', subtitle: 'Orphan dependencies nothing requires anymore (review before removing).', locked: true, check_first: true, enabled: false, bytes: 96 * 1024 ** 2, size: '96.0 MB', item_count: 5, protected_count: 0, status_note: '' },
  { index: 9, id: 'old_snapshots', title: 'Old Backup Snapshots', subtitle: 'Runs snapper cleanup for expired restore points (never removes current).', locked: true, check_first: true, enabled: false, bytes: 0, size: '0 B', item_count: 0, protected_count: 0, status_note: 'needs_permission' },
];

const DEMO_INSPECT_DEV = {
  category: 'developer_caches',
  title: 'Coding Tool Caches',
  items: [
    { name: 'pnpm-store', path: '/home/demo/.pnpm-store', bytes: 780 * 1024 ** 2, size: '780.0 MB', is_dir: true, status: 'safe' },
    { name: 'pip', path: '/home/demo/.cache/pip', bytes: 420 * 1024 ** 2, size: '420.0 MB', is_dir: true, status: 'safe' },
    { name: 'go-build', path: '/home/demo/.cache/go-build', bytes: 310 * 1024 ** 2, size: '310.0 MB', is_dir: true, status: 'safe' },
    { name: 'cargo-cache', path: '/home/demo/.cargo/registry/cache', bytes: 196 * 1024 ** 2, size: '196.0 MB', is_dir: true, status: 'safe' },
    { name: 'npm', path: '/home/demo/.npm', bytes: 138 * 1024 ** 2, size: '138.0 MB', is_dir: true, status: 'safe' },
  ],
};

const DEMO_EXTRAS = {
  docker_installed: true,
  broken_bytes: 820,
  broken: [
    { name: 'old-editor.desktop', path: '/home/demo/.local/share/applications/old-editor.desktop', target: '/opt/old-editor/bin/editor', bytes: 382, size: '382 B' },
    { name: 'sample-app.desktop', path: '/home/demo/.local/share/applications/sample-app.desktop', target: '/home/demo/Downloads/SampleApp-1.2.AppImage', bytes: 438, size: '438 B' },
  ],
  min_mb: 500,
  large_bytes: 34.4 * 1024 ** 3,
  large_files: [
    { name: 'product-launch-master.mov', path: '/home/demo/Videos/Exports/product-launch-master.mov', folder: 'Videos/Exports', kind: 'video', bytes: 11.4 * 1024 ** 3, size: '11.4 GB', modified_s: daysAgo(12), duplicate_group: 0 },
    { name: 'archlinux-2026.12-x86_64.iso', path: '/home/demo/Downloads/archlinux-2026.12-x86_64.iso', folder: 'Downloads', kind: 'image', bytes: 4.8 * 1024 ** 3, size: '4.8 GB', modified_s: daysAgo(45), duplicate_group: 0 },
    { name: 'local-llm-q4.gguf', path: '/home/demo/Documents/Models/local-llm-q4.gguf', folder: 'Documents/Models', kind: 'model', bytes: 4.4 * 1024 ** 3, size: '4.4 GB', modified_s: daysAgo(62), duplicate_group: 0 },
    { name: 'studio-broll-take03.mp4', path: '/home/demo/Videos/Raw/studio-broll-take03.mp4', folder: 'Videos/Raw', kind: 'video', bytes: 3.2 * 1024 ** 3, size: '3.2 GB', modified_s: daysAgo(19), duplicate_group: 1 },
    { name: 'studio-broll-take03-copy.mp4', path: '/home/demo/Downloads/studio-broll-take03-copy.mp4', folder: 'Downloads', kind: 'video', bytes: 3.2 * 1024 ** 3, size: '3.2 GB', modified_s: daysAgo(19), duplicate_group: 1 },
    { name: 'project-backup-q4.tar.zst', path: '/home/demo/Documents/Archives/project-backup-q4.tar.zst', folder: 'Documents/Archives', kind: 'archive', bytes: 2.6 * 1024 ** 3, size: '2.6 GB', modified_s: daysAgo(94), duplicate_group: 0 },
    { name: 'design-assets-bundle.zip', path: '/home/demo/Downloads/design-assets-bundle.zip', folder: 'Downloads', kind: 'archive', bytes: 1.9 * 1024 ** 3, size: '1.9 GB', modified_s: daysAgo(37), duplicate_group: 0 },
    { name: 'conference-keynote.mp4', path: '/home/demo/Videos/Exports/conference-keynote.mp4', folder: 'Videos/Exports', kind: 'video', bytes: 1.6 * 1024 ** 3, size: '1.6 GB', modified_s: daysAgo(110), duplicate_group: 0 },
    { name: 'toolchain-sdk-linux.AppImage', path: '/home/demo/Downloads/toolchain-sdk-linux.AppImage', folder: 'Downloads', kind: 'installer', bytes: 780 * 1024 ** 2, size: '780.0 MB', modified_s: daysAgo(28), duplicate_group: 0 },
    { name: 'podcast-master-stem.wav', path: '/home/demo/Music/Sessions/podcast-master-stem.wav', folder: 'Music/Sessions', kind: 'audio', bytes: 540 * 1024 ** 2, size: '540.0 MB', modified_s: daysAgo(8), duplicate_group: 0 },
  ],
  maint_tools: [
    { id: 'font_cache', label: 'Font cache', description: 'Refresh font list if text looks missing or blurry', needs_password: false, available: true },
    { id: 'launchers', label: 'App shortcuts', description: 'Refresh your app search menu after installs', needs_password: false, available: true },
    { id: 'dns_cache', label: 'DNS cache', description: 'Clear saved website addresses to fix loading issues', needs_password: true, available: true },
    { id: 'trim_ssd', label: 'Trim SSD', description: 'Keep your solid-state drive fast and healthy', needs_password: true, available: true },
    { id: 'search_index', label: 'Search index', description: 'Rebuild the fast file search index', needs_password: true, available: true },
    { id: 'drop_cache', label: 'Drop file cache', description: 'Empty standby RAM file cache (normally not needed)', needs_password: true, available: true },
  ],
};

const DEMO_UPDATES = [
  { name: 'Firefox', current: '134.0', target: '135.0', source: 'flatpak', requires_elevation: false },
  { name: 'OBS Studio', current: '31.0.1', target: '31.1.0', source: 'flatpak', requires_elevation: false },
  { name: 'ripgrep', current: '14.1.0-1', target: '14.1.1-1', source: 'pacman', requires_elevation: true },
  { name: 'neovim', current: '0.10.2-1', target: '0.10.3-1', source: 'pacman', requires_elevation: true },
  { name: 'clang', current: '23.1.5-1', target: '23.1.8-1', source: 'pacman', requires_elevation: true },
  { name: 'hyprpaper-git', current: '0.7.1-1', target: '0.7.2-1', source: 'aur', requires_elevation: true },
];

const sseBody = (events) => events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join('');

async function main() {
  const execPath = ['/usr/bin/chromium', '/usr/bin/google-chrome'].find((p) => fs.existsSync(p));
  const browser = await chromium.launch({
    executablePath: execPath,
    args: ['--no-sandbox', '--disable-gpu'],
  });

  // 1. Render banner.svg -> assets/banner.png (crisp @2x 1280x340)
  const bCtx = await browser.newContext({ viewport: { width: 1280, height: 340 }, deviceScaleFactor: 2 });
  const bPage = await bCtx.newPage();
  const svg = fs.readFileSync(path.join(ASSETS, 'banner.svg'), 'utf8');
  await bPage.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${svg}</body></html>`);
  await bPage.screenshot({ path: path.join(ASSETS, 'banner.png'), omitBackground: true });
  await bCtx.close();

  // 2. Render desktop views with 100% sanitized mock API routes
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 820 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const logoBytes = fs.readFileSync(path.join(ASSETS, 'logo.png'));
  const cockpitHtml = fs.readFileSync(path.join(WEB, 'cockpit.html'), 'utf8');
  const mobileHtml = fs.readFileSync(path.join(WEB, 'index.html'), 'utf8');

  await page.route('http://demo.local/**', async (route) => {
    const u = new URL(route.request().url());
    if (u.pathname === '/' || u.pathname === '/index.html') {
      return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: cockpitHtml });
    }
    if (u.pathname === '/mobile') {
      return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: mobileHtml });
    }
    if (u.pathname === '/assets/logo.png' || u.pathname === '/favicon.ico') {
      return route.fulfill({ status: 200, contentType: 'image/png', body: logoBytes });
    }
    if (u.pathname === '/api/permissions') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(DEMO_PERMS) });
    }
    if (u.pathname === '/api/memory') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(DEMO_MEM) });
    }
    if (u.pathname === '/api/extras') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(DEMO_EXTRAS) });
    }
    if (u.pathname === '/api/inspect') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(DEMO_INSPECT_DEV) });
    }
    if (u.pathname === '/api/stream/scan') {
      const evs = DEMO_CATS.map((c) => ({ event: 'category_done', total: DEMO_CATS.length, ...c }));
      evs.push({
        event: 'scan_summary',
        version: '0.4.0',
        os: 'Linux',
        elevation: '/usr/bin/pkexec',
        safe_bytes: 11.27 * 1024 ** 3,
        locked_bytes: 3.49 * 1024 ** 3,
        total_bytes: 14.76 * 1024 ** 3,
        protected_count: 4,
        total_items: 183,
      });
      return route.fulfill({ status: 200, contentType: 'text/event-stream', body: sseBody(evs) });
    }
    if (u.pathname === '/api/stream/check-updates') {
      const evs = DEMO_UPDATES.map((up) => ({ event: 'update_found', ...up }));
      evs.push({ event: 'check_summary', count: DEMO_UPDATES.length });
      return route.fulfill({ status: 200, contentType: 'text/event-stream', body: sseBody(evs) });
    }
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });

  await page.goto('http://demo.local/', { waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('kpiRam').textContent !== '—');
  await page.waitForFunction(() => document.getElementById('kpiLarge').textContent !== '—');

  // Populate scan + updates so Overview shows rich populated state
  await page.click('#ovBtnScan');
  await page.waitForFunction(() => document.getElementById('kpiJunk').textContent !== '—');
  await page.click('#ovBtnCheck');
  await page.waitForFunction(() => document.getElementById('badgeUpdates').textContent === '6');
  await page.click('.nav-item[data-nav="overview"]');
  await page.waitForTimeout(220);
  await page.screenshot({ path: path.join(ASSETS, 'view-overview.png') });

  // Cleaner view: expand developer_caches and uncheck 1 item to showcase per-item selection + admin batch
  await page.click('.nav-item[data-nav="cleaner"]');
  await page.click('.cat-row[data-cat="developer_caches"] .cat-head');
  await page.waitForSelector('.cat-row[data-cat="developer_caches"] [data-ex-path]');
  await page.locator('.cat-row[data-cat="developer_caches"] [data-ex-path]').nth(2).uncheck();
  await page.waitForTimeout(220);
  await page.screenshot({ path: path.join(ASSETS, 'view-cleaner.png') });

  // Large Files view: select 4 files to showcase bulk Trash sticky bar + duplicate hints
  await page.click('.nav-item[data-nav="large"]');
  await page.waitForSelector('[data-lf-chk="0"]');
  await page.locator('[data-lf-chk="1"]').click();
  await page.locator('[data-lf-chk="3"]').click();
  await page.locator('[data-lf-chk="4"]').click();
  await page.locator('[data-lf-chk="5"]').click();
  await page.waitForTimeout(220);
  await page.screenshot({ path: path.join(ASSETS, 'view-large-files.png') });

  // Tools view
  await page.click('.nav-item[data-nav="tools"]');
  await page.click('#brSelAll');
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(ASSETS, 'view-tools.png') });

  // Memory view
  await page.click('.nav-item[data-nav="memory"]');
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(ASSETS, 'view-memory.png') });

  // Updates view
  await page.click('.nav-item[data-nav="updates"]');
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(ASSETS, 'view-updater.png') });

  // Command Palette overlay on Overview
  await page.click('.nav-item[data-nav="overview"]');
  await page.keyboard.press('Control+k');
  await page.waitForSelector('#paletteOverlay.open');
  await page.waitForTimeout(180);
  await page.screenshot({ path: path.join(ASSETS, 'view-palette.png') });
  await page.keyboard.press('Escape');
  await ctx.close();

  // Mobile companion capture
  const mCtx = await browser.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 });
  const mPage = await mCtx.newPage();
  await mPage.route('http://demo.local/**', async (route) => {
    const u = new URL(route.request().url());
    if (u.pathname === '/assets/logo.png') return route.fulfill({ status: 200, contentType: 'image/png', body: logoBytes });
    return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: mobileHtml });
  });
  await mPage.goto('http://demo.local/mobile', { waitUntil: 'load' });
  await mPage.waitForTimeout(160);
  await mPage.screenshot({ path: path.join(ASSETS, 'view-mobile.png') });
  await mCtx.close();

  await browser.close();
  console.log('Captured sanitized v0.4.0 assets into assets/.');
}

main().catch((err) => { console.error(err); process.exit(1); });
