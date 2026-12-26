# Constellore

An interactive sky of fantasy sagas. Every character is a star, and every bond is a line between them.

It starts with the first Mistborn trilogy by Brandon Sanderson, and it is built to grow into the rest of the Cosmere, including the characters who travel from one saga to another.

![The sky of Mistborn after the first book: named stars joined by lines above a city of spires, with a low red sun](docs/sky.png)

The picture shows the sky after *The Final Empire*, so it contains spoilers for that book.

![The worlds of the Cosmere as planets with rings, with ash-covered Scadrial in front](docs/worlds.png)

Every saga has its own sky above one of these worlds. Their looks and places are imagined and drawn by code: this is not an official map.

## What it does

- **Only shows what you have read.** Pick the last book you finished: characters, bonds, deaths and even names from later books stay hidden.
- **Changes with the story.** Bonds can turn from friendship to conflict, and the sky itself gets heavier with mist and ash.
- **Travels between worlds.** Rise through the mists of a sky, fly from planet to planet and come down into another saga.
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
| `npm run test:browser` | Walks through the site in Chrome or Edge and saves screenshots |
| `npm run check` | Checks format and code style |

## How it is made

- `src/atlas/` holds the data and the rules, with no graphics. Each saga has its own folder in `src/atlas/sagas/`.
- `src/view.ts` decides what is visible and what stands out.
- `src/scene/` draws the sky, and the planets around it, with [Three.js](https://threejs.org) and moves the camera with [GSAP](https://gsap.com).
- `src/ui/` is the interface over the sky, in plain TypeScript.

Star positions come from a spring simulation with a fixed seed, so the same data always gives the same sky.

### Add a saga

1. Create a folder in `src/atlas/sagas/` with its books, groups, characters and bonds. Use `mistborn-era-1` as a model.
2. Add it to `src/atlas/atlas.ts`. If it happens on a new world, describe that in `src/atlas/worlds.ts`: colours, seas, clouds and moons.
3. If a character already lives in another saga, use the same `character` id and add a `self` crossing in `src/atlas/crossings.ts`. It says which books reveal that they are the same person.
4. Run `npm test`: it finds unknown names, bonds that start too early and identities that are never explained.

`npx vite --mode crossings` opens two invented sagas joined by one traveller, to see how crossings behave.

## Unofficial

This is a free fan project. It is not affiliated with or endorsed by Brandon Sanderson or Dragonsteel, who created Mistborn and the Cosmere and own the rights to them. Follow the [Coppermind](https://coppermind.net) links for the full story of each character.

The code is released under the [MIT license](LICENSE).
