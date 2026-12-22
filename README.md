# MakeAvo V2 — Ideas Into Reality

A free, static, browser-based learning platform built with HTML, CSS and vanilla JavaScript.

## V2 learning structure
- Each subject is organised into a 10-module learning path.
- Each module contains two lessons with eight guided learning sections, examples, practice and reflection.
- Each module ends with a 12-question assessment covering recall, understanding, application and troubleshooting.
- Assessments provide an instant score, identify question numbers to review and allow unlimited retries.
- MakeAcode includes a browser-based HTML, CSS and JavaScript IDE. There is intentionally no C++ IDE in this version.
- Scroll reveals use smoother movement, reduced blur, staggered text entrance and respect the reduced-motion accessibility setting.

## Run locally
1. Extract the ZIP file.
2. Open the `MakeAvo` folder in Visual Studio Code.
3. Open `index.html` with the VS Code Live Server extension, or open it directly in a modern browser.
4. Open MakeArobo, MakeAcode or MakeAdit from the divisions section. MakeAcode's IDE is at `html-ide.html`.

## Publish free with GitHub Pages
1. Create a GitHub repository and upload the **contents** of this `MakeAvo` folder.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for GitHub Pages to publish and use the URL shown in Settings → Pages.

## MakeAcode IDE
- Separate HTML, CSS and JavaScript editors with a sandboxed browser preview.
- This is a learning playground, not a production hosting environment or a C++ compiler.
- Code runs in the browser; avoid entering passwords or personal information.

## Notes
- Learning progress is stored locally in the current browser using localStorage; it is not synced between devices.
- No backend, account system, payment flow or cloud database is included.
- External font stylesheets are loaded from Google Fonts; if unavailable, system-font fallbacks are used.
- Before a public launch, have subject experts review the curriculum, check accessibility and test the site on different screen sizes and browsers.
