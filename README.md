# practice-app: Tip Splitter

The project you'll use in every lab. It's deliberately tiny: a few functions, some tests, a linter and a build step. That's all a real CI/CD pipeline needs to have something to do. helloooo

## Commands

| Command | What it does | Used in |
|---|---|---|
| `npm ci` | Installs exact dependencies from `package-lock.json` | CI |
| `npm test` | Runs the unit tests in `test/` (Node's built-in test runner) | Module 04+ |
| `npm run lint` | Checks code style and syntax (`scripts/lint.js`) | Module 04+ |
| `npm run build` | Builds the website into `dist/` | Module 06+ |

To see the site locally after building:

```bash
npx serve dist
```

(or open `dist/index.html` through any static server; browsers block ES modules from `file://`).

## Layout

```
src/tip.js          the app logic
test/tip.test.js    unit tests
scripts/lint.js     a minimal linter (real projects use ESLint)
scripts/build.js    builds dist/ for deployment
public/index.html   the web page
```
