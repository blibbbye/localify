# Localify Desktop (development)

Windows packaging targets are configured for an NSIS installer and a portable executable.

## Build on Windows
1. Install Node.js LTS.
2. Run `npm install`.
3. Run `npm run desktop:dist`.

The Electron preload exposes native save/open dialogs through `window.localifyDesktop`.
Discord Rich Presence and deeper native file/library integration are still under development.
