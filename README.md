# TransitEasy

TransitEasy is a Chrome and Safari extension that shows transit directions for StreetEasy listings.

## Features

- Save a work address in extension storage
- Inject a Google Maps transit iframe into StreetEasy listing pages
- Rebuild automatically during development with WXT

## Development

You need Node and pnpm. The versions are in `mise.toml`, so `mise install` sets up both.

1. Install dependencies:
   `pnpm install`
2. Create your local environment file:
   `cp .env.example .env`
3. Set `WXT_GOOGLE_MAPS_API_KEY` in `.env` to a Google Maps Embed API key.
4. Start the watch build:
   `pnpm dev`
5. In Chrome, open `chrome://extensions`, enable Developer mode, and click Load unpacked.
6. Select the `.output/chrome-mv3-dev` folder in this repository.

The extension will rebuild automatically while `pnpm dev` is running. Use `pnpm build` for a one-off production build in `.output/chrome-mv3`.

## Safari

The Safari app lives in `safari/`, an Xcode project that wraps the extension built into `.output/safari-mv2`. Building it requires a Mac with Xcode.

1. Build the extension:
   `pnpm build:safari`
2. Open the Xcode project:
   `pnpm open:safari`
3. Select the `TransitEasy (macOS)` scheme and choose Product > Archive. A plain Run or Build leaves the extension out of the app.

Run `pnpm build:safari` before every archive. It also passes the version from `package.json` to Xcode, so don't set the version there.

## Releasing

Every PR needs a changeset, which is a small file in `.changeset/` that sets the version bump and release note:

- If users will notice the change, run `pnpm changeset`, choose the bump and describe the change for them.
- If they won't (docs, CI, refactors), run `pnpm changeset add --empty`.

Commit the file with your change. To release:

1. Merge your PRs into `main`.
2. Merge the `chore: release` PR that GitHub Actions keeps up to date.
3. GitHub Actions tags the version, creates the GitHub release, and uploads the extension to App Store Connect and the Chrome Web Store.
4. In App Store Connect, select the new build and submit it for review.
5. In the Chrome Developer Dashboard, open TransitEasy and submit the new draft for review.

If an upload fails, run the Release workflow by hand and choose the store to upload the current version to. Chrome only accepts each version once.

## Build caching

[Turborepo](https://turborepo.dev) can skip a build when nothing it depends on has changed. Put `turbo run` before the script name to use it, such as `pnpm turbo run build:safari`. It works for `build`, `build:safari`, `lint` and `format:check`, which are set up in `turbo.json`.

- CI uses it to skip the Safari app build.
- Run `pnpm check:safari` without `turbo run`. Only CI tells Turborepo the Xcode version, so a cached local result could miss an Xcode update.
- Plain `pnpm build` and `pnpm build:safari` always build. Releases use these, so they never contain a cached build.
- If a build starts to depend on a new environment variable or a file outside the repository, add it to `turbo.json`. Otherwise Turborepo can reuse an outdated build.

## Scripts

- `pnpm dev` - start the WXT dev server
- `pnpm build` - create a production build
- `pnpm build:safari` - build the extension for the Safari app
- `pnpm check:safari` - check that the macOS app builds, after `pnpm build:safari`
- `pnpm open:safari` - open the Safari app in Xcode
- `pnpm changeset` - add a changeset to your PR
- `pnpm zip` - package the extension
- `pnpm lint` - run oxlint
- `pnpm lint:fix` - fix lint issues
- `pnpm format` - format the code
- `pnpm format:check` - check formatting

## Demo

1. Select an address to use for work.
   ![Popup for the extension](https://i.imgur.com/VqvDvkU.png)
2. Scroll down on StreetEasy
   ![iframe that shows how it works](https://i.imgur.com/C0Ns7yf.png)

## Stack

- SolidJS
- WXT
- Tailwind CSS
- daisyUI
- Google Maps Embed API
- Changesets
