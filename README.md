# Deepali Sathe – Portfolio Website

Static bilingual (English / German) portfolio. Plain HTML + CSS + JavaScript – no build step, runs directly on GitHub Pages.

## Folder structure
```
├── index.html            ← page content (English text)
├── css/style.css         ← design: colours, fonts, layout
├── js/translations.js    ← German text + typing phrases
├── js/main.js            ← behaviour (language, theme, tabs, lightbox…)
├── assets/
│   ├── Deepali_Sathe_CV.pdf
│   ├── favicon.svg
│   ├── certificates/     ← certificate images
│   └── thesis/           ← thesis figures + SVNIT certificate
├── .nojekyll             ← tells GitHub Pages to serve files as-is
└── README.md
```

## Publish on GitHub Pages
1. Sign in to github.com as **deepalisathe** → **+** → **New repository**.
2. Name: **`deepalisathe.github.io`** → **Public** → **Create repository**.
3. Click **"uploading an existing file"**.
4. Unzip the ZIP on your computer, open the folder, select **everything inside** (index.html, css, js, assets, README.md) and drag it into the browser. `index.html` must be at the top level – not inside a sub-folder.
5. **Commit changes**.
6. **Settings → Pages** → Source: **Deploy from a branch** → Branch **main**, folder **/(root)** → **Save**.
7. After 1–2 minutes the site is live at **https://deepalisathe.github.io**
   German version: **https://deepalisathe.github.io/?lang=de**

Note: the hidden `.nojekyll` file may not be visible in your file explorer. The site works without it, so you don't need to worry if it doesn't upload.

## Update later
Open the file on GitHub → pencil icon (Edit) → change → **Commit changes**. The site updates in about 1 minute.
To replace an image or the CV: **Add file → Upload files** with the **same file name**.

## Edit content
- English text → `index.html`
- German text → `js/translations.js` (same `data-i18n` key)
- Colours → variables at the top of `css/style.css`
- New certificate → put the image in `assets/certificates/` and copy one `<figure class="cert zoomable">` block in `index.html`

⚠️ The CV contains a phone number. The site is public, so consider uploading a version without it (same file name).
