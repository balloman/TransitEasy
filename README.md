# TransitEasy

TransitEasy is a Chrome extension that shows transit directions for StreetEasy listings.

## Features

- Save a work address in extension storage
- Inject a Google Maps transit iframe into StreetEasy listing pages
- Rebuild automatically during development with WXT

## Development

1. Install dependencies:
   `pnpm install`
2. Create your local environment file:
   `cp .env.example .env`
3. Set `WXT_GOOGLE_MAPS_API_KEY` in `.env` to a Google Maps Embed API key.
4. Start the watch build:
   `pnpm dev`
5. In Chrome, open `chrome://extensions`, enable Developer mode, and click Load unpacked.
6. Select the `.output` folder in this repository.

The extension will rebuild automatically while `pnpm dev` is running. Use `pnpm build` for a one-off production build.

## Safari

The Safari app lives in `safari/`, an Xcode project that wraps the extension built into `.output/safari-mv2`. Building it requires a Mac with Xcode.

1. Build the extension:
   `pnpm build:safari`
2. Open the Xcode project:
   `pnpm open:safari`
3. Select the `TransitEasy (macOS)` scheme and choose Product > Archive. A plain Run or Build leaves the extension out of the app.

Run `pnpm build:safari` before every archive. It also passes the version from `package.json` to Xcode, so don't set the version there.

## Releasing

1. Run `pnpm changeset` in each PR that users should hear about, and commit the file it creates.
2. When you are ready to release, merge the `chore: release` PR that GitHub Actions keeps up to date.
3. GitHub Actions tags the version, creates the GitHub release and uploads the macOS app to App Store Connect.
4. In App Store Connect, select the new build and submit it for review.

If an upload fails, run the Release workflow by hand to upload the current version again.

## Scripts

- `pnpm dev` - start the WXT dev server
- `pnpm build` - create a production build
- `pnpm build:safari` - build the extension for the Safari app
- `pnpm open:safari` - open the Safari app in Xcode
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
