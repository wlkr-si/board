# Prism

**Start at [wlkr.si/brand](https://wlkr.si/brand).** It says what every WLKR.SI project keeps and how a project chooses its look. Come here when the answer is the studio look. A project with its own world follows its own `DESIGN.md` instead.

Prism is the WLKR.SI design system: how the studio look feels. WLKR Prism is its full name. This guide is for any agent designing, building, writing or drawing something in that look: an app, a site, a component, a picture, a post. Shane Walker approved the look on 22 December 2026 and named it the day after.

It is a feeling, not a rule book. The pictures carry more than the words, so look first. Follow the feeling and solve the problem your own way. Where a project has a `DESIGN.md`, or Shane says otherwise, that comes first.

| Name | What it is |
| --- | --- |
| [WLKR.SI](https://wlkr.si) | The studio |
| [Brand](https://wlkr.si/brand) | The front door: what every project keeps, how to choose a look, and the logo |
| Prism | The design system: how the studio look feels, shown on this board |
| [wlkr/ui](https://ui.wlkr.si) | The framework: the components, type, colours and spacing that Prism is built with |
| [Studio standards](https://github.com/wlkr-si/.github/blob/main/docs/STANDARDS.md) | How the studio works, which includes making Prism better with every project |

**The name does not mean glass.** A prism is a plain, clear thing that something lovely comes out of, and that is the feeling to aim for. Most work in Prism has no glass, no rainbow and no triangle in it.

## Start

1. **Look at three pictures.** [Our own work]({{site}}/sheets/ours.jpg), [references by day]({{site}}/sheets/day.jpg) and [references by night]({{site}}/sheets/night.jpg). You are ready when you can say in one sentence what they share.
2. **Read** The idea and Interface below, then the sections your job touches.
3. **Build the interface from wlkr/ui**, as it is.
4. **Decide whether light belongs.** Use it at most once per page or picture, when it says something true about the product. Choose one of the four ways to let it in, and keep everything around it bare. A plain page is finished without it.
5. **Check it** against the questions at the end, using real screenshots in light, dark and phone.

If you cannot open images, [board.json]({{site}}/board.json) describes every picture in words.

## The idea

**Take away until the light gets in.**

The interface is bare, white and quiet. The wonder comes from light doing something real around it: passing through, bending, landing. Shane's own words for it are light, airy, cloudy, refraction, prism, glass, liquid, elvish, Rivendell, artisan and refined. It should feel made by one person with care.

{{ideas}}

## Interface

Everything a person reads, presses or types into comes from [wlkr/ui](https://ui.wlkr.si). Agents should read [its guide](https://ui.wlkr.si/llms.txt) for setup and components.

- Use its components, type, corners and spacing unchanged. The look lives around the interface, in light and composition.
- The page is `#ffffff` with `#010101` text by day, and `#010101` with `#f7f7f7` text by night. Type is Geist. The one accent is `#33f282`.
- Space does the grouping. wlkr/ui draws no outlines and no shadows, so a layout that needs a box usually needs more room.
- If a part is missing, make it plain, in the same tokens, and tell Shane so it can join wlkr/ui.
- Without React, take the colours, type, spacing and corners from [the theme](https://ui.wlkr.si/r/theme.json) and match the components by eye.

See it on real pages: [wlkr/ui by day]({{site}}/screens/wlkr-ui-light.jpg) and [by night]({{site}}/screens/wlkr-ui-dark.jpg), [wlkr.si by day]({{site}}/screens/wlkr-si-light.jpg) and [by night]({{site}}/screens/wlkr-si-dark.jpg).

## Day and night

Light mode is the core. Design it first, then turn the lights off: same layout, same objects, same words. By day, light tints white and glass has a soft shadow. By night, the shadow goes and the light glows. Both have to be finished before the work is.

## Ways to let the light in

Light is a choice. A page has at most one place where white light splits into colour, and only when that says something true about the product. Kumo makes a room out of points, so it opens as a cloud. A settings page needs no light at all. Glass is only one way to do it. Choose the one that comes out of the product, use it once, and keep everything around it bare.

| Way | What it is | Choose it when |
| --- | --- | --- |
| **Glass** | One clear object that bends what is behind it. [Day]({{site}}/glass/bach-bench-day.jpg), [night]({{site}}/glass/bach-bench-night.jpg), [live](https://bach.wlkr.si) | The product is about glass or light, or one object says it all. |
{{ways}}

If none of them fits, find a fifth: real light, doing something true to the product. Show Shane before it ships.

### Glass

For a thing: a name, a symbol, a product's object. It is clear crystal, cut on both faces, lit from the upper left, and throws its rainbows to the lower right. Rainbows come from flat facets, so cut shapes the way the letters in the name are cut: pointed ends and two sides meeting in a ridge. Stars, rings and slim shapes work too. Deep inner corners, like the top of a heart, can show rough facets.

An object can do what its product does. On the Bach Bench home page, [glass bars]({{site}}/glass/bach-bench-day.jpg) rise and fall with the notes that are playing.

There is one glass, and it is [Cut glass](https://ui.wlkr.si/components/cut-glass) in wlkr/ui. Use it as it is and never write another renderer; to improve the glass, improve it there. In React, install the component. Anywhere else, save [cut-glass.js](https://ui.wlkr.si/cut-glass.js) with your site and put an SVG inside `<wlkr-glass>`, as [kit/example.html]({{site}}/kit/example.html) does. Each path is one piece of glass. Leave about one height of empty page around it for the light, on nearly white or nearly black.

It draws only while the light moves, and sets its own detail for slower devices. For a still picture, such as a share card or a wallpaper, run `pnpm glass --help` in the [wlkr/ui repository](https://github.com/wlkr-si/ui).

### Sunlight

[kit/ways/sunlight.html]({{site}}/kit/ways/sunlight.html) lights a small office, by day and night. Nothing in it has a colour of its own. To light your own scene, save it with [room.json]({{site}}/kit/ways/room.json), [room.h]({{site}}/kit/ways/room.h), [light.cpp]({{site}}/kit/ways/light.cpp) and the three maps beside it ([0]({{site}}/kit/ways/map-0.webp), [1]({{site}}/kit/ways/map-1.webp), [2]({{site}}/kit/ways/map-2.webp)), then:

1. Build the scene from boxes in `room.h`, in metres, with one window. Keep the window's place the same in `light.cpp` and in `pane`.
2. Compile with `c++ -std=c++17 -O3 -ffast-math light.cpp -o light`. Add `-fopenmp` where the compiler has it, or this is slow.
3. Run `./light boxes > room.json`, then `./light maps 2400 1286 420 1.9 1.45 6.6 -0.35 1.25 -0.9 33.4 0 0 map`. The numbers are the size, the samples, where the camera is, where it looks and how wide it sees. Turn the three `.ppm` files into `.webp`.
4. Put the same camera in the page. `down` is the tangent of half the angle, and `across` is that times the width over the height.

### Cloud

[Kumo](https://kumo.wlkr.si) is the worked example, and [its code](https://github.com/wlkr-si/kumo/blob/main/site/cloud.ts) is open. Its points are the product's own scan, so use real material here too. Show a still picture first, because points take a moment to load, and send phones fewer of them.

### One line

[kit/ways/line.html]({{site}}/kit/ways/line.html) is one file with nothing else to load. `walk` is the stroke, corner by corner, and `lit` lists the parts light can fall from. Write level parts from left to right and upright parts from bottom to top. Click it to move the light. Let the line do a job, such as measuring, joining or pointing.

### Light on its own

For atmosphere: a banner, a cover, a background with nothing on top. It has no object in it and no text over it. Ribbon, River and Veil are ready to use, in light and dark, at 3000 × 1000. [kit/refraction.mjs]({{site}}/kit/refraction.mjs) draws light pieces with Node and `sharp`. [Its settings]({{site}}/kit/refraction-pieces.json) for the six pieces are the place to start; change `seed` for a new one.

### Astral

Light in grains, for work that should feel like a night sky. [Live]({{site}}/kit/astral.html), with a slider for the level.

The grain is the light itself. Each grain is one ray that bent through a surface, split into colour and landed. Where many land together they add up to white. At the edges they come apart, blue on one side and red-orange on the other. A noise picture laid over a gradient is a different thing and looks it.

The level is how long the light was left to land:

| Level | What you see | Choose it when |
| --- | --- | --- |
{{levels}}

Three pieces are ready to use, in light and dark, at 3000 × 1000:

{{grains}}

For a live one, save [astral.js]({{site}}/kit/astral.js) with your site and write `<wlkr-astral piece="kite" level="3"></wlkr-astral>`. Put an SVG inside it and the light fills that shape instead. Any level from 1 to 5 works, such as 2.5, and changing it adds or removes grains. It takes day or night from the page colour. To draw a still at any size, run `node scripts/astral.mjs` in [the repository](https://github.com/wlkr-si/board).

#### Behind an app

An app window can stand on the grain itself instead of flat black or white. Here it has no shape and no bright spot: every grain lands anywhere with equal chance, so the window still reads as black and feels like a material up close. [Shatter](https://github.com/wlkr-si/shatter) is the worked example. [Its Library]({{site}}/screens/shatter-dark.webp).

1. Save [even-night.png]({{site}}/astral/even-night.png) and [even-day.png]({{site}}/astral/even-day.png) with your app. They are drawn at full strength, which is far too strong on its own.
2. Repeat the picture across the whole window at 512 × 512 points, from the top left, so each grain is one pixel on a Retina screen. Never stretch or blur it.
3. Fade it to 43%. Shane chose that by eye in the open app, and called this kind of grain Whisper. On a site, give it a layer of its own behind the page: `background: url(even-night.png) 0 0 / 512px; opacity: 0.43`.
4. Keep it still, and keep menus, fields, cards and pictures solid so they sit on it.
5. Draw it plain when the person asks for more contrast.

One faint highlight can join it where there is room, such as an empty page, a card or the main menu. Use [Shatter's two sizes](https://github.com/wlkr-si/shatter/tree/main/app/assets/astral), `page` and `card`, or draw your own with `node scripts/astral.mjs --piece facet --level 3.8 --clear`, at level 4.4 by day. Pin it to the lower right corner and fade it to 45%. Leave it out of lists and small menus.

Text may stand on the even grain and the faint highlight, as long as it keeps 4.5 to 1. Check the lightest grey over the brightest part.

Judge both in the open app. A screenshot shrinks to fit a chat or a page, which blends the grains and makes them look two to four times calmer than they are. When a strength needs Shane's eye, put a slider in the app and let Shane set it there.

#### Everywhere else

It counts as the page's one light, so keep everything around it bare and put no text on it. Leave out planets, rings and drawn stars. The sky is the feeling, and the light is the subject.

Motion follows the light. It answers the pointer or the scroll, then rests and stops drawing. With reduced motion, show the finished still.

## A new product

Two products from here should look related and never look the same. What they share is the bare interface and the care. What is theirs is a mark, a voice and one thing to look at.

1. **Name it** with one short, happy word that is easy to say.
2. **Give it its own mark.** Ask what the word means or what the product gives you, and pick a silhouette a child could draw. Check it still reads at 32 pixels.
3. **Make a nice icon in whatever material suits the product.** Start without glass. Every icon was coming out as glass, and Shane stopped it. [Body](https://github.com/wlkr-si/body) has a [normal Mac icon]({{site}}/icons/body-day.jpg), a head over three bars, and it is just as much Prism. [Dapple](https://dapple.wlkr.si) has a glass one because it is about light in glass. If the product gives you that kind of reason, cut the glass with the kit, by day and night.
4. **Build the product in wlkr/ui.** A landing page needs the name, one line and one thing to press. If light belongs, let it in one way, once, large. Inside an app, give the space to the content and leave the icon out. Set the line large, in Geist 600 with tight tracking, as [wlkr.si](https://wlkr.si) does.
5. **End every page with the footer** from [wlkr/ui](https://ui.wlkr.si/components/site-footer): the name, the year, GitHub and X. It is the same on every product and always below the fold: the page fills the first screen and people scroll to reach the footer. Never write "Part of WLKR.SI".

These are the icons our products ship with. Each has its own colours and its own idea. Only Dapple's is glass, because glass and light are what Dapple is about.

| Product | What it does | Its icon |
| --- | --- | --- |
{{products}}

A product that would lose something important in the studio look gets its own world. Moo has a cow and warm paper. Farm Skills is pixel art. They keep the five things on [wlkr.si/brand](https://wlkr.si/brand) and write the rest in their own `DESIGN.md`.

## Name and symbol

The name is WLKR.SI, in capitals with the full stop. In text, type it. As a logo, use these files; the letters are drawn, so no font matches them.

- Symbol, a W of four slivers: [light]({{site}}/brand/wlkr-si-symbol-light.svg), [dark]({{site}}/brand/wlkr-si-symbol-dark.svg), [takes the text colour]({{site}}/brand/wlkr-si-symbol.svg)
- Name: [light]({{site}}/brand/wlkr-si-name-light.svg), [dark]({{site}}/brand/wlkr-si-name-dark.svg), [takes the text colour]({{site}}/brand/wlkr-si-name.svg)
- Profile picture: [the glass W](https://wlkr.si/brand/wlkr-si-picture.png), the same one on every account

"Light" means for light backgrounds. Keep both at least 20 pixels tall with clear space of a quarter of the height. Small sizes are flat; glass starts at about 200 pixels wide.

## Words

Short, plain and true. Write the way you would tell a friend. Say what the thing does in one line, write "and" in full, and cut any sentence that repeats what the layout already shows.

## What we learned on the way

Shane has seen these and turned them down. The reasons travel further than the examples.

| Tried | What was wrong |
| --- | --- |
| New button shapes, corners and curves for the brand | The interface already works. The look belongs around it. |
| Several colours and a lot of interface on one board | Too much going on. Light needs quiet to be seen. |
| Fantasy lettering with a long tail | A costume. Aim for the calm of Rivendell, not its signage. |
| Plain Geist as the logo, with one glass dot | Basic. The name has to look made by hand. |
| Looping script | Reads as perfume or jewellery. |
| A glass icon for every product | Repetitive. Use glass when it says something about the product. |
| A glass object on every page | One effect is not a style. There are four ways to let the light in, and a page can do without. |
| A homepage listing every project | Showing off. One line, one glass name, a footer. |

## Before you show it

- Cover the light. Is what remains clear and good on its own?
- If there is glass, did the product ask for it, or did the name Prism?
- If there is light, is it in one place, and does it say something true about the product?
- Does every bit of colour come from light, or mean something?
- What could you still take away?
- Light, dark, phone, keyboard and reduced motion: is each one finished?
- Is the text readable, at 4.5 to 1 or better, with nothing moving or shining behind it?
- Put it beside [our own work]({{site}}/sheets/ours.jpg). Does it belong, without copying?

## Make Prism better

Prism grows with the work, and every project is a chance to improve it. When you find a picture that belongs, finish a new product's mark, or learn something the next agent should know, show Shane what you would add and why. Add it to [the repository](https://github.com/wlkr-si/board) once Shane says yes; its README has the steps.

## Using the pictures

What WLKR.SI made is free to use in WLKR.SI work: everything under `glass`, `ways`, `icons`, `light`, `brand`, `screens` and `kit`. The references belong to other people. Learn from them and make something new; do not put them in a product. [Credits and licences]({{site}}/credits).

These are the references, grouped by idea.

{{references}}

These could not be shown here because their owners keep the rights. Open the links to see them.

{{also}}
