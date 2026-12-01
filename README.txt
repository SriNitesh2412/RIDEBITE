# RideBite — GitHub Pages loading fix

This ZIP contains a replacement `index.html` that uses relative paths for GitHub
Pages project sites.

## How to use it

1. Extract this ZIP.
2. Open your GitHub repository: `SriNitesh2412/RIDEBITE`.
3. Open the repository's **main** branch.
4. Choose **Add file → Upload files**.
5. Upload the included `index.html` to the repository root.
6. If GitHub asks whether to replace the existing `index.html`, confirm.
7. Commit the change.
8. In **Settings → Pages**, use branch `main` and folder `/(root)`.
9. Wait for deployment, then open:
   https://sriniths2412.github.io/RIDEBITE/

Keep `app.js` and `styles.css` in the same root folder as `index.html`.

The replacement page expects the app script to mount its interface inside
`<div id="app">`. It also provides a `#toast` element. If your existing
`app.js` expects different HTML element IDs, those IDs must match the script.
This file fixes asset paths; it does not configure Firebase. Your Firebase
web-app configuration in `app.js` must contain your real project values.
