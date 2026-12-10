# MyWorld desktop

Desktop workbench for video and world model research. Built with Electron, Vite, React and TypeScript.

## Layout

- `src/main` — main process (Node.js): everything that touches the machine.
- `src/preload` — the typed API exposed to the UI through `contextBridge`.
- `src/renderer` — the React UI. No Node access.
- `src/shared` — IPC channel names and types shared by all three.

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run typecheck
npm test
```

## Build

```bash
# Unpacked app for the current platform, in dist/
npm run build:unpack

# Installers
npm run build:mac
npm run build:win
npm run build:linux
```
