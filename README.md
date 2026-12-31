# UYCF website

The site is built with Astro and published as a static site.

## Local development

```sh
npm install
npm run dev
npm run build
```

The production build is written to `dist/`.

## Blog editing with Pages CMS

Blog posts are Markdown files in `src/content/blog/`. The root `.pages.yml` configures the Pages CMS collection and its blog image library. Astro validates the content fields in `src/content.config.ts` and generates the blog index and article pages from these files.

1. Open [Pages CMS](https://app.pagescms.org/) and sign in with GitHub.
2. Connect the `kaggwetarzanmark/uycf` repository and select the `main` branch.
3. Open **Blog posts** to create or edit entries. New entries start as drafts; turn off **Keep as draft** to publish them in the next site build.
4. Add featured images through the image field. Uploads are saved under `public/assets/blog/` and served from `/assets/blog/`.
5. Save changes to GitHub. Cloudflare Pages should build the connected branch with `npm run build` and publish the `dist/` directory.

Each post needs a title, category, publication date, summary, featured image, and image description. Article content is written in the Markdown editor. New posts are not marked as sample previews by default; the existing sample entries are marked so their preview notice appears only while they remain in the collection.
