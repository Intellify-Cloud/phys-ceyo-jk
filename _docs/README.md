# Ceyoni Physio Jekyll Rebuild Notes

This repository contains the Jekyll rebuild of the Ceyoni Physio website.

## Local Workflow

Build the asset bundle:

```bash
npm run bundle
```

Build the Jekyll site:

```bash
bundle exec jekyll build --trace --config _config.yml
```

Run the local development server:

```bash
npm run serve
```

The homepage structure is documented in `_docs/jekyll-rebuild-design-spec.md`. Site copy lives in `_data/sitetext.yml`, reusable markup lives in `_includes`, and the active visual system lives in `_assets/components/_ceyoni.scss`.
