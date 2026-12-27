import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['sigzil', '12124'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Two who broke together. One of them jokes so that the other one keeps running.',
      },
    ],
  },
  {
    between: ['sigzil', 'hoid'],
    stages: [{ book: 1, kind: 'mentor', text: 'An old master, and an apology that comes very late.' }],
  },
  {
    between: ['sigzil', 'night-brigade'],
    stages: [{ book: 1, kind: 'conflict', text: 'They are always one planet behind.' }],
  },
  {
    between: ['sigzil', 'rebeke'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'She does not want a saviour. She wants a pilot who tells the truth.',
      },
    ],
  },
  {
    between: ['sigzil', 'elegy'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'She wants to fight him every day. He uses it to teach her how to stop.',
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
        text: 'She sees a legend. He asks if the legend can have something to eat.',
      },
    ],
  },
  {
    between: ['sigzil', 'compassion'],
    stages: [{ book: 1, kind: 'alliance', text: 'She treats him as a person before anything else.' }],
  },
  {
    between: ['sigzil', 'confidence'],
    stages: [{ book: 1, kind: 'conflict', text: 'She does not believe one word.' }],
  },
  {
    between: ['sigzil', 'jeffrey'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'One of them has impossible ideas, and the other one has the list of what is left.',
      },
    ],
  },
  {
    between: ['sigzil', 'solemnity'],
    stages: [{ book: 1, kind: 'alliance', text: 'They rebuild an engine out of an idea.' }],
  },
  {
    between: ['sigzil', 'cinder-king'],
    stages: [{ book: 1, kind: 'conflict', text: 'He bows to nobody any more, least of all to this one.' }],
  },
  {
    between: ['sigzil', 'charred'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'He is forbidden to hurt them, and they are not forbidden anything.',
      },
    ],
  },
  {
    between: ['sigzil', 'scadrians'],
    stages: [{ book: 1, kind: 'conflict', text: 'They offer him a job, and he asks what about the others.' }],
  },
  {
    between: ['rebeke', 'elegy'],
    stages: [
      { book: 1, kind: 'family', text: 'She has got her sister back, and her sister does not know her.' },
    ],
  },
  {
    between: ['rebeke', 'cinder-king'],
    stages: [{ book: 1, kind: 'conflict', text: 'She lies to his face, and he believes it.' }],
  },
  {
    between: ['rebeke', 'zeal'],
    stages: [{ book: 1, kind: 'alliance', text: 'They bring home a key and a stranger.' }],
  },
  {
    between: ['rebeke', 'contemplation'],
    stages: [{ book: 1, kind: 'mentor', text: 'The elders begin to look at her when they need an answer.' }],
  },
  { between: ['rebeke', 'confidence'], stages: [{ book: 1, kind: 'conflict', text: 'She has to earn it.' }] },
  {
    between: ['elegy', 'cinder-king'],
    stages: [{ book: 1, kind: 'conflict', text: 'He burned her name away, and she comes back for him.' }],
  },
  {
    between: ['elegy', 'charred'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'She knows what it is like in there. She will go and look for the others.',
      },
    ],
  },
  {
    between: ['contemplation', 'compassion'],
    stages: [{ book: 1, kind: 'alliance', text: 'Two parts of the Greater Good, as they call it.' }],
  },
  {
    between: ['contemplation', 'confidence'],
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
        text: 'One of them wants to give up while they still can. The other one does not know the word.',
      },
    ],
  },
  { between: ['jeffrey', 'solemnity'], stages: [{ book: 1, kind: 'alliance', text: 'Numbers and bolts.' }] },
  {
    between: ['cinder-king', 'charred'],
    stages: [{ book: 1, kind: 'alliance', text: 'He holds the coal in every chest.' }],
  },
  {
    between: ['cinder-king', 'night-brigade'],
    stages: [{ book: 1, kind: 'alliance', text: 'He sells them a man he has not caught.' }],
  },
  {
    between: ['scadrians', 'rebeke'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'They found the door that would save her people, and it is too small.',
      },
    ],
  },
  {
    between: ['12124', 'elegy'],
    stages: [{ book: 1, kind: 'alliance', text: 'He sees somebody in there before anybody else does.' }],
  },
];
