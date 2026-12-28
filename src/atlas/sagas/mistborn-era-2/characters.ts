import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // Wax and the people around him
  {
    character: 'wax',
    name: 'Wax',
    intro:
      'A nobleman who spent twenty years as a lawman in the Roughs, and has come back to Elendel to save his house. He keeps his guns in a drawer.',
    wiki: 'Waxillium_Ladrian',
    group: 'circle',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'Lawman, lord of House Ladrian',
        text: 'Twenty years of dust and gunpowder in the Roughs ended with one shot that he did not aim at her. Now he wears a cravat, signs contracts and pretends that he does not miss it. Then the trains begin to disappear.',
        powers: 'Twinborn: he burns steel to push metals away, and stores his weight in iron.',
        also: ['Waxillium Ladrian', 'Dawnshot'],
      },
      {
        book: 2,
        role: "Harmony's lawman",
        text: 'He has a badge again, and a god who speaks in his ear. That god sends him after a killer and does not tell him who she is until his bullet is already in her.',
        also: ['Asinthew'],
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
        also: ["Harmony's Sword"],
      },
    ],
  },
  {
    character: 'wayne',
    name: 'Wayne',
    intro:
      "Wax's deputy from the Roughs: a master of accents and disguises who takes things, leaves something in exchange, and never touches a gun.",
    wiki: 'Wayne',
    group: 'circle',
    weight: 10,
    diesIn: 4,
    entries: [
      {
        book: 1,
        role: 'Deputy, thief of hats',
        text: 'He does not steal, he trades. He can become anyone if he finds the right hat and the right accent, and he can stretch a second into a minute. Under the jokes there is a man that he killed when he was young.',
        powers:
          'Twinborn: he burns bendalloy to speed up time in a bubble around him, and stores health in gold.',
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
        powers: 'Twinborn. In his last minutes he becomes a full Mistborn, and burns everything he has.',
        also: ['Wayne Terrisborn'],
      },
    ],
  },
  {
    character: 'marasi',
    name: 'Marasi',
    intro:
      "A law student who knows every one of Wax's old cases, and is introduced as a cousin of the bride.",
    wiki: 'Marasi_Colms',
    group: 'circle',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'Law student with a secret father',
        text: 'She is introduced as a cousin of the bride. In truth she is a half-sister nobody mentions. She thinks that her power is useless, until slowing time is exactly what the case needs.',
        powers: 'Pulser: she burns cadmium to slow down time in a bubble around her.',
        also: ['Marasi Colms'],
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
    intro:
      'The rich and very precise young woman whom Wax should marry to save his house. She brings a contract.',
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
        also: ['Steris Harms'],
      },
      {
        book: 3,
        role: 'Lady Ladrian',
        text: 'She throws up on purpose at a ball, keeps the accounts of an escape, and is the best partner he could have found. This time the wedding is held without guests.',
        also: ['Lady Ladrian'],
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
    intro:
      'A gunsmith and an old friend from the Roughs. She builds the best guns in the city, and points them at Wayne.',
    wiki: 'Ranette',
    group: 'circle',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'Gunsmith',
        text: 'She shoots at Wayne when he comes to the door, and it is almost friendly. She makes the gun called Vindication.',
        powers: 'Lurcher: she burns iron to pull metals towards her.',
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
    intro: 'A wealthy man without much of a title, father of Steris, who would like a lord in the family.',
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
    intro: 'The old butler of House Ladrian, who knew the family long before Wax came back.',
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
    intro: "Wax's grandmother, and an elder of the Terris Village where he spent part of his youth.",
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
    intro: "The five-year-old son of Wax and Steris, full of energy and of Wayne's ideas.",
    group: 'circle',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'Son of Wax and Steris',
        text: 'Five years old and dangerous. Uncle Wayne is the worst possible influence, so he is the favourite one.',
        also: ['Maxillium'],
      },
    ],
  },
  {
    character: 'little-tindwyl',
    name: 'Little Tindwyl',
    intro: 'The baby daughter of Wax and Steris.',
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
    intro: "A woman of the Roughs who hunts criminals at Wax's side, and shares his life.",
    wiki: 'Paalm',
    group: 'circle',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        alias: 'Lessie',
        role: 'Partner of Wax',
        text: 'She worked beside him in the Roughs, and she loved him. A murderer uses her as a shield and Wax shoots. The rest of his life begins there.',
      },
      {
        book: 2,
        role: 'Bleeder',
        text: 'A kandra has pulled out one of her spikes so that no god can hold her. She kills with borrowed powers and wants to set a city free from heaven. Under the last face there is Lessie, because Lessie had always been her.',
        powers:
          'Kandra: she takes the shape of the dead. With one spike less, she can steal other powers, one at a time.',
        also: ['Lessie'],
      },
    ],
  },
  // The law, and those above it
  {
    character: 'aradel',
    name: 'Claude Aradel',
    intro: 'The head of the constables of Elendel: he came up from the streets, and he is honest.',
    wiki: 'Claude_Aradel',
    group: 'city',
    weight: 5,
    entries: [
      {
        book: 2,
        role: 'Constable-general, later governor',
        text: 'An honest man with no noble blood. He arrests a governor in front of a crowd because it is the law, and finds himself in his chair.',
      },
      { book: 3, role: 'Governor', text: 'He sends a lord with a gun on a diplomatic visit, and hopes.' },
    ],
  },
  {
    character: 'reddi',
    name: 'Reddi',
    intro: 'A captain of the constables with a moustache, a sense of order, and a grudge against Marasi.',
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
    intro: 'The head of the constables of Elendel, who does not like advice from gentlemen.',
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
    intro: 'The governor of Elendel, well liked, well dressed, and at the centre of a scandal.',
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
    intro: "The governor's brother. He gives parties for people who have something to buy.",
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
    intro: "The head of the governor's guards: large, loyal and suspicious.",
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
    intro: 'A university student who receives money every month from a man she hates.',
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
    intro: 'A young inventor who gives talks about electricity, to an audience of almost nobody.',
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
    intro: 'The governor of Elendel six years later: a soldier with a taste for medals.',
    group: 'city',
    weight: 2,
    entries: [{ book: 4, role: 'Governor', text: 'He governs from inside a uniform with too many medals.' }],
  },
  {
    character: 'adawathwyn',
    name: 'Adawathwyn',
    intro: 'The vice-governor of Elendel, who does most of the work and most of the talking.',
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
    intro: "Wax's new coachman. He came with the best references, and nobody has checked them.",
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
    intro: 'A Terriswoman in Elendel with a very rare gift: she can move faster than anybody can see.',
    wiki: 'Idashwy',
    group: 'city',
    weight: 2,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The only Steelrunner in the city',
        text: 'Every clue points to her. She is found dead, and her gift has been taken with a spike.',
        powers: 'Steelrunner: she stores speed in steel, and takes it back later.',
      },
    ],
  },
  // The Roughs
  {
    character: 'bloody-tan',
    name: 'Bloody Tan',
    intro: 'A murderer whom Wax hunts in the Roughs. He leaves the bodies of his victims posed like statues.',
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
    intro: 'A lawman of the Roughs known as Miles Hundredlives, because no wound can stop him.',
    wiki: 'Miles_Dagouter',
    group: 'roughs',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Hundredlives',
        text: 'He was a lawman whom no wound could stop. He grew tired of guarding the poor for the good of the rich, and now he robs their trains. They have to shoot him many times, on a morning, in public.',
        powers: 'Twinborn: he stores health in gold and burns it, so his wounds close at once.',
        also: ['Miles Dagouter', 'Hundredlives'],
      },
    ],
  },
  {
    character: 'tarson',
    name: 'Tarson',
    intro: 'One of the Vanishers, the gang that robs trains: grey skin, and the strength to go with it.',
    wiki: 'Tarson',
    group: 'roughs',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Vanisher',
        text: 'The strong arm of the band. He takes Marasi hostage twice, and once was enough.',
        powers: 'He burns pewter, and there is koloss blood in his family.',
      },
    ],
  },
  // The Set
  {
    character: 'edwarn',
    name: 'Edwarn Ladrian',
    intro:
      "Wax's uncle, the lord of House Ladrian before him. He died in an accident and left nothing but debts.",
    wiki: 'Edwarn_Ladrian',
    group: 'set',
    weight: 8,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'The late uncle',
        text: 'Wax inherited his house and his debts. The body in the carriage was somebody else, and the man who pays the Vanishers signs as Mister Suit.',
        also: ['Mister Suit'],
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
        powers: 'Spikes have given him the gifts of other people.',
      },
    ],
  },
  {
    character: 'telsin',
    name: 'Telsin',
    intro: "Wax's elder sister. Everybody thought that she had died in the same accident as their uncle.",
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
        powers: 'The avatar of a god, with powers taken from others by spikes.',
        also: ['Sequence'],
      },
    ],
  },
  {
    character: 'kelesina',
    name: 'Kelesina Shores',
    intro: 'A noblewoman of New Seran, whose receptions everybody wants to be invited to.',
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
    intro:
      'A scholar of the Set who studies machines from a place nobody has heard of. He is ill, and walks with difficulty.',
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
    intro: 'The lord mayor of Bilming, the city that builds weapons and airships and does not love Elendel.',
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
    intro: 'A high officer of the Set, in charge of what happens under Bilming.',
    group: 'set',
    weight: 4,
    entries: [
      {
        book: 4,
        role: 'Officer of the Set',
        text: 'He guards the caverns under Bilming with too many spikes in his body. Marasi goes through him to reach the door.',
        powers: 'Spikes have given him several gifts at once.',
      },
    ],
  },
  {
    character: 'dumad',
    name: 'Dumad',
    intro: "An agent of the Set who has powers very much like Wayne's.",
    group: 'set',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'A copy of Wayne',
        text: 'The Set has built its own pair of heroes. He is the one who heals.',
        powers: 'He bends time in a bubble, and heals.',
      },
    ],
  },
  {
    character: 'getruda',
    name: 'Getruda',
    intro: "An agent of the Set who has powers very much like Wax's.",
    group: 'set',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'A copy of Wax',
        text: 'The Set has built its own pair of heroes. She is the one who flies.',
        powers: 'She pushes metals away, and changes her weight.',
      },
    ],
  },
  // Those who serve Harmony
  {
    character: 'melaan',
    name: 'MeLaan',
    intro:
      'A kandra in the service of Harmony, with a joke for everything and a different body for each occasion.',
    wiki: 'MeLaan',
    group: 'kandra',
    weight: 7,
    entries: [
      {
        book: 2,
        role: 'Kandra',
        text: 'She has bones of crystal, bones of wood and a wardrobe of faces. Harmony sends her to help, and she does it with better jokes than he would.',
        powers: 'Kandra: she takes the shape of the dead, or of bones that she has made herself.',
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
    intro:
      'A very old kandra, whom the others treat with great respect. He likes to go about as a wolfhound.',
    wiki: 'TenSoon',
    group: 'kandra',
    weight: 5,
    entries: [
      {
        book: 2,
        role: 'The guardian',
        text: 'He still prefers the body of a wolfhound. He knows who Bleeder is, and says so too late.',
        powers: 'Kandra: he takes the shape of the dead, people or animals.',
      },
    ],
  },
  {
    character: 'vendell',
    name: 'VenDell',
    intro: 'A kandra scholar who dresses like a gentleman, and arrives with an offer for Wax.',
    wiki: 'VenDell',
    group: 'kandra',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'Kandra scholar',
        text: 'He asks a lord to risk his life for a relic, as one would ask for a book on loan.',
        powers: 'Kandra: he takes the shape of the dead.',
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
    intro: 'A kandra who came back wounded from an expedition, and can no longer explain what happened.',
    wiki: 'ReLuur',
    group: 'kandra',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'Kandra who cannot say where he has been',
        text: 'He came back from the mountains with half of his mind and a camera full of pictures.',
        powers: 'Kandra: he takes the shape of the dead. Without one of his spikes, his mind is failing.',
      },
    ],
  },
  {
    character: 'marsh',
    name: 'Ironeyes',
    intro:
      'Death himself, in the stories of the city: a tall man in a black robe, with spikes where his eyes should be.',
    wiki: 'Marsh',
    group: 'kandra',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Death',
        text: 'Children are told that he comes for them with spikes in his eyes. He gives Marasi a book, politely, and is gone.',
        powers: 'An Inquisitor: metal spikes give him the powers of many people.',
        also: ['Death'],
      },
      {
        book: 4,
        role: 'An old servant',
        text: 'The metal that keeps him alive is almost finished. Someone has to find more, or Death will die.',
        also: ['Marsh'],
      },
    ],
  },
  {
    character: 'father-bin',
    name: 'Father Bin',
    intro: 'A priest of the Church of the Survivor, well known in Elendel.',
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
    intro: 'A masked airman from the far south, a long way from home and locked in a cage.',
    late: true,
    wiki: 'Allik_Neverfar',
    group: 'south',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'Navigator with a mask',
        text: 'He crashed in a land of barbarians who go about with their faces bare. Marasi opens his cage, and he pays her back with hot chocolate and a flying ship.',
        powers:
          'He has none of his own. His people keep warmth, weight and languages in medallions of metal.',
        also: ['Allik Neverfar'],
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
    intro: 'The captain of an airship from the far south that came down in the wrong land.',
    late: true,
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
    intro: 'An admiral of the Malwish, sent to Elendel to talk about peace, and about other things.',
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
    intro:
      'The Survivor: a man of three hundred years ago who died for his people, and is now prayed to as a god.',
    wiki: 'Kelsier',
    group: 'ghosts',
    weight: 7,
    entries: [
      {
        book: 1,
        alias: 'The Survivor',
        role: 'A god with a scar',
        text: 'Three hundred years ago he was a man. Now half of the city wears his spear around the neck.',
      },
      {
        book: 3,
        alias: 'The Survivor',
        role: 'A face in a coin',
        text: 'The people of the south tell of a Sovereign who saved them from the cold. A memory stored in a coin shows his scarred arms, and a spike through one eye.',
      },
      {
        book: 4,
        role: 'Leader of the Ghostbloods',
        text: 'He is no legend, and he is not quite alive. He protects his planet with secrets and spies, and argues with a god who used to be his friend.',
        powers: 'A mind that outlived its body, fixed to a new one with a spike. His Allomancy is gone.',
        also: ['Thaidakar', 'The Lord of Scars'],
      },
    ],
  },
  {
    character: 'shai',
    name: 'Moonlight',
    intro:
      'A woman called Moonlight who works for a secret society. She has a set of carved stamps and a great deal of patience.',
    wiki: 'Shai',
    group: 'ghosts',
    weight: 6,
    entries: [
      {
        book: 4,
        role: 'Agent of the Ghostbloods',
        text: 'She changes locks, walls and herself with a stamp. Her real name is Shai, and she was born under another sun.',
        powers: 'Forger: with a carved seal she rewrites the past of a thing, and it becomes something else.',
        also: ['Shai'],
      },
    ],
  },
  {
    character: 'twinsoul',
    name: 'TwinSoul',
    intro:
      'An elderly gentleman with perfect manners, from very far away, who works for the same secret society as Moonlight.',
    wiki: 'Prasanva',
    group: 'ghosts',
    weight: 5,
    entries: [
      {
        book: 4,
        role: 'Agent of the Ghostbloods',
        text: 'An old-fashioned gentleman who can grow crystal out of the air. He speaks for two, because he is two: a man, and the aether that lives in him.',
        powers: 'Bound to an aether, he makes tools and walls of pink crystal grow out of his hands.',
        also: ['Prasanva'],
      },
    ],
  },
  {
    character: 'kaise',
    name: 'Codenames',
    intro: 'A sharp young agent of a secret society, who has a strong opinion on codenames.',
    wiki: 'Kaise',
    group: 'ghosts',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'Agent of the Ghostbloods',
        text: 'She was told to choose a codename and answered “Codenames are stupid”. It is written in the register.',
        powers: 'She speaks with people far away through seons, small balls of living light.',
        also: ['Kaise'],
      },
    ],
  },
  {
    character: 'dlavil',
    name: 'Dlavil',
    intro: 'A small, silent man in a mask that never comes off. He works for a secret society.',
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
    intro: 'A well-dressed foreigner at a reception in New Seran, who prefers questions to small talk.',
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
    intro:
      'Harmony: the god who remade the world three hundred years ago, and speaks to those who wear his earring.',
    wiki: 'Harmony',
    group: 'gods',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'God of the Path',
        text: 'Wax wears an earring to pray to him, and is almost sure that he does not hear answers.',
        powers: 'He holds two powers at once, Ruin and Preservation.',
        also: ['Sazed'],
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
    intro: 'Trell, a name from an old religion that nobody follows any more.',
    late: true,
    wiki: 'Autonomy',
    group: 'gods',
    weight: 7,
    entries: [
      {
        book: 1,
        alias: 'Trell',
        role: 'An old name',
        text: 'A man with a hundred lives dies with that name on his lips. Nobody knows it any more.',
      },
      {
        book: 2,
        alias: 'Trell',
        role: 'A metal without a name',
        text: 'A spike of Bleeder is made of something that Harmony himself has never seen. The name comes up again.',
      },
      {
        book: 3,
        alias: 'Trell',
        role: 'The red mist',
        text: 'Something is on its way to this planet, and has been held off for a while.',
      },
      {
        book: 4,
        role: 'A god from another world',
        text: 'Trell was only a mask. She rules elsewhere, she likes people who stand alone, and she has decided that this planet should not exist.',
        powers: 'A Shard: one of the sixteen powers behind all the worlds.',
        also: ['Trell', 'Bavadin'],
      },
    ],
  },
];
