# Browser Extension Starter

A minimal starter template for building cross-browser extensions (Chrome/Firefox) using Manifest V3, TypeScript, and modern tooling.

## Features

- **Manifest V3**: Modern extension APIs with service workers
- **TypeScript**: Type-safe development
- **Vite**: Fast builds and development server
- **ESLint + Prettier**: Code linting and formatting
- **Cross-browser**: Compatible with Chrome and Firefox via webextension-polyfill
- **Modular Structure**: Organized background, content, popup, and shared code

## Quick Start

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Development (with hot reload):**
   ```bash
   pnpm dev
   ```

3. **Build for browsers:**
   ```bash
   pnpm build:chrome  # For Chrome
   pnpm build:firefox # For Firefox
   ```

4. **Code quality:**
   ```bash
   pnpm lint          # Check linting
   pnpm lint:fix      # Auto-fix linting issues
   pnpm format        # Format code
   ```

## Loading the Extension

### Chrome
1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `dist/` folder

### Firefox
1. Open `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select `dist/manifest.json`

## Project Structure

```
src/
├── background/index.ts    # Service worker (extension lifecycle)
├── content/index.ts       # Content script (page interaction)
├── popup/index.html       # Popup UI (optional)
├── popup/index.ts         # Popup script
└── shared/                # Shared utilities
    ├── api.ts            # Browser API polyfill
    ├── messages.ts       # Message types
    └── typeGuards.ts     # Type guards

manifest/
├── base.json             # Common manifest config
├── chrome.json           # Chrome-specific overrides
└── firefox.json          # Firefox-specific overrides

scripts/
└── build.js              # Manifest merging script

.gitignore                # Git ignore rules
.husky/pre-commit         # Pre-commit hook for linting/formatting
README.md                 # This file
```

## Customization

- **Extension metadata:** Edit `manifest/base.json` (name, permissions, etc.)
- **Icons:** Replace files in `src/assets/` and update paths in manifest
- **Functionality:** Add your code in the source files, using the shared utilities for messaging
- **Permissions:** Update permissions in `manifest/base.json` as needed

## Development Tips

- Use `pnpm dev` for live reloading during development
- Test builds frequently in your target browser
- Use the shared message system for communication between extension parts
- Pre-commit hooks automatically run linting and formatting—use `git commit --no-verify` to skip if needed
- For debugging, check browser dev tools and extension console

## License

ISC