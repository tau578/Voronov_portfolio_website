# Sergei Voronov — Portfolio

Independent static portfolio. Three routes: `/`, `/projects/` and `/devlog/`.

## Local development

Requires Node.js 22 or newer. No packages to install.

```sh
npm run build
npm run dev
```

Open http://127.0.0.1:4173. Re-run the build after editing source files.

- `src/projects.mjs`: all projects, each text as an `[English, Russian]` pair. `group` decides where a project shows on the home page.
- `src/devlog.mjs`: the current game: description, screenshots, milestones and devlog entries (EN/RU). Add an entry to the top of `entries` and rebuild. The home page shows the three newest, `/devlog/` shows all.
- `src/app.js`: RU/EN switch, gameplay clips, trailers and the screenshot viewer.
- `src/snow.js`: snow behind the panels and in the mini level. On by itself from 1 December to 15 January; the dates are at the top of the file.
- `src/styles.css`: shared design and responsive layouts.
- `scripts/build.mjs`: page templates and static generation.
- `assets/`: media and fonts.
- `dist/`: generated output (not tracked).

## Design rules

- Dark panels on a blue-black page. Teal is the accent of the site.
- Gas-lamp amber belongs to Three Nights in Whitechapel only (the `.game` class), so the game in development stands apart.
- Projects are cards: clip, what the game is, my contribution, team and tools, link to itch.io.
- Inter is the only typeface, in weights 400 to 700. It is under the SIL Open Font License and comes as Latin and Cyrillic files from Google Fonts.

## GitHub Pages

The included workflow builds and deploys all pages when pushed to `main`, or when started by hand. In the repository's Settings → Pages select **GitHub Actions** as the source. Relative paths support both a repository subdirectory and a custom domain.

## Languages and media

Every page includes English and Russian. The switch changes the page, the document title and accessibility labels. The choice is saved in localStorage and carried in navigation URLs (`?lang=ru` / `?lang=en`), including when storage is unavailable. The CV link opens the version in the chosen language.

Gameplay clips are muted looping MP4 files with JPEG posters. They load and play on hover, or with their play button on touch screens and from the keyboard, and pause outside the viewport or in a background tab. With reduced motion preferred they start only from the button. GIFs are excluded from the deployment output.
