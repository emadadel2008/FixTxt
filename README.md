# FixTxt

[![Netlify Status](https://api.netlify.com/api/v1/badges/cb0145ea-6dfa-4400-b8d8-e3e00f4cc98f/deploy-status)](https://app.netlify.com/sites/fixtxt/deploys)

FixTxt is a web tool that helps you fix your Right-to-Left (RTL) text when you mix it with Left-to-Right (LTR) characters, or vice-versa.

Clear formatting removes all asterisks (`*`) and Unicode bidirectional control characters. RTL, LTR, Auto-detect and Auto-fix on paste use the same cleanup before applying text direction; when lines are selected, direction fixes affect only those lines. Blank lines are left unwrapped, and existing line endings are preserved.

Copy reports success only after the clipboard write succeeds, with a notification when there is nothing to copy or clipboard access fails.

https://fixtxt.netlify.app/

## Development

Use a current Node.js LTS version (24 or 26 recommended). The supported runtime
ranges are 20.19+, 22.13+, or 24+; odd-numbered releases below 24 are not supported.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npm start
```

Yarn Classic is also supported: use `yarn install --frozen-lockfile` and the
equivalent Yarn scripts. Keep both lockfiles updated when changing dependencies.

For static hosting, run `npm run export` instead of starting a Next.js server and
publish the generated `out` directory. GitHub Actions builds automatically use
static export with the `/FixTxt` base path. After a static export, run
`npm run build` again before using `npm start`.

The app uses the Pages Router with Next.js 16, React 19, and Material UI 9.
ESLint stays on the latest compatible 9.x release because the React, import,
and accessibility plugins used by `eslint-config-next` do not yet support
ESLint 10. Dependency versions are pinned in `package.json`.
TypeScript 6 is installed only to satisfy the lint tooling's supported peer
range (below 6.1); the application remains JavaScript.

## Emad Cloud theme

The website adapts the existing Emad Cloud house style: near-black navy
backgrounds, yellow highlights, and red-to-purple-to-blue neon borders.
The palette is centralized in `styles/theme.js`. Cairo and IBM Plex Sans/Arabic
fonts are self-hosted through Fontsource, without runtime Google Fonts requests.
The editor supports keyboard focus and stacks its split-view panes on small
screens.
