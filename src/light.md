# Light

One page of [Prism](https://wlkr.si/prism.md), the WLKR.SI design system.

How to make each kind of light, and when. First decide [whether light belongs at all](https://wlkr.si/prism/look.md#does-light-belong). Use one kind, once per page or picture, and keep everything around it bare.

| You have | Use |
| --- | --- |
| A name, a symbol or a product's object | [Glass](#glass) |
| A place, a thing or a time of day | [Sunlight](#sunlight) |
| Many small pieces that make one thing | [Cloud](#cloud) |
| Something that measures, writes, connects or explains | [One line](#one-line) |
| A banner or a cover that needs atmosphere | [Light on its own](#light-on-its-own) |
| Something that should feel like a night sky | [Astral](#astral) |
| An app window that feels too flat | [Astral, behind an app](#behind-an-app) |

Three rules cover all of them:

- **No text on it.** The even grain and the faint highlight behind an app are the only exceptions.
- **Motion follows the light.** It answers the pointer or the scroll, then rests and stops drawing. With reduced motion, show the finished still.
- **Finish day and night.** By day, light tints white. By night, it glows out of black.

## Glass

[Day](https://board.wlkr.si/glass/bach-bench-day.jpg), [night](https://board.wlkr.si/glass/bach-bench-night.jpg), [live](https://bach.wlkr.si)

For one object. It is clear crystal, cut on both faces, lit from the upper left, and it throws its rainbows to the lower right.

There is one glass, and it is [Cut glass](https://wlkr.si/prism/web/components/cut-glass). Use it as it is and never write another renderer. To improve the glass, improve it there.

- **In React,** install the component: `npx shadcn@latest add https://ui.wlkr.si/r/cut-glass.json`
- **Anywhere else,** save [cut-glass.js](https://ui.wlkr.si/cut-glass.js) with your site and put an SVG inside `<wlkr-glass>`. Each path is one piece of glass. [A working example](https://board.wlkr.si/kit/example.html).
- **For a still,** such as a share card or a wallpaper, run `pnpm glass --help` in the web folder of [the Prism repository](https://github.com/wlkr-si/prism).

Cut shapes the way the letters in the name are cut: pointed ends, and two sides meeting in a ridge. Rainbows come from flat facets. Stars, rings and slim shapes work too. Deep inner corners, like the top of a heart, can show rough facets.

Leave about one height of empty page around it for the light, on nearly white or nearly black. Glass starts at about 200 pixels wide. Anything smaller is flat. It draws only while the light moves, and sets its own detail for slower devices.

An object can do what its product does. On the Bach Bench home page, glass bars rise and fall with the notes that are playing.

## Sunlight

[Day](https://board.wlkr.si/ways/sunlight-day.jpg), [night](https://board.wlkr.si/ways/sunlight-night.jpg), [live](https://board.wlkr.si/kit/ways/sunlight.html)

A plain white room or object, lit through a window. The light splits into colour at its edges and moves with the pointer. The example is a small office, and nothing in it has a colour of its own.

To light your own scene, save [sunlight.html](https://board.wlkr.si/kit/ways/sunlight.html) with [room.json](https://board.wlkr.si/kit/ways/room.json), [room.h](https://board.wlkr.si/kit/ways/room.h), [light.cpp](https://board.wlkr.si/kit/ways/light.cpp) and the three maps ([0](https://board.wlkr.si/kit/ways/map-0.webp), [1](https://board.wlkr.si/kit/ways/map-1.webp), [2](https://board.wlkr.si/kit/ways/map-2.webp)), then:

1. Build the scene from boxes in `room.h`, in metres, with one window. Keep the window's place the same in `light.cpp` and in `pane`.
2. Compile it. Add `-fopenmp` where the compiler has it, or this is slow.
3. Run it twice: once for the boxes, once for the maps. The numbers are the size, the samples, where the camera is, where it looks and how wide it sees.
4. Turn the three `.ppm` files into `.webp`.
5. Put the same camera in the page. `down` is the tangent of half the angle, and `across` is that times the width over the height.

```sh
c++ -std=c++17 -O3 -ffast-math light.cpp -o light
./light boxes > room.json
./light maps 2400 1286 420 1.9 1.45 6.6 -0.35 1.25 -0.9 33.4 0 0 map
```

## Cloud

[Day](https://board.wlkr.si/ways/cloud-day.jpg), [night](https://board.wlkr.si/ways/cloud-night.jpg), [live](https://kumo.wlkr.si)

Many small points. They open as a cloud, with colour at the edge the way real clouds have it, and gather into the thing itself.

Kumo is the worked example, and [its code](https://github.com/wlkr-si/kumo/blob/main/site/cloud.ts) is open. Its points are the product's own scan, so use real material here too. Show a still picture first, because points take a moment to load, and send phones fewer of them.

## One line

[Day](https://board.wlkr.si/ways/line-day.jpg), [night](https://board.wlkr.si/ways/line-night.jpg), [live](https://board.wlkr.si/kit/ways/line.html)

One unbroken stroke that draws the subject. Light falls from the part that matters. Let the line do a job, such as measuring, joining or pointing.

[line.html](https://board.wlkr.si/kit/ways/line.html) is one file with nothing else to load. `walk` is the stroke, corner by corner, and `lit` lists the parts light can fall from. Write level parts from left to right and upright parts from bottom to top. Click it to move the light.

## Light on its own

For atmosphere: a banner, a cover, a background with nothing on top. It has no object in it and no text over it. Three pieces are ready at 3000 × 1000:

- **Ribbon.** Light folding over itself, with colour only at the folds. [Light](https://board.wlkr.si/light/ribbon-light.png), [dark](https://board.wlkr.si/light/ribbon-dark.png)
- **River.** One band crossing the page from corner to corner. [Light](https://board.wlkr.si/light/river-light.png), [dark](https://board.wlkr.si/light/river-dark.png)
- **Veil.** Light folded like thin cloth. [Light](https://board.wlkr.si/light/veil-light.png), [dark](https://board.wlkr.si/light/veil-dark.png)

To draw a new one, run [refraction.mjs](https://board.wlkr.si/kit/refraction.mjs) with Node and `sharp`. Start from [the settings for the six pieces](https://board.wlkr.si/kit/refraction-pieces.json) and change `seed`.

## Astral

Light in grains, for work that should feel like a night sky. [Try it live](https://board.wlkr.si/kit/astral.html), with a slider for the level.

The grain is the light itself. Each grain is one ray that bent through a surface, split into colour and landed. Where many land together they add up to white. At the edges they come apart, blue on one side and red-orange on the other. A noise picture laid over a gradient is a different thing and looks it.

Leave out planets, rings and drawn stars. The sky is the feeling, and the light is the subject.

The level is how long the light was left to land:

| Level | What you see | Choose it when |
| --- | --- | --- |
| **1 Trace** | A few specks, and the shape is only a hint. [Day](https://board.wlkr.si/astral/level-1-day.webp), [night](https://board.wlkr.si/astral/level-1-night.webp) | The page should stay almost empty. |
| **2 Dust** | The shape, mostly in the dark. [Day](https://board.wlkr.si/astral/level-2-day.webp), [night](https://board.wlkr.si/astral/level-2-night.webp) | The light is company for something else. |
| **3 Haze** | The whole shape, with colour at its edges. [Day](https://board.wlkr.si/astral/level-3-day.webp), [night](https://board.wlkr.si/astral/level-3-night.webp) | Start here. Banners, covers and first screens. |
| **4 Glow** | Bright folds, and grain everywhere around them. [Day](https://board.wlkr.si/astral/level-4-day.webp), [night](https://board.wlkr.si/astral/level-4-night.webp) | The light is the picture. |
| **5 Blaze** | Almost solid light, with grain left at the edges. [Day](https://board.wlkr.si/astral/level-5-day.webp), [night](https://board.wlkr.si/astral/level-5-night.webp) | One big moment, such as a launch or a poster. |

Three pieces are ready at 3000 × 1000:

- **Trail.** One long line leaving a bright fold. [Day](https://board.wlkr.si/astral/trail-day.webp), [night](https://board.wlkr.si/astral/trail-night.webp)
- **Swoop.** Light dipping and rising again. [Day](https://board.wlkr.si/astral/swoop-day.webp), [night](https://board.wlkr.si/astral/swoop-night.webp)
- **Kite.** Two sheets of light crossing at a point. [Day](https://board.wlkr.si/astral/kite-day.webp), [night](https://board.wlkr.si/astral/kite-night.webp)

For a live one, save [astral.js](https://board.wlkr.si/kit/astral.js) with your site:

```html
<script type="module" src="/astral.js"></script>
<wlkr-astral piece="kite" level="3"></wlkr-astral>
```

Put an SVG inside it and the light fills that shape instead. Any level from 1 to 5 works, such as 2.5, and changing it adds or removes grains. It takes day or night from the page colour. To draw a still at any size, use the script in [the board repository](https://github.com/wlkr-si/board). It needs Node and draws in a Chromium of its own:

```sh
git clone https://github.com/wlkr-si/board.git
cd board
npm install --prefix . --no-save playwright-core
npx playwright-core install chromium
chromium=$(node -p 'require("playwright-core").chromium.executablePath()')
node scripts/astral.mjs playwright-core "$chromium" --piece kite --level 3 --out kite.webp
```

It draws night, 3000 × 1000. Change that with `--theme day`, `--width` and `--height`.

### Behind an app

An app window can stand on the grain instead of flat black or white. Here it has no shape and no bright spot. Every grain lands anywhere with equal chance, so the window still reads as black and feels like a material up close. It is part of the surface, so it does not use up the page's one light. [Shatter](https://github.com/wlkr-si/shatter) is the worked example: [its Library](https://board.wlkr.si/screens/shatter-dark.webp).

1. Save [even-night.png](https://board.wlkr.si/astral/even-night.png) and [even-day.png](https://board.wlkr.si/astral/even-day.png) with your app. They are drawn at full strength, which is far too strong on its own.
2. Repeat the picture across the whole window at 512 × 512 points, from the top left, so each grain is one pixel on a Retina screen. Never stretch or blur it.
3. Fade it to 43%. Shane chose that by eye in the open app, and called this kind of grain Whisper. On a site, give it a layer of its own behind the page: `background: url(even-night.png) 0 0 / 512px; opacity: 0.43`.
4. Keep it still. Keep menus, fields, cards and pictures solid, so they sit on it.
5. Draw the window plain when the person asks for more contrast.

One faint highlight can join it where there is room, such as an empty page, a card or the main menu. Leave it out of lists and small menus.

- Use [Shatter's two sizes](https://github.com/wlkr-si/shatter/tree/main/app/assets/astral), `page` and `card`.
- Or draw your own. Set up [the script](#astral), then run `node scripts/astral.mjs playwright-core "$chromium" --piece facet --level 3.8 --clear --out facet.png`. By day, use `--theme day` and level 4.4.
- Pin it to the lower right corner and fade it to 45%.

Text may stand on both, as long as it keeps 4.5 to 1. Check the lightest grey over the brightest part.

**Judge both in the open app.** A screenshot shrinks to fit a chat or a page, which blends the grains and makes them look two to four times calmer than they are. When a strength needs Shane's eye, put a slider in the app and let Shane set it there.
