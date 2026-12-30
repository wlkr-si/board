# Prism pictures

This board holds the pictures and the tools for light behind Prism, the WLKR.SI design system. The look itself, and everything else about Prism, is written in [wlkr-si/prism](https://github.com/wlkr-si/prism) and read at [wlkr.si/prism](https://wlkr.si/prism). Change the words there. Read `README.md` for how this site is built and published.

- The board grows with time, and Shane decides what joins it. Show Shane any addition or removal with the reason, and make it once they say yes. Fixing a broken link, a credit or a typo needs no approval.
- Every picture has a maker, a source and a licence that allows hosting.
- Show each product by its real icon, drawn from the file it ships. Never draw a stand-in, in glass or anything else.
- Each fact has one home: `data/board.json` for pictures and ideas, wlkr-si/prism for the words. `src/look.md` and `src/light.md` are copies: refresh them with `node scripts/prism-text.mjs` and never edit them.
- Every address stays. `/` and `/credits` forward to Prism's pages, and every file keeps answering where it is.
