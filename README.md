# MicroTech Engineering Lab: website

Static site: open `index.html` or upload the folder to any host (Netlify, GitHub Pages, cPanel).

- `index.html`: content (edit text, projects, gallery captions here)
- `styles.css`: design tokens at the top (`:root`) control the pastel palette; fonts are Plus Jakarta Sans, Inter and JetBrains Mono
- `script.js`: contact email / WhatsApp number, filters, gallery lightbox
- `images/projects/`: gallery photos (`project-01.jpg` …). To add one, copy a `<button class="shot">` block in `index.html`.

## Publishing on GitHub Pages

1. Unzip, then open the folder `microtech-engineering-lab`.
2. In your GitHub repository, delete the old site files, then upload the files from INSIDE that folder
   (`index.html`, `styles.css`, `script.js`, `images/`) so that `index.html` sits at the top level of the repo.
3. Commit. In Settings > Pages, set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Wait 1 to 2 minutes, then open your site address and refresh with Ctrl+F5.

- `images/work/`: design samples (brochure, cards, label) and the Scratch lesson PDF. Replace a file with the same name to update a sample.
