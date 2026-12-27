# Moonronda landing page

The promotional page for [Moonronda](https://github.com/Nocturnailed-Community/Moonronda), built with Svelte 5 and Vite.

```sh
npm ci
npm run dev      # http://localhost:5180
npm test
npm run build    # static files in dist/
```

Download buttons point straight at the files of the newest GitHub release, pre-releases included. If GitHub's API cannot
be reached, the page uses the version set in `src/releases.js`; update `VERSION` there on each release.

Pushing to `main` publishes to GitHub Pages (set **Settings → Pages → Source** to **GitHub Actions** once).

Licensed under [Apache-2.0](LICENSE).
