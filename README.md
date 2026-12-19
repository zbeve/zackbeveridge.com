# zackbeveridge.com

Zack Beveridge’s static Astro portfolio. It starts with no projects or Out There shots. The intro and About copy are editable placeholders.

## Run locally

```sh
nvm use                 # Node 26 LTS
npm ci
npm run dev             # real content, http://localhost:4321
npm run dev:demo        # sample projects and shots instead of real content
npm run test
npm run build           # production output in dist/
npm run build:demo      # separate local output in dist-demo/
npm run preview:demo    # serves the built demo
```

The demo uses illustrations and sample links from [fixtures](./fixtures/). Don't deploy `dist-demo/`. A normal build does not include the demo projects, shots or images. Astro may warn about empty content collections on a new checkout; that is expected.

## Add a project in Pages CMS

1. Go to [Pages CMS](https://app.pagescms.org/), sign in with GitHub, and allow the Pages CMS GitHub app to access `zbeve/zackbeveridge.com`. Open the repository on the `main` branch.
2. Choose **Projects → New entry**. Enter the title, pick `photo`, `video`, `graphics` or `code`, and set the date. Newer dates appear first. The filename generated from the title is the URL slug; renaming the file changes the URL.
3. Add a short first-person summary if you have one. Select a cover and enter its **Cover alt text** and optional **Cover caption**, or leave the cover blank for a text-only tile. On photo and graphics projects the cover automatically appears first in the gallery and counts as a shot. No need to add it again. **Full-width tile on home** only affects the homepage.
4. Add gallery images with alt text and optional captions. Project pages show covers and gallery images at their original proportions. Homepage thumbnails and next-project previews crop covers to fit. Gallery images appear two per row on desktop, with any unpaired image on the left, and stack on mobile. Select **Full width** on a gallery image to give it its own full row. For a video project, paste its YouTube or Vimeo URL; the duration is optional. For code, add labeled repository or demo links if available.
5. Add an optional **Write-up**. The editor saves Markdown below the front matter, not HTML. Use the cover or gallery fields for images instead of embedding images in the write-up.
6. Save the entry. Keep **Draft** enabled to exclude it from the site. Once Vercel is connected, every save on `main` triggers a deploy. If it fails, check the build log for the entry and field.

**Out There** works the same way: add an image, alt text, and date; the home page shows the newest 12 published shots. Use JPG, JPEG, PNG, WebP or AVIF originals, ideally 2400–3000 pixels on the long edge. Uploads go to [src/assets/uploads](./src/assets/uploads/) and Astro generates the responsive AVIF and WebP variants at build time.

## Add content by hand

Copy your originals to [src/assets/uploads](./src/assets/uploads/). Create a Markdown file named for the URL slug in [src/content/projects](./src/content/projects/), for example `winter-coast.md`:

```md
---
title: Winter coast
type: photo
date: '2026-12-16'
summary: I spent a few mornings shooting on the coast.
cover: /src/assets/uploads/winter-coast.jpg
coverAlt: Pale morning light breaking over a rocky beach
coverCaption: the coast just after sunrise
---

Optional longer write-up goes here.
```

Use the exact, case-sensitive `/src/assets/uploads/…` path. For gallery items use `image`, `alt`, optional `caption` and `wide`. Video projects need `video.url` and can also use `video.duration`. Links use `label` and `url`. For an Out There shot, create a Markdown entry in [src/content/shots](./src/content/shots/) with `image`, `alt`, `date` and optional `draft`. Run `npm run build` before committing.

## Change site settings

Open **Site settings** in Pages CMS, or edit [settings.yml](./src/content/site/settings.yml). Clear the intro or About body to hide that section; use a blank line between About paragraphs. Add alt text when adding a hero or portrait image. To hide an individual social link, set its value to an empty string (`''`) rather than removing the key. The accent picker only affects small details on the dark background.

## Deploy to Vercel

1. Import `zbeve/zackbeveridge.com` into a Vercel Hobby project with `main` as the production branch. Select **Astro** and leave the build as `npm run build`, output `dist`, and Node version at 26. No server, adapter or environment secrets are needed.
2. Add `zackbeveridge.com` and `www.zackbeveridge.com` in **Settings → Domains**. Configure `www` to redirect to the apex, and apply Vercel’s displayed DNS records at the registrar.
3. After the first deployment, use Pages CMS to publish a project with a cover you want live. Check that the commit puts the image in `src/assets/uploads`, the deployment succeeds, and the project loads an AVIF or WebP from `/_astro/`. Check the deployed home and a representative project in mobile Lighthouse; placeholder images don’t predict performance for real uploads.

The fonts are self-hosted. Their SIL Open Font License notices are in [public/fonts](./public/fonts/).