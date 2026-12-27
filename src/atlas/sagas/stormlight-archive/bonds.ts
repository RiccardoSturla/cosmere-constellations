import type { Bond } from '../../types';

/** A bond can change kind from one book to the next: add one stage for each book that changes it. */
export const bonds: Bond[] = [
  // Bridge Four
  {
    between: ['kaladin', 'syl'],
    stages: [
      { book: 1, kind: 'alliance', text: 'She follows him to the edge of a chasm and talks him out of it.' },
      {
        book: 2,
        kind: 'alliance',
        text: 'His lie almost kills her. The right words bring her back as a blade.',
      },
      { book: 5, kind: 'alliance', text: 'She goes with him to the end, and it is her own choice.' },
    ],
  },
  {
    between: ['kaladin', 'teft'],
    stages: [
      { book: 1, kind: 'alliance', text: 'The first man he saves, and the first who believes in him.' },
      { book: 4, kind: 'alliance', text: 'He finds him dead, and that is almost the end of him too.' },
    ],
  },
  {
    between: ['kaladin', 'rock'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'One cooks, the other finds the herbs. Between them they keep thirty men alive.',
      },
    ],
  },
  {
    between: ['kaladin', 'moash'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He gives him a spear and a reason to use it.' },
      { book: 2, kind: 'conflict', text: 'He chooses the king over his friend. They fight, and Moash runs.' },
      { book: 3, kind: 'conflict', text: 'He watches him kill Elhokar, and cannot move.' },
      { book: 4, kind: 'conflict', text: 'Moash wants him to stop hurting in the only way that he knows.' },
    ],
  },
  {
    between: ['kaladin', 'sigzil'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He gives a scholar something to study.' },
      { book: 4, kind: 'mentor', text: 'He leaves him the command of the Windrunners.' },
    ],
  },
  {
    between: ['kaladin', 'lopen'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He takes him because he is one more pair of hands. One hand, says Lopen.',
      },
    ],
  },
  {
    between: ['kaladin', 'skar'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He trains him in the chasms, with spears taken from the dead.' },
    ],
  },
  {
    between: ['kaladin', 'drehy'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He trains him in the chasms, at night, in secret.' },
      { book: 3, kind: 'alliance', text: 'He flies across a continent to bring him home.' },
    ],
  },
  {
    between: ['kaladin', 'leyten'],
    stages: [{ book: 1, kind: 'alliance', text: 'He makes armour out of what the plains leave behind.' }],
  },
  {
    between: ['kaladin', 'dabbid'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He refuses to leave him to the arrows.' },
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
      { book: 1, kind: 'alliance', text: 'He gives him a place in the crew when the others look away.' },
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
    stages: [
      { book: 1, kind: 'family', text: 'He joined the army to protect his little brother, and saw him die.' },
      {
        book: 4,
        kind: 'family',
        text: 'He sees him again in a vision, and it is enough to speak the words.',
      },
    ],
  },
  {
    between: ['kaladin', 'lirin'],
    stages: [
      { book: 1, kind: 'family', text: 'He wanted a surgeon for a son, and got a soldier.' },
      { book: 4, kind: 'family', text: 'They break, and then they mend.' },
    ],
  },
  {
    between: ['kaladin', 'hesina'],
    stages: [{ book: 1, kind: 'family', text: 'She is the one he gets his smile from, when he has one.' }],
  },
  {
    between: ['kaladin', 'oroden'],
    stages: [{ book: 3, kind: 'family', text: 'He holds him, and does not know what to say.' }],
  },
  {
    between: ['kaladin', 'laral'],
    stages: [{ book: 1, kind: 'love', text: 'Two children on a hill, before the world decided for them.' }],
  },
  {
    between: ['kaladin', 'roshone'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He took Tien away.' },
      { book: 3, kind: 'conflict', text: 'One punch, for Tien.' },
    ],
  },
  {
    between: ['kaladin', 'amaram'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He saved his life and was made a slave for it.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'He tells everyone what he did. It takes a while before anyone listens.',
      },
    ],
  },
  {
    between: ['kaladin', 'dalinar'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He saves his army on a plateau, and is paid with his freedom.' },
      { book: 2, kind: 'alliance', text: 'He guards him, and flies for the first time to save him.' },
      { book: 4, kind: 'alliance', text: 'Dalinar takes his command away, to save him this time.' },
    ],
  },
  {
    between: ['kaladin', 'adolin'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'They insult each other until the arena, where Kaladin jumps in to help him.',
      },
      { book: 3, kind: 'alliance', text: 'He makes him change his coat, and that is friendship.' },
      { book: 4, kind: 'alliance', text: 'He drags him to a tavern when he should not be alone.' },
    ],
  },
  {
    between: ['kaladin', 'elhokar'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'He guards a king he would like to see dead, and changes his mind just in time.',
      },
      { book: 3, kind: 'alliance', text: 'He was teaching him to be brave. It was working.' },
    ],
  },
  {
    between: ['kaladin', 'sadeas'],
    stages: [{ book: 1, kind: 'conflict', text: 'He belongs to him, like a cart.' }],
  },
  {
    between: ['kaladin', 'gaz'],
    stages: [{ book: 1, kind: 'conflict', text: 'They argue about pay, water and who will die tomorrow.' }],
  },
  {
    between: ['kaladin', 'tvlakv'],
    stages: [{ book: 1, kind: 'conflict', text: 'Tvlakv owns him, and sells him.' }],
  },
  {
    between: ['kaladin', 'shallan'],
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
        text: 'He walks with him across a sick land and asks what he wants for himself.',
      },
    ],
  },
  {
    between: ['kaladin', 'vasher'],
    stages: [
      {
        book: 2,
        kind: 'mentor',
        text: 'He teaches him how to stay alive when the other man has a Shardblade.',
      },
      {
        book: 4,
        kind: 'mentor',
        text: 'He tells him that he fights because he does not know what else to be.',
      },
    ],
  },
  {
    between: ['kaladin', 'hoid'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He gives him a flute, a story and no explanation.' },
      {
        book: 4,
        kind: 'alliance',
        text: 'In the worst dream of his life, he comes to tell him about a dog and a dragon.',
      },
      { book: 5, kind: 'mentor', text: 'He teaches him to play before he leaves.' },
    ],
  },
  {
    between: ['kaladin', 'vivenna'],
    stages: [
      { book: 3, kind: 'alliance', text: 'He joins her wall guard, and would follow her orders gladly.' },
    ],
  },
  {
    between: ['kaladin', 'leshwi'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Enemies with good manners, in the sky.' },
      { book: 4, kind: 'alliance', text: 'She spares him, and he does not forget.' },
    ],
  },
  {
    between: ['kaladin', 'lezian'],
    stages: [
      { book: 4, kind: 'conflict', text: 'He hunts him through the tower, and loses in front of a crowd.' },
    ],
  },
  {
    between: ['kaladin', 'sah'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'He teaches a group of runaways how to find food, and then they must fight each other.',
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
    stages: [{ book: 5, kind: 'alliance', text: 'He refuses the duel, and plays a song.' }],
  },
  {
    between: ['kaladin', 'ishar'],
    stages: [
      {
        book: 5,
        kind: 'conflict',
        text: 'He stands in his storm of shame and is not moved, because he has felt worse.',
      },
    ],
  },
  {
    between: ['kaladin', 'wind'],
    stages: [{ book: 5, kind: 'alliance', text: 'She asks him to remember a song.' }],
  },
  {
    between: ['kaladin', 'nightblood'],
    stages: [{ book: 5, kind: 'alliance', text: 'They cut the cords of a Herald together.' }],
  },
  {
    between: ['kaladin', 'jezrien'],
    stages: [{ book: 5, kind: 'alliance', text: 'He takes the place that he left.' }],
  },
  {
    between: ['kaladin', 'kalak'],
    stages: [{ book: 5, kind: 'alliance', text: 'He offers him a hand when he wakes up.' }],
  },
  {
    between: ['kaladin', 'helaran'],
    stages: [{ book: 2, kind: 'conflict', text: 'He killed him on a battlefield, and never knew his name.' }],
  },
  {
    between: ['kaladin', 'stormfather'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He hears him inside the storm, and it is not a comfort.' },
      { book: 2, kind: 'conflict', text: 'The storm did not want to give Syl back.' },
    ],
  },
  {
    between: ['syl', 'stormfather'],
    stages: [
      { book: 2, kind: 'family', text: 'He calls her a child, and does not want to lose her to humans.' },
    ],
  },
  {
    between: ['syl', 'notum'],
    stages: [{ book: 3, kind: 'conflict', text: 'He has orders to take her home in chains.' }],
  },
  {
    between: ['syl', 'dalinar'],
    stages: [{ book: 4, kind: 'alliance', text: 'She asks him to help her understand a dark mind.' }],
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
    stages: [{ book: 4, kind: 'alliance', text: 'She chose him when he would not have.' }],
  },
  {
    between: ['teft', 'moash'],
    stages: [{ book: 4, kind: 'conflict', text: 'He dies by the hand of a man he had fed.' }],
  },
  {
    between: ['teft', 'lopen'],
    stages: [{ book: 1, kind: 'alliance', text: 'He shouts, the other grins.' }],
  },
  {
    between: ['teft', 'rock'],
    stages: [{ book: 1, kind: 'alliance', text: 'They argue over the stew every night.' }],
  },
  {
    between: ['teft', 'skar'],
    stages: [{ book: 3, kind: 'mentor', text: 'He tells him to stop thinking and breathe.' }],
  },
  {
    between: ['rock', 'cord'],
    stages: [{ book: 3, kind: 'family', text: 'She left the Peaks to find her father.' }],
  },
  { between: ['rock', 'amaram'], stages: [{ book: 3, kind: 'conflict', text: 'One arrow.' }] },
  {
    between: ['rock', 'sigzil'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He wants to know everything about the Horneaters, and gets it, with songs.',
      },
    ],
  },
  {
    between: ['moash', 'graves'],
    stages: [{ book: 2, kind: 'alliance', text: 'He gives him a Shardblade and a cause.' }],
  },
  {
    between: ['moash', 'elhokar'],
    stages: [
      { book: 2, kind: 'conflict', text: 'He wants him dead for his grandparents.' },
      { book: 3, kind: 'conflict', text: 'He kills him.' },
    ],
  },
  {
    between: ['moash', 'roshone'],
    stages: [
      { book: 2, kind: 'conflict', text: 'He let his grandparents die.' },
      { book: 4, kind: 'conflict', text: 'He keeps his promise to them.' },
    ],
  },
  {
    between: ['moash', 'khen'],
    stages: [{ book: 3, kind: 'alliance', text: 'He trains her people, because someone should.' }],
  },
  {
    between: ['moash', 'leshwi'],
    stages: [{ book: 3, kind: 'alliance', text: 'She gives him a place among those who fly.' }],
  },
  {
    between: ['moash', 'jezrien'],
    stages: [{ book: 3, kind: 'conflict', text: 'He kills an old drunk, and with him something very old.' }],
  },
  {
    between: ['moash', 'odium'],
    stages: [
      { book: 3, kind: 'alliance', text: 'He gives him his pain, and is grateful.' },
      { book: 5, kind: 'alliance', text: 'He gets new eyes from him.' },
    ],
  },
  {
    between: ['moash', 'navani'],
    stages: [{ book: 4, kind: 'conflict', text: 'He stabs her. The light that saves her blinds him.' }],
  },
  {
    between: ['moash', 'renarin'],
    stages: [{ book: 4, kind: 'conflict', text: 'He runs from the vision of the man he might have been.' }],
  },
  {
    between: ['moash', 'leyten'],
    stages: [
      { book: 1, kind: 'alliance', text: 'They carry the same bridge.' },
      { book: 5, kind: 'conflict', text: 'He kills him.' },
    ],
  },
  {
    between: ['moash', 'sigzil'],
    stages: [{ book: 5, kind: 'conflict', text: 'He comes for him and for his spren.' }],
  },
  {
    between: ['sigzil', 'hoid'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He was his apprentice, years ago. Nobody knows how it ended.' },
      { book: 5, kind: 'mentor', text: 'He puts the fate of a world in his hands and tells him to run.' },
    ],
  },
  {
    between: ['sigzil', 'lopen'],
    stages: [
      { book: 1, kind: 'alliance', text: 'One writes the rules, the other sings while he breaks them.' },
    ],
  },
  {
    between: ['sigzil', 'venli'],
    stages: [
      { book: 5, kind: 'conflict', text: 'They fight for the same plains, and she has a better claim.' },
    ],
  },
  {
    between: ['skar', 'drehy'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Side by side under the bridge, and after.' },
      { book: 3, kind: 'alliance', text: 'They hide for weeks in a fallen city with a small prince.' },
    ],
  },
  {
    between: ['drehy', 'gavinor'],
    stages: [{ book: 3, kind: 'alliance', text: 'He carries him out of the city.' }],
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
    stages: [{ book: 2, kind: 'alliance', text: 'She was his general, and he comes back to a stranger.' }],
  },
  {
    between: ['rlain', 'venli'],
    stages: [{ book: 4, kind: 'alliance', text: 'He does not forgive her. He helps her anyway.' }],
  },
  {
    between: ['rlain', 'mishram'],
    stages: [
      {
        book: 5,
        kind: 'alliance',
        text: 'He is the first singer in an age to speak to her, and he sets her free.',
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
    stages: [{ book: 1, kind: 'family', text: 'Married, and still partners at the operating table.' }],
  },
  {
    between: ['lirin', 'roshone'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'He would not leave, he would not pay, and he operated on him anyway.',
      },
    ],
  },
  {
    between: ['hesina', 'oroden'],
    stages: [{ book: 3, kind: 'family', text: 'A child for a house that had gone quiet.' }],
  },
  {
    between: ['lirin', 'tien'],
    stages: [{ book: 1, kind: 'family', text: 'He could not keep him away from the war.' }],
  },
  {
    between: ['lirin', 'raboniel'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'She lets him run his clinic, and he believes that this is enough.',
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
    stages: [
      { book: 1, kind: 'family', text: 'He watches his father read an old book, and is afraid for him.' },
      { book: 3, kind: 'family', text: 'He tells him that he killed Sadeas, and is not sorry.' },
      { book: 4, kind: 'family', text: 'He learns how his mother died, and stops calling him.' },
      { book: 5, kind: 'family', text: 'They part badly, and there is no later.' },
    ],
  },
  {
    between: ['dalinar', 'renarin'],
    stages: [
      { book: 1, kind: 'family', text: 'He loves him, and does not know what to say to him.' },
      { book: 3, kind: 'family', text: 'He is the only thing in the dark that Odium did not see.' },
    ],
  },
  {
    between: ['dalinar', 'navani'],
    stages: [
      { book: 1, kind: 'love', text: 'He has loved her since before she married his brother.' },
      { book: 3, kind: 'family', text: 'They marry on a tower, and the storm says yes.' },
      { book: 5, kind: 'love', text: 'They say goodbye at the top of the same tower.' },
    ],
  },
  {
    between: ['dalinar', 'gavilar'],
    stages: [
      { book: 1, kind: 'family', text: 'He won a kingdom for him, and was drunk on the night he died.' },
      { book: 3, kind: 'family', text: 'Once, for a moment, he wanted his crown and his wife.' },
    ],
  },
  {
    between: ['dalinar', 'evi'],
    stages: [
      { book: 1, kind: 'love', text: 'He asked to be freed from something, and lost her name.' },
      { book: 3, kind: 'love', text: 'She tried to make him better, and he burned her.' },
    ],
  },
  {
    between: ['dalinar', 'elhokar'],
    stages: [
      { book: 1, kind: 'family', text: 'He guards his nephew from enemies that may not exist.' },
      {
        book: 2,
        kind: 'family',
        text: 'He pins him to the floor to prove that he could kill him, and does not.',
      },
    ],
  },
  {
    between: ['dalinar', 'jasnah'],
    stages: [
      { book: 1, kind: 'family', text: 'The only one who tells him the truth without softening it.' },
      { book: 4, kind: 'alliance', text: 'He makes a queen of her, and then has to obey her.' },
    ],
  },
  {
    between: ['dalinar', 'gavinor'],
    stages: [
      { book: 3, kind: 'family', text: 'He takes in the orphan of his nephew.' },
      { book: 5, kind: 'family', text: 'He throws away his sword so that he will not have to use it.' },
    ],
  },
  {
    between: ['dalinar', 'sadeas'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He trusted him with his back.' },
      { book: 2, kind: 'conflict', text: 'They smile at each other across a war.' },
    ],
  },
  {
    between: ['dalinar', 'amaram'],
    stages: [{ book: 2, kind: 'conflict', text: 'He believed him for too long, then set a trap for him.' }],
  },
  {
    between: ['dalinar', 'taravangian'],
    stages: [
      { book: 2, kind: 'alliance', text: 'An old king offers him his friendship.' },
      { book: 3, kind: 'conflict', text: 'He is betrayed at the worst moment, and invites him to talk.' },
      { book: 4, kind: 'conflict', text: 'He keeps his enemy close. Not close enough.' },
      { book: 5, kind: 'conflict', text: 'He was playing against a friend.' },
    ],
  },
  {
    between: ['dalinar', 'stormfather'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He listens to visions sent by somebody who does not listen back.' },
      { book: 2, kind: 'alliance', text: 'I will unite instead of divide. The storm accepts.' },
      { book: 5, kind: 'alliance', text: 'When he breaks the oath, it dies with him.' },
    ],
  },
  {
    between: ['dalinar', 'honor'],
    stages: [
      { book: 1, kind: 'mentor', text: 'Unite them, says a dead man.' },
      { book: 5, kind: 'alliance', text: 'He takes up his power, and gives it back.' },
    ],
  },
  {
    between: ['dalinar', 'odium'],
    stages: [
      { book: 3, kind: 'conflict', text: 'He keeps his pain, and Odium cannot understand it.' },
      { book: 4, kind: 'conflict', text: 'They sign the terms of a duel.' },
      { book: 5, kind: 'conflict', text: 'He refuses to win the duel, and that is the trap.' },
    ],
  },
  {
    between: ['dalinar', 'cultivation'],
    stages: [
      { book: 3, kind: 'alliance', text: 'She cut a part of him away, so that it would grow back stronger.' },
    ],
  },
  {
    between: ['dalinar', 'nightwatcher'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He went to her for a favour, and does not remember which.' },
    ],
  },
  {
    between: ['dalinar', 'nohadon'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He reads his book every day.' },
      { book: 5, kind: 'mentor', text: 'He meets him, and there is bread.' },
    ],
  },
  {
    between: ['dalinar', 'nergaoul'],
    stages: [{ book: 3, kind: 'conflict', text: 'He holds an old friend, and closes a ruby on it.' }],
  },
  {
    between: ['dalinar', 'kadash'],
    stages: [
      { book: 1, kind: 'alliance', text: 'They have killed together, and now talk about books.' },
      { book: 3, kind: 'conflict', text: 'He calls him a heretic, sadly.' },
    ],
  },
  {
    between: ['dalinar', 'szeth'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He killed his brother.' },
      { book: 2, kind: 'conflict', text: 'He comes for him in the night, and again in the storm.' },
      { book: 3, kind: 'alliance', text: 'The murderer of his brother kneels and asks to follow him.' },
    ],
  },
  {
    between: ['dalinar', 'aladar'],
    stages: [{ book: 2, kind: 'alliance', text: 'He is the first of the ten to come.' }],
  },
  {
    between: ['dalinar', 'sebarial'],
    stages: [{ book: 2, kind: 'alliance', text: 'He did not expect him. Nobody did.' }],
  },
  {
    between: ['dalinar', 'roion'],
    stages: [{ book: 2, kind: 'alliance', text: 'He marches with him, and does not come back.' }],
  },
  {
    between: ['dalinar', 'fen'],
    stages: [{ book: 3, kind: 'alliance', text: 'He wins her trust with an apology, not a speech.' }],
  },
  {
    between: ['dalinar', 'yanagawn'],
    stages: [{ book: 3, kind: 'alliance', text: 'A warlord tries to be polite to a boy.' }],
  },
  {
    between: ['dalinar', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'She walks into his vision and steals his food.' }],
  },
  {
    between: ['dalinar', 'mink'],
    stages: [
      { book: 4, kind: 'alliance', text: 'He asks for advice from the only general he never caught.' },
    ],
  },
  {
    between: ['dalinar', 'ishar'],
    stages: [{ book: 4, kind: 'conflict', text: 'He hopes for a teacher, and finds a mad god.' }],
  },
  {
    between: ['dalinar', 'hoid'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Call me Hoid, he says, and offers no advice at all.' },
      { book: 4, kind: 'alliance', text: 'He helps him to write the contract.' },
    ],
  },
  {
    between: ['dalinar', 'felt'],
    stages: [{ book: 3, kind: 'alliance', text: 'He rode with him to the valley.' }],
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
    stages: [
      { book: 1, kind: 'conflict', text: 'They look at each other in the middle of a battle.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'She sends word that she wants to talk. It is too late by one storm.',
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
    stages: [{ book: 2, kind: 'alliance', text: 'He puts the bridgemen in charge of his own door.' }],
  },
  {
    between: ['adolin', 'renarin'],
    stages: [
      { book: 1, kind: 'family', text: 'He keeps a chair for him everywhere he goes.' },
      { book: 5, kind: 'family', text: 'They have lost the same father.' },
    ],
  },
  {
    between: ['adolin', 'shallan'],
    stages: [
      { book: 2, kind: 'love', text: 'An arranged marriage that both like far too much.' },
      { book: 3, kind: 'family', text: 'She has three faces, and he always knows which one is his.' },
      { book: 5, kind: 'love', text: 'They talk through a borrowed spren, from two different worlds.' },
    ],
  },
  {
    between: ['adolin', 'maya'],
    stages: [
      { book: 3, kind: 'alliance', text: 'He says good morning to his sword, and one day it answers.' },
      { book: 4, kind: 'alliance', text: 'She speaks for him in front of the honorspren.' },
      { book: 5, kind: 'alliance', text: 'No oath, only a promise.' },
    ],
  },
  {
    between: ['adolin', 'sadeas'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He has never trusted him.' },
      { book: 2, kind: 'conflict', text: 'He kills him in a corridor.' },
    ],
  },
  {
    between: ['adolin', 'evi'],
    stages: [
      { book: 1, kind: 'family', text: 'He fights with her chain around his wrist.' },
      { book: 3, kind: 'family', text: 'He does not know yet how she died.' },
    ],
  },
  {
    between: ['adolin', 'elhokar'],
    stages: [{ book: 1, kind: 'family', text: 'Cousins who grew up over the same swords.' }],
  },
  {
    between: ['adolin', 'relis'],
    stages: [{ book: 2, kind: 'conflict', text: 'Four against one, and he almost loses.' }],
  },
  {
    between: ['adolin', 'vasher'],
    stages: [
      { book: 2, kind: 'mentor', text: 'His old swordmaster hits him with a stick and calls it affection.' },
    ],
  },
  {
    between: ['adolin', 'notum'],
    stages: [
      { book: 4, kind: 'alliance', text: 'He stops to help a stranger, and it saves his trial.' },
      { book: 5, kind: 'alliance', text: 'He comes with friends.' },
    ],
  },
  {
    between: ['adolin', 'kalak'],
    stages: [
      { book: 4, kind: 'conflict', text: 'He is judged by a Herald who cannot stand his own reflection.' },
    ],
  },
  {
    between: ['adolin', 'sekeir'],
    stages: [{ book: 4, kind: 'conflict', text: 'He accuses him in the name of all the dead spren.' }],
  },
  {
    between: ['adolin', 'yanagawn'],
    stages: [{ book: 5, kind: 'mentor', text: 'He teaches him to play cards, and to hold a line.' }],
  },
  {
    between: ['adolin', 'kushkam'],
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
    stages: [{ book: 4, kind: 'alliance', text: 'He goes with him to the land of the spren.' }],
  },
  {
    between: ['adolin', 'hoid'],
    stages: [{ book: 2, kind: 'alliance', text: 'He suffers his jokes, and gets one piece of good advice.' }],
  },
  {
    between: ['adolin', 'amaram'],
    stages: [{ book: 2, kind: 'conflict', text: 'He cannot tell yet if he is a hero.' }],
  },
  {
    between: ['renarin', 'jasnah'],
    stages: [{ book: 3, kind: 'family', text: 'She raises her sword, and embraces him.' }],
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
    stages: [{ book: 2, kind: 'alliance', text: 'He asks to join the crew, and is given a pot to wash.' }],
  },
  {
    between: ['renarin', 'sja-anat'],
    stages: [{ book: 3, kind: 'alliance', text: 'It was she who changed his spren.' }],
  },
  {
    between: ['renarin', 'mishram'],
    stages: [{ book: 5, kind: 'alliance', text: 'He opens the door of her prison.' }],
  },
  { between: ['glys', 'sja-anat'], stages: [{ book: 3, kind: 'family', text: 'He calls her mother.' }] },
  {
    between: ['maya', 'notum'],
    stages: [{ book: 5, kind: 'alliance', text: 'He helps her to call the others.' }],
  },
  {
    between: ['navani', 'gavilar'],
    stages: [
      { book: 1, kind: 'family', text: 'She was his queen, and was never happy.' },
      { book: 4, kind: 'conflict', text: 'She prayed for him to die, on the night he did.' },
    ],
  },
  {
    between: ['navani', 'elhokar'],
    stages: [
      { book: 1, kind: 'family', text: 'Her son is king, and needs so much help.' },
      { book: 3, kind: 'family', text: 'She paints a prayer for him, and burns it.' },
    ],
  },
  {
    between: ['navani', 'jasnah'],
    stages: [
      { book: 1, kind: 'family', text: 'Her daughter believes in nothing, and writes home too little.' },
      { book: 2, kind: 'family', text: 'She refuses to believe that she is dead, until she has to.' },
    ],
  },
  {
    between: ['navani', 'shallan'],
    stages: [
      { book: 2, kind: 'mentor', text: 'She does not want her for a niece, until she sees what she can do.' },
    ],
  },
  {
    between: ['navani', 'rushu'],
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
      { book: 4, kind: 'family', text: 'She raises her grandson in a tower at war.' },
      { book: 5, kind: 'family', text: 'She brings home a child who is not him.' },
    ],
  },
  {
    between: ['jasnah', 'shallan'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'She teaches her to ask questions, and does not notice the theft at once.',
      },
      {
        book: 2,
        kind: 'mentor',
        text: 'She tells her everything about the end of the world, then the ship burns.',
      },
      { book: 3, kind: 'conflict', text: 'She comes back to a pupil who no longer wants to be one.' },
    ],
  },
  {
    between: ['jasnah', 'taravangian'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He lends her his library, and has something in the walls.' },
      { book: 5, kind: 'conflict', text: 'He beats her with her own philosophy.' },
    ],
  },
  {
    between: ['jasnah', 'kabsal'],
    stages: [{ book: 1, kind: 'conflict', text: 'He wants to save her soul, he says.' }],
  },
  {
    between: ['jasnah', 'elhokar'],
    stages: [
      { book: 1, kind: 'family', text: 'She worries for her brother and hires assassins, just in case.' },
    ],
  },
  {
    between: ['jasnah', 'aesudan'],
    stages: [{ book: 3, kind: 'family', text: "She never trusted her brother's wife." }],
  },
  {
    between: ['jasnah', 'ivory'],
    stages: [{ book: 3, kind: 'alliance', text: 'They think alike, and it frightens other people.' }],
  },
  {
    between: ['jasnah', 'hoid'],
    stages: [
      { book: 2, kind: 'alliance', text: 'He is waiting for her when she comes back from the other world.' },
      { book: 4, kind: 'love', text: 'They share a bed, a war and most of their secrets.' },
      { book: 5, kind: 'love', text: 'He leaves her a letter.' },
    ],
  },
  {
    between: ['jasnah', 'fen'],
    stages: [{ book: 5, kind: 'alliance', text: 'She goes to defend her city, and loses it with words.' }],
  },
  {
    between: ['jasnah', 'ruthar'],
    stages: [{ book: 4, kind: 'conflict', text: 'She takes away his title in the middle of an insult.' }],
  },
  {
    between: ['elhokar', 'aesudan'],
    stages: [{ book: 3, kind: 'family', text: 'He goes back for her, and she is no longer there.' }],
  },
  {
    between: ['elhokar', 'gavinor'],
    stages: [{ book: 3, kind: 'family', text: 'He finds him under the ruins of his own home.' }],
  },
  { between: ['elhokar', 'hoid'], stages: [{ book: 1, kind: 'alliance', text: 'He pays him to be rude.' }] },
  {
    between: ['elhokar', 'shallan'],
    stages: [{ book: 3, kind: 'mentor', text: 'She draws him as the king he would like to be.' }],
  },
  {
    between: ['gavilar', 'eshonai'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'He told her a secret on the last night, and her people decided that he had to die.',
      },
    ],
  },
  {
    between: ['gavilar', 'szeth'],
    stages: [{ book: 1, kind: 'conflict', text: 'He kills him, and gets a last message to deliver.' }],
  },
  {
    between: ['gavilar', 'kelsier'],
    stages: [
      { book: 5, kind: 'alliance', text: 'Two men who wanted to live forever talk across the stars.' },
    ],
  },
  {
    between: ['gavilar', 'stormfather'],
    stages: [{ book: 5, kind: 'conflict', text: 'He tested him, and wished he had not.' }],
  },
  {
    between: ['gavilar', 'amaram'],
    stages: [{ book: 2, kind: 'alliance', text: 'They wanted the same storm.' }],
  },
  {
    between: ['gavilar', 'sadeas'],
    stages: [{ book: 1, kind: 'alliance', text: 'They took the kingdom together, the three of them.' }],
  },
  {
    between: ['gavilar', 'elhokar'],
    stages: [{ book: 1, kind: 'family', text: 'He left him a crown that is too big.' }],
  },
  {
    between: ['aesudan', 'yelig-nar'],
    stages: [{ book: 3, kind: 'alliance', text: 'She swallows the gem, and thinks that she is winning.' }],
  },
  {
    between: ['gavinor', 'odium'],
    stages: [{ book: 5, kind: 'conflict', text: 'He raised him for twenty years, in one night.' }],
  },
  {
    between: ['kadash', 'evi'],
    stages: [{ book: 3, kind: 'alliance', text: 'She was kind to everyone, soldiers too.' }],
  },
  // The highprinces
  {
    between: ['sadeas', 'ialai'],
    stages: [{ book: 1, kind: 'love', text: 'The worst people in the camps, and the happiest marriage.' }],
  },
  {
    between: ['sadeas', 'gaz'],
    stages: [{ book: 1, kind: 'alliance', text: 'He pays him to keep the bridges moving.' }],
  },
  { between: ['ialai', 'amaram'], stages: [{ book: 3, kind: 'alliance', text: 'She makes him a prince.' }] },
  {
    between: ['ialai', 'shallan'],
    stages: [
      { book: 4, kind: 'conflict', text: 'She is sent to bring her down, and tries to bring her in.' },
    ],
  },
  {
    between: ['ialai', 'mraize'],
    stages: [
      { book: 3, kind: 'conflict', text: 'He is a guest in her camp, and she knows it is not a visit.' },
    ],
  },
  {
    between: ['amaram', 'shallan'],
    stages: [{ book: 2, kind: 'conflict', text: 'She thinks that he killed her brother.' }],
  },
  {
    between: ['amaram', 'kalak'],
    stages: [{ book: 4, kind: 'alliance', text: 'He wrote him long letters, and called him Restares.' }],
  },
  {
    between: ['amaram', 'taln'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'He takes the madman away and asks him about the end of the world.',
      },
    ],
  },
  {
    between: ['amaram', 'yelig-nar'],
    stages: [{ book: 3, kind: 'alliance', text: 'He eats a god, and it eats him.' }],
  },
  { between: ['amaram', 'odium'], stages: [{ book: 3, kind: 'alliance', text: 'He sells him his guilt.' }] },
  {
    between: ['sebarial', 'palona'],
    stages: [{ book: 2, kind: 'love', text: 'They fight about money, and hold hands under the table.' }],
  },
  {
    between: ['sebarial', 'shallan'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'She moves into his house by telling him that he has agreed to it.',
      },
    ],
  },
  {
    between: ['palona', 'shallan'],
    stages: [{ book: 2, kind: 'alliance', text: 'She finds her clothes, and asks no questions.' }],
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
    stages: [{ book: 1, kind: 'alliance', text: 'He stands where Sadeas stands.' }],
  },
  {
    between: ['relis', 'ruthar'],
    stages: [{ book: 2, kind: 'family', text: 'Father and son, and neither knows when to stop.' }],
  },
  // Shallan's people
  {
    between: ['shallan', 'pattern'],
    stages: [
      { book: 2, kind: 'alliance', text: 'He asks for truths, and she pays with the ones that hurt.' },
      { book: 4, kind: 'alliance', text: 'He lied to her about another spren. She understands why.' },
    ],
  },
  {
    between: ['shallan', 'testament'],
    stages: [
      { book: 4, kind: 'alliance', text: 'She broke her when she was a child. They have found each other.' },
    ],
  },
  {
    between: ['shallan', 'helaran'],
    stages: [
      { book: 2, kind: 'family', text: 'He gave her paper and told her to draw what she would like to see.' },
      { book: 3, kind: 'family', text: 'She learns what he had become, and who killed him.' },
    ],
  },
  {
    between: ['shallan', 'lin-davar'],
    stages: [
      { book: 1, kind: 'conflict', text: 'She killed him.' },
      { book: 2, kind: 'family', text: 'He kept her secret until it destroyed them all.' },
    ],
  },
  {
    between: ['shallan', 'balat'],
    stages: [
      { book: 1, kind: 'family', text: 'They planned the theft together.' },
      { book: 3, kind: 'family', text: 'She has him back, and does not know how to be a sister any more.' },
    ],
  },
  {
    between: ['shallan', 'wikim'],
    stages: [{ book: 1, kind: 'family', text: 'She used to find him reasons to smile.' }],
  },
  {
    between: ['shallan', 'jushu'],
    stages: [{ book: 1, kind: 'family', text: 'She paid his debts with everything she had.' }],
  },
  {
    between: ['shallan', 'chana'],
    stages: [
      { book: 2, kind: 'conflict', text: 'She came with a knife, and the child was faster.' },
      { book: 5, kind: 'family', text: 'She understands what her mother was, and forgives her.' },
    ],
  },
  {
    between: ['shallan', 'malise'],
    stages: [{ book: 2, kind: 'family', text: 'She tried to be a mother in the wrong house.' }],
  },
  {
    between: ['shallan', 'tyn'],
    stages: [{ book: 2, kind: 'mentor', text: 'She teaches her to lie, and dies of a good lesson.' }],
  },
  {
    between: ['shallan', 'gaz'],
    stages: [{ book: 2, kind: 'alliance', text: 'She draws him better than he is.' }],
  },
  {
    between: ['shallan', 'vathah'],
    stages: [
      { book: 2, kind: 'alliance', text: 'She gives him back his honour with one speech.' },
      { book: 4, kind: 'mentor', text: 'She trains him to do what he says that he cannot do.' },
    ],
  },
  {
    between: ['shallan', 'ishnah'],
    stages: [{ book: 3, kind: 'mentor', text: 'Veil needs a spy, and she needs a cause.' }],
  },
  {
    between: ['shallan', 'red'],
    stages: [{ book: 2, kind: 'alliance', text: 'He is one of the deserters who follow her drawing.' }],
  },
  {
    between: ['shallan', 'beryl'],
    stages: [{ book: 4, kind: 'alliance', text: 'One more face among those who draw faces.' }],
  },
  {
    between: ['shallan', 'yalb'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He carries her trunk and her courage.' },
      { book: 2, kind: 'alliance', text: 'She sees the ship go down with him.' },
    ],
  },
  {
    between: ['shallan', 'tvlakv'],
    stages: [{ book: 2, kind: 'alliance', text: 'She needs his wagon, he needs her smile.' }],
  },
  {
    between: ['shallan', 'kabsal'],
    stages: [{ book: 1, kind: 'love', text: 'He brings jam. She draws him, and he does not like it.' }],
  },
  {
    between: ['shallan', 'taravangian'],
    stages: [{ book: 1, kind: 'alliance', text: 'He visits her in the hospital, a sweet old man.' }],
  },
  {
    between: ['shallan', 'mraize'],
    stages: [
      { book: 2, kind: 'mentor', text: 'He gives her tests, and she passes them.' },
      { book: 4, kind: 'conflict', text: 'She tells him that she is leaving.' },
      { book: 5, kind: 'conflict', text: 'She kills him.' },
    ],
  },
  {
    between: ['shallan', 'iyatil'],
    stages: [{ book: 5, kind: 'conflict', text: 'She hides behind another face, and Shallan sees it.' }],
  },
  {
    between: ['shallan', 'hoid'],
    stages: [
      { book: 2, kind: 'mentor', text: 'He knew her when she could not speak.' },
      { book: 3, kind: 'mentor', text: 'He tells her that she may be hurt and still not deserve it.' },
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
      { book: 5, kind: 'alliance', text: 'She gives her back her children.' },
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
    stages: [{ book: 4, kind: 'conflict', text: 'She is sent to kill him, and will not.' }],
  },
  {
    between: ['shallan', 'mishram'],
    stages: [{ book: 5, kind: 'alliance', text: 'She finds her prison, and leaves the door to others.' }],
  },
  {
    between: ['shallan', 'felt'],
    stages: [{ book: 4, kind: 'alliance', text: 'He travels with her, and says little.' }],
  },
  {
    between: ['pattern', 'testament'],
    stages: [{ book: 4, kind: 'alliance', text: 'He came after her, and never forgot it.' }],
  },
  {
    between: ['pattern', 'design'],
    stages: [{ book: 4, kind: 'alliance', text: 'They are related, in some way that needs a number.' }],
  },
  { between: ['helaran', 'balat'], stages: [{ book: 2, kind: 'family', text: 'He left the house to him.' }] },
  {
    between: ['helaran', 'nale'],
    stages: [{ book: 3, kind: 'mentor', text: 'He gave him a sword and a name to cross out.' }],
  },
  {
    between: ['balat', 'lin-davar'],
    stages: [{ book: 2, kind: 'conflict', text: 'He tries to run away from him, and does not make it.' }],
  },
  {
    between: ['lin-davar', 'malise'],
    stages: [{ book: 2, kind: 'family', text: 'He marries her, and later kills her.' }],
  },
  {
    between: ['lin-davar', 'chana'],
    stages: [{ book: 2, kind: 'family', text: 'He took the blame for her death.' }],
  },
  {
    between: ['wikim', 'balat'],
    stages: [{ book: 1, kind: 'family', text: 'Two brothers in a house that is falling down.' }],
  },
  {
    between: ['jushu', 'balat'],
    stages: [{ book: 1, kind: 'family', text: 'He counts the bottles, his brother the debts.' }],
  },
  {
    between: ['chana', 'nale'],
    stages: [{ book: 5, kind: 'conflict', text: 'He tells her to kill her daughter.' }],
  },
  {
    between: ['tyn', 'mraize'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'She works for his people, and does not know how small she is to them.',
      },
    ],
  },
  {
    between: ['gaz', 'vathah'],
    stages: [{ book: 2, kind: 'alliance', text: 'He follows him into the hills, then out of them.' }],
  },
  {
    between: ['gaz', 'red'],
    stages: [{ book: 2, kind: 'alliance', text: 'They play cards for money that they do not have.' }],
  },
  {
    between: ['vathah', 'tvlakv'],
    stages: [{ book: 2, kind: 'conflict', text: 'He does not trust a man who sells people.' }],
  },
  // Ghostbloods
  {
    between: ['mraize', 'iyatil'],
    stages: [{ book: 2, kind: 'mentor', text: 'The hunter has a teacher, and she is small and terrifying.' }],
  },
  {
    between: ['mraize', 'kelsier'],
    stages: [
      { book: 2, kind: 'alliance', text: 'He serves a master whom he never describes.' },
      { book: 4, kind: 'alliance', text: 'He follows orders from another world.' },
    ],
  },
  {
    between: ['mraize', 'sja-anat'],
    stages: [{ book: 3, kind: 'conflict', text: 'He would like to have her in his collection.' }],
  },
  {
    between: ['mraize', 'lift'],
    stages: [{ book: 4, kind: 'conflict', text: 'He sells her to the Fused.' }],
  },
  {
    between: ['iyatil', 'kelsier'],
    stages: [{ book: 4, kind: 'alliance', text: 'She comes from the same world as he does.' }],
  },
  {
    between: ['kelsier', 'hoid'],
    stages: [{ book: 4, kind: 'conflict', text: 'They have met before. It did not go well.' }],
  },
  {
    between: ['kelsier', 'shallan'],
    stages: [{ book: 4, kind: 'conflict', text: 'She takes him a message, and it is a goodbye.' }],
  },
  {
    between: ['kelsier', 'kalak'],
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'He wants him found, because of what a Herald knows about living forever.',
      },
    ],
  },
  {
    between: ['kabsal', 'mraize'],
    stages: [{ book: 2, kind: 'alliance', text: 'They wore the same symbol.' }],
  },
  {
    between: ['vasher', 'mraize'],
    stages: [{ book: 5, kind: 'conflict', text: 'He is a prisoner of his people.' }],
  },
  // Singers and Fused
  {
    between: ['eshonai', 'venli'],
    stages: [
      { book: 2, kind: 'family', text: 'She trusts her little sister.' },
      { book: 3, kind: 'family', text: 'She dies in the storm that her sister called.' },
      { book: 4, kind: 'family', text: 'She was jealous of her for a lifetime, and carries her light now.' },
    ],
  },
  {
    between: ['eshonai', 'timbre'],
    stages: [{ book: 4, kind: 'alliance', text: 'She finds her in her last minute, and stays.' }],
  },
  {
    between: ['eshonai', 'thude'],
    stages: [{ book: 2, kind: 'alliance', text: 'He looks for his friend behind her red eyes.' }],
  },
  {
    between: ['eshonai', 'jaxlim'],
    stages: [{ book: 4, kind: 'family', text: 'She walks far away, because it hurts to be forgotten.' }],
  },
  {
    between: ['venli', 'timbre'],
    stages: [{ book: 3, kind: 'alliance', text: 'A small light shames her into being better.' }],
  },
  {
    between: ['venli', 'jaxlim'],
    stages: [{ book: 4, kind: 'family', text: 'She did it all for her, at the start.' }],
  },
  {
    between: ['venli', 'demid'],
    stages: [
      { book: 2, kind: 'love', text: 'He believes in her.' },
      { book: 3, kind: 'love', text: 'She talks to him, and somebody else answers.' },
    ],
  },
  {
    between: ['venli', 'ulim'],
    stages: [
      { book: 4, kind: 'alliance', text: 'He promises her everything, and laughs when it comes true.' },
    ],
  },
  {
    between: ['venli', 'axindweth'],
    stages: [{ book: 4, kind: 'alliance', text: 'She takes a gift from a stranger at a feast.' }],
  },
  {
    between: ['venli', 'leshwi'],
    stages: [
      { book: 3, kind: 'alliance', text: 'She is her voice among the singers.' },
      { book: 4, kind: 'alliance', text: 'She tells her who she is, and expects to die.' },
    ],
  },
  {
    between: ['venli', 'raboniel'],
    stages: [{ book: 4, kind: 'alliance', text: 'She serves her in the tower, and hides from her.' }],
  },
  {
    between: ['venli', 'odium'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'She gives speeches for him, and learns what a promise of his is worth.',
      },
    ],
  },
  {
    between: ['venli', 'thude'],
    stages: [
      { book: 4, kind: 'conflict', text: 'He has every reason not to let her in.' },
      { book: 5, kind: 'alliance', text: 'She is home, and has to earn it.' },
    ],
  },
  { between: ['venli', 'el'], stages: [{ book: 5, kind: 'conflict', text: 'She beats him with a treaty.' }] },
  {
    between: ['venli', 'lirin'],
    stages: [{ book: 4, kind: 'alliance', text: 'She helps to hide the Radiants in his clinic.' }],
  },
  {
    between: ['venli', 'stormfather'],
    stages: [{ book: 4, kind: 'alliance', text: 'He hears her oath, and accepts it.' }],
  },
  {
    between: ['leshwi', 'raboniel'],
    stages: [{ book: 4, kind: 'conflict', text: 'She obeys her, and cannot stop looking at the prisoners.' }],
  },
  {
    between: ['leshwi', 'lezian'],
    stages: [{ book: 4, kind: 'conflict', text: 'She fights for honour, he fights for the count.' }],
  },
  {
    between: ['raboniel', 'lezian'],
    stages: [{ book: 4, kind: 'alliance', text: 'She lets him hunt as long as he is useful.' }],
  },
  {
    between: ['raboniel', 'sibling'],
    stages: [{ book: 4, kind: 'conflict', text: 'She wants to make the tower sing for the other side.' }],
  },
  {
    between: ['raboniel', 'dabbid'],
    stages: [{ book: 4, kind: 'conflict', text: 'She does not notice the servant who is watching her.' }],
  },
  {
    between: ['lezian', 'el'],
    stages: [{ book: 4, kind: 'conflict', text: 'He pays for his failure at his hands.' }],
  },
  {
    between: ['el', 'odium'],
    stages: [
      { book: 4, kind: 'alliance', text: 'He is called back by a new master.' },
      { book: 5, kind: 'alliance', text: 'He gives him the plains to take.' },
    ],
  },
  {
    between: ['el', 'sigzil'],
    stages: [{ book: 5, kind: 'conflict', text: 'He takes his fortresses one after another.' }],
  },
  {
    between: ['khen', 'sah'],
    stages: [{ book: 3, kind: 'alliance', text: 'They walked out of slavery on the same day.' }],
  },
  { between: ['abidi', 'yanagawn'], stages: [{ book: 5, kind: 'conflict', text: 'He sits on his throne.' }] },
  { between: ['abidi', 'odium'], stages: [{ book: 5, kind: 'alliance', text: 'He promises him a city.' }] },
  {
    between: ['jaxlim', 'thude'],
    stages: [{ book: 4, kind: 'alliance', text: 'He kept her safe with the last of their people.' }],
  },
  // The Heralds
  {
    between: ['taln', 'jezrien'],
    stages: [{ book: 1, kind: 'conflict', text: 'He left him alone with all of it.' }],
  },
  {
    between: ['taln', 'kalak'],
    stages: [{ book: 1, kind: 'conflict', text: 'Nine of them agreed that one was enough.' }],
  },
  {
    between: ['taln', 'ash'],
    stages: [
      { book: 3, kind: 'alliance', text: 'She finds him, and he is not angry.' },
      { book: 5, kind: 'love', text: 'They rest at last, hand in hand.' },
    ],
  },
  {
    between: ['taln', 'ishar'],
    stages: [{ book: 5, kind: 'alliance', text: 'He puts his name in a new pact, without the old price.' }],
  },
  {
    between: ['taln', 'honor'],
    stages: [{ book: 5, kind: 'conflict', text: 'Honor let him pay for everyone.' }],
  },
  {
    between: ['jezrien', 'kalak'],
    stages: [{ book: 1, kind: 'alliance', text: 'He tells him that it is over, and does not ask him.' }],
  },
  {
    between: ['jezrien', 'ash'],
    stages: [{ book: 3, kind: 'family', text: 'She feels it when her father dies.' }],
  },
  {
    between: ['nale', 'ishar'],
    stages: [
      { book: 4, kind: 'mentor', text: 'He told him what the law was, and he believed it for ages.' },
      { book: 5, kind: 'conflict', text: 'He finally says no to him.' },
    ],
  },
  {
    between: ['nale', 'szeth'],
    stages: [
      { book: 2, kind: 'mentor', text: 'He brings him back from death and gives him a sword.' },
      { book: 5, kind: 'mentor', text: 'He came to judge him, and learns from him.' },
    ],
  },
  {
    between: ['nale', 'lift'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'He hunts her because she is becoming something. She steals his lunch.',
      },
    ],
  },
  {
    between: ['nale', 'ym'],
    stages: [{ book: 2, kind: 'conflict', text: 'He is very sorry, and has all the documents.' }],
  },
  {
    between: ['nale', 'odium'],
    stages: [{ book: 3, kind: 'alliance', text: 'The law is on that side, he says.' }],
  },
  {
    between: ['ash', 'baxil'],
    stages: [{ book: 3, kind: 'alliance', text: 'She was the mistress who broke all those statues.' }],
  },
  {
    between: ['ash', 'mraize'],
    stages: [{ book: 3, kind: 'alliance', text: 'He helps her to find her friend.' }],
  },
  {
    between: ['ishar', 'szeth'],
    stages: [{ book: 5, kind: 'conflict', text: 'He built his whole life out of lies, to make a soldier.' }],
  },
  {
    between: ['ishar', 'odium'],
    stages: [{ book: 5, kind: 'conflict', text: 'He stole his power, and it owned him.' }],
  },
  {
    between: ['kalak', 'ishar'],
    stages: [{ book: 5, kind: 'alliance', text: 'He wakes up in a peace that the wisest of them has made.' }],
  },
  {
    between: ['battar', 'taravangian'],
    stages: [{ book: 5, kind: 'mentor', text: 'She was the best advice he had, and the oldest.' }],
  },
  {
    between: ['battar', 'adrotagia'],
    stages: [{ book: 5, kind: 'alliance', text: 'For years she thought that Dova was only a colleague.' }],
  },
  // Gods and legends
  {
    between: ['stormfather', 'honor'],
    stages: [
      { book: 2, kind: 'alliance', text: 'He is what the dead god left behind.' },
      { book: 5, kind: 'alliance', text: 'He is his shadow, and had kept it to himself.' },
    ],
  },
  { between: ['honor', 'odium'], stages: [{ book: 1, kind: 'conflict', text: 'He was killed by him.' }] },
  {
    between: ['honor', 'cultivation'],
    stages: [{ book: 5, kind: 'love', text: 'They came to this world together.' }],
  },
  {
    between: ['honor', 'mishram'],
    stages: [{ book: 5, kind: 'conflict', text: 'He let her be locked away.' }],
  },
  {
    between: ['odium', 'cultivation'],
    stages: [
      { book: 3, kind: 'conflict', text: 'She wants him to stay exactly where he is.' },
      { book: 5, kind: 'conflict', text: 'She tries to use what he loves against him.' },
    ],
  },
  {
    between: ['odium', 'taravangian'],
    stages: [
      { book: 3, kind: 'conflict', text: 'He laughs at his Diagram, and lets him keep one city.' },
      { book: 4, kind: 'conflict', text: 'He is killed by the man he thought was stupid.' },
    ],
  },
  {
    between: ['odium', 'szeth'],
    stages: [{ book: 4, kind: 'conflict', text: 'His body meets the black sword.' }],
  },
  {
    between: ['odium', 'hoid'],
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'They are very old enemies, and only one of them remembers the talk.',
      },
      { book: 5, kind: 'conflict', text: 'He turns him to vapour, and is angry when it is not enough.' },
    ],
  },
  {
    between: ['odium', 'sja-anat'],
    stages: [{ book: 3, kind: 'conflict', text: 'She obeys him, with one hand behind her back.' }],
  },
  {
    between: ['odium', 'mishram'],
    stages: [
      { book: 3, kind: 'conflict', text: 'She did without him once. He does not like to be done without.' },
    ],
  },
  { between: ['odium', 'fen'], stages: [{ book: 5, kind: 'alliance', text: 'He makes her an offer.' }] },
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
        text: 'He asked for the mind to stop what is coming, and got it on some days.',
      },
    ],
  },
  {
    between: ['nightwatcher', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'She asked never to change.' }],
  },
  {
    between: ['cultivation', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'She gave her something that no one else has.' }],
  },
  {
    between: ['cultivation', 'taravangian'],
    stages: [
      { book: 4, kind: 'alliance', text: 'She pruned him for years, for a single day.' },
      { book: 5, kind: 'conflict', text: 'She planted something that has grown over the wall.' },
    ],
  },
  {
    between: ['sja-anat', 're-shephir'],
    stages: [{ book: 3, kind: 'family', text: 'Both were made from the same god, and neither likes him.' }],
  },
  {
    between: ['moelach', 'taravangian'],
    stages: [{ book: 3, kind: 'alliance', text: 'He listens to what it makes the dying say.' }],
  },
  {
    between: ['nergaoul', 'taravangian'],
    stages: [{ book: 3, kind: 'alliance', text: 'He knows where it is, and lets others go there.' }],
  },
  {
    between: ['wind', 'szeth'],
    stages: [{ book: 5, kind: 'alliance', text: 'He used to hear her as a boy.' }],
  },
  {
    between: ['nohadon', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'He quotes him as if he had met him.' }],
  },
  // Kharbranth
  {
    between: ['taravangian', 'szeth'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He holds his stone, and tells him whom to kill.' },
      { book: 4, kind: 'alliance', text: 'He asks for a sword, just for a moment.' },
    ],
  },
  {
    between: ['taravangian', 'adrotagia'],
    stages: [{ book: 2, kind: 'alliance', text: 'She loves the kind one, and works for the clever one.' }],
  },
  {
    between: ['taravangian', 'graves'],
    stages: [{ book: 2, kind: 'mentor', text: 'He takes orders from a book, and calls it love of country.' }],
  },
  {
    between: ['taravangian', 'malata'],
    stages: [{ book: 3, kind: 'alliance', text: 'She opens a door for him.' }],
  },
  {
    between: ['taravangian', 'nightblood'],
    stages: [{ book: 4, kind: 'alliance', text: 'He draws it once, and does not let it finish.' }],
  },
  {
    between: ['malata', 'graves'],
    stages: [{ book: 3, kind: 'alliance', text: 'They serve the same book.' }],
  },
  {
    between: ['graves', 'elhokar'],
    stages: [{ book: 2, kind: 'conflict', text: 'He wants to change the king with a knife.' }],
  },
  // Shinovar
  {
    between: ['szeth', 'nightblood'],
    stages: [
      { book: 2, kind: 'alliance', text: 'It is happy to have found somebody who is so good at destroying.' },
      { book: 5, kind: 'alliance', text: 'They have both learned to stop.' },
    ],
  },
  {
    between: ['szeth', 'neturo'],
    stages: [{ book: 5, kind: 'family', text: 'He lost him to the same voice.' }],
  },
  {
    between: ['szeth', 'elid'],
    stages: [{ book: 5, kind: 'family', text: 'He will not fight her. In the end he has to let her go.' }],
  },
  {
    between: ['szeth', '12124'],
    stages: [{ book: 5, kind: 'alliance', text: 'They try therapy, both for the first time.' }],
  },
  {
    between: ['szeth', 'pozen'],
    stages: [{ book: 5, kind: 'conflict', text: 'He calls him by a title that he hated.' }],
  },
  {
    between: ['szeth', 'lift'],
    stages: [{ book: 3, kind: 'alliance', text: 'They steal a stone together, in the middle of a battle.' }],
  },
  {
    between: ['neturo', 'elid'],
    stages: [{ book: 5, kind: 'family', text: 'She stayed with him when her brother was taken.' }],
  },
  {
    between: ['nightblood', 'lift'],
    stages: [
      { book: 3, kind: 'alliance', text: 'It would like to meet her. She would rather not touch it.' },
    ],
  },
  {
    between: ['12124', 'sigzil'],
    stages: [{ book: 5, kind: 'alliance', text: 'They meet on a road, both without what they were.' }],
  },
  // Nations and roads
  {
    between: ['lift', 'wyndle'],
    stages: [{ book: 2, kind: 'alliance', text: 'She calls him a Voidbringer. He sighs.' }],
  },
  {
    between: ['lift', 'yanagawn'],
    stages: [{ book: 2, kind: 'alliance', text: 'She will not let him die, and that is how it starts.' }],
  },
  {
    between: ['lift', 'vasher'],
    stages: [{ book: 5, kind: 'alliance', text: 'She breaks a wall for him.' }],
  },
  {
    between: ['lift', 'raboniel'],
    stages: [{ book: 4, kind: 'conflict', text: 'She is kept in a cage, and leaves it.' }],
  },
  {
    between: ['yanagawn', 'noura'],
    stages: [{ book: 3, kind: 'mentor', text: 'She tells him what an emperor would say.' }],
  },
  {
    between: ['noura', 'kushkam'],
    stages: [{ book: 5, kind: 'alliance', text: 'She gives him the soldiers she has.' }],
  },
  {
    between: ['fen', 'kmakl'],
    stages: [{ book: 3, kind: 'love', text: "They finish each other's insults." }],
  },
  {
    between: ['rysn', 'vstim'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He makes her trade for a pot of grass.' },
      { book: 3, kind: 'mentor', text: 'He believes in her more than she does.' },
    ],
  },
  {
    between: ['rysn', 'chiri'],
    stages: [{ book: 2, kind: 'alliance', text: 'It is a gift from the beast she fell from.' }],
  },
  {
    between: ['notum', 'sekeir'],
    stages: [{ book: 4, kind: 'conflict', text: 'He punishes him for a small mercy.' }],
  },
  {
    between: ['mink', 'kaladin'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'He gets him out of an occupied town. He had already picked the locks.',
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
    stages: [{ book: 1, kind: 'alliance', text: 'He collects spren, the other collects people.' }],
  },
  // Strangers
  {
    between: ['hoid', 'design'],
    stages: [
      { book: 3, kind: 'alliance', text: 'He finds her in the ruins, and calls it love at first number.' },
    ],
  },
  {
    between: ['hoid', 'demoux'],
    stages: [{ book: 1, kind: 'conflict', text: 'They look for him with a drawing and a list of names.' }],
  },
  {
    between: ['hoid', 'galladon'],
    stages: [{ book: 1, kind: 'conflict', text: 'He would like to have a word with him.' }],
  },
  { between: ['hoid', 'baon'], stages: [{ book: 1, kind: 'conflict', text: 'He has orders to find him.' }] },
  {
    between: ['demoux', 'galladon'],
    stages: [{ book: 1, kind: 'alliance', text: 'They have walked a long way together, and it shows.' }],
  },
  {
    between: ['galladon', 'baon'],
    stages: [{ book: 1, kind: 'alliance', text: 'They argue about whose fault the lake is.' }],
  },
  {
    between: ['demoux', 'baon'],
    stages: [{ book: 1, kind: 'alliance', text: 'One gives orders, the other wonders if they are right.' }],
  },
  {
    between: ['vivenna', 'vasher'],
    stages: [{ book: 3, kind: 'conflict', text: 'She has been looking for him from one world to the next.' }],
  },
  {
    between: ['vivenna', 'nightblood'],
    stages: [{ book: 3, kind: 'conflict', text: 'She wants to know who has it now.' }],
  },
  {
    between: ['vasher', 'nightblood'],
    stages: [{ book: 2, kind: 'alliance', text: 'He has lost a sword and does not want to talk about it.' }],
  },
  {
    between: ['felt', 'adolin'],
    stages: [{ book: 4, kind: 'alliance', text: 'He knows the paths of the other side.' }],
  },
  {
    between: ['axindweth', 'gavilar'],
    stages: [
      { book: 4, kind: 'alliance', text: 'She is a guest at his feast, and brings him strange stones.' },
    ],
  },
];
