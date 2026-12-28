import type { Bond } from '../../types';

/** A bond can change kind from one book to the next: add one stage for each book that changes it. */
export const bonds: Bond[] = [
  // Bridge Four
  {
    between: ['kaladin', 'syl'],
    start: { kind: 'alliance', text: 'A spren follows a slave around, and he does not know why.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Syl follows him to the edge of a chasm and talks him out of it.' },
      {
        book: 2,
        kind: 'alliance',
        text: "Kaladin's lie almost kills Syl. The right words bring her back as a blade.",
      },
      { book: 5, kind: 'alliance', text: 'Syl goes with him to the end, and it is her own choice.' },
    ],
  },
  {
    between: ['kaladin', 'teft'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Teft is the first man Kaladin saves, and the first who believes in him.',
      },
      { book: 4, kind: 'alliance', text: 'Kaladin finds Teft dead, and that is almost the end of him too.' },
    ],
  },
  {
    between: ['kaladin', 'rock'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Rock cooks, and Kaladin finds the herbs. Between them they keep thirty men alive.',
      },
    ],
  },
  {
    between: ['kaladin', 'moash'],
    start: { kind: 'conflict', text: 'Moash does not trust anybody who wants to lead.' },
    stages: [
      { book: 1, kind: 'mentor', text: 'Kaladin gives Moash a spear and a reason to use it.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'Kaladin chooses the king over his friend. They fight, and Moash runs.',
      },
      { book: 3, kind: 'conflict', text: 'Kaladin watches Moash kill Elhokar, and cannot move.' },
      { book: 4, kind: 'conflict', text: 'Moash wants him to stop hurting in the only way that he knows.' },
    ],
  },
  {
    between: ['kaladin', 'sigzil'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Kaladin gives a scholar something to study.' },
      { book: 4, kind: 'mentor', text: 'Kaladin leaves Sigzil the command of the Windrunners.' },
    ],
  },
  {
    between: ['kaladin', 'lopen'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Kaladin takes him because he is one more pair of hands. One hand, says Lopen.',
      },
    ],
  },
  {
    between: ['kaladin', 'skar'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Kaladin trains Skar in the chasms, with spears taken from the dead.',
      },
    ],
  },
  {
    between: ['kaladin', 'drehy'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      { book: 1, kind: 'mentor', text: 'Kaladin trains Drehy in the chasms, at night, in secret.' },
      { book: 3, kind: 'alliance', text: 'Kaladin flies across a continent to bring Drehy home.' },
    ],
  },
  {
    between: ['kaladin', 'leyten'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Leyten makes armour for Kaladin out of what the plains leave behind.',
      },
    ],
  },
  {
    between: ['kaladin', 'dabbid'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Kaladin refuses to leave Dabbid to the arrows.' },
      {
        book: 4,
        kind: 'alliance',
        text: 'Dabbid keeps him alive in the tower, and finally tells him why he was silent.',
      },
    ],
  },
  {
    between: ['kaladin', 'rlain'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Kaladin gives him a place in the crew when the others look away.' },
      {
        book: 4,
        kind: 'alliance',
        text: 'They paint the same mark on their foreheads and trust each other with the tower.',
      },
    ],
  },
  {
    between: ['kaladin', 'lyn'],
    stages: [{ book: 4, kind: 'love', text: 'They were together for a while. She left, kindly.' }],
  },
  {
    between: ['kaladin', 'tien'],
    start: { kind: 'family', text: 'Brothers.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Kaladin joined the army to protect his little brother, and saw him die.',
      },
      {
        book: 4,
        kind: 'family',
        text: 'Kaladin sees Tien again in a vision, and it is enough to speak the words.',
      },
    ],
  },
  {
    between: ['kaladin', 'lirin'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [
      { book: 1, kind: 'family', text: 'Lirin wanted a surgeon for a son, and got a soldier.' },
      { book: 4, kind: 'family', text: 'They break, and then they mend.' },
    ],
  },
  {
    between: ['kaladin', 'hesina'],
    start: { kind: 'family', text: 'Mother and son.' },
    stages: [
      { book: 1, kind: 'family', text: 'Hesina is the one Kaladin gets his smile from, when he has one.' },
    ],
  },
  {
    between: ['kaladin', 'oroden'],
    stages: [
      {
        book: 3,
        kind: 'family',
        text: 'Kaladin holds a brother he has never met, and does not know what to say.',
      },
    ],
  },
  {
    between: ['kaladin', 'laral'],
    start: { kind: 'love', text: 'Two children on a hill.' },
    stages: [{ book: 1, kind: 'love', text: 'Two children on a hill, before the world decided for them.' }],
  },
  {
    between: ['kaladin', 'roshone'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Roshone took Tien away.' },
      { book: 3, kind: 'conflict', text: 'One punch, for Tien.' },
    ],
  },
  {
    between: ['kaladin', 'amaram'],
    start: { kind: 'conflict', text: 'Kaladin used to serve under him, and cannot hear his name.' },
    stages: [
      { book: 1, kind: 'conflict', text: "Kaladin saved Amaram's life and was made a slave for it." },
      {
        book: 2,
        kind: 'conflict',
        text: 'Kaladin tells everyone what Amaram did. It takes a while before anyone listens.',
      },
    ],
  },
  {
    between: ['kaladin', 'dalinar'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: "Kaladin saves Dalinar's army on a plateau, and is paid with his freedom.",
      },
      {
        book: 2,
        kind: 'alliance',
        text: 'Kaladin guards Dalinar, and flies for the first time to save him.',
      },
      { book: 4, kind: 'alliance', text: 'Dalinar takes his command away, to save him this time.' },
    ],
  },
  {
    between: ['kaladin', 'adolin'],
    start: {
      kind: 'conflict',
      text: 'The bridgeman thinks that the prince is spoiled, and the prince thinks that the bridgeman is rude.',
    },
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'They insult each other until the arena, where Kaladin jumps in to help him.',
      },
      { book: 3, kind: 'alliance', text: 'Adolin makes him change his coat, and that is friendship.' },
      { book: 4, kind: 'alliance', text: 'Adolin drags Kaladin to a tavern when he should not be alone.' },
    ],
  },
  {
    between: ['kaladin', 'elhokar'],
    start: { kind: 'conflict', text: 'Kaladin has to protect a king who treats him badly.' },
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'Kaladin guards a king he would like to see dead, and changes his mind just in time.',
      },
      { book: 3, kind: 'alliance', text: 'Kaladin was teaching Elhokar to be brave. It was working.' },
    ],
  },
  {
    between: ['kaladin', 'sadeas'],
    start: { kind: 'conflict', text: 'Sadeas owns his crew, like a cart.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Kaladin belongs to Sadeas, like a cart.' }],
  },
  {
    between: ['kaladin', 'gaz'],
    start: { kind: 'conflict', text: 'Gaz decides who carries the bridge, and where.' },
    stages: [{ book: 1, kind: 'conflict', text: 'They argue about pay, water and who will die tomorrow.' }],
  },
  {
    between: ['kaladin', 'tvlakv'],
    start: { kind: 'conflict', text: 'Tvlakv owns him, and is looking for a buyer.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Tvlakv owns him, and sells him.' }],
  },
  {
    between: ['kaladin', 'shallan'],
    start: { kind: 'conflict', text: 'They meet on the road, and she steals his boots.' },
    stages: [
      { book: 2, kind: 'alliance', text: 'Two weeks of insults, and one storm in a chasm where they stop.' },
      { book: 3, kind: 'alliance', text: 'They could have been something else, and both know it.' },
    ],
  },
  {
    between: ['kaladin', 'szeth'],
    stages: [
      { book: 2, kind: 'conflict', text: 'They fight in the sky above the broken plains.' },
      {
        book: 5,
        kind: 'mentor',
        text: 'Kaladin walks with Szeth across a sick land and asks what he wants for himself.',
      },
    ],
  },
  {
    between: ['kaladin', 'vasher'],
    start: {
      kind: 'mentor',
      text: 'Zahel trains the guards who want to learn, and is not pleased with any of them.',
    },
    stages: [
      {
        book: 2,
        kind: 'mentor',
        text: 'Zahel teaches Kaladin how to stay alive when the other man has a Shardblade.',
      },
      {
        book: 4,
        kind: 'mentor',
        text: 'Zahel tells Kaladin that he fights because he does not know what else to be.',
      },
    ],
  },
  {
    between: ['kaladin', 'hoid'],
    stages: [
      { book: 1, kind: 'mentor', text: 'Wit gives him a flute, a story and no explanation.' },
      {
        book: 4,
        kind: 'alliance',
        text: "In the worst dream of Kaladin's life, Wit comes to tell him about a dog and a dragon.",
      },
      { book: 5, kind: 'mentor', text: 'Wit teaches Kaladin to play before he leaves.' },
    ],
  },
  {
    between: ['kaladin', 'vivenna'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: "Kaladin joins her wall guard, and would follow Azure's orders gladly.",
      },
    ],
  },
  {
    between: ['kaladin', 'leshwi'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Enemies with good manners, in the sky.' },
      { book: 4, kind: 'alliance', text: 'Leshwi spares him, and Kaladin does not forget.' },
    ],
  },
  {
    between: ['kaladin', 'lezian'],
    start: { kind: 'conflict', text: 'The Pursuer wants him dead, and does nothing else.' },
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'The Pursuer hunts Kaladin through the tower, and loses in front of a crowd.',
      },
    ],
  },
  {
    between: ['kaladin', 'sah'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Kaladin teaches a group of runaways how to find food, and then they must fight each other.',
      },
    ],
  },
  {
    between: ['kaladin', 'eshonai'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'They have seen each other over the chasms, and neither would jump first.',
      },
    ],
  },
  {
    between: ['kaladin', 'nale'],
    stages: [{ book: 5, kind: 'alliance', text: 'Kaladin refuses the duel, and plays a song.' }],
  },
  {
    between: ['kaladin', 'ishar'],
    stages: [
      {
        book: 5,
        kind: 'conflict',
        text: "Kaladin stands in Ishar's storm of shame and is not moved, because he has felt worse.",
      },
    ],
  },
  {
    between: ['kaladin', 'wind'],
    start: { kind: 'alliance', text: 'The Wind has something to ask him.' },
    stages: [{ book: 5, kind: 'alliance', text: 'The Wind asks Kaladin to remember a song.' }],
  },
  {
    between: ['kaladin', 'nightblood'],
    stages: [{ book: 5, kind: 'alliance', text: 'They cut the cords of a Herald together.' }],
  },
  {
    between: ['kaladin', 'jezrien'],
    stages: [{ book: 5, kind: 'alliance', text: 'Kaladin takes the place that Jezrien left.' }],
  },
  {
    between: ['kaladin', 'kalak'],
    stages: [{ book: 5, kind: 'alliance', text: 'Kaladin offers him a hand when he wakes up.' }],
  },
  {
    between: ['kaladin', 'helaran'],
    stages: [
      { book: 2, kind: 'conflict', text: 'Kaladin killed him on a battlefield, and never knew his name.' },
    ],
  },
  {
    between: ['kaladin', 'stormfather'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Kaladin hears him inside the storm, and it is not a comfort.' },
      { book: 2, kind: 'conflict', text: 'The storm did not want to give Syl back.' },
    ],
  },
  {
    between: ['syl', 'stormfather'],
    stages: [
      {
        book: 2,
        kind: 'family',
        text: 'The Stormfather calls her a child, and does not want to lose her to humans.',
      },
    ],
  },
  {
    between: ['syl', 'notum'],
    stages: [{ book: 3, kind: 'conflict', text: 'Notum has orders to take her home in chains.' }],
  },
  {
    between: ['syl', 'dalinar'],
    stages: [{ book: 4, kind: 'alliance', text: 'Syl asks Dalinar to help her understand a dark mind.' }],
  },
  {
    between: ['syl', 'phendorana'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'An older honorspren who left her home to choose somebody, as she had done.',
      },
    ],
  },
  {
    between: ['syl', 'pattern'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Honorspren and Cryptics do not like each other. These two manage.',
      },
    ],
  },
  {
    between: ['teft', 'phendorana'],
    start: { kind: 'alliance', text: 'A spren and a man who argue about everything.' },
    stages: [{ book: 4, kind: 'alliance', text: 'Phendorana chose Teft when he would not have.' }],
  },
  {
    between: ['teft', 'moash'],
    stages: [{ book: 4, kind: 'conflict', text: 'Teft dies by the hand of a man he had fed.' }],
  },
  {
    between: ['teft', 'lopen'],
    start: { kind: 'alliance', text: 'Teft shouts, and Lopen grins.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Teft shouts, and Lopen grins.' }],
  },
  {
    between: ['teft', 'rock'],
    start: { kind: 'alliance', text: 'They argue over the stew every night.' },
    stages: [{ book: 1, kind: 'alliance', text: 'They argue over the stew every night.' }],
  },
  {
    between: ['teft', 'skar'],
    stages: [{ book: 3, kind: 'mentor', text: 'Teft tells Skar to stop thinking and breathe.' }],
  },
  {
    between: ['rock', 'cord'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [{ book: 3, kind: 'family', text: 'Cord left the Peaks to find her father.' }],
  },
  { between: ['rock', 'amaram'], stages: [{ book: 3, kind: 'conflict', text: 'One arrow.' }] },
  {
    between: ['rock', 'sigzil'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Sigzil wants to know everything about the Horneaters, and gets it, with songs.',
      },
    ],
  },
  {
    between: ['moash', 'graves'],
    stages: [{ book: 2, kind: 'alliance', text: 'Graves gives Moash a Shardblade and a cause.' }],
  },
  {
    between: ['moash', 'elhokar'],
    start: { kind: 'conflict', text: 'Moash hates this king, and has a reason.' },
    stages: [
      { book: 2, kind: 'conflict', text: 'Moash wants the king dead for his grandparents.' },
      { book: 3, kind: 'conflict', text: 'Moash kills him.' },
    ],
  },
  {
    between: ['moash', 'roshone'],
    stages: [
      { book: 2, kind: 'conflict', text: 'Roshone let his grandparents die.' },
      { book: 4, kind: 'conflict', text: 'Moash keeps his promise to them.' },
    ],
  },
  {
    between: ['moash', 'khen'],
    stages: [{ book: 3, kind: 'alliance', text: 'Moash trains her people, because someone should.' }],
  },
  {
    between: ['moash', 'leshwi'],
    stages: [{ book: 3, kind: 'alliance', text: 'Leshwi gives him a place among those who fly.' }],
  },
  {
    between: ['moash', 'jezrien'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Moash kills an old drunk, and with him something very old.' },
    ],
  },
  {
    between: ['moash', 'odium'],
    stages: [
      { book: 3, kind: 'alliance', text: 'Moash gives Odium his pain, and is grateful.' },
      { book: 5, kind: 'alliance', text: 'Moash gets new eyes from him.' },
    ],
  },
  {
    between: ['moash', 'navani'],
    stages: [{ book: 4, kind: 'conflict', text: 'Moash stabs her. The light that saves Navani blinds him.' }],
  },
  {
    between: ['moash', 'renarin'],
    stages: [
      { book: 4, kind: 'conflict', text: 'Moash runs from the vision of the man he might have been.' },
    ],
  },
  {
    between: ['moash', 'leyten'],
    start: { kind: 'alliance', text: 'They carry the same bridge.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'They carry the same bridge.' },
      { book: 5, kind: 'conflict', text: 'Moash kills him.' },
    ],
  },
  {
    between: ['moash', 'sigzil'],
    stages: [{ book: 5, kind: 'conflict', text: 'Moash comes for Sigzil and for his spren.' }],
  },
  {
    between: ['sigzil', 'hoid'],
    stages: [
      { book: 1, kind: 'mentor', text: 'Sigzil was his apprentice, years ago. Nobody knows how it ended.' },
      {
        book: 5,
        kind: 'mentor',
        text: "Wit puts the fate of a world in Sigzil's hands and tells him to run.",
      },
    ],
  },
  {
    between: ['sigzil', 'lopen'],
    start: { kind: 'alliance', text: 'Two bridgemen in the same crew.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'One writes the rules, the other sings while he breaks them.' },
    ],
  },
  {
    between: ['sigzil', 'venli'],
    stages: [
      {
        book: 5,
        kind: 'conflict',
        text: 'Sigzil and Venli fight for the same plains, and she has a better claim.',
      },
    ],
  },
  {
    between: ['skar', 'drehy'],
    start: { kind: 'alliance', text: 'Side by side under the bridge.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Side by side under the bridge, and after.' },
      { book: 3, kind: 'alliance', text: 'They hide for weeks in a fallen city with a small prince.' },
    ],
  },
  {
    between: ['drehy', 'gavinor'],
    stages: [{ book: 3, kind: 'alliance', text: 'Drehy carries him out of the city.' }],
  },
  {
    between: ['dabbid', 'sibling'],
    stages: [{ book: 4, kind: 'alliance', text: 'They found each other because nobody listened to either.' }],
  },
  {
    between: ['rlain', 'renarin'],
    stages: [
      { book: 4, kind: 'alliance', text: 'They both have a spren that others are afraid of.' },
      { book: 5, kind: 'love', text: 'In an old memory of the world they stop being careful.' },
    ],
  },
  {
    between: ['rlain', 'eshonai'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Eshonai was his general, and Rlain comes back to a stranger.' },
    ],
  },
  {
    between: ['rlain', 'venli'],
    stages: [{ book: 4, kind: 'alliance', text: 'Rlain does not forgive her. He helps her anyway.' }],
  },
  {
    between: ['rlain', 'mishram'],
    stages: [
      {
        book: 5,
        kind: 'alliance',
        text: 'Rlain is the first singer in an age to speak to her, and he sets her free.',
      },
    ],
  },
  {
    between: ['rlain', 'shallan'],
    stages: [{ book: 5, kind: 'alliance', text: 'They look for the same prison, in the same dream.' }],
  },
  {
    between: ['lyn', 'skar'],
    stages: [{ book: 3, kind: 'alliance', text: 'They learn together at the edge of the light.' }],
  },
  // Hearthstone
  {
    between: ['lirin', 'hesina'],
    start: { kind: 'family', text: 'Husband and wife, and partners at the operating table.' },
    stages: [{ book: 1, kind: 'family', text: 'Married, and still partners at the operating table.' }],
  },
  {
    between: ['lirin', 'roshone'],
    start: { kind: 'conflict', text: 'Two proud men in a small town.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Lirin would not leave, he would not pay, and he operated on Roshone anyway.',
      },
    ],
  },
  {
    between: ['hesina', 'oroden'],
    start: { kind: 'family', text: 'Mother and son.' },
    stages: [{ book: 3, kind: 'family', text: 'A child for a house that had gone quiet.' }],
  },
  {
    between: ['lirin', 'tien'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [{ book: 1, kind: 'family', text: 'Lirin could not keep Tien away from the war.' }],
  },
  {
    between: ['lirin', 'raboniel'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Raboniel lets Lirin run his clinic, and he believes that this is enough.',
      },
    ],
  },
  {
    between: ['roshone', 'laral'],
    stages: [{ book: 3, kind: 'family', text: 'A marriage made of duty, on her side.' }],
  },
  {
    between: ['roshone', 'elhokar'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'The king trusted his advice, and two innocent people died for it.',
      },
    ],
  },
  // House Kholin
  {
    between: ['dalinar', 'adolin'],
    start: { kind: 'family', text: 'Adolin watches his father read an old book, and is afraid for him.' },
    stages: [
      { book: 1, kind: 'family', text: 'Adolin watches his father read an old book, and is afraid for him.' },
      { book: 3, kind: 'family', text: 'Adolin tells his father that he killed Sadeas, and is not sorry.' },
      {
        book: 4,
        kind: 'family',
        text: 'Adolin learns how his mother died, and stops calling his father by that name.',
      },
      { book: 5, kind: 'family', text: 'They part badly, and there is no later.' },
    ],
  },
  {
    between: ['dalinar', 'renarin'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [
      { book: 1, kind: 'family', text: 'Dalinar loves Renarin, and does not know what to say to him.' },
      { book: 3, kind: 'family', text: 'Renarin is the only thing in the dark that Odium did not see.' },
    ],
  },
  {
    between: ['dalinar', 'navani'],
    start: { kind: 'love', text: "Navani was his brother's wife, and he keeps his distance." },
    stages: [
      { book: 1, kind: 'love', text: 'Dalinar has loved Navani since before she married his brother.' },
      { book: 3, kind: 'family', text: 'They marry on a tower, and the storm says yes.' },
      { book: 5, kind: 'love', text: 'They say goodbye at the top of the same tower.' },
    ],
  },
  {
    between: ['dalinar', 'gavilar'],
    start: { kind: 'family', text: 'Brothers.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Dalinar won a kingdom for his brother, and was drunk on the night he died.',
      },
      {
        book: 3,
        kind: 'family',
        text: "Once, for a moment, Dalinar wanted his brother's crown and his wife.",
      },
    ],
  },
  {
    between: ['dalinar', 'evi'],
    start: { kind: 'love', text: 'A wife that he has forgotten.' },
    stages: [
      { book: 1, kind: 'love', text: 'Dalinar asked to be freed from something, and lost her name.' },
      { book: 3, kind: 'love', text: 'Evi tried to make him better, and Dalinar burned her.' },
    ],
  },
  {
    between: ['dalinar', 'elhokar'],
    start: { kind: 'family', text: 'Uncle and nephew.' },
    stages: [
      { book: 1, kind: 'family', text: 'Dalinar guards his nephew from enemies that may not exist.' },
      {
        book: 2,
        kind: 'family',
        text: 'Dalinar pins his nephew to the floor to prove that he could kill him, and does not.',
      },
    ],
  },
  {
    between: ['dalinar', 'jasnah'],
    start: { kind: 'family', text: 'Uncle and niece.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Jasnah is the only one who tells him the truth without softening it.',
      },
      { book: 4, kind: 'alliance', text: 'Dalinar makes a queen of her, and then has to obey her.' },
    ],
  },
  {
    between: ['dalinar', 'gavinor'],
    stages: [
      { book: 3, kind: 'family', text: 'Dalinar takes in the orphan of his nephew.' },
      { book: 5, kind: 'family', text: 'Dalinar throws away his sword so that he will not have to use it.' },
    ],
  },
  {
    between: ['dalinar', 'sadeas'],
    start: { kind: 'conflict', text: 'Old friends who no longer agree on how to fight.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Dalinar trusted Sadeas with his back.' },
      { book: 2, kind: 'conflict', text: 'They smile at each other across a war.' },
    ],
  },
  {
    between: ['dalinar', 'amaram'],
    stages: [
      { book: 2, kind: 'conflict', text: 'Dalinar believed Amaram for too long, then set a trap for him.' },
    ],
  },
  {
    between: ['dalinar', 'taravangian'],
    stages: [
      { book: 2, kind: 'alliance', text: 'An old king offers him his friendship.' },
      {
        book: 3,
        kind: 'conflict',
        text: 'Dalinar is betrayed at the worst moment, and invites Taravangian to talk.',
      },
      { book: 4, kind: 'conflict', text: 'Dalinar keeps his enemy close. Not close enough.' },
      { book: 5, kind: 'conflict', text: 'Dalinar was playing against a friend.' },
    ],
  },
  {
    between: ['dalinar', 'stormfather'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Dalinar listens to visions sent by somebody who does not listen back.',
      },
      { book: 2, kind: 'alliance', text: 'I will unite instead of divide. The storm accepts.' },
      { book: 5, kind: 'alliance', text: 'When he breaks the oath, it dies with him.' },
    ],
  },
  {
    between: ['dalinar', 'honor'],
    stages: [
      { book: 1, kind: 'mentor', text: 'Unite them, says a dead man.' },
      { book: 5, kind: 'alliance', text: 'Dalinar takes up his power, and gives it back.' },
    ],
  },
  {
    between: ['dalinar', 'odium'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Dalinar keeps his pain, and Odium cannot understand it.' },
      { book: 4, kind: 'conflict', text: 'They sign the terms of a duel.' },
      { book: 5, kind: 'conflict', text: 'Dalinar refuses to win the duel, and that is the trap.' },
    ],
  },
  {
    between: ['dalinar', 'cultivation'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Cultivation cut a part of him away, so that it would grow back stronger.',
      },
    ],
  },
  {
    between: ['dalinar', 'nightwatcher'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Dalinar went to her for a favour, and does not remember which.' },
    ],
  },
  {
    between: ['dalinar', 'nohadon'],
    start: { kind: 'mentor', text: 'Dalinar has his book read aloud every day.' },
    stages: [
      { book: 1, kind: 'mentor', text: 'Dalinar has his book read aloud every day.' },
      { book: 5, kind: 'mentor', text: 'Dalinar meets him, and there is bread.' },
    ],
  },
  {
    between: ['dalinar', 'nergaoul'],
    stages: [{ book: 3, kind: 'conflict', text: 'Dalinar holds an old friend, and closes a ruby on it.' }],
  },
  {
    between: ['dalinar', 'kadash'],
    start: { kind: 'alliance', text: 'They knew each other in the war.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'They have killed together, and now talk about books.' },
      { book: 3, kind: 'conflict', text: 'Kadash calls him a heretic, sadly.' },
    ],
  },
  {
    between: ['dalinar', 'szeth'],
    start: { kind: 'conflict', text: 'Szeth killed his brother.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Szeth killed his brother.' },
      { book: 2, kind: 'conflict', text: 'Szeth comes for Dalinar in the night, and again in the storm.' },
      { book: 3, kind: 'alliance', text: 'The murderer of his brother kneels and asks to follow him.' },
    ],
  },
  {
    between: ['dalinar', 'aladar'],
    stages: [{ book: 2, kind: 'alliance', text: 'Aladar is the first of the ten to come.' }],
  },
  {
    between: ['dalinar', 'sebarial'],
    stages: [{ book: 2, kind: 'alliance', text: 'Dalinar did not expect him. Nobody did.' }],
  },
  {
    between: ['dalinar', 'roion'],
    stages: [{ book: 2, kind: 'alliance', text: 'Roion marches with him, and does not come back.' }],
  },
  {
    between: ['dalinar', 'fen'],
    stages: [{ book: 3, kind: 'alliance', text: 'Dalinar wins her trust with an apology, not a speech.' }],
  },
  {
    between: ['dalinar', 'yanagawn'],
    stages: [{ book: 3, kind: 'alliance', text: 'A warlord tries to be polite to a boy.' }],
  },
  {
    between: ['dalinar', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'Lift walks into his vision and steals his food.' }],
  },
  {
    between: ['dalinar', 'mink'],
    start: { kind: 'alliance', text: 'The Mink is the only general whom Dalinar never caught.' },
    stages: [
      { book: 4, kind: 'alliance', text: 'Dalinar asks for advice from the only general he never caught.' },
    ],
  },
  {
    between: ['dalinar', 'ishar'],
    stages: [{ book: 4, kind: 'conflict', text: 'Dalinar hopes for a teacher, and finds a mad god.' }],
  },
  {
    between: ['dalinar', 'hoid'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Call me Hoid, he says, and offers no advice at all.' },
      { book: 4, kind: 'alliance', text: 'Wit helps Dalinar to write the contract.' },
    ],
  },
  {
    between: ['dalinar', 'felt'],
    stages: [{ book: 3, kind: 'alliance', text: 'Felt rode with Dalinar to the valley.' }],
  },
  {
    between: ['dalinar', 'graves'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'The plot was meant to clear the throne for him, and he never asked for it.',
      },
    ],
  },
  {
    between: ['dalinar', 'eshonai'],
    start: { kind: 'conflict', text: 'They have seen each other across the battlefield.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'They look at each other in the middle of a battle.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'Eshonai sends word that she wants to talk. It is too late by one storm.',
      },
    ],
  },
  {
    between: ['dalinar', 'moelach'],
    stages: [
      { book: 3, kind: 'alliance', text: 'In visions and in deaths, someone is showing him the end.' },
    ],
  },
  {
    between: ['dalinar', 'teft'],
    stages: [{ book: 2, kind: 'alliance', text: 'Dalinar puts the bridgemen in charge of his own door.' }],
  },
  {
    between: ['adolin', 'renarin'],
    start: { kind: 'family', text: 'Brothers. Adolin keeps a chair for him everywhere he goes.' },
    stages: [
      { book: 1, kind: 'family', text: 'Adolin keeps a chair for his brother everywhere he goes.' },
      { book: 5, kind: 'family', text: 'They have lost the same father.' },
    ],
  },
  {
    between: ['adolin', 'shallan'],
    start: {
      kind: 'love',
      text: 'A marriage that their families would like, between two people who have never met.',
    },
    stages: [
      { book: 2, kind: 'love', text: 'An arranged marriage that both like far too much.' },
      { book: 3, kind: 'family', text: 'Shallan has three faces, and Adolin always knows which one is his.' },
      { book: 5, kind: 'love', text: 'They talk through a borrowed spren, from two different worlds.' },
    ],
  },
  {
    between: ['adolin', 'maya'],
    start: { kind: 'alliance', text: 'Adolin talks to his sword before every duel.' },
    stages: [
      { book: 3, kind: 'alliance', text: 'Adolin says good morning to his sword, and one day it answers.' },
      { book: 4, kind: 'alliance', text: 'Maya speaks for Adolin in front of the honorspren.' },
      { book: 5, kind: 'alliance', text: 'No oath, only a promise.' },
    ],
  },
  {
    between: ['adolin', 'sadeas'],
    start: { kind: 'conflict', text: 'Adolin has never trusted him.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Adolin has never trusted him.' },
      { book: 2, kind: 'conflict', text: 'Adolin kills Sadeas in a corridor.' },
    ],
  },
  {
    between: ['adolin', 'evi'],
    start: { kind: 'family', text: "Adolin's mother, who died years ago." },
    stages: [
      { book: 1, kind: 'family', text: "Adolin fights with his mother's chain around his wrist." },
      { book: 3, kind: 'family', text: 'Adolin does not know yet how his mother died.' },
    ],
  },
  {
    between: ['adolin', 'elhokar'],
    start: { kind: 'family', text: 'Cousins who grew up over the same swords.' },
    stages: [{ book: 1, kind: 'family', text: 'Cousins who grew up over the same swords.' }],
  },
  {
    between: ['adolin', 'relis'],
    stages: [{ book: 2, kind: 'conflict', text: 'Four against one, and he almost loses.' }],
  },
  {
    between: ['adolin', 'vasher'],
    start: { kind: 'mentor', text: 'Zahel taught him to fight.' },
    stages: [
      {
        book: 2,
        kind: 'mentor',
        text: 'Zahel, his old swordmaster, hits Adolin with a stick and calls it affection.',
      },
    ],
  },
  {
    between: ['adolin', 'notum'],
    stages: [
      { book: 4, kind: 'alliance', text: 'Adolin stops to help a stranger, and it saves his trial.' },
      { book: 5, kind: 'alliance', text: 'Notum comes to help him, with friends.' },
    ],
  },
  {
    between: ['adolin', 'kalak'],
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'Adolin is judged by a Herald who cannot stand his own reflection.',
      },
    ],
  },
  {
    between: ['adolin', 'sekeir'],
    stages: [{ book: 4, kind: 'conflict', text: 'Sekeir accuses Adolin in the name of all the dead spren.' }],
  },
  {
    between: ['adolin', 'yanagawn'],
    start: { kind: 'alliance', text: 'An emperor who would like to have a friend.' },
    stages: [{ book: 5, kind: 'mentor', text: 'Adolin teaches Yanagawn to play cards, and to hold a line.' }],
  },
  {
    between: ['adolin', 'kushkam'],
    start: { kind: 'alliance', text: 'They count soldiers together.' },
    stages: [
      { book: 5, kind: 'alliance', text: 'They count soldiers together. The number is always too small.' },
    ],
  },
  {
    between: ['adolin', 'abidi'],
    stages: [{ book: 5, kind: 'conflict', text: 'They fight for a throne that belongs to neither.' }],
  },
  {
    between: ['adolin', 'godeke'],
    start: { kind: 'alliance', text: 'Godeke travels with him.' },
    stages: [{ book: 4, kind: 'alliance', text: 'Godeke goes with Adolin to the land of the spren.' }],
  },
  {
    between: ['adolin', 'hoid'],
    stages: [
      { book: 2, kind: 'alliance', text: "Adolin suffers Wit's jokes, and gets one piece of good advice." },
    ],
  },
  {
    between: ['adolin', 'amaram'],
    stages: [{ book: 2, kind: 'conflict', text: 'Adolin cannot tell yet if Amaram is a hero.' }],
  },
  {
    between: ['renarin', 'jasnah'],
    stages: [{ book: 3, kind: 'family', text: 'Jasnah raises her sword, and embraces him.' }],
  },
  {
    between: ['renarin', 'glys'],
    stages: [{ book: 3, kind: 'alliance', text: 'Two mistakes who are not mistakes.' }],
  },
  {
    between: ['renarin', 'shallan'],
    stages: [{ book: 5, kind: 'alliance', text: 'They search the memories of the world together.' }],
  },
  {
    between: ['renarin', 'teft'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Renarin asks to join the crew, and is given a pot to wash.' },
    ],
  },
  {
    between: ['renarin', 'sja-anat'],
    stages: [{ book: 3, kind: 'alliance', text: "Sja-anat is the one who changed Renarin's spren." }],
  },
  {
    between: ['renarin', 'mishram'],
    stages: [{ book: 5, kind: 'alliance', text: 'Renarin opens the door of her prison.' }],
  },
  { between: ['glys', 'sja-anat'], stages: [{ book: 3, kind: 'family', text: 'Glys calls her mother.' }] },
  {
    between: ['maya', 'notum'],
    stages: [{ book: 5, kind: 'alliance', text: 'Notum helps Maya to call the others.' }],
  },
  {
    between: ['navani', 'gavilar'],
    start: { kind: 'family', text: 'Navani was his queen.' },
    stages: [
      { book: 1, kind: 'family', text: 'Navani was his queen, and was never happy.' },
      { book: 4, kind: 'conflict', text: 'Navani prayed for Gavilar to die, on the night he did.' },
    ],
  },
  {
    between: ['navani', 'elhokar'],
    start: { kind: 'family', text: 'Mother and son.' },
    stages: [
      { book: 1, kind: 'family', text: "Navani's son is king, and needs so much help." },
      { book: 3, kind: 'family', text: 'Navani paints a prayer for her son, and burns it.' },
    ],
  },
  {
    between: ['navani', 'jasnah'],
    start: { kind: 'family', text: 'Mother and daughter.' },
    stages: [
      { book: 1, kind: 'family', text: "Navani's daughter believes in nothing, and writes home too little." },
      {
        book: 2,
        kind: 'family',
        text: 'Navani refuses to believe that her daughter is dead, until she has to.',
      },
    ],
  },
  {
    between: ['navani', 'shallan'],
    stages: [
      {
        book: 2,
        kind: 'mentor',
        text: 'Navani does not want Shallan for a niece, until she sees what she can do.',
      },
    ],
  },
  {
    between: ['navani', 'rushu'],
    start: { kind: 'alliance', text: 'They think out loud together.' },
    stages: [{ book: 4, kind: 'alliance', text: 'They think out loud together.' }],
  },
  {
    between: ['navani', 'sibling'],
    stages: [
      { book: 4, kind: 'alliance', text: 'The Sibling hates her machines, and chooses her in the end.' },
      { book: 5, kind: 'alliance', text: 'They close the crystal around themselves.' },
    ],
  },
  {
    between: ['navani', 'raboniel'],
    stages: [
      {
        book: 4,
        kind: 'mentor',
        text: 'They invent something together that neither should have. Then she grants her last wish.',
      },
    ],
  },
  {
    between: ['navani', 'gavinor'],
    stages: [
      { book: 4, kind: 'family', text: 'Navani raises her grandson in a tower at war.' },
      { book: 5, kind: 'family', text: 'Navani brings home a child who is not him.' },
    ],
  },
  {
    between: ['jasnah', 'shallan'],
    start: { kind: 'mentor', text: 'Shallan has crossed a sea to become her pupil.' },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Jasnah teaches Shallan to ask questions, and does not notice the theft at once.',
      },
      {
        book: 2,
        kind: 'mentor',
        text: 'Jasnah tells Shallan everything about the end of the world, then the ship burns.',
      },
      { book: 3, kind: 'conflict', text: 'Jasnah comes back to a pupil who no longer wants to be one.' },
    ],
  },
  {
    between: ['jasnah', 'taravangian'],
    start: { kind: 'alliance', text: 'Taravangian is her host, and lends her his library.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Taravangian lends Jasnah his library, and has something in the walls.',
      },
      { book: 5, kind: 'conflict', text: 'Taravangian beats Jasnah with her own philosophy.' },
    ],
  },
  {
    between: ['jasnah', 'kabsal'],
    stages: [{ book: 1, kind: 'conflict', text: 'Kabsal wants to save her soul, he says.' }],
  },
  {
    between: ['jasnah', 'elhokar'],
    start: { kind: 'family', text: 'Brother and sister.' },
    stages: [
      { book: 1, kind: 'family', text: 'Jasnah worries for her brother and hires assassins, just in case.' },
    ],
  },
  {
    between: ['jasnah', 'aesudan'],
    stages: [{ book: 3, kind: 'family', text: "Jasnah never trusted her brother's wife." }],
  },
  {
    between: ['jasnah', 'ivory'],
    stages: [{ book: 3, kind: 'alliance', text: 'They think alike, and it frightens other people.' }],
  },
  {
    between: ['jasnah', 'hoid'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'Wit is waiting for Jasnah when she comes back from the other world.',
      },
      { book: 4, kind: 'love', text: 'They share a bed, a war and most of their secrets.' },
      { book: 5, kind: 'love', text: 'Wit leaves her a letter.' },
    ],
  },
  {
    between: ['jasnah', 'fen'],
    stages: [
      { book: 5, kind: 'alliance', text: "Jasnah goes to defend Fen's city, and loses it with words." },
    ],
  },
  {
    between: ['jasnah', 'ruthar'],
    stages: [{ book: 4, kind: 'conflict', text: 'Jasnah takes away his title in the middle of an insult.' }],
  },
  {
    between: ['elhokar', 'aesudan'],
    start: { kind: 'family', text: 'Husband and wife.' },
    stages: [
      { book: 3, kind: 'family', text: 'Elhokar goes back for his wife, and she is no longer there.' },
    ],
  },
  {
    between: ['elhokar', 'gavinor'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [{ book: 3, kind: 'family', text: 'Elhokar finds his son under the ruins of his own home.' }],
  },
  {
    between: ['elhokar', 'hoid'],
    start: { kind: 'alliance', text: 'The king pays Wit to be rude.' },
    stages: [{ book: 1, kind: 'alliance', text: 'The king pays Wit to be rude.' }],
  },
  {
    between: ['elhokar', 'shallan'],
    stages: [{ book: 3, kind: 'mentor', text: 'Shallan draws the king as he would like to be.' }],
  },
  {
    between: ['gavilar', 'eshonai'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'Gavilar told Eshonai a secret on the last night, and her people decided that he had to die.',
      },
    ],
  },
  {
    between: ['gavilar', 'szeth'],
    start: { kind: 'conflict', text: 'Szeth killed him.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Szeth kills Gavilar, and gets a last message to deliver.' }],
  },
  {
    between: ['gavilar', 'kelsier'],
    stages: [
      { book: 5, kind: 'alliance', text: 'Two men who wanted to live forever talk across the stars.' },
    ],
  },
  {
    between: ['gavilar', 'stormfather'],
    stages: [{ book: 5, kind: 'conflict', text: 'The Stormfather tested Gavilar, and wished he had not.' }],
  },
  {
    between: ['gavilar', 'amaram'],
    stages: [{ book: 2, kind: 'alliance', text: 'They wanted the same storm.' }],
  },
  {
    between: ['gavilar', 'sadeas'],
    start: { kind: 'alliance', text: 'They took the kingdom together, with Dalinar.' },
    stages: [{ book: 1, kind: 'alliance', text: 'They took the kingdom together, the three of them.' }],
  },
  {
    between: ['gavilar', 'elhokar'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [{ book: 1, kind: 'family', text: 'Gavilar left his son a crown that is too big.' }],
  },
  {
    between: ['aesudan', 'yelig-nar'],
    stages: [
      { book: 3, kind: 'alliance', text: 'Aesudan swallows the gem, and thinks that she is winning.' },
    ],
  },
  {
    between: ['gavinor', 'odium'],
    stages: [{ book: 5, kind: 'conflict', text: 'Odium raised Gavinor for twenty years, in one night.' }],
  },
  {
    between: ['kadash', 'evi'],
    stages: [{ book: 3, kind: 'alliance', text: 'Evi was kind to everyone, soldiers like Kadash too.' }],
  },
  // The highprinces
  {
    between: ['sadeas', 'ialai'],
    start: { kind: 'love', text: 'Husband and wife, and very fond of each other.' },
    stages: [{ book: 1, kind: 'love', text: 'The worst people in the camps, and the happiest marriage.' }],
  },
  {
    between: ['sadeas', 'gaz'],
    start: { kind: 'alliance', text: 'Gaz works for him.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Sadeas pays Gaz to keep the bridges moving.' }],
  },
  {
    between: ['ialai', 'amaram'],
    stages: [{ book: 3, kind: 'alliance', text: 'Ialai makes him a prince.' }],
  },
  {
    between: ['ialai', 'shallan'],
    stages: [
      { book: 4, kind: 'conflict', text: 'Shallan is sent to bring her down, and tries to bring her in.' },
    ],
  },
  {
    between: ['ialai', 'mraize'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'Mraize is a guest in her camp, and Ialai knows it is not a visit.',
      },
    ],
  },
  {
    between: ['amaram', 'shallan'],
    stages: [{ book: 2, kind: 'conflict', text: 'Shallan thinks that Amaram killed her brother.' }],
  },
  {
    between: ['amaram', 'kalak'],
    stages: [{ book: 4, kind: 'alliance', text: 'Amaram wrote him long letters, and called him Restares.' }],
  },
  {
    between: ['amaram', 'taln'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'Amaram takes the madman away and asks him about the end of the world.',
      },
    ],
  },
  {
    between: ['amaram', 'yelig-nar'],
    stages: [{ book: 3, kind: 'alliance', text: 'Amaram eats a god, and it eats him.' }],
  },
  {
    between: ['amaram', 'odium'],
    stages: [{ book: 3, kind: 'alliance', text: 'Amaram sells Odium his guilt.' }],
  },
  {
    between: ['sebarial', 'palona'],
    start: { kind: 'love', text: 'They fight about money, and hold hands under the table.' },
    stages: [{ book: 2, kind: 'love', text: 'They fight about money, and hold hands under the table.' }],
  },
  {
    between: ['sebarial', 'shallan'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: "Shallan moves into Sebarial's house by telling him that he has agreed to it.",
      },
    ],
  },
  {
    between: ['palona', 'shallan'],
    stages: [{ book: 2, kind: 'alliance', text: 'Palona finds clothes for Shallan, and asks no questions.' }],
  },
  {
    between: ['aladar', 'roion'],
    stages: [{ book: 1, kind: 'alliance', text: 'Two princes who wait to see who wins.' }],
  },
  {
    between: ['aladar', 'ruthar'],
    stages: [{ book: 1, kind: 'alliance', text: 'They vote together, for now.' }],
  },
  {
    between: ['ruthar', 'sadeas'],
    start: { kind: 'alliance', text: 'Ruthar stands where Sadeas stands.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Ruthar stands where Sadeas stands.' }],
  },
  {
    between: ['relis', 'ruthar'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [{ book: 2, kind: 'family', text: 'Father and son, and neither knows when to stop.' }],
  },
  // Shallan's people
  {
    between: ['shallan', 'pattern'],
    start: { kind: 'alliance', text: 'Pattern has decided to live on her dress.' },
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'Pattern asks for truths, and Shallan pays with the ones that hurt.',
      },
      {
        book: 4,
        kind: 'alliance',
        text: 'Pattern lied to Shallan about another spren. She understands why.',
      },
    ],
  },
  {
    between: ['shallan', 'testament'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Shallan broke her when she was a child. They have found each other.',
      },
    ],
  },
  {
    between: ['shallan', 'helaran'],
    start: { kind: 'family', text: 'Brother and sister.' },
    stages: [
      {
        book: 2,
        kind: 'family',
        text: 'Helaran gave Shallan paper and told her to draw what she would like to see.',
      },
      { book: 3, kind: 'family', text: 'Shallan learns what Helaran had become, and who killed him.' },
    ],
  },
  {
    between: ['shallan', 'lin-davar'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Shallan killed him.' },
      { book: 2, kind: 'family', text: "Lin Davar kept Shallan's secret until it destroyed them all." },
    ],
  },
  {
    between: ['shallan', 'balat'],
    start: { kind: 'family', text: 'Brother and sister.' },
    stages: [
      { book: 1, kind: 'family', text: 'They planned the theft together.' },
      {
        book: 3,
        kind: 'family',
        text: 'Shallan has Balat back, and does not know how to be a sister any more.',
      },
    ],
  },
  {
    between: ['shallan', 'wikim'],
    start: { kind: 'family', text: 'Brother and sister.' },
    stages: [{ book: 1, kind: 'family', text: 'Shallan used to find Wikim reasons to smile.' }],
  },
  {
    between: ['shallan', 'jushu'],
    start: { kind: 'family', text: 'Brother and sister.' },
    stages: [{ book: 1, kind: 'family', text: 'Shallan paid his debts with everything she had.' }],
  },
  {
    between: ['shallan', 'chana'],
    start: { kind: 'family', text: 'Mother and daughter.' },
    stages: [
      { book: 2, kind: 'conflict', text: "Shallan's mother came with a knife, and the child was faster." },
      { book: 5, kind: 'family', text: 'Shallan understands what her mother was, and forgives her.' },
    ],
  },
  {
    between: ['shallan', 'malise'],
    start: { kind: 'family', text: 'Stepmother and stepdaughter.' },
    stages: [{ book: 2, kind: 'family', text: 'Malise tried to be a mother in the wrong house.' }],
  },
  {
    between: ['shallan', 'tyn'],
    start: {
      kind: 'mentor',
      text: 'Tyn thinks that Shallan is a good liar, and wants to make her a better one.',
    },
    stages: [{ book: 2, kind: 'mentor', text: 'Tyn teaches Shallan to lie, and dies of a good lesson.' }],
  },
  {
    between: ['shallan', 'gaz'],
    stages: [{ book: 2, kind: 'alliance', text: 'Shallan draws Gaz better than he is.' }],
  },
  {
    between: ['shallan', 'vathah'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Shallan gives Vathah back his honour with one speech.' },
      { book: 4, kind: 'mentor', text: 'Shallan trains Vathah to do what he says that he cannot do.' },
    ],
  },
  {
    between: ['shallan', 'ishnah'],
    stages: [{ book: 3, kind: 'mentor', text: 'Veil needs a spy, and she needs a cause.' }],
  },
  {
    between: ['shallan', 'red'],
    stages: [{ book: 2, kind: 'alliance', text: 'Red is one of the deserters who follow her drawing.' }],
  },
  {
    between: ['shallan', 'beryl'],
    stages: [{ book: 4, kind: 'alliance', text: 'One more face among those who draw faces.' }],
  },
  {
    between: ['shallan', 'yalb'],
    start: { kind: 'alliance', text: 'Yalb shows her the way through a strange city.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Yalb carries her trunk and her courage.' },
      { book: 2, kind: 'alliance', text: 'Shallan sees the ship go down with him.' },
    ],
  },
  {
    between: ['shallan', 'tvlakv'],
    stages: [{ book: 2, kind: 'alliance', text: 'Shallan needs his wagon, Tvlakv needs her smile.' }],
  },
  {
    between: ['shallan', 'kabsal'],
    stages: [
      { book: 1, kind: 'love', text: 'Kabsal brings jam. Shallan draws him, and he does not like it.' },
    ],
  },
  {
    between: ['shallan', 'taravangian'],
    stages: [{ book: 1, kind: 'alliance', text: 'Taravangian visits her in the hospital, a sweet old man.' }],
  },
  {
    between: ['shallan', 'mraize'],
    stages: [
      { book: 2, kind: 'mentor', text: 'Mraize gives Shallan tests, and she passes them.' },
      { book: 4, kind: 'conflict', text: 'Shallan tells Mraize that she is leaving.' },
      { book: 5, kind: 'conflict', text: 'Shallan kills him.' },
    ],
  },
  {
    between: ['shallan', 'iyatil'],
    stages: [{ book: 5, kind: 'conflict', text: 'Iyatil hides behind another face, and Shallan sees it.' }],
  },
  {
    between: ['shallan', 'hoid'],
    stages: [
      { book: 2, kind: 'mentor', text: 'Wit knew Shallan when she could not speak.' },
      { book: 3, kind: 'mentor', text: 'Wit tells her that she may be hurt and still not deserve it.' },
    ],
  },
  {
    between: ['shallan', 're-shephir'],
    stages: [{ book: 3, kind: 'conflict', text: 'They look into each other, and one of them runs away.' }],
  },
  {
    between: ['shallan', 'sja-anat'],
    stages: [
      { book: 3, kind: 'alliance', text: 'A voice in a mirror asks to be trusted.' },
      { book: 5, kind: 'alliance', text: 'Shallan gives Sja-anat back her children.' },
    ],
  },
  {
    between: ['shallan', 'cord'],
    stages: [{ book: 3, kind: 'alliance', text: 'They cross a battle together.' }],
  },
  {
    between: ['shallan', 'vivenna'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'They cross the land of the spren, and neither gives her real name.',
      },
    ],
  },
  {
    between: ['shallan', 'kalak'],
    stages: [{ book: 4, kind: 'conflict', text: 'Shallan is sent to kill him, and will not.' }],
  },
  {
    between: ['shallan', 'mishram'],
    stages: [{ book: 5, kind: 'alliance', text: 'Shallan finds her prison, and leaves the door to others.' }],
  },
  {
    between: ['shallan', 'felt'],
    stages: [{ book: 4, kind: 'alliance', text: 'Felt travels with her, and says little.' }],
  },
  {
    between: ['pattern', 'testament'],
    stages: [{ book: 4, kind: 'alliance', text: 'Pattern came after Testament, and never forgot it.' }],
  },
  {
    between: ['pattern', 'design'],
    stages: [{ book: 4, kind: 'alliance', text: 'They are related, in some way that needs a number.' }],
  },
  {
    between: ['helaran', 'balat'],
    start: { kind: 'family', text: 'Brothers.' },
    stages: [{ book: 2, kind: 'family', text: 'Helaran left the house to Balat.' }],
  },
  {
    between: ['helaran', 'nale'],
    stages: [{ book: 3, kind: 'mentor', text: 'Nale gave him a sword and a name to cross out.' }],
  },
  {
    between: ['balat', 'lin-davar'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [
      { book: 2, kind: 'conflict', text: 'Balat tries to run away from his father, and does not make it.' },
    ],
  },
  {
    between: ['lin-davar', 'malise'],
    start: { kind: 'family', text: 'Husband and wife.' },
    stages: [{ book: 2, kind: 'family', text: 'Lin Davar marries Malise, and later kills her.' }],
  },
  {
    between: ['lin-davar', 'chana'],
    start: { kind: 'family', text: 'Husband and wife.' },
    stages: [{ book: 2, kind: 'family', text: 'Lin Davar took the blame for her death.' }],
  },
  {
    between: ['wikim', 'balat'],
    start: { kind: 'family', text: 'Brothers.' },
    stages: [{ book: 1, kind: 'family', text: 'Two brothers in a house that is falling down.' }],
  },
  {
    between: ['jushu', 'balat'],
    start: { kind: 'family', text: 'Brothers.' },
    stages: [{ book: 1, kind: 'family', text: 'Jushu counts the bottles, his brother the debts.' }],
  },
  {
    between: ['chana', 'nale'],
    stages: [{ book: 5, kind: 'conflict', text: 'Nale tells her to kill her daughter.' }],
  },
  {
    between: ['tyn', 'mraize'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'Tyn works for his people, and does not know how small she is to them.',
      },
    ],
  },
  {
    between: ['gaz', 'vathah'],
    stages: [{ book: 2, kind: 'alliance', text: 'Gaz follows Vathah into the hills, then out of them.' }],
  },
  {
    between: ['gaz', 'red'],
    stages: [{ book: 2, kind: 'alliance', text: 'They play cards for money that they do not have.' }],
  },
  {
    between: ['vathah', 'tvlakv'],
    stages: [{ book: 2, kind: 'conflict', text: 'Vathah does not trust a man who sells people.' }],
  },
  // Ghostbloods
  {
    between: ['mraize', 'iyatil'],
    start: { kind: 'alliance', text: 'They are always seen together.' },
    stages: [{ book: 2, kind: 'mentor', text: 'The hunter has a teacher, and she is small and terrifying.' }],
  },
  {
    between: ['mraize', 'kelsier'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Mraize serves a master whom he never describes.' },
      { book: 4, kind: 'alliance', text: 'Mraize follows orders from another world.' },
    ],
  },
  {
    between: ['mraize', 'sja-anat'],
    stages: [{ book: 3, kind: 'conflict', text: 'Mraize would like to have her in his collection.' }],
  },
  {
    between: ['mraize', 'lift'],
    stages: [{ book: 4, kind: 'conflict', text: 'Mraize sells Lift to the Fused.' }],
  },
  {
    between: ['iyatil', 'kelsier'],
    stages: [{ book: 4, kind: 'alliance', text: 'Iyatil comes from the same world as her master does.' }],
  },
  {
    between: ['kelsier', 'hoid'],
    stages: [{ book: 4, kind: 'conflict', text: 'They have met before. It did not go well.' }],
  },
  {
    between: ['kelsier', 'shallan'],
    stages: [{ book: 4, kind: 'conflict', text: 'Shallan takes him a message, and it is a goodbye.' }],
  },
  {
    between: ['kelsier', 'kalak'],
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'Thaidakar wants him found, because of what a Herald knows about living forever.',
      },
    ],
  },
  {
    between: ['kabsal', 'mraize'],
    stages: [{ book: 2, kind: 'alliance', text: 'They wore the same symbol.' }],
  },
  {
    between: ['vasher', 'mraize'],
    stages: [
      {
        book: 5,
        kind: 'conflict',
        text: "Zahel is a prisoner, and somebody close to Mraize's people holds the key.",
      },
    ],
  },
  // Singers and Fused
  {
    between: ['eshonai', 'venli'],
    stages: [
      { book: 2, kind: 'family', text: 'Eshonai trusts her little sister.' },
      { book: 3, kind: 'family', text: 'Eshonai dies in the storm that her sister called.' },
      {
        book: 4,
        kind: 'family',
        text: 'Venli was jealous of Eshonai for a lifetime, and carries her light now.',
      },
    ],
  },
  {
    between: ['eshonai', 'timbre'],
    stages: [{ book: 4, kind: 'alliance', text: 'Timbre finds Eshonai in her last minute, and stays.' }],
  },
  {
    between: ['eshonai', 'thude'],
    start: { kind: 'alliance', text: 'Old friends, and soldiers in the same war.' },
    stages: [{ book: 2, kind: 'alliance', text: 'Thude looks for his friend behind her red eyes.' }],
  },
  {
    between: ['eshonai', 'jaxlim'],
    start: { kind: 'family', text: 'Mother and daughter.' },
    stages: [{ book: 4, kind: 'family', text: 'Eshonai walks far away, because it hurts to be forgotten.' }],
  },
  {
    between: ['venli', 'timbre'],
    stages: [{ book: 3, kind: 'alliance', text: 'A small light shames her into being better.' }],
  },
  {
    between: ['venli', 'jaxlim'],
    start: { kind: 'family', text: 'Mother and daughter.' },
    stages: [{ book: 4, kind: 'family', text: 'Venli did it all for her mother, at the start.' }],
  },
  {
    between: ['venli', 'demid'],
    start: { kind: 'love', text: 'A couple.' },
    stages: [
      { book: 2, kind: 'love', text: 'Demid believes in her.' },
      { book: 3, kind: 'love', text: 'Venli talks to Demid, and somebody else answers.' },
    ],
  },
  {
    between: ['venli', 'ulim'],
    stages: [
      { book: 4, kind: 'alliance', text: 'Ulim promises Venli everything, and laughs when it comes true.' },
    ],
  },
  {
    between: ['venli', 'axindweth'],
    stages: [{ book: 4, kind: 'alliance', text: 'Venli takes a gift from a stranger at a feast.' }],
  },
  {
    between: ['venli', 'leshwi'],
    stages: [
      { book: 3, kind: 'alliance', text: 'Venli is her voice among the singers.' },
      { book: 4, kind: 'alliance', text: 'Venli tells Leshwi who she is, and expects to die.' },
    ],
  },
  {
    between: ['venli', 'raboniel'],
    start: { kind: 'alliance', text: 'Venli is sent to serve her.' },
    stages: [{ book: 4, kind: 'alliance', text: 'Venli serves Raboniel in the tower, and hides from her.' }],
  },
  {
    between: ['venli', 'odium'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'Venli gives speeches for Odium, and learns what a promise of his is worth.',
      },
    ],
  },
  {
    between: ['venli', 'thude'],
    stages: [
      { book: 4, kind: 'conflict', text: 'Thude has every reason not to let her in.' },
      { book: 5, kind: 'alliance', text: 'Venli is home, and has to earn it.' },
    ],
  },
  {
    between: ['venli', 'el'],
    stages: [{ book: 5, kind: 'conflict', text: 'Venli beats him with a treaty.' }],
  },
  {
    between: ['venli', 'lirin'],
    stages: [{ book: 4, kind: 'alliance', text: 'Venli helps to hide the Radiants in his clinic.' }],
  },
  {
    between: ['venli', 'stormfather'],
    stages: [{ book: 4, kind: 'alliance', text: 'The Stormfather hears her oath, and accepts it.' }],
  },
  {
    between: ['leshwi', 'raboniel'],
    stages: [
      { book: 4, kind: 'conflict', text: 'Leshwi obeys Raboniel, and cannot stop looking at the prisoners.' },
    ],
  },
  {
    between: ['leshwi', 'lezian'],
    start: { kind: 'conflict', text: 'Two Fused with very different ideas of a fight.' },
    stages: [
      { book: 4, kind: 'conflict', text: 'Leshwi fights for honour, the Pursuer fights for the count.' },
    ],
  },
  {
    between: ['raboniel', 'lezian'],
    start: { kind: 'alliance', text: 'Raboniel lets him hunt as long as he is useful.' },
    stages: [{ book: 4, kind: 'alliance', text: 'Raboniel lets him hunt as long as he is useful.' }],
  },
  {
    between: ['raboniel', 'sibling'],
    stages: [
      { book: 4, kind: 'conflict', text: 'Raboniel wants to make the tower sing for the other side.' },
    ],
  },
  {
    between: ['raboniel', 'dabbid'],
    stages: [
      { book: 4, kind: 'conflict', text: 'Raboniel does not notice the servant who is watching her.' },
    ],
  },
  {
    between: ['lezian', 'el'],
    stages: [{ book: 4, kind: 'conflict', text: "The Pursuer pays for his failure at El's hands." }],
  },
  {
    between: ['el', 'odium'],
    stages: [
      { book: 4, kind: 'alliance', text: 'El is called back by a new master.' },
      { book: 5, kind: 'alliance', text: 'Odium gives El the plains to take.' },
    ],
  },
  {
    between: ['el', 'sigzil'],
    stages: [{ book: 5, kind: 'conflict', text: "El takes Sigzil's fortresses one after another." }],
  },
  {
    between: ['khen', 'sah'],
    start: { kind: 'alliance', text: 'They walked out of slavery on the same day.' },
    stages: [{ book: 3, kind: 'alliance', text: 'They walked out of slavery on the same day.' }],
  },
  {
    between: ['abidi', 'yanagawn'],
    stages: [{ book: 5, kind: 'conflict', text: 'Abidi sits on his throne.' }],
  },
  {
    between: ['abidi', 'odium'],
    stages: [{ book: 5, kind: 'alliance', text: 'Odium promises him a city.' }],
  },
  {
    between: ['jaxlim', 'thude'],
    stages: [{ book: 4, kind: 'alliance', text: 'Thude kept her safe with the last of their people.' }],
  },
  // The Heralds
  {
    between: ['taln', 'jezrien'],
    stages: [{ book: 1, kind: 'conflict', text: 'Jezrien left Taln alone with all of it.' }],
  },
  {
    between: ['taln', 'kalak'],
    stages: [{ book: 1, kind: 'conflict', text: 'Nine of them agreed that one was enough.' }],
  },
  {
    between: ['taln', 'ash'],
    stages: [
      { book: 3, kind: 'alliance', text: 'Ash finds Taln, and he is not angry.' },
      { book: 5, kind: 'love', text: 'They rest at last, hand in hand.' },
    ],
  },
  {
    between: ['taln', 'ishar'],
    stages: [
      { book: 5, kind: 'alliance', text: "Ishar puts Taln's name in a new pact, without the old price." },
    ],
  },
  {
    between: ['taln', 'honor'],
    stages: [{ book: 5, kind: 'conflict', text: 'Honor let him pay for everyone.' }],
  },
  {
    between: ['jezrien', 'kalak'],
    start: { kind: 'alliance', text: 'Two of the ten, after the last battle.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Jezrien tells Kalak that it is over, and does not ask him.' },
    ],
  },
  {
    between: ['jezrien', 'ash'],
    stages: [{ book: 3, kind: 'family', text: 'Ash feels it when her father dies.' }],
  },
  {
    between: ['nale', 'ishar'],
    stages: [
      { book: 4, kind: 'mentor', text: 'Ishar told Nale what the law was, and he believed it for ages.' },
      { book: 5, kind: 'conflict', text: 'Nale finally says no to him.' },
    ],
  },
  {
    between: ['nale', 'szeth'],
    stages: [
      { book: 2, kind: 'mentor', text: 'Nale brings Szeth back from death and gives him a sword.' },
      { book: 5, kind: 'mentor', text: 'Nale came to judge Szeth, and learns from him.' },
    ],
  },
  {
    between: ['nale', 'lift'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'Nale hunts Lift because she is becoming something. She steals his lunch.',
      },
    ],
  },
  {
    between: ['nale', 'ym'],
    stages: [{ book: 2, kind: 'conflict', text: 'Nale is very sorry, and has all the documents.' }],
  },
  {
    between: ['nale', 'odium'],
    stages: [{ book: 3, kind: 'alliance', text: 'The law is on that side, he says.' }],
  },
  {
    between: ['ash', 'baxil'],
    stages: [{ book: 3, kind: 'alliance', text: 'Ash was the mistress who broke all those statues.' }],
  },
  {
    between: ['ash', 'mraize'],
    stages: [{ book: 3, kind: 'alliance', text: 'Mraize helps Ash to find her friend.' }],
  },
  {
    between: ['ishar', 'szeth'],
    stages: [
      { book: 5, kind: 'conflict', text: "Ishar built Szeth's whole life out of lies, to make a soldier." },
    ],
  },
  {
    between: ['ishar', 'odium'],
    stages: [{ book: 5, kind: 'conflict', text: "Ishar stole Odium's power, and it owned him." }],
  },
  {
    between: ['kalak', 'ishar'],
    stages: [
      { book: 5, kind: 'alliance', text: 'Kalak wakes up in a peace that the wisest of them has made.' },
    ],
  },
  {
    between: ['battar', 'taravangian'],
    stages: [
      { book: 5, kind: 'mentor', text: 'Battar was the best advice Taravangian had, and the oldest.' },
    ],
  },
  {
    between: ['battar', 'adrotagia'],
    stages: [{ book: 5, kind: 'alliance', text: 'For years she thought that Dova was only a colleague.' }],
  },
  // Gods and legends
  {
    between: ['stormfather', 'honor'],
    stages: [
      { book: 2, kind: 'alliance', text: 'The Stormfather is what the dead god left behind.' },
      { book: 5, kind: 'alliance', text: "The Stormfather is Honor's shadow, and had kept it to himself." },
    ],
  },
  { between: ['honor', 'odium'], stages: [{ book: 1, kind: 'conflict', text: 'Odium killed him.' }] },
  {
    between: ['honor', 'cultivation'],
    stages: [{ book: 5, kind: 'love', text: 'They came to this world together.' }],
  },
  {
    between: ['honor', 'mishram'],
    stages: [{ book: 5, kind: 'conflict', text: 'Honor let her be locked away.' }],
  },
  {
    between: ['odium', 'cultivation'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Cultivation wants Odium to stay exactly where he is.' },
      { book: 5, kind: 'conflict', text: 'Cultivation tries to use what the new god loves against him.' },
    ],
  },
  {
    between: ['odium', 'taravangian'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Odium laughs at the Diagram, and lets Taravangian keep one city.' },
      { book: 4, kind: 'conflict', text: 'Odium is killed by the man he thought was stupid.' },
    ],
  },
  {
    between: ['odium', 'szeth'],
    stages: [{ book: 4, kind: 'conflict', text: "Odium's body meets the black sword." }],
  },
  {
    between: ['odium', 'hoid'],
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'They are very old enemies, and only one of them remembers the talk.',
      },
      { book: 5, kind: 'conflict', text: 'Odium turns Wit to vapour, and is angry when it is not enough.' },
    ],
  },
  {
    between: ['odium', 'sja-anat'],
    stages: [{ book: 3, kind: 'conflict', text: 'Sja-anat obeys Odium, with one hand behind her back.' }],
  },
  {
    between: ['odium', 'mishram'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'Mishram did without Odium once. He does not like to be done without.',
      },
    ],
  },
  { between: ['odium', 'fen'], stages: [{ book: 5, kind: 'alliance', text: 'Odium makes Fen an offer.' }] },
  {
    between: ['nightwatcher', 'cultivation'],
    stages: [{ book: 3, kind: 'family', text: 'A daughter whom she cannot quite teach to be human.' }],
  },
  {
    between: ['nightwatcher', 'taravangian'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'Taravangian asked for the mind to stop what is coming, and got it on some days.',
      },
    ],
  },
  {
    between: ['nightwatcher', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'Lift asked never to change.' }],
  },
  {
    between: ['cultivation', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'Cultivation gave Lift something that no one else has.' }],
  },
  {
    between: ['cultivation', 'taravangian'],
    stages: [
      { book: 4, kind: 'alliance', text: 'Cultivation pruned Taravangian for years, for a single day.' },
      { book: 5, kind: 'conflict', text: 'Cultivation planted something that has grown over the wall.' },
    ],
  },
  {
    between: ['sja-anat', 're-shephir'],
    stages: [{ book: 3, kind: 'family', text: 'Both were made from the same god, and neither likes him.' }],
  },
  {
    between: ['moelach', 'taravangian'],
    stages: [{ book: 3, kind: 'alliance', text: 'Taravangian listens to what it makes the dying say.' }],
  },
  {
    between: ['nergaoul', 'taravangian'],
    stages: [{ book: 3, kind: 'alliance', text: 'Taravangian knows where it is, and lets others go there.' }],
  },
  {
    between: ['wind', 'szeth'],
    stages: [{ book: 5, kind: 'alliance', text: 'Szeth used to hear the Wind as a boy.' }],
  },
  {
    between: ['nohadon', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'Wit quotes the old king as if he had met him.' }],
  },
  // Kharbranth
  {
    between: ['taravangian', 'szeth'],
    stages: [
      { book: 1, kind: 'conflict', text: "Taravangian holds Szeth's stone, and tells him whom to kill." },
      { book: 4, kind: 'alliance', text: 'Taravangian asks for a sword, just for a moment.' },
    ],
  },
  {
    between: ['taravangian', 'adrotagia'],
    start: { kind: 'alliance', text: 'Friends since they were children.' },
    stages: [
      { book: 2, kind: 'alliance', text: 'Adrotagia loves the kind one, and works for the clever one.' },
    ],
  },
  {
    between: ['taravangian', 'graves'],
    stages: [
      { book: 2, kind: 'mentor', text: 'Graves takes orders from a book, and calls it love of country.' },
    ],
  },
  {
    between: ['taravangian', 'malata'],
    stages: [{ book: 3, kind: 'alliance', text: 'Malata opens a door for Taravangian.' }],
  },
  {
    between: ['taravangian', 'nightblood'],
    stages: [
      { book: 4, kind: 'alliance', text: 'Taravangian draws the sword once, and does not let it finish.' },
    ],
  },
  {
    between: ['malata', 'graves'],
    stages: [{ book: 3, kind: 'alliance', text: 'They serve the same book.' }],
  },
  {
    between: ['graves', 'elhokar'],
    stages: [{ book: 2, kind: 'conflict', text: 'Graves wants to change the king with a knife.' }],
  },
  // Shinovar
  {
    between: ['szeth', 'nightblood'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'The sword is happy to have found somebody who is so good at destroying.',
      },
      { book: 5, kind: 'alliance', text: 'They have both learned to stop.' },
    ],
  },
  {
    between: ['szeth', 'neturo'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [{ book: 5, kind: 'family', text: 'Szeth lost his father to the same voice.' }],
  },
  {
    between: ['szeth', 'elid'],
    start: { kind: 'family', text: 'Brother and sister.' },
    stages: [{ book: 5, kind: 'family', text: 'Szeth will not fight her. In the end he has to let her go.' }],
  },
  {
    between: ['szeth', '12124'],
    start: { kind: 'alliance', text: 'A knight and the spren who has to judge him.' },
    stages: [{ book: 5, kind: 'alliance', text: 'They try therapy, both for the first time.' }],
  },
  {
    between: ['szeth', 'pozen'],
    stages: [{ book: 5, kind: 'conflict', text: 'Pozen calls Szeth by a title that he hated.' }],
  },
  {
    between: ['szeth', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'They steal a stone together, in the middle of a battle.' }],
  },
  {
    between: ['neturo', 'elid'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [
      {
        book: 5,
        kind: 'family',
        text: 'Neturo followed one child into the monasteries, and left the other one behind.',
      },
    ],
  },
  {
    between: ['nightblood', 'lift'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'The sword would like to meet Lift. She would rather not touch it.',
      },
    ],
  },
  {
    between: ['12124', 'sigzil'],
    stages: [{ book: 5, kind: 'alliance', text: 'They meet on a road, both without what they were.' }],
  },
  // Nations and roads
  {
    between: ['lift', 'wyndle'],
    start: { kind: 'alliance', text: 'Lift calls him a Voidbringer. He sighs.' },
    stages: [{ book: 2, kind: 'alliance', text: 'Lift calls him a Voidbringer. He sighs.' }],
  },
  {
    between: ['lift', 'yanagawn'],
    start: { kind: 'alliance', text: 'Two thieves in the same palace, on the same night.' },
    stages: [{ book: 2, kind: 'alliance', text: 'Lift will not let him die, and that is how it starts.' }],
  },
  {
    between: ['lift', 'vasher'],
    stages: [{ book: 5, kind: 'alliance', text: 'Lift breaks a wall for him.' }],
  },
  {
    between: ['lift', 'raboniel'],
    stages: [{ book: 4, kind: 'conflict', text: 'Lift is kept in a cage, and leaves it.' }],
  },
  {
    between: ['yanagawn', 'noura'],
    start: { kind: 'mentor', text: 'Noura tells him what an emperor would say.' },
    stages: [{ book: 3, kind: 'mentor', text: 'Noura tells him what an emperor would say.' }],
  },
  {
    between: ['noura', 'kushkam'],
    stages: [{ book: 5, kind: 'alliance', text: 'Noura gives him the soldiers she has.' }],
  },
  {
    between: ['fen', 'kmakl'],
    start: { kind: 'love', text: "Husband and wife, who finish each other's insults." },
    stages: [{ book: 3, kind: 'love', text: "They finish each other's insults." }],
  },
  {
    between: ['rysn', 'vstim'],
    start: { kind: 'mentor', text: 'Vstim is teaching her how to trade.' },
    stages: [
      { book: 1, kind: 'mentor', text: 'Vstim makes Rysn trade for a pot of grass.' },
      { book: 3, kind: 'mentor', text: 'Vstim believes in Rysn more than she does.' },
    ],
  },
  {
    between: ['rysn', 'chiri'],
    stages: [{ book: 2, kind: 'alliance', text: 'Chiri-Chiri is a gift from the beast she fell from.' }],
  },
  {
    between: ['notum', 'sekeir'],
    stages: [{ book: 4, kind: 'conflict', text: 'Sekeir punishes Notum for a small mercy.' }],
  },
  {
    between: ['mink', 'kaladin'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Kaladin gets him out of an occupied town. The Mink had already picked the locks.',
      },
    ],
  },
  {
    between: ['godeke', 'lift'],
    stages: [
      { book: 4, kind: 'alliance', text: 'They heal people in the same way, with different manners.' },
    ],
  },
  {
    between: ['axies', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'Axies collects spren, and Wit collects people.' }],
  },
  // Strangers
  {
    between: ['hoid', 'design'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Wit finds Design in the ruins, and calls it love at first number.',
      },
    ],
  },
  {
    between: ['hoid', 'demoux'],
    start: {
      kind: 'conflict',
      text: 'Thinker and his friends are looking for him, with a drawing and a list of names.',
    },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Thinker and his friends look for him with a drawing and a list of names.',
      },
    ],
  },
  {
    between: ['hoid', 'galladon'],
    stages: [{ book: 1, kind: 'conflict', text: 'Grump would like to have a word with him.' }],
  },
  {
    between: ['hoid', 'baon'],
    stages: [{ book: 1, kind: 'conflict', text: 'Blunt has orders to find him.' }],
  },
  {
    between: ['demoux', 'galladon'],
    start: { kind: 'alliance', text: 'They have walked a long way together, and it shows.' },
    stages: [{ book: 1, kind: 'alliance', text: 'They have walked a long way together, and it shows.' }],
  },
  {
    between: ['galladon', 'baon'],
    start: { kind: 'alliance', text: 'They argue about whose fault the lake is.' },
    stages: [{ book: 1, kind: 'alliance', text: 'They argue about whose fault the lake is.' }],
  },
  {
    between: ['demoux', 'baon'],
    stages: [{ book: 1, kind: 'alliance', text: 'One gives orders, the other wonders if they are right.' }],
  },
  {
    between: ['vivenna', 'vasher'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Azure has been looking for him from one world to the next.' },
    ],
  },
  {
    between: ['vivenna', 'nightblood'],
    stages: [{ book: 3, kind: 'conflict', text: 'Azure wants to know who has the black sword now.' }],
  },
  {
    between: ['vasher', 'nightblood'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Zahel has lost a sword and does not want to talk about it.' },
    ],
  },
  {
    between: ['felt', 'adolin'],
    stages: [{ book: 4, kind: 'alliance', text: 'Felt knows the paths of the other side.' }],
  },
  {
    between: ['axindweth', 'gavilar'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Axindweth is a guest at his feast, and brings him strange stones.',
      },
    ],
  },
  {
    between: ['vasher', 'axindweth'],
    stages: [{ book: 5, kind: 'conflict', text: 'Axindweth keeps him in chains, and wants his Breaths.' }],
  },
  {
    between: ['lift', 'axindweth'],
    stages: [{ book: 5, kind: 'conflict', text: 'Lift comes for a chicken, and leaves with a prisoner.' }],
  },
];
