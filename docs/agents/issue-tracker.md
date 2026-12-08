# Issue tracker: GitHub Issues

Everyone is open source, so work is tracked in public on **GitHub Issues** at `everyonesradio/community` (and each product's own repo). `gh` is the CLI.

- When a skill says **publish to the issue tracker**, open a GitHub issue in this repo (or the product's repo if the work is product code). Use the labels in `triage-labels.md`.
- When a skill says **fetch the ticket**, read the issue the user gave (`gh issue view <n>` or `gh api repos/everyonesradio/community/issues/<n>`).
- Branch names: `TS-<id>/<slug>` from the Notion Project Plan ticket, e.g. `TS-115/fix-links` (see `.cursor/rules/new-work-git-branch.mdc`). The GitHub issue goes in the PR body.
- PR titles: short Title Case; link the issue in the body (`Closes #123`).

**Issues and PRs from outside are welcome** and are a request surface: API submissions (`api-index`), product ideas, bug reports. Triage them; don't ignore them.

Private planning (consulting clients, partnerships, money) never goes in public issues.
