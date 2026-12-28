# Cosmere Constellations

An unofficial, interactive star map of the **Cosmere**, the fantasy universe of Brandon Sanderson. Every character is a star, every bond is a line, and you only see what you have already read.

![A painted star chart in blue: figures in motion that overlap, such as a knight with a spear, a ship that sails on the hair of a sleeping face and a runner before the sun. Each one holds a small planet](docs/worlds.webp)

It covers sixteen sagas on ten worlds: Mistborn, Wax and Wayne, The Stormlight Archive, Elantris, Warbreaker, Tress of the Emerald Sea, Yumi and the Nightmare Painter, The Sunlit Man, Isles of the Emberdark and more.

## What it does

- **No spoilers.** Say how far you have read: characters, bonds, deaths and even names from later books stay hidden. It also works in the middle of a book.
- **Reminds you who somebody is.** Every card starts with a plain introduction. Powers, other names and the earlier books are one touch away.
- **Changes with the story.** A friendship can turn into a conflict, and the card says since when. The sky itself gets heavier with mist and ash.
- **Travels between worlds.** Rise through the mists of a sky, cross the star chart and come down into another saga.
- **Follows the travellers.** Some people appear on many worlds under other names. Once your books are enough to recognise them, it draws their way.
- **Traces connections.** Choose two characters and it finds the shortest chain of bonds between them.
- **Is for everybody.** Each kind of bond has its own line, so nothing depends on colour alone. It works on a phone, with a keyboard and with reduced motion.

![The home page: a saga with its own sky behind it, and arrows that turn to the next one](docs/home.webp)

<details>
<summary>More pictures, with spoilers for <em>The Final Empire</em> and <em>The Way of Kings</em></summary>

![The sky of Mistborn after the first book: named stars joined by lines above a city of spires, with a low red sun](docs/sky.webp)

![The card of a character: who they are, their last chapter, and their bonds sorted by kind](docs/card.webp)

![The sky of The Stormlight Archive: a great blue moon in the gap of a storm wall, above blades of stone](docs/storm.webp)

</details>

<details>
<summary>The way of one traveller, with spoilers for the whole Cosmere</summary>

![A dashed line that joins the constellations of six worlds, with the name one traveller used on each of them](docs/traveller.webp)

</details>

## Run it

You need [Node.js](https://nodejs.org) 22.12 or later.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site on your computer |
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm test` | Tests the data, the reading rules, the paths and the layout |
| `npm run check` | Checks format and code style |
| `npm run test:browser` | Walks through the site in Chrome or Edge and saves screenshots |
| `npm run paint` | Paints the constellations of the worlds again, in Chrome or Edge |

## Controls

| | Touch | Mouse | Keyboard |
| --- | --- | --- | --- |
| Turn | one finger | drag | arrows |
| Move | two fingers | drag with the right button | Shift and arrows |
| Zoom | pinch, or touch twice | wheel | `+` and `-` |
| See everything | the button with four corners | the same button | `0` |
| Search | Search | Search | `/` |

## How it is made

It is a static site in plain TypeScript, built with [Vite](https://vite.dev). [Three.js](https://threejs.org) draws the skies and [GSAP](https://gsap.com) moves the camera. There is no server: the browser remembers which books you have read.

```text
src/atlas/    characters, bonds and reading rules, with a folder for each saga
src/view.ts   what is visible, and what stands out
src/scene/    skies, planets and the star chart
src/ui/       the interface over the sky
art/          the studio that paints the constellations
browser/      a walk through the site in a real browser
```

- **Data** is checked by the tests: they find unknown names, bonds that start too early and texts that spoil a later book.
- **Star positions** come from a spring simulation with a fixed seed, so the same data always gives the same sky.
- **The constellations** are painted by code. The studio models bodies, cloth and hair and lights them. The site then adds colours, wind, stars and lines.

To correct a fact or add a saga, read [CONTRIBUTING.md](CONTRIBUTING.md).

## Unofficial fan project

This project is free and is not affiliated with or endorsed by Brandon Sanderson or Dragonsteel, who created the Cosmere and own the rights to it. The star chart takes its mood from the ones in the books, but its figures are our own: it is not an official map. For the full story of each character, visit the [Coppermind](https://coppermind.net), the wiki kept by readers.

## License

The code is released under the [MIT license](LICENSE). The pictures and the texts about the books are fan work, for non-commercial use only: that covers `docs/`, `src/scene/figures/` and the texts in `src/atlas/`.
