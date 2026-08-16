# PCOS/PCOD Health Support

A lightweight static website for menstrual health tracking and wellness support.

## Project structure

- `index.html` — landing page
- `css/styles.css` — shared styling, including the navbar
- `css/home.css` — homepage-specific styles
- `js/index.js` — front-end interactions

## Run locally

Because this is a static HTML/CSS/JS site, you do not need a build step or package install.

### Option 1: Open directly in a browser

1. Open the project folder in VS Code.
2. Double-click `index.html` or right-click it and choose Open with Browser.
3. The page should load with all styles applied.

### Option 2: Use a local web server

From the project folder, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 3: VS Code Live Server

1. Install the Live Server extension in VS Code.
2. Right-click `index.html`.
3. Choose Open with Live Server.

## Notes

- The site uses Google Fonts, so an internet connection is recommended.
- If the navbar still looks wrong, make sure the browser is loading the file from the project root and not from a different folder.
- The homepage CSS file is `css/home.css`, and the shared navbar styling is in `css/styles.css`.
