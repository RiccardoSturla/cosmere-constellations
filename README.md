# Cosmere Constellations

An unofficial, interactive star map of the **Cosmere**, the fantasy universe of Brandon Sanderson. Every character is a star, and every bond is a line between them.

It covers sixteen sagas, from Mistborn and The Stormlight Archive to Elantris, Warbreaker and Isles of the Emberdark. It also follows the characters who walk from one saga to another under different names.

![The sky of Mistborn after the first book: named stars joined by lines above a city of spires, with a low red sun](docs/sky.png)

![The sky of The Stormlight Archive: a great blue moon in the gap of a storm wall, above blades of stone](docs/storm.png)

![The card of a character: who they are, their last chapter, and their bonds sorted by kind](docs/card.png)

These pictures show the skies after *The Final Empire* and *The Way of Kings*, so they contain spoilers for those books.

![A painted star chart in blue: figures in motion that overlap, such as a knight with a spear, a ship that sails on the hair of a sleeping face and a runner before the sun. Each one holds a small planet](docs/worlds.png)

![A dashed line that joins the constellations of six worlds, with the name one traveller used on each of them](docs/traveller.png)

The last picture follows one traveller through every saga, so it contains spoilers for all of them.

Every saga has its own sky, with its own horizon, above one of these worlds. Among them the sky is an old painted star chart, and each world is a star of its constellation: the coin of a thief in the mist, the light of a lantern, the tip of a spear. The mood comes from the star charts in the books, but subjects, poses and drawing are our own: this is not an official map.

![The home page: a saga with its own sky behind it, and arrows that turn to the next one](docs/home.png)

## Find your way

- **Home** shows one saga at a time. Turn to the next with the arrows, the arrow keys or a swipe, and say how far you have read.
- **Sky** is the map of that saga. Touch a star to meet somebody, and one of their bonds to go on from there.
- **Worlds** shows the planets, and the people who travel between them.
- **Search** finds everybody you know, in every saga: by name, by another name, by group or by power. It forgives spelling mistakes.

| | Touch | Mouse | Keyboard |
| --- | --- | --- | --- |
| Turn | one finger | drag | arrows |
| Move | two fingers | drag with the right button | Shift and arrows |
| Zoom | pinch, or touch twice | wheel | `+` and `-` |
| See everything | the button with four corners | the same button | `0` |
| Search | Search | Search | `/` |

## What it does

- **Only shows what you have read.** Pick the last book you finished: characters, bonds, deaths and even names from later books stay hidden.
- **Helps in the middle of a book.** Say that you are still reading, and it tells who people are when they come on stage, without what happens to them.
- **Reminds you who somebody is.** Every card starts with a plain introduction. Powers, other names and the earlier books are one touch away.
- **Changes with the story.** Bonds can turn from friendship to conflict, and the card says since when, and the sky itself gets heavier with mist and ash.
- **Travels between worlds.** Rise through the mists of a sky, fly from planet to planet and come down into another saga.
- **Follows the travellers.** Some people appear on many worlds as somebody else. Once your books are enough to recognise them, it draws their way from planet to planet.
- **Traces connections.** Choose two characters and it follows the shortest chain of bonds between them.
- **Does not rely on colour.** Each kind of bond has its own line: plain, double, dotted, dashed or jagged.
- **Works on a phone, with a keyboard and with reduced motion.** The search lists every character for people who do not use the map.

## Run it

You need [Node.js](https://nodejs.org) 22 or later.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm test` | Tests the data, the reading rules, the paths and the layout |
| `npm run test:browser` | Walks through the site in Chrome or Edge and saves screenshots. Add `1/2` and `2/2` to run two halves side by side |
| `npm run check` | Checks format and code style |

## How it is made

- `src/atlas/` holds the data and the rules, with no graphics. Each saga has its own folder in `src/atlas/sagas/`.
- `src/view.ts` decides what is visible and what stands out.
- `src/scene/` draws the sky, and the planets around it, with [Three.js](https://threejs.org) and moves the camera with [GSAP](https://gsap.com).
- `src/ui/` is the interface over the sky, in plain TypeScript.
- `art/` paints the constellations. `studio.js` models bodies, cloth and hair and lights them, `figures.js` describes each scene, and `npm run paint` saves the pictures in `src/scene/figures/`. The site adds the colours, the wind, the stars and the lines.

Star positions come from a spring simulation with a fixed seed, so the same data always gives the same sky.

### Add a saga

1. Create a folder in `src/atlas/sagas/` with its books, groups, characters and bonds. Use `mistborn-era-1` as a model. `scenery` chooses what stands on the horizon: a new one needs a drawing in `src/scene/skylines.ts` and an entry in `src/scene/scenery.ts`.
2. Add it to `src/atlas/atlas.ts`. If it happens on a new world, describe that in `src/atlas/worlds.ts`: colours, seas, clouds and moons. Then paint its constellation in `art/figures.js` and give it a place in `src/scene/chart.ts`.
3. If somebody also appears in another saga, use the same `character` id and add them to `src/atlas/travellers.ts`. `after` says which other books reveal who they are.
4. Give everybody an `intro`: who they are when the reader first meets them, true for the whole saga and without spoilers. Mark with `late` those whose presence is a surprise, and give a `start` to the bonds that are plain from the first pages.
5. Name who acts in the text of a bond, because it is read on the pages of both.
6. Run `npm test`: it finds unknown names, bonds that start too early, names that spoil a later book and people who appear twice without an explanation.

A saga without a sky can still be listed in `planned`, with its books: readers can mark them as finished, and travellers are recognised there too.

## Unofficial

This is a free fan project. It is not affiliated with or endorsed by Brandon Sanderson or Dragonsteel, who created Mistborn, The Stormlight Archive and the Cosmere and own the rights to them. Follow the [Coppermind](https://coppermind.net) links for the full story of each character.

The code is released under the [MIT license](LICENSE).
