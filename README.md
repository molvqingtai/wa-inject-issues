# WA Load Test

This is a minimal browser extension for reproducing `wa-js` issues on WhatsApp Web.

## What it does

- Runs only on `https://web.whatsapp.com/*`
- Injects `src/inject.js` into the page context
- Lets `src/inject.js` load `src/wppconnect-wa.js`
- Uses plain JavaScript only
- Does not require any build tool

## Files

- `manifest.json`: extension manifest for Chrome-compatible browsers
- `src/content.js`: injects `inject.js` into the page
- `src/inject.js`: page-side loader for `wa.js`
- `src/wppconnect-wa.js`: bundled `wa-js`

## Load the extension

1. Open `chrome://extensions/`
2. Enable developer mode
3. Click `Load unpacked`
4. Select this folder

## Verify

Open `https://web.whatsapp.com/` after the page finishes loading, then check the page context in devtools. `wa-js` is injected into the page context, so `window.WPP` should be available there.
