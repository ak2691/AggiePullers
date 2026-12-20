# Contributing

**The one rule: don't work on `main`.** Make a branch, and open a pull request when you're done.

```bash
git switch main
git pull
git switch -c your-branch-name
# make your changes and commit them
git push -u origin your-branch-name
```

Then open the pull request on GitHub. Write whatever you want in it. Merging to `main` updates the live site.

## Good to know

- Try not to change a lot of things outside what you're working on. If you do, mention it in the team chat.
- `npm run format` and `npm run build` catch most problems before you push.
- Wrap internal links and images in `url()`, like the homepage does. Without it they work on your computer but break on the live site.
- The repo is public, so leave out passwords, personal phone numbers and anything confidential.
- Check names, numbers and sponsors with the team before they go live.

Who's working on what: [docs/ROLES.md](docs/ROLES.md). The look so far: [docs/design-direction.md](docs/design-direction.md).
