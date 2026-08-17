# Taylor Swift Album Match

A static HTML/CSS/JavaScript matching quiz. Players place two songs under each Taylor Swift album, then grade the completed board.

## Run locally

Because browsers can restrict local audio when a page is opened directly from `file://`, the most reliable way to preview it is with a tiny local web server.

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder so `index.html` is at the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose your main branch and `/ (root)`, then save.

The site is fully static and does not require npm, a framework, or a backend.

## Files

- `index.html` — page structure
- `styles.css` — visual styling and responsive layout
- `script.js` — quiz data and game behavior
- `assets/covers/` — album art
- `assets/audio/` — song files

## Clip mode

Each song has a `clipStart` value in `script.js`. Clip mode starts there and plays for 15 seconds. You can adjust any timestamp by editing that song's `clipStart` value.
