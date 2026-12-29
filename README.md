# SciFarmers website

One static page, built with Astro.

```bash
npm install
npm run dev      # local preview
npm run build    # writes dist/
```

- Papers: `src/data/papers.json`. Set `"isNew": true` on the latest paper only. A new research field goes in `src/data/index.ts` first.
- Tools: `src/data/tools.json`. Only `name` and `description` are required.
- New TexFarm version: put the `.dmg` in `public/downloads/`, delete the old one, and change `file` and `about` in `tools.json`.
- Members: `src/data/members.json`. Ask before you add a link for someone.
- A mistake in these files stops the build with a message, and the live site stays as it was.
- Text: `src/pages/index.astro`.
- Colors: the variables at the top of `src/styles/global.css`. Honey yellow is a fill behind black, never a text color on the page background.

A push to `main` deploys the site to https://scifarmers.org.
