# Muz Apps

The public front page for Muz's apps, on GitHub Pages. Plain TypeScript with no framework, compiled by `tsc`. A merge to `main` is a release.

- `src/apps.ts`: every app and category. Adding an app is normally one entry here and its pictures.
- `src/list.ts` and `src/detail.ts`: the two pages. `src/search.ts`: search. `public/`: copied as it is.
- `public/sw.js` makes the page open at its newest version, because GitHub Pages lets browsers reuse old files for ten minutes. It stores nothing itself. Never rename or delete it: devices that have it would keep the old one.

## Entries come from each app's help
- Take the benefits, features and screenshots from the app's own help, in its words, so that the two match. If the help has none, use the app's README and what the app shows, and tell Muz the help needs them.
- When an app's help changes, update its entry.
- Where a help has no clean picture, take one from the app's demo with the demo bar hidden in the browser that takes it. Never change the app for this.
- The 4x4 game's pictures show the white LandCruiser on the 4WD test track, without the camper trailer. Each of the main ones has about three obstacles in it. Others show the bikes, other vehicles, mud and bush.
- `status` is `Beta` below version 1.0 and `Released` from 1.0. Check it against the app's version whenever you change its entry.
- Muz wants the own-risk, no-support notice (`src/notice.ts`) on the list and on every app's page. Keep it.
- `public/terms.html` is the terms for every app, and the apps link to it, so never rename it. `terms.js` in muz-simple-apps shows its text inside four apps by reading `main li`, so keep each term a list item inside `<main>`. Update its date when its words change.

## Rules
- This repo is public. No personal details, real people's names, real balances, keys or codes, in text, pictures, commits or pull requests. "Muz" and made-up data are fine.
- Nothing is loaded from other sites, and nothing is saved on the device. Keep the Content Security Policy.
- Only list an app that is live and fit for strangers to use.
- Never rename the repo or an app's `id`: links people have saved would break.
- Australian English. As little code as possible. Ask Muz before adding features.

## Every change
1. Raise the version in `package.json`.
2. Run `npm run check`. After adding an app, also run `npm run links`.
3. Look at the changed page at phone, iPad and desktop size.
4. Open a pull request. `main` needs a green `test` check.
