# PixelForge PC

Windows desktop edition of PixelForge, powered by Electron. It uses the same drawing editor as the web/mobile version and works locally without an account.

## Requirements

- Windows 10/11 (64-bit)
- Node.js 20 or newer

## Run from source

Open a terminal in this `desktop` folder:

```powershell
npm install
npm start
```

## Build Windows installer

```powershell
npm install
npm run dist
```

The installer will be created in `desktop/dist`.

## Features

- Drawing tools, layers, undo/redo and filters
- Import images and export PNG
- Keyboard shortcuts: Ctrl+Z, Ctrl+Y, [ and ]
- Native Save As dialog for exported PNG files

The app loads the shared editor from the repository root `index.html`. No cloud service is required for editing.
