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
    api/contact/       Server route that emails contact form messages through Resend
  content/
    site.ts            All the site's text and project data
  components/
    layout/            Header (sticky nav + theme toggle) and Footer
    home/              Hero bento grid, projects, contact section and form
    background/        Grid wash, neon glow, fireflies, cursor-following stripes
    ui/                Small shared pieces: Tile, Label, TextLink
  lib/
    theme.ts           Reading, applying and saving the light/dark choice
    contact.ts         Contact form rules, shared by the form and the API route
public/
  resume.pdf           Linked from the Resume button
  img/                 Project screenshots
```

## How a few things work

- **Light and dark mode.** Both themes are sets of CSS variables in `globals.css`. Components only use the variables, so they never need to know which theme is active. A small inline script in `layout.tsx` applies the saved theme before the page paints, so there's no flash of the wrong theme.
- **Cursor-following stripes.** `Stripes.tsx` writes the cursor position to two CSS variables instead of React state, so moving the mouse never re-renders components.
- **Styles.** Each component has its own CSS Module (`*.module.css`), so class names can't clash.
- **Accessibility.** Project cards are buttons with `aria-pressed`, the details panel announces changes to screen readers, and animations are turned off for visitors who prefer reduced motion.

## Contact form

The form posts to `src/app/api/contact/route.ts`, a server route that checks the message and emails it to me through [Resend](https://resend.com). Spam is filtered with a hidden "honeypot" field that people never see but bots fill in.

To turn it on:

1. Create a free Resend account, signing up with the email address you want messages sent to.
2. In Resend, go to **API Keys** and create a key.
3. In Vercel, open the project's **Settings → Environment Variables** and add:
   - `RESEND_API_KEY`: the key from step 2
   - `CONTACT_TO_EMAIL`: the email address you signed up with
4. Redeploy (or push a commit) so the new variables take effect.

Until it's set up, the form tells visitors to email me directly. For local development, copy `.env.example` to `.env.local` and fill in the same values.

## Deploy

The site deploys to Vercel automatically on every push to `main`. The contact form needs two environment variables (see above); everything else works without any. If you move to a custom domain, set `NEXT_PUBLIC_SITE_URL` so link previews point to the right address.
