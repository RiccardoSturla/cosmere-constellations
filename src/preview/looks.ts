import '@fontsource-variable/imbue/standard.css';
import '@fontsource/alegreya-sans/400.css';
import '@fontsource/alegreya-sans/500.css';
import '@fontsource/alegreya-sans/700.css';
import '@fontsource-variable/ysabeau/wght.css';
import '@fontsource/goudy-bookletter-1911/400.css';
import '@fontsource-variable/alegreya/wght.css';
import '@fontsource-variable/alegreya/wght-italic.css';
import './looks.css';
import type { SkyMood } from '../atlas/types';

const mood = (
  [zenith, haze, horizon, mist, sun]: [string, string, string, string, string],
  mistAmount: number,
  ash: number,
): SkyMood => ({ zenith, haze, horizon, mist, sun, mistAmount, ash });

interface Look {
  id: string;
  name: string;
  moods?: SkyMood[];
  veil: number;
  graticule: number;
}

const LOOKS: Look[] = [
  { id: 'now', name: 'Now', veil: 0, graticule: 0 },
  {
    id: 'spires',
    name: '1 Red sun',
    veil: 0.55,
    graticule: 0,
    moods: [
      mood(['#13070d', '#360e18', '#7a1e1c', '#6b3038', '#ff4a26'], 0.5, 0.25),
      mood(['#120b14', '#32202f', '#67393a', '#8a6a70', '#f2603f'], 0.95, 0.4),
      mood(['#1a0507', '#560f10', '#a82a10', '#8a3020', '#ffb45e'], 0.6, 1),
    ],
  },
  {
    id: 'steel',
    name: '2 Mist and steel',
    veil: 0.9,
    graticule: 0,
    moods: [
      mood(['#0b121b', '#1d2b39', '#465763', '#8b9fab', '#e2603f'], 0.8, 0.2),
      mood(['#101823', '#2b3947', '#5b6a74', '#a9b7bf', '#d9785c'], 1, 0.35),
      mood(['#15101a', '#3a2c36', '#82493d', '#a08a88', '#ff8a4a'], 0.8, 1),
    ],
  },
  {
    id: 'chart',
    name: '3 Star chart',
    veil: 0.4,
    graticule: 0.2,
    moods: [
      mood(['#061c1d', '#0d3535', '#28594f', '#55857a', '#e6b455'], 0.4, 0.2),
      mood(['#091a26', '#153547', '#3b6670', '#84a9ae', '#ecd193'], 0.8, 0.35),
      mood(['#1b1108', '#452610', '#8c4d1b', '#a87b48', '#ffd27a'], 0.5, 1),
    ],
  },
];

/** Tries out styles in development: `?look=steel`, or the buttons at the bottom. */
export function startPreview(): Look {
  const wanted = new URLSearchParams(location.search).get('look');
  const look = LOOKS.find((l) => l.id === wanted) ?? LOOKS[0]!;
  document.documentElement.dataset.look = look.id;
  const bar = document.createElement('nav');
  bar.id = 'preview';
  bar.setAttribute('aria-label', 'Style preview');
  for (const { id, name } of LOOKS) {
    const link = document.createElement('a');
    link.href = `?look=${id}`;
    link.textContent = name;
    if (id === look.id) link.setAttribute('aria-current', 'true');
    bar.append(link);
  }
  document.body.append(bar);
  return look;
}
