import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['sigzil', '12124'],
    start: { kind: 'alliance', text: 'One of them jokes so that the other one keeps running.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Two who broke together. Auxiliary jokes so that Nomad keeps running.',
      },
    ],
  },
  {
    between: ['sigzil', 'hoid'],
    stages: [{ book: 1, kind: 'mentor', text: 'An old master, and an apology that comes very late.' }],
  },
  {
    between: ['sigzil', 'night-brigade'],
    start: { kind: 'conflict', text: 'They are always one planet behind.' },
    stages: [{ book: 1, kind: 'conflict', text: 'They are always one planet behind.' }],
  },
  {
    between: ['sigzil', 'rebeke'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Rebeke does not want a saviour. She wants a pilot who tells the truth.',
      },
    ],
  },
  {
    between: ['sigzil', 'elegy'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Elegy wants to fight him every day. Nomad uses it to teach her how to stop.',
      },
    ],
  },
  {
    between: ['sigzil', 'zeal'],
    stages: [
      { book: 1, kind: 'alliance', text: 'They break into the same places, and like each other for it.' },
    ],
  },
  {
    between: ['sigzil', 'contemplation'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Contemplation sees a legend. He asks if the legend can have something to eat.',
      },
    ],
  },
  {
    between: ['sigzil', 'compassion'],
    stages: [{ book: 1, kind: 'alliance', text: 'Compassion treats him as a person before anything else.' }],
  },
  {
    between: ['sigzil', 'confidence'],
    start: { kind: 'conflict', text: 'Confidence does not believe one word of what he says.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Confidence does not believe one word of what he says.' }],
  },
  {
    between: ['sigzil', 'jeffrey'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Nomad has impossible ideas, and Jeffrey Jeffrey has the list of what is left.',
      },
    ],
  },
  {
    between: ['sigzil', 'solemnity'],
    stages: [{ book: 1, kind: 'alliance', text: 'They rebuild an engine out of an idea.' }],
  },
  {
    between: ['sigzil', 'cinder-king'],
    start: { kind: 'conflict', text: 'Nomad bows to nobody any more, least of all to this one.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Nomad bows to nobody any more, least of all to this one.' }],
  },
  {
    between: ['sigzil', 'charred'],
    start: { kind: 'conflict', text: 'Nomad is not able to hurt them, and nothing stops them.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Nomad is not able to hurt them, and nothing stops them.' }],
  },
  {
    between: ['sigzil', 'scadrians'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The Scadrians offer him a job, and he asks what about the others.',
      },
    ],
  },
  {
    between: ['rebeke', 'elegy'],
    start: { kind: 'family', text: 'Rebeke has got her sister back, and her sister does not know her.' },
    stages: [
      { book: 1, kind: 'family', text: 'Rebeke has got her sister back, and her sister does not know her.' },
    ],
  },
  {
    between: ['rebeke', 'cinder-king'],
    start: { kind: 'conflict', text: 'The Cinder King took her sister.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Rebeke lies to his face, and he believes it.' }],
  },
  {
    between: ['rebeke', 'zeal'],
    stages: [{ book: 1, kind: 'alliance', text: 'They bring home a key and a stranger.' }],
  },
  {
    between: ['rebeke', 'contemplation'],
    stages: [{ book: 1, kind: 'mentor', text: 'The elders begin to look at her when they need an answer.' }],
  },
  {
    between: ['rebeke', 'confidence'],
    stages: [{ book: 1, kind: 'conflict', text: 'Rebeke has to earn her trust.' }],
  },
  {
    between: ['elegy', 'cinder-king'],
    start: { kind: 'conflict', text: 'The Cinder King put the coal in her chest.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The Cinder King burned her name away, and Elegy comes back for him.',
      },
    ],
  },
  {
    between: ['elegy', 'charred'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Elegy knows what it is like in there. She will go and look for the others.',
      },
    ],
  },
  {
    between: ['contemplation', 'compassion'],
    start: { kind: 'alliance', text: 'Two parts of the Greater Good, as they call it.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Two parts of the Greater Good, as they call it.' }],
  },
  {
    between: ['contemplation', 'confidence'],
    start: { kind: 'alliance', text: 'They have disagreed on everything, for decades, side by side.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'They have disagreed on everything, for decades, side by side.' },
    ],
  },
  {
    between: ['jeffrey', 'zeal'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Jeffrey Jeffrey wants to give up while they still can. Zeal does not know the word.',
      },
    ],
  },
  {
    between: ['jeffrey', 'solemnity'],
    start: { kind: 'alliance', text: 'Numbers and bolts.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Numbers and bolts.' }],
  },
  {
    between: ['cinder-king', 'charred'],
    start: { kind: 'alliance', text: 'The Cinder King holds the coal in every chest.' },
    stages: [{ book: 1, kind: 'alliance', text: 'The Cinder King holds the coal in every chest.' }],
  },
  {
    between: ['cinder-king', 'night-brigade'],
    stages: [{ book: 1, kind: 'alliance', text: 'The Cinder King sells them a man he has not caught.' }],
  },
  {
    between: ['scadrians', 'rebeke'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: "Rebeke's people find the door that would save them, and it is too small.",
      },
    ],
  },
  {
    between: ['12124', 'elegy'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Auxiliary sees somebody in there before anybody else does.' },
    ],
  },
];
