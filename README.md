# Portfolio

A professional profile site built with Angular 21.

## Make it yours

- `src/app/profile.ts`: all the text and links. `PROFILE` fills the Home page; `PAGES` fills Community, Articles, Travel and Vlogs
- `src/index.html`: page title and search description
- `public/`: add your photo here, then set `photo` in `profile.ts` to its filename. Swap each page's hero the same way with `image`
- `src/styles.css`: colours and base type styles

## Commands

- `npm start`: run locally at http://localhost:4200
- `npm test`: run the unit tests
- `npm run build`: production build into `dist/`

## Deployment

Every push to `main` runs the tests, then builds and deploys the site to https://janehao66.github.io/profile/ using `.github/workflows/deploy.yml`. The workflow also copies `index.html` once per page so that links straight to a page work; if you add a page, add its path there too.

## Search engines and AI

The site asks search engines not to list it and AI companies not to use it:

- `src/index.html`: the `robots` and `tdm-reservation` tags, which apply to every page. Remove `noindex` and `nosnippet` if you want the site to appear in search results.
- `public/robots.txt`: crawler rules. Crawlers only read this file at the root of a domain, so it has no effect at `janehao66.github.io/profile/`. To make it work, use a custom domain for this site, or also put a copy in a repository named `janehao66.github.io`.

These are requests. Well-behaved crawlers follow them, but they cannot stop a scraper that ignores them.
