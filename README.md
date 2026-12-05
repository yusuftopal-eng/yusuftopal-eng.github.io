# yusuftopal-eng.github.io

My portfolio site: **https://yusuftopal-eng.github.io**

![Screenshot](docs/screenshot.png)

A small static site with every project, a live-demo link where there is one, experience and contact. Turkish and
English (picked from the browser, switchable), light and dark theme, filter by area, search that ignores case and
Turkish letters (*turkce* finds *Türkçe*).

Deliberately simple: **TypeScript + Vite, no framework**, ~7 kB of JavaScript gzipped. Project data lives in
[`src/data.ts`](src/data.ts); thumbnails are 800×500 WebP in `public/thumbs`. All text is inserted with
`textContent`, never as HTML.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # data integrity (every project has a thumbnail and both languages), filtering, language choice
npm run build
```

Pushing to `main` runs the tests, builds and deploys to GitHub Pages.

To add contact details, fill in `CONTACT` in `src/data.ts`.

## Türkçe

Portföy sitem. Tüm projeler, canlı demolar, deneyim ve iletişim; Türkçe/İngilizce, açık/koyu tema, alana göre
filtre ve Türkçe karakterden bağımsız arama. Framework'süz TypeScript + Vite; `main`'e her gönderimde test edilip
GitHub Pages'e yayınlanıyor.
