import { elantris } from './sagas/elantris';
import { emperorsSoul } from './sagas/emperors-soul';
import { mistbornEra1 } from './sagas/mistborn-era-1';
import { mistbornEra2 } from './sagas/mistborn-era-2';
import { secretHistory } from './sagas/secret-history';
import { shadowsForSilence } from './sagas/shadows-for-silence';
import { sixthOfTheDusk } from './sagas/sixth-of-the-dusk';
import { stormlightArchive } from './sagas/stormlight-archive';
import { sunlitMan } from './sagas/sunlit-man';
import { tress } from './sagas/tress';
import { warbreaker } from './sagas/warbreaker';
import { whiteSand } from './sagas/white-sand';
import { yumi } from './sagas/yumi';
import { travellers } from './travellers';
import type { Atlas } from './types';
import { worlds } from './worlds';

export const atlas: Atlas = {
  worlds,
  sagas: [
    mistbornEra1,
    secretHistory,
    mistbornEra2,
    stormlightArchive,
    elantris,
    emperorsSoul,
    warbreaker,
    whiteSand,
    shadowsForSilence,
    sixthOfTheDusk,
    tress,
    yumi,
    sunlitMan,
  ],
  planned: [
    {
      id: 'emberdark',
      title: 'Isles of the Emberdark',
      world: 'first-of-the-sun',
      books: ['Isles of the Emberdark'],
    },
  ],
  travellers,
};
