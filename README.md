# SciFarmers website

One static page, built with Astro.

```bash
npm install
npm run dev      # local preview
npm run build    # writes dist/
```

- Papers: `src/data/papers.json`. Set `"isNew": true` on the latest paper only. A new research field goes in `src/data/index.ts` first.
- Scientific tools: `src/data/scientific-tools.json`, a name and a link to the code.
- House tools: `src/data/house-tools.json`, with one page of documents each in `src/pages/tools/`.
- New TexFarm version: `npm run dmg` there writes three files to `bundle/website`. Put them into `public/downloads/`, delete the old `.dmg` and `.tar.gz`, and change `version` and `file`. `latest.json` offers the update to every installed app, so test the version first. Copy new pictures from its `docs/images` to `src/assets/texfarm/`.
- Members: `src/data/members.json`. Ask before you add a link for someone.
- A mistake in these files stops the build with a message, and the live site stays as it was.
- Text: `src/pages/index.astro`. The head, menu and footer of all pages: `src/layouts/Base.astro`.
- Colors: the variables at the top of `src/styles/global.css`. Honey yellow is a fill behind black, never a text color on the page background.

A push to `main` deploys the site to https://scifarmers.org.
