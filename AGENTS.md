# Agent Instructions

## Pull Requests

- PR titles must follow conventional commit format, such as `fix: handle Safari without requestIdleCallback`.
- Every PR includes a changeset, committed with the change:
  - Users will notice the change: `pnpm changeset add --patch transit-easy --message "<release note>"`, or `--minor` / `--major` for a bigger bump. Write the note for people who use the extension: what is different for them.
  - Users won't notice (docs, CI, refactors, tooling): `pnpm changeset add --empty`.
- GitHub Actions writes the `chore: release` PR, `CHANGELOG.md` and the version in `package.json`. Change them by adding changesets.
