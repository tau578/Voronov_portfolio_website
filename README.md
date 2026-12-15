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
- `src/styles.css`: shared design and responsive layouts.
- `scripts/build.mjs`: page templates and static generation.
- `assets/`: media and fonts.
- `dist/`: generated output (not tracked).

## Design rules

- The colour rule of Three Nights in Whitechapel applies to the site: only the light is warm, the shadows stay cool. Neutrals are cool, gas-lamp amber is the only accent.
- The red pencil ring marks the open page in the navigation and the current milestone, nothing else.
- Old Standard TT is for names and page titles, Inter for everything else, in weights 400 and 500. Both fonts are under the SIL Open Font License and come as Latin and Cyrillic files from Google Fonts.

## GitHub Pages

The included workflow builds and deploys all pages when pushed to `main`, or when started by hand. In the repository's Settings → Pages select **GitHub Actions** as the source. Relative paths support both a repository subdirectory and a custom domain.

## Languages and media

Every page includes English and Russian. The switch changes the page, the document title and accessibility labels. The choice is saved in localStorage and carried in navigation URLs (`?lang=ru` / `?lang=en`), including when storage is unavailable. The CV link opens the version in the chosen language.

Gameplay clips are muted looping MP4 files with JPEG posters. They load and play on hover, or with their play button on touch screens and from the keyboard, and pause outside the viewport or in a background tab. With reduced motion preferred they start only from the button. GIFs are excluded from the deployment output.
