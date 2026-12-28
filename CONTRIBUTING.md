# Contributing

Corrections are welcome, above all from readers who have the books at hand. For a wrong fact, open an issue with the saga, the character and the chapter.

## Before you send a change

```sh
npm run check
npm test
npm run build
```

If the change can be seen, run `npm run test:browser` too and look at the pictures in `screenshots/`. It needs Chrome or Edge. To save time, run two halves side by side: `node browser/check.mjs 1/2` and `node browser/check.mjs 2/2`.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org), such as `feat(scene): draw the bonds`. A hook checks them.

## Rules for the texts

- **No spoilers.** A text about the first book must not hint at the second, not even with a name. Use `alias` for names that come later.
- **Your own words.** Do not copy or summarise the [Coppermind](https://coppermind.net): its licence does not allow it. A link is fine.
- **Say who acts.** The text of a bond is read on the pages of both characters, so it cannot start with "He" or "She".
- **English names**, as in the original books.

## Rules for the pictures

Everything is drawn by code. Do not add or trace official art, maps or symbols: the [fan art policy](https://www.brandonsanderson.com/pages/fan-art-policy) forbids copies, also when they are made by hand.

## Add a saga

1. Create a folder in `src/atlas/sagas/` with its books, groups, characters and bonds. Use `mistborn-era-1` as a model.
2. Choose what stands on its horizon with `scenery`. A new one needs a drawing in `src/scene/skylines.ts` and an entry in `src/scene/scenery.ts`.
3. Add the saga to `src/atlas/atlas.ts`.
4. If it happens on a new world, describe that in `src/atlas/worlds.ts`: colours, seas, clouds and moons. Then paint its constellation in `art/figures.js`, run `npm run paint` and give it a place in `src/scene/chart.ts`.
5. If somebody also appears in another saga, use the same `character` id and add them to `src/atlas/travellers.ts`. `after` says which other books reveal who they are.
6. Give everybody an `intro`: who they are when the reader first meets them, true for the whole saga and without spoilers. Mark with `late` those whose presence is a surprise, and give a `start` to the bonds that are plain from the first pages.
7. Run `npm test`: it finds unknown names, bonds that start too early, names that spoil a later book and people who appear twice without an explanation.

A saga without a sky can still be listed in `planned`, with its books: readers can mark them as finished, and travellers are recognised there too.
