# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install Node.js version (requires mise)
mise install

# Install dependencies
npm install

# Build the site to _site/
npm run build

# Serve locally with live reload
npx @11ty/eleventy --serve

# Format, lint, and organise imports
npx @biomejs/biome check --write .
```

There are no tests.

## Architecture

This is a static blog built with [Eleventy](https://www.11ty.dev/), deployed on Cloudflare Pages.

- **Source**: `src/` — all input files
- **Output**: `_site/` — generated static site (do not edit)
- **Templates**: Liquid (`.liquid`) for layouts and pages; Markdown (`.md`) for posts
- **Global data**: `src/_data/site.json` — site title, description, and URL used throughout templates

### Template hierarchy

`layout.liquid` is the base HTML shell (all CSS lives inline here). `post.liquid` and `page.liquid` both extend `layout.liquid` via the `layout:` frontmatter key. Posts use `post.liquid` by default (set in `src/posts/posts.json`).

The `layout.liquid` conditionally injects `.demo` styles only when rendered content contains `class="demo"` — used for interactive demos embedded in posts. JavaScript for demos lives in `src/assets/js/` and is passthrough-copied to `/assets/js/` (along with `src/robots.txt` and `src/_headers`, configured in `.eleventy.js`).

### Posts

Posts live in `src/posts/` as Markdown files. The filename format is `YYYY-MM-DD-slug.md`. The date in the filename becomes the published date. The URL slug comes from the filename without the date prefix (configured in `src/posts/posts.json` via `"permalink": "/{{ page.fileSlug }}/"` — Eleventy strips the date automatically from `fileSlug`).

Required frontmatter for every post:

```yaml
---
title: Post Title
description: One-sentence description used in meta tags and structured data.
tags: [tag-one, tag-two]
---
```

The `post` tag is automatically applied to all posts via `src/posts/posts.json` and should not be added in individual post frontmatter.

### Tags

Tags appear on posts and are aggregated into tag pages. `src/tags.liquid` renders the tag index at `/tags/`; `src/tag-list.liquid` uses Eleventy pagination over `collections.tagList` to generate one page per tag at `/tags/<tag-name>/`. `tagList` is a custom collection in `.eleventy.js`: the sorted names of every tag used by a post, without the internal `post` tag. Hyphens in tag names are replaced with spaces in the display.

### Eleventy config (`/.eleventy.js`)

Custom filters: `readableDate` (→ "dd MMMM, yyyy", in UTC), `isoDate` (→ ISO 8601). Custom collection: `tagList`. Internal links must end with a trailing slash (`/about/`, not `/about`) — the slashless form costs a redirect. Atom feed is generated at `/feed.atom` for the 10 most recent posts.

### Security headers

`src/_headers` is a Cloudflare Pages headers file (not nginx) that gets copied to the site root. Edit it there — do not create server config files.

### Linting

Biome enforces tabs for indentation and double quotes for JS strings. Run `npx @biomejs/biome check --write .` before committing.
