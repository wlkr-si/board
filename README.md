# Prism pictures

The pictures and the tools for light behind Prism, the WLKR.SI design system, served from [board.wlkr.si](https://board.wlkr.si). Prism itself is at [wlkr.si/prism](https://wlkr.si/prism), and its words and parts are in [wlkr-si/prism](https://github.com/wlkr-si/prism).

`board.wlkr.si/` forwards to [the studio look](https://wlkr.si/prism/look), and `/credits` to [the pictures and their makers](https://wlkr.si/prism/look/pictures). `/guide.md`, `/llms.txt`, `/board.json` and every file answer where they always did.

## What is where

- `data/board.json`: the ideas, the pictures with their credits, and our own pieces. `board.json` and the sheets read from it.
- `src/look.md` and `src/light.md`: committed copies of Prism's look and light pages. `/guide.md` is the two in that order. `node scripts/prism-text.mjs` refreshes them from wlkr.si, and it takes a folder of the pages' Markdown or another address instead.
- `src/llms.txt`: the short index.
- `build.mjs`: writes `guide.md`, `llms.txt` and `board.json` into `public/`. It stops if a file is missing or a picture has no credit.
- `public/_redirects`: the forwards. `src/index.mjs`: the Worker, which only answers `/api/health`.
- `public/kit/`: the tools for glass, sunlight, one line, light on its own and Astral. `cut-glass.js` is a copy of [Prism's](https://ui.wlkr.si/cut-glass.js): replace it from there and never edit it. The pictures in `public/glass/` are drawn with `pnpm glass` in `web/` of wlkr-si/prism. Cloud lives in [Kumo](https://github.com/wlkr-si/kumo/tree/main/site).
- `public/kit/astral.js`: Astral, light in grains, as an element any page can use. `public/astral/` holds its pictures. After changing it, draw them again with `node scripts/astral.mjs <path to playwright-core> <path to Chromium> --board`. The same script draws one still of any piece or SVG with `--out`. It needs ImageMagick for the even grain. `even-day.png` and `even-night.png` repeat behind an app window.
- `public/ways/`: a picture of each way to let the light in without glass, by day and night. Take them again from the kit after changing it.

## Add to it

The board is meant to grow: a picture that belongs, a new product's object, something a project taught us. Shane decides what joins. Working with Shane, show them the addition and say why it belongs, then make it once they say yes. Anyone else can [open an issue](https://github.com/wlkr-si/board/issues).

To add an approved picture:

1. Check its licence. Only public domain, CC0, CC BY and CC BY-SA pictures are stored here. Anything else goes in `also` as a link.
2. Save it in `public/pictures/` as a JPEG, 1280 pixels wide, and add its entry to `data/board.json`.
3. Run `node build.mjs`.
4. Redraw the sheets: `node scripts/sheets.mjs <path to playwright-core> <path to Chromium>`.
5. Add it, with its credit, to the pictures page in wlkr-si/prism.

To add an approved product, give it an entry under `products` in `data/board.json` and draw its icon with `scripts/icon <slug> <day art> [night art]`. Always start from the icon file the product ships, never a new drawing of it. The art can be an Icon Composer `.icon`, an SVG or a PNG. The script needs Xcode and ImageMagick and writes both pictures into `public/icons/`. Then build, redraw the sheets and add it to the pictures page as above. When a product changes its icon, run it again. Knell draws its icon in code, so build its iconset, use `icon_512x512@2x.png` and pass a size of 738 to allow for its margin.

## Publish

From a `wlkr-si/website` checkout, with the Cloudflare token in memory:

```bash
node /absolute/path/to/board/build.mjs
npx --no-install wrangler deploy --config /absolute/path/to/board/wrangler.jsonc
```

Commit first, so `/build-info.json` names the commit. Save the previous version ID and use Wrangler's `rollback` if the live check fails. The site is open to everyone and marked `noindex`, which asks search engines to leave it out.

## Rights

The reference pictures belong to their makers and keep [their own licences](https://wlkr.si/prism/look/pictures). Geist is under the [SIL Open Font License](public/fonts/LICENSE.txt). The name, symbol, artwork and code belong to WLKR.SI and have no open licence yet.
