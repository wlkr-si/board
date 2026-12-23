# Prism

Prism is the WLKR.SI design system: the taste and the feeling that everything from the studio shares. WLKR Prism is its full name. This guide is for any agent designing, building, writing or drawing something from WLKR.SI: an app, a site, a component, a picture, a post. Shane Walker approved the look on 22 December 2026 and named it the day after.

It is a feeling, not a rule book. The pictures carry more than the words, so look first. Follow the feeling and solve the problem your own way. Where a project has its own guide, or Shane says otherwise, that comes first.

| Name | What it is |
| --- | --- |
| [WLKR.SI](https://wlkr.si) | The studio |
| Prism | The design system: taste and feeling, shown on this board |
| [wlkr/ui](https://ui.wlkr.si) | The framework: the components, type, colours and spacing that Prism is built with |
| [Studio standards](https://github.com/wlkr-si/.github/blob/main/docs/STANDARDS.md) | How the studio works, which includes making Prism better with every project |

**The name does not mean glass.** A prism is a plain, clear thing that something lovely comes out of, and that is the feeling to aim for. Most work in Prism has no glass, no rainbow and no triangle in it.

## Start

1. **Look at three pictures.** [Our own work]({{site}}/sheets/ours.jpg), [references by day]({{site}}/sheets/day.jpg) and [references by night]({{site}}/sheets/night.jpg). You are ready when you can say in one sentence what they share.
2. **Read** The idea and Interface below, then the sections your job touches.
3. **Build the interface from wlkr/ui**, as it is.
4. **Choose one place where the light gets in.** One per page or picture. Everything around it stays bare.
5. **Check it** against the questions at the end, using real screenshots in light, dark and phone.

If you cannot open images, [board.json]({{site}}/board.json) describes every picture in words.

## The idea

**Take away until the light gets in.**

The interface is bare, white and quiet. The wonder comes from light doing something real around it: passing through, bending, landing. Shane's own words for it are light, airy, cloudy, refraction, prism, glass, liquid, elvish, Rivendell, artisan and refined. It should feel made by one person with care.

{{ideas}}

## Interface

Everything a person reads, presses or types into comes from [wlkr/ui](https://ui.wlkr.si). Agents should read [its guide](https://ui.wlkr.si/llms.txt) for setup and components.

- Use its components, type, corners and spacing unchanged. The look lives around the interface, in glass, light and composition.
- The page is `#ffffff` with `#010101` text by day, and `#010101` with `#f7f7f7` text by night. Type is Geist. The one accent is `#33f282`.
- Space does the grouping. wlkr/ui draws no outlines and no shadows, so a layout that needs a box usually needs more room.
- If a part is missing, make it plain, in the same tokens, and tell Shane so it can join wlkr/ui.
- Without React, take the colours, type, spacing and corners from [the theme](https://ui.wlkr.si/r/theme.json) and match the components by eye.

See it on real pages: [wlkr/ui by day]({{site}}/screens/wlkr-ui-light.jpg) and [by night]({{site}}/screens/wlkr-ui-dark.jpg), [wlkr.si by day]({{site}}/screens/wlkr-si-light.jpg) and [by night]({{site}}/screens/wlkr-si-dark.jpg).

## Day and night

Light mode is the core. Design it first, then turn the lights off: same layout, same objects, same words. By day, light tints white and glass has a soft shadow. By night, the shadow goes and the light glows. Both have to be finished before the work is.

## Light and glass

There are two materials. Use one at a time.

**Glass** is for a thing: a name, a symbol, a product's object. It is clear, cut with a bevel, lit from the upper left, and throws a small rainbow to the lower right. Rainbows come from flat facets, so cut shapes the way the letters in the name are cut: pointed ends and two sides meeting in a ridge. Round rods only turn grey. In the kit, a `bevel` wider than half the shape gives the ridge.

An object can do what its product does. On the Bach Bench home page, [glass bars]({{site}}/glass/bach-bench-day.jpg) rise and fall with the notes that are playing.

**Light** is for atmosphere: a banner, a cover, a background with nothing on top. It has no object in it and no text over it. Ribbon, River and Veil are ready to use, in light and dark, at 3000 × 1000.

Make them with the kit, so they match:

- [kit/example.html]({{site}}/kit/example.html) cuts any SVG path into glass, by day and night. Save it with [kit/light.js]({{site}}/kit/light.js) in the same folder, then change `path`, and `box` to fit around it with room for the rainbow. Draw overlapping parts in the same direction, or they cut holes in each other. It needs WebGL 2, so save each finished canvas with `toBlob` and show that still underneath, or in place of it.
- [kit/refraction.mjs]({{site}}/kit/refraction.mjs) draws light pieces with Node and `sharp`. [Its settings]({{site}}/kit/refraction-pieces.json) for the six pieces are the place to start; change `seed` for a new one.

Motion follows the light. It answers the pointer or the scroll, then rests and stops drawing. With reduced motion, show the finished still.

## A new product

Two products from here should look related and never look the same. What they share is the bare interface, the light, and the care. What is theirs is a mark and a voice.

1. **Name it** with one short, happy word that is easy to say.
2. **Give it its own mark.** Ask what the word means or what the product gives you, and pick a silhouette a child could draw. Check it still reads at 32 pixels.
3. **Make a nice icon in whatever material suits the product.** Start without glass. Every icon was coming out as glass, and Shane stopped it. [Body](https://github.com/wlkr-si/body) has a [normal Mac icon]({{site}}/icons/body-day.jpg), a head over three bars, and it is just as much Prism. [Dapple](https://dapple.wlkr.si) has a glass one because it is about light in glass. If the product gives you that kind of reason, cut the glass with the kit, by day and night.
4. **Build the product in wlkr/ui.** A landing page needs the name, one line and one thing to press. If there is a glass object, show it there once, large. Inside an app, give the space to the content and leave the icon out. Set the line large, in Geist 600 with tight tracking, as [wlkr.si](https://wlkr.si) does.
5. **End every page with the footer** from [wlkr/ui](https://ui.wlkr.si/components/site-footer): the name, the year, GitHub and X. It is the same on every product and always below the fold: the page fills the first screen and people scroll to reach the footer. Never write "Part of WLKR.SI".

These are the icons our products ship with. Each has its own colours and its own idea. Only Dapple's is glass, because glass and light are what Dapple is about.

| Product | What it does | Its icon |
| --- | --- | --- |
{{products}}

A product can have a stronger character of its own when it suits the people using it. Moo has a cow and warm paper. Farm Skills is pixel art. They still keep the space, the plain words and the footer.

## Name and symbol

The name is WLKR.SI, in capitals with the full stop. In text, type it. As a logo, use these files; the letters are drawn, so no font matches them.

- Symbol, a W of four slivers: [light]({{site}}/brand/wlkr-si-symbol-light.svg), [dark]({{site}}/brand/wlkr-si-symbol-dark.svg), [takes the text colour]({{site}}/brand/wlkr-si-symbol.svg)
- Name: [light]({{site}}/brand/wlkr-si-name-light.svg), [dark]({{site}}/brand/wlkr-si-name-dark.svg), [takes the text colour]({{site}}/brand/wlkr-si-name.svg)
- Profile picture: [light]({{site}}/brand/avatar-light.png), [dark]({{site}}/brand/avatar-dark.png)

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
| A homepage listing every project | Showing off. One line, one glass name, a footer. |

## Before you show it

- Cover the light. Is what remains clear and good on its own?
- If there is glass, did the product ask for it, or did the name Prism?
- Where does the light get in, and is there exactly one such place?
- Does every bit of colour come from light, or mean something?
- What could you still take away?
- Light, dark, phone, keyboard and reduced motion: is each one finished?
- Is the text readable, at 4.5 to 1 or better, with nothing moving or shining behind it?
- Put it beside [our own work]({{site}}/sheets/ours.jpg). Does it belong, without copying?

## Make Prism better

Prism grows with the work, and every project is a chance to improve it. When you find a picture that belongs, finish a new product's mark, or learn something the next agent should know, show Shane what you would add and why. Add it to [the repository](https://github.com/wlkr-si/board) once Shane says yes; its README has the steps.

## Using the pictures

What WLKR.SI made is free to use in WLKR.SI work: everything under `glass`, `icons`, `light`, `brand`, `screens` and `kit`. The references belong to other people. Learn from them and make something new; do not put them in a product. [Credits and licences]({{site}}/credits).

These are the references, grouped by idea.

{{references}}

These could not be shown here because their owners keep the rights. Open the links to see them.

{{also}}
