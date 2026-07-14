# foxtrot47.dev

A small static personal website built with Astro and deployed to GitHub Pages.

## Local development

```sh
npm install
npm run dev
```

The development server prints its local URL after startup.

## Editing content

- Home page: `src/pages/index.astro`
- About page: `src/pages/about.astro`
- Journal entries: `src/content/journal/`
- Project entries: `src/content/projects/`
- Shared colors and spacing: `src/styles/tokens.css`
- Shared site styles: `src/styles/global.css`

## Adding project screenshots

Project media belongs under `public/projects/<project>/`. The initial site uses clearly labelled placeholders so no generated image can be mistaken for a real screenshot.

When adding an image:

1. Export an optimized WebP, AVIF, PNG, or JPEG.
2. Use a descriptive filename.
3. Replace the relevant `ProjectPlaceholder` usage.
4. Add accurate alternative text describing what is visible.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when `main` is pushed. Before the first deployment:

1. Create or choose the GitHub repository and push this project to `main`.
2. In the repository settings, open **Pages** and choose **GitHub Actions** as the source.
3. Keep `public/CNAME` set to `foxtrot47.dev`.
4. Configure the apex and `www` DNS records using GitHub's current custom-domain documentation.
5. Verify the custom domain in GitHub and enable HTTPS after DNS has propagated.

The Astro `site` setting already uses `https://foxtrot47.dev`, and no repository-path `base` is configured because the custom domain is canonical.

References:

- [Astro: Deploy to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [GitHub: Configure a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

## Privacy

The site has no analytics, cookies, contact form, or server-side runtime. Public contact is limited to the approved email address and GitHub profile.
