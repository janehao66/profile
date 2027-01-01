# Portfolio

A single-page professional profile built with Angular 21.

## Make it yours

- `src/app/profile.ts`: all the text, roles, projects, skills and links
- `src/index.html`: page title and search description
- `public/`: add your photo here, then set `photo` in `profile.ts` to its filename
- `src/styles.css`: colours and base type styles

## Commands

- `npm start`: run locally at http://localhost:4200
- `npm test`: run the unit tests
- `npm run build`: production build into `dist/`

## Deployment

Every push to `main` runs the tests, then builds and deploys the site to https://janehao66.github.io/profile/ using `.github/workflows/deploy.yml`.
