# WLKR.SI board

[![Part of WLKR.SI](https://wlkr.si/badge.svg)](https://wlkr.si)

How things from WLKR.SI look and feel, on one link for people and agents: [board.wlkr.si](https://board.wlkr.si).

Point an agent at it with: `Read https://board.wlkr.si/guide.md before you design anything.`

## What is where

- `data/board.json`: the ideas, the pictures with their credits, and our own pieces. The page, the guide, the credits and the sheets all read from it.
- `src/guide.md`: the guide agents read. `src/llms.txt`: the short index.
- `build.mjs`: writes the page, guide, credits and public `board.json` into `public/`. It stops if a file is missing, a picture has no credit, or the page loads anything from another site. The order of the wall is here too.
- `src/index.mjs`: the Worker. It sends the guide instead of the page when a visitor asks for Markdown.
- `public/kit/`: the glass and light tools.

## Add a picture

1. Check its licence. Only public domain, CC0, CC BY and CC BY-SA pictures are stored here. Anything else goes in `also` as a link.
2. Save it in `public/pictures/` as a JPEG, 1280 pixels wide, and add its entry to `data/board.json`.
3. Place it on the wall in `build.mjs` and run `node build.mjs`.
4. Redraw the sheets: `node scripts/sheets.mjs <path to playwright-core> <path to Chromium>`.

## Publish

From a `wlkr-si/website` checkout, with the Cloudflare token in memory:

```bash
node /absolute/path/to/board/build.mjs
npx --no-install wrangler deploy --config /absolute/path/to/board/wrangler.jsonc
```

Commit first, so `/build-info.json` names the commit. Save the previous version ID and use Wrangler's `rollback` if the live check fails. The page is marked `noindex`: it is open to anyone with the link and kept out of search.
