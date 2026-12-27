import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // Wax and the people around him
  {
    character: 'wax',
    name: 'Wax',
    wiki: 'Waxillium_Ladrian',
    group: 'circle',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'Lawman, lord of House Ladrian',
        text: 'Twenty years of dust and gunpowder in the Roughs ended with one shot that he did not aim at her. Now he wears a cravat, signs contracts and pretends that he does not miss it. Then the trains begin to disappear.',
      },
      {
        book: 2,
        role: "Harmony's lawman",
        text: 'He has a badge again, and a god who speaks in his ear. That god sends him after a killer and does not tell him who she is until his bullet is already in her.',
      },
      {
        book: 3,
        role: 'A man who is angry at heaven',
        text: 'He leaves the city to look for a relic, and for a sister he believed dead. He finds both, is shot for it, and has a conversation on the other side about guilt. He comes back.',
      },
      {
        book: 4,
        role: 'Senator of the Roughs',
        text: 'He has a wife he adores, two children and a seat in the senate, where bullets are not allowed. His sister wants to blow up the city, so the hat comes out of the drawer.',
      },
    ],
  },
  {
    character: 'wayne',
    name: 'Wayne',
    wiki: 'Wayne',
    group: 'circle',
    weight: 10,
    diesIn: 4,
    entries: [
      {
        book: 1,
        role: 'Deputy, thief of hats',
        text: 'He does not steal, he trades. He can become anyone if he finds the right hat and the right accent, and he can stretch a second into a minute. Under the jokes there is a man that he killed when he was young.',
      },
      {
        book: 2,
        role: 'The man who does not touch guns',
        text: 'Every month he takes money to the daughter of his victim, and every month she tells him to leave. He goes back all the same.',
      },
      {
        book: 3,
        role: 'Best man, more or less',
        text: 'He floods a wedding for the good of the groom. He falls for somebody who changes bones as he changes hats.',
      },
      {
        book: 4,
        role: 'Hero, whatever he says',
        text: 'He is a constable now, and rich by mistake. Somebody has to stay on the boat with the bomb. He pushes his friend off it, and for once he does not come back.',
      },
    ],
  },
  {
    character: 'marasi',
    name: 'Marasi',
    wiki: 'Marasi_Colms',
    group: 'circle',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'Law student with a secret father',
        text: 'She is introduced as a cousin of the bride. In truth she is a half-sister nobody mentions. She thinks that her power is useless, until slowing time is exactly what the case needs.',
      },
      {
        book: 2,
        role: 'Constable',
        text: 'She works for the constables and has to prove, every day, that she is there on merit. She reads corruption in the numbers before anyone else sees it.',
      },
      {
        book: 3,
        role: 'The one who works it out',
        text: 'She sets out to find a missing spike, and finds masked people in cages and a relic that is not where everybody is looking.',
      },
      {
        book: 4,
        role: 'Detective',
        text: 'She follows the Set under a city and closes the door to another world. The Ghostbloods offer her every secret there is. She says no, because she would have to keep them.',
      },
    ],
  },
  {
    character: 'steris',
    name: 'Steris',
    wiki: 'Steris_Harms',
    group: 'circle',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The contract',
        text: 'She arrives at her engagement with a list of clauses, one for each thing that may go wrong. Being kidnapped was on the list.',
      },
      {
        book: 2,
        role: 'The bride-to-be',
        text: 'People call her dull. She knows it, and she has written that down too. She stands by a man who is mourning somebody else.',
      },
      {
        book: 3,
        role: 'Lady Ladrian',
        text: 'She throws up on purpose at a ball, keeps the accounts of an escape, and is the best partner he could have found. This time the wedding is held without guests.',
      },
      {
        book: 4,
        role: 'The woman with a plan for it',
        text: 'An evacuation of a whole city, prepared years before anybody needed one. Nobody laughs at her lists any more.',
      },
    ],
  },
  {
    character: 'ranette',
    name: 'Ranette',
    wiki: 'Ranette',
    group: 'circle',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'Gunsmith',
        text: 'She shoots at Wayne when he comes to the door, and it is almost friendly. She makes the gun called Vindication.',
      },
      {
        book: 2,
        role: 'Supplier of strange bullets',
        text: 'She prefers questions about metal to questions about people.',
      },
      {
        book: 4,
        role: 'The one who has moved on',
        text: 'She has a partner, and she makes peace with Wayne in her own way.',
      },
    ],
  },
  {
    character: 'lord-harms',
    name: 'Lord Harms',
    wiki: 'Jackstom_Harms',
    group: 'circle',
    weight: 4,
    entries: [
      {
        book: 1,
        role: "The bride's father",
        text: 'He looks for a husband for one daughter and calls the other one a cousin. When the gunmen take her, he begs.',
      },
    ],
  },
  {
    character: 'tillaume',
    name: 'Tillaume',
    wiki: 'Tillaume',
    group: 'circle',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Butler',
        text: 'Impeccable service, for years. Then the tea is poisoned, and there is a bomb.',
      },
    ],
  },
  {
    character: 'vwafendal',
    name: 'Grandmother V',
    wiki: 'Vwafendal',
    group: 'circle',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'Elder of the Terris Village',
        text: 'She raised a boy who did not fit, and she has not forgiven the man he became for leaving.',
      },
      {
        book: 3,
        role: 'A memory of the Village',
        text: 'In the oldest memory of Wax she is the voice that says that things are done this way.',
      },
    ],
  },
  {
    character: 'max',
    name: 'Max',
    group: 'circle',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'Son of Wax and Steris',
        text: 'Five years old and dangerous. Uncle Wayne is the worst possible influence, so he is the favourite one.',
      },
    ],
  },
  {
    character: 'little-tindwyl',
    name: 'Little Tindwyl',
    group: 'circle',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'Daughter of Wax and Steris',
        text: 'The youngest of the house. She carries a name that is three hundred years old.',
      },
    ],
  },
  {
    character: 'paalm',
    name: 'Paalm',
    wiki: 'Paalm',
    group: 'circle',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Partner of Wax',
        text: 'She worked beside him in the Roughs, and she loved him. A murderer uses her as a shield and Wax shoots. The rest of his life begins there.',
        alias: 'Lessie',
      },
      {
        book: 2,
        role: 'Bleeder',
        text: 'A kandra has pulled out one of her spikes so that no god can hold her. She kills with borrowed powers and wants to set a city free from heaven. Under the last face there is Lessie, because Lessie had always been her.',
      },
    ],
  },
  // The law, and those above it
  {
    character: 'aradel',
    name: 'Claude Aradel',
    wiki: 'Claude_Aradel',
    group: 'city',
    weight: 5,
    entries: [
      {
        book: 2,
        role: 'Constable-general, then governor',
        text: 'An honest man with no noble blood. He arrests a governor in front of a crowd because it is the law, and finds himself in his chair.',
      },
      { book: 3, role: 'Governor', text: 'He sends a lord with a gun on a diplomatic visit, and hopes.' },
    ],
  },
  {
    character: 'reddi',
    name: 'Reddi',
    wiki: 'Reddi',
    group: 'city',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'Constable captain',
        text: 'He wanted the job that went to Marasi, and makes sure that she knows.',
      },
      { book: 4, role: 'Constable-general', text: 'He has learned to trust her. It took him six years.' },
    ],
  },
  {
    character: 'brettin',
    name: 'Brettin',
    wiki: 'Brettin',
    group: 'city',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'Constable-general',
        text: 'He would rather not have a lord from the Roughs on his crime scene, and signs a paper that allows it.',
      },
    ],
  },
  {
    character: 'innate',
    name: 'Replar Innate',
    wiki: 'Replar_Innate',
    group: 'city',
    weight: 5,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'Governor of Elendel',
        text: 'He sells his votes and smiles at the crowd. When they find out who should be protecting him from whom, he has been dead for a while.',
      },
    ],
  },
  {
    character: 'winsting',
    name: 'Winsting Innate',
    wiki: 'Winsting_Innate',
    group: 'city',
    weight: 2,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'Brother of the governor',
        text: "He invites the worst people of the city to buy his brother's favours. Nobody leaves that party alive.",
      },
    ],
  },
  {
    character: 'drim',
    name: 'Drim',
    group: 'city',
    weight: 2,
    diesIn: 2,
    entries: [
      { book: 2, role: "Head of the governor's guard", text: 'He believes that a locked room is safe.' },
    ],
  },
  {
    character: 'allriandre',
    name: 'Allriandre',
    wiki: 'Allriandre',
    group: 'city',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'Student',
        text: 'Wayne killed her father years ago. She takes his money, and lets him know that it buys nothing.',
      },
      {
        book: 4,
        role: "Heir to somebody's guilt",
        text: 'He leaves her more than she could ever spend, and leaves her in peace.',
      },
    ],
  },
  {
    character: 'sophi',
    name: 'Sophi Tarcsel',
    wiki: 'Sophi_Tarcsel',
    group: 'city',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'Inventor',
        text: 'She talks about electric light to an empty hall. Wayne listens, and buys in.',
      },
      {
        book: 4,
        role: 'The one who was right',
        text: 'The whole city runs on what she said. So does the fortune of a man who does not want one.',
      },
    ],
  },
  {
    character: 'varlance',
    name: 'Varlance',
    group: 'city',
    weight: 2,
    entries: [{ book: 4, role: 'Governor', text: 'He governs from inside a uniform with too many medals.' }],
  },
  {
    character: 'adawathwyn',
    name: 'Adawathwyn',
    group: 'city',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'Vice-governor',
        text: 'The one who does the governing. She does not like senators with guns, but she can recognise a disaster.',
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Hoid',
    wiki: 'Hoid',
    group: 'city',
    weight: 4,
    entries: [
      {
        book: 2,
        role: 'Coachman',
        text: 'Wax has a new driver. He is polite, he has a strange name, and Wayne rides on the roof with him.',
      },
      {
        book: 3,
        role: 'A beggar who sees too well',
        text: 'A blind man outside a party throws a coin back as change, straight to the hand of Wax. Nobody in this world has ever made a coin like it.',
      },
      {
        book: 4,
        role: 'Coachman again',
        text: 'He drives a motorcar now, in white gloves, and turns up on a ship where he has no business to be.',
      },
    ],
  },
  {
    character: 'idashwy',
    name: 'Idashwy',
    wiki: 'Idashwy',
    group: 'city',
    weight: 2,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The only Steelrunner in the city',
        text: 'Every clue points to her. She is found dead, and her gift has been taken with a spike.',
      },
    ],
  },
  // The Roughs
  {
    character: 'bloody-tan',
    name: 'Bloody Tan',
    wiki: 'Bloody_Tan',
    group: 'roughs',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Murderer',
        text: "He arranges the dead like pictures. In a church, with somebody else's body in front of him, he says that something moved him there.",
      },
    ],
  },
  {
    character: 'miles',
    name: 'Miles',
    wiki: 'Miles_Dagouter',
    group: 'roughs',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Hundredlives',
        text: 'He was a lawman whom no wound could stop. He grew tired of guarding the poor for the good of the rich, and now he robs their trains. They have to shoot him many times, on a morning, in public.',
      },
    ],
  },
  {
    character: 'tarson',
    name: 'Tarson',
    wiki: 'Tarson',
    group: 'roughs',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Vanisher',
        text: 'The strong arm of the band. He takes Marasi hostage twice, and once was enough.',
      },
    ],
  },
  // The Set
  {
    character: 'edwarn',
    name: 'Edwarn Ladrian',
    wiki: 'Edwarn_Ladrian',
    group: 'set',
    weight: 8,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'The late uncle',
        text: 'Wax inherited his house and his debts. The body in the carriage was somebody else, and the man who pays the Vanishers signs as Mister Suit.',
      },
      {
        book: 2,
        role: 'Suit',
        text: 'He offers a truce to his nephew with one hand, and pays a murderer with the other.',
      },
      {
        book: 3,
        role: 'Prisoner',
        text: 'He wants the power of the Lord Ruler in a box. Wax drags him home in handcuffs, and his own side sends somebody with red eyes and a bomb.',
      },
    ],
  },
  {
    character: 'telsin',
    name: 'Telsin',
    wiki: 'Telsin_Ladrian',
    group: 'set',
    weight: 9,
    diesIn: 4,
    entries: [
      {
        book: 3,
        role: 'The sister who came back',
        text: 'Wax crosses half a country to free her. She waits until the last door is open, and shoots him.',
      },
      {
        book: 4,
        role: 'Sequence, voice of a god',
        text: 'She leads the Set and carries a god inside her. She wants to burn one city to save the rest of the world from worse, so she says. When the god withdraws, there is nothing left to hold her up.',
      },
    ],
  },
  {
    character: 'kelesina',
    name: 'Kelesina Shores',
    wiki: 'Kelesina_Shores',
    group: 'set',
    weight: 3,
    diesIn: 3,
    entries: [
      {
        book: 3,
        role: 'Hostess in New Seran',
        text: 'Her party has the best people and the worst secrets. Her allies kill her in her own house, so that Wax can be blamed.',
      },
    ],
  },
  {
    character: 'irich',
    name: 'Irich',
    wiki: 'Irich',
    group: 'set',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The engineer',
        text: 'He takes apart a ship that fell from the sky. His own body is failing him, and that is why he is in a hurry.',
      },
    ],
  },
  {
    character: 'entrone',
    name: 'Gave Entrone',
    wiki: 'Gave_Entrone',
    group: 'set',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'Mayor of Bilming',
        text: 'He speaks of freedom for the outer cities, and rents out the basement.',
      },
    ],
  },
  {
    character: 'cycle',
    name: 'The Cycle',
    group: 'set',
    weight: 4,
    entries: [
      {
        book: 4,
        role: 'Officer of the Set',
        text: 'He guards the caverns under Bilming with too many spikes in his body. Marasi goes through him to reach the door.',
      },
    ],
  },
  {
    character: 'dumad',
    name: 'Dumad',
    group: 'set',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'A copy of Wayne',
        text: 'The Set has built its own pair of heroes. He is the one who heals.',
      },
    ],
  },
  {
    character: 'getruda',
    name: 'Getruda',
    group: 'set',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'A copy of Wax',
        text: 'The Set has built its own pair of heroes. She is the one who flies.',
      },
    ],
  },
  // Those who serve Harmony
  {
    character: 'melaan',
    name: 'MeLaan',
    wiki: 'MeLaan',
    group: 'kandra',
    weight: 7,
    entries: [
      {
        book: 2,
        role: 'Kandra',
        text: 'She has bones of crystal, bones of wood and a wardrobe of faces. Harmony sends her to help, and she does it with better jokes than he would.',
      },
      {
        book: 3,
        role: 'Actress',
        text: 'She plays every part that the journey needs. She and Wayne find out that they are the same kind of person.',
      },
      {
        book: 4,
        role: 'The one who leaves',
        text: 'Harmony needs her on other worlds. She tells Wayne herself, and it does not hurt him less.',
      },
    ],
  },
  {
    character: 'tensoon',
    name: 'TenSoon',
    wiki: 'TenSoon',
    group: 'kandra',
    weight: 5,
    entries: [
      {
        book: 2,
        role: 'The guardian',
        text: 'He still prefers the body of a wolfhound. He knows who Bleeder is, and says so too late.',
      },
    ],
  },
  {
    character: 'vendell',
    name: 'VenDell',
    wiki: 'VenDell',
    group: 'kandra',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'Kandra scholar',
        text: 'He asks a lord to risk his life for a relic, as one would ask for a book on loan.',
      },
      {
        book: 4,
        role: 'Keeper of odd things',
        text: 'He gives Wax a present for his laboratory, and a great deal of advice.',
      },
    ],
  },
  {
    character: 'reluur',
    name: 'ReLuur',
    wiki: 'ReLuur',
    group: 'kandra',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'Kandra who cannot say where he has been',
        text: 'He came back from the mountains with half of his mind and a camera full of pictures.',
      },
    ],
  },
  {
    character: 'marsh',
    name: 'Ironeyes',
    wiki: 'Marsh',
    group: 'kandra',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Death',
        text: 'Children are told that he comes for them with spikes in his eyes. He gives Marasi a book, politely, and is gone.',
      },
      {
        book: 4,
        role: 'An old servant',
        text: 'The metal that keeps him alive is almost finished. Someone has to find more, or Death will die.',
      },
    ],
  },
  {
    character: 'father-bin',
    name: 'Father Bin',
    group: 'kandra',
    weight: 2,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'Priest of the Survivor',
        text: 'He is murdered in his own church so that two religions will hate each other.',
      },
    ],
  },
  // Beyond the sea of mountains
  {
    character: 'allik',
    name: 'Allik',
    wiki: 'Allik_Neverfar',
    group: 'south',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'Navigator with a mask',
        text: 'He crashed in a land of barbarians who go about with their faces bare. Marasi opens his cage, and he pays her back with hot chocolate and a flying ship.',
      },
      {
        book: 4,
        role: 'The one who bakes',
        text: 'He lives in Elendel, and he loves Marasi with cakes and without a mask.',
      },
    ],
  },
  {
    character: 'jordis',
    name: 'Jordis',
    wiki: 'Jordis',
    group: 'south',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'Captain',
        text: 'She lost a ship and most of a crew to the Set. She takes the survivors home, and gives nothing away for free.',
      },
    ],
  },
  {
    character: 'daal',
    name: 'Admiral Daal',
    group: 'south',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'Envoy of the Malwish',
        text: 'He offers friendship and counts the airships while he does it.',
      },
    ],
  },
  // The Ghostbloods
  {
    character: 'kelsier',
    name: 'Kelsier',
    wiki: 'Kelsier',
    group: 'ghosts',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'A god with a scar',
        text: 'Three hundred years ago he was a man. Now half of the city wears his spear around the neck.',
        alias: 'The Survivor',
      },
      {
        book: 3,
        role: 'A face in a coin',
        text: 'The people of the south tell of a Sovereign who saved them from the cold. A memory stored in a coin shows his scarred arms, and a spike through one eye.',
        alias: 'The Survivor',
      },
      {
        book: 4,
        role: 'Leader of the Ghostbloods',
        text: 'He is no legend, and he is not quite alive. He protects his planet with secrets and spies, and argues with a god who used to be his friend.',
      },
    ],
  },
  {
    character: 'shai',
    name: 'Moonlight',
    wiki: 'Shai',
    group: 'ghosts',
    weight: 6,
    entries: [
      {
        book: 4,
        role: 'Agent of the Ghostbloods',
        text: 'She changes locks, walls and herself with a stamp. Her real name is Shai, and she was born under another sun.',
      },
    ],
  },
  {
    character: 'twinsoul',
    name: 'TwinSoul',
    wiki: 'Prasanva',
    group: 'ghosts',
    weight: 5,
    entries: [
      {
        book: 4,
        role: 'Agent of the Ghostbloods',
        text: 'An old-fashioned gentleman who can grow crystal out of the air. He speaks for two, because he is two: a man, and the aether that lives in him.',
      },
    ],
  },
  {
    character: 'kaise',
    name: 'Codenames',
    wiki: 'Kaise',
    group: 'ghosts',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'Agent of the Ghostbloods',
        text: 'She was told to choose a codename and answered “Codenames are stupid”. It is written in the register.',
      },
    ],
  },
  {
    character: 'dlavil',
    name: 'Dlavil',
    wiki: 'Dlavil',
    group: 'ghosts',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'Agent of the Ghostbloods',
        text: 'A small man with a mask that has grown into his face. He has a sister, very far away, who does the same work.',
      },
    ],
  },
  {
    character: 'khriss',
    name: 'Khriss',
    wiki: 'Khriss',
    group: 'ghosts',
    weight: 4,
    entries: [
      {
        book: 3,
        role: 'A stranger at a ball',
        text: 'She dances with Wax and asks him about his powers, as a doctor would ask about a cough.',
      },
    ],
  },
  // Gods
  {
    character: 'sazed',
    name: 'Harmony',
    wiki: 'Harmony',
    group: 'gods',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'God of the Path',
        text: 'Wax wears an earring to pray to him, and is almost sure that he does not hear answers.',
      },
      {
        book: 2,
        role: 'A god with bound hands',
        text: 'He answers. He can ask, he can send help, and he cannot stop his own servant from killing. Wax does not forgive the way he says it.',
      },
      {
        book: 3,
        role: 'A friend, in spite of everything',
        text: 'He walks with Wax at the edge of death and shows him a planet with red around it.',
      },
      {
        book: 4,
        role: 'Two powers in one man',
        text: 'Ruin and Preservation pull at him in opposite ways, and he acts too late. He needs a sword, and Wax was that.',
      },
    ],
  },
  {
    character: 'autonomy',
    name: 'Autonomy',
    wiki: 'Autonomy',
    group: 'gods',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'An old name',
        text: 'A man with a hundred lives dies with that name on his lips. Nobody knows it any more.',
        alias: 'Trell',
      },
      {
        book: 2,
        role: 'A metal without a name',
        text: 'A spike of Bleeder is made of something that Harmony himself has never seen. The name comes up again.',
        alias: 'Trell',
      },
      {
        book: 3,
        role: 'The red mist',
        text: 'Something is on its way to this planet, and has been held off for a while.',
        alias: 'Trell',
      },
      {
        book: 4,
        role: 'A god from another world',
        text: 'Trell was only a mask. She rules elsewhere, she likes people who stand alone, and she has decided that this planet should not exist.',
      },
    ],
  },
];
