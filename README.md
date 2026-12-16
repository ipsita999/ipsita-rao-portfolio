# Ipsita Rao · Portfolio

My developer portfolio: a single-page site built with Next.js, React and TypeScript, with a light mode and a neon dark mode.

Live at [ipsitarao.vercel.app](https://ipsitarao.vercel.app).

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the dev server with hot reload |
| `npm run build`     | Production build                     |
| `npm run typecheck` | Check types with TypeScript          |
| `npm run format`    | Format every file with Prettier      |

## Editing the content

All the text on the site lives in **`src/content/site.ts`**: the intro, stack, tools, background and projects. Change it there and the page updates. You don't need to touch any components.

To add a project, add an object to the `projects` array. Screenshots go in `public/img/`.

## Project structure

```
src/
  app/
    layout.tsx         Fonts, page metadata, and the script that sets the theme before first paint
    page.tsx           The home page: puts the sections together
    globals.css        Theme colors (light and dark) and shared animations
  content/
    site.ts            All the site's text and project data
  components/
    layout/            Header (sticky nav + theme toggle) and Footer
    home/              Hero bento grid, project cards, project details, screenshots
    background/        Grid wash, neon glow, fireflies, cursor-following stripes
    ui/                Small shared pieces: Tile, Label, TextLink
  lib/
    theme.ts           Reading, applying and saving the light/dark choice
public/
  resume.pdf           Linked from the Resume button
  img/                 Project screenshots
```

## How a few things work

- **Light and dark mode.** Both themes are sets of CSS variables in `globals.css`. Components only use the variables, so they never need to know which theme is active. A small inline script in `layout.tsx` applies the saved theme before the page paints, so there's no flash of the wrong theme.
- **Cursor-following stripes.** `Stripes.tsx` writes the cursor position to two CSS variables instead of React state, so moving the mouse never re-renders components.
- **Styles.** Each component has its own CSS Module (`*.module.css`), so class names can't clash.
- **Accessibility.** Project cards are buttons with `aria-pressed`, the details panel announces changes to screen readers, and animations are turned off for visitors who prefer reduced motion.

## Deploy

The site deploys to Vercel automatically on every push to `main`. No environment variables are required. If you move to a custom domain, set `NEXT_PUBLIC_SITE_URL` so link previews point to the right address.
