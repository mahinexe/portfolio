# Mahin.exe — Personal Portfolio

A personal portfolio presenting my projects, technical interests, education, and community experience through a distinctive terminal-inspired visual identity.

## Portfolio highlights

- Responsive layouts for desktop, tablet, and mobile.
- Project and experience showcases with direct links to selected work.
- TypeScript-powered interface interactions and motion effects.
- An interactive 3D technology galaxy with full-globe nodes, a surrounding star field, recognizable brand marks, selectable details, and an accessible technology directory.
- Lazy-loaded WebGL rendering with a static visual fallback.

## Technology

- HTML and CSS
- TypeScript
- Three.js
- Simple Icons
- esbuild

## Project structure

```text
css/                 Site styles
img/                 Portfolio imagery
src/                 TypeScript source
  tech-galaxy/       Galaxy scene and technology data
dist/                Browser bundles
index.html           Portfolio page
```

## Adding a project

Project content lives in the `projects` registry in `src/projects.ts`. Before adding an entry, inspect the repository README, source, dependencies, and available documentation to verify its purpose, features, and technologies. Review candidate images in `img/` and only use screenshots that can be confidently matched to the project.

Add the project record with its repository URL, concise description, technologies, categories, screenshot paths and dimensions, and factual detail-view content. Add a live demo or download link only when its destination is verified. Keep category names in sync with the `ProjectCategory` type and `projectCategories` list. Then run `npm run build`.

## Connect

- GitHub: [@mahinexe](https://github.com/mahinexe)
- LinkedIn: [mahinexe334](https://www.linkedin.com/in/mahinexe334)

---

© 2026 Mohammodullah Al Mahin
