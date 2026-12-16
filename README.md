# Ipsita Rao · Portfolio

My developer portfolio, built with Next.js, React and TypeScript. It has a light mode and a neon dark mode, remembers the visitor's choice, and works on phones.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # type check
```

## How it's put together

- `src/components/Site.tsx` switches between the light and dark themes and saves the choice.
- `src/components/themes/` holds the two themes. They are generated from my Claude Design artboards, so edit the artboards and run `tools/build-themes.sh` rather than editing these files by hand.
- `src/lib/logic/` holds the interaction logic: the stripes that follow the cursor and the project picker.
- `public/` holds the resume and project screenshots.

## Deploy

Push to GitHub and import the repository in Vercel. No environment variables are needed. Set `NEXT_PUBLIC_SITE_URL` if you use a custom domain, so link previews point to the right address.
