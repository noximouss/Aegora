# Aegora

> **Stable release:** Aegora 0.13.7.

Aegora is a desktop browser built with Electron and Chromium. It adds native browser tabs, privacy controls, site permissions, downloads, session restore, page search, and a local password vault.

## What is new in 0.13.7

- Removed promotional taglines from the home screen, first-run setup, and translated interface text.
- Joined the Windows title strip and browser toolbar into one continuous glass surface with matching Aegora window controls.
- Required an explicit click before downloading an available update and added a local update history.
- Kept the address bar synchronized with the active page and made the complete URL easy to select and copy.
- Added release notes and refreshed screenshots for this release.

## What is new in 0.13.6

- Smoothed browser motion: removed overshooting easing, stopped competing tab width/position animations, and batched tab-strip measurements to avoid layout churn.
- Reduced repaint cost by keeping blur on the main glass surfaces instead of repeating it on every small row and button.
- Expanded website content to the window edges below the browser controls and removed its inset border and rounded mask.
- Kept Settings cards at a consistent full panel width and reset their scroll position each time Settings opens.
- Restored the missing puzzle-piece icon used by the Extensions section and its empty state.
- Added a one-window recovery option that temporarily unloads extensions without changing the profile’s extension settings.
- Added per-site Aegora Shield exceptions, with a visible list and remove controls. Exceptions are stored locally with profile settings.
- Expanded copied diagnostics with recovery state and GPU compositing status; reports still omit page URLs, titles, cookies, and passwords.

## What is new in 0.13.5

- Refined browser interface motion and tab-strip updates.

## What is new in 0.13.2

- Added a dedicated Settings → Updates page with version, channel, download status, and a manual check.
- Fixed Windows in-app updates to install silently into the existing app instead of showing the full setup wizard each time.
- Updated Electron to 45.1.0 and enabled Windows/macOS ASAR integrity checks, app-code loading from ASAR only, and disabled Node launch/debug environment switches in packaged builds.
- Tightened the local interface Content Security Policy and validated IPC senders before opening downloads, files, or browser windows.
- Added optional per-entry password autofill. It is off by default, works only on the exact HTTPS origin, only fills empty unambiguous login fields, never submits a form, and is disabled in private windows.
- Reduced broad interface mutation watching and made the Settings navigation scroll when the window is short.

## What is new in 0.13.1

- Fixed close confirmation handling so it remains responsive over websites and the browser can exit reliably.
- Reduced unnecessary browser interface redraws during page navigation and download progress updates.

## What is new in 0.13.0

- Tab groups with colors, collapse/expand, drag-and-drop, and session restore.
- Quick Panel with `Ctrl + Shift + Space` for tabs, bookmarks, and recently closed pages.
- A Performance page with an on-demand snapshot of this window’s Chromium process memory and CPU usage.
- Browser profiles with separate cookies, bookmarks, history, settings, site permissions, and encrypted password vaults. The existing Personal profile keeps the current browser data; new profiles open in their own window.
- The Profiles page has distinct profile artwork and can permanently remove a closed secondary profile, including its local site data and password vault. The Personal profile is protected; close all windows using a profile before removing it.
- Active websites stay visible under Aegora panels; pointer, scroll, and keyboard input continue to reach the page when no panel is open.
- Mouse-wheel and trackpad scrolling are forwarded to the visible website while the pointer is over its page area.
- The browser loading indicator now sweeps across a subtle glass-aligned track with reduced-motion support.
- An Extensions manager can load compatible unpacked Chrome extensions, review requested permissions, and enable, disable, or remove them per browser profile. Electron supports only a subset of Chrome extension APIs; Chrome Web Store pages and `.crx` packages are not installable.
- Aegora-styled live search suggestions for the address bar and new-tab search, with local history/bookmark matches, keyboard navigation, a privacy toggle, and no remote suggestions in private windows.
- Windows Web Installer with background update checks/downloads and a restart-to-install prompt. Stable and Alpha releases use separate update channels.
- Session restore is on by default. Existing profiles migrate to the default-on setting once, and you can still turn it off under Settings → Tabs.

## Run from source

1. Install Node.js 20 or newer.
2. In the project directory, run `npm install`.
3. Run `npm start`.

## Screenshots

![Aegora home screen with the joined title bar](screenshots/v0.13.7/home.jpg)

![Aegora appearance settings](screenshots/v0.13.7/settings.jpg)

![Aegora displaying the current page URL](screenshots/v0.13.7/address-bar.jpg)

![Aegora home screen](docs/screenshots/Aegora-0.13.2-home.jpg)

![Aegora update settings](docs/screenshots/Aegora-0.13.2-updates.jpg)

## Build

Run `npm run build:installer` to create the Windows x64 Web Installer. Pushing a version tag such as `v0.13.7` starts the GitHub Actions release workflow and publishes the installer, app package, and update metadata to GitHub Releases. See [docs/WEB-INSTALLER.md](docs/WEB-INSTALLER.md) for setup and release steps. The portable ZIP remains a separate legacy build and does not self-update.

## Features

- Chromium tabs, address bar, search providers, back/forward and reload.
- Per-profile extension management for compatible unpacked Chrome extension folders. Review requested permissions before installation; support depends on Electron’s available extension APIs.
- Hardened Chromium page isolation (sandbox, context isolation, no Node integration, active web security, and blocked insecure mixed content).
- Aegora Shield uses EasyList and EasyPrivacy network and cosmetic filters, with bundled offline rules, daily automatic refresh, persistent block statistics, and site exceptions for compatibility. When enabled, it also sends Do Not Track and Global Privacy Control signals.
- Site permission prompts for sensitive capabilities; grants explicitly remembered for a site persist across normal browser restarts. Unremembered grants last only for the current app session, and private windows keep permissions temporary.
- Privacy controls reduce exposure but do not provide complete phishing, malware, or tracking protection. Some ads served by the same origin as site content may remain visible.
- Bookmarks, history, downloads, recently closed tabs and session restore. Aegora Spaces saves and reopens named tab sets.
- Right-click tab actions, drag to reorder, pin, duplicate and close other tabs.
- Find text on a page with match counts; keyboard shortcuts include Ctrl+F, Ctrl+Tab, Ctrl+Shift+T, Ctrl+1…9 and F11.
- Aegora Vault: encrypted local password storage, a cryptographically random password generator, clipboard clearing, manual fill, and opt-in per-site autofill.
- Aegora Sync: password-encrypted transfer packages for bookmarks, quick links, saved Spaces, and appearance preferences. Sync is file-based; it does not use a cloud account. Passwords, history, and open sessions remain local.
- Site permission prompts, data clearing, private windows and optional blocking of a small set of known trackers.
- Interface translations in English, Russian, French, Spanish, Chinese, and Arabic, plus theme, accent, wallpaper, and layout settings.
- First-run setup for language, appearance, search provider, and Shield preferences; upgrades keep existing profiles and skip setup.
- Expanded About page with app, Chromium, Electron, and system details.
- Diagnostics copy the app version and aggregate counts without the current website address or title.

## Password vault and privacy

Vault entries are encrypted with Electron `safeStorage` and stored in the current Windows user's Aegora profile using the Windows DPAPI. The vault refuses to save when a secure OS-backed store is unavailable. On Windows, the encryption protects the vault from other Windows accounts, but not from malicious software already running as the same user. There is no cloud sync or master-password recovery. Keep the Windows account and device protected.

Automatic fill is off by default for every saved login. It can be enabled separately for a saved HTTPS origin; Aegora only fills empty visible fields when there is exactly one visible password field, never fills in private windows, and never submits the form. The site receives the password after it is filled, so enable this only for sites you trust. Manual fill remains available for an exact origin match, with HTTP allowed only on localhost. Copied vault values are cleared from the clipboard after 30 seconds if the clipboard still contains the copied value.

## Current limits

- Extension compatibility is partial: only unpacked folders can be loaded, some Chrome APIs may be unavailable, and extensions are not supported in private windows. Chrome Web Store installation and `.crx` packages are not available.
- No cloud account sync, phishing or malware reputation service, or comprehensive ad/tracker blocking. YouTube and other first-party or server-side ads may bypass list filters.
- Passwords are not synchronized between devices and are not included when sharing the portable app.
- Browser history and profile data are stored locally in the Aegora user profile. Private windows use an isolated temporary session.
- Profiles separate browser data for convenience, but they use the same Windows account and are not a security boundary against software running as that user.
- Aegora does not bypass CAPTCHA or a site's bot checks.

## Third-party notices

Aegora application code is licensed under MIT. EasyList and EasyPrivacy filter data is distributed under GNU GPL version 3 or later and attributed to the EasyList authors. See [third-party notices](THIRD-PARTY-NOTICES.md) and the included license text.
