import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The house of Idris
  {
    character: 'siri',
    name: 'Siri',
    intro:
      "The youngest princess of Idris: always late, always barefoot, and of no importance to anybody's plans.",
    wiki: 'Siri',
    group: 'idris',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The wrong princess',
        text: 'She was the youngest, the one nobody had plans for. They send her to marry a god who kills with a word. On her wedding night she finds a frightened man who has never been allowed to learn to read.',
        powers: 'Royal Locks: her hair changes colour and length with what she feels.',
      },
    ],
  },
  {
    character: 'vivenna',
    name: 'Vivenna',
    intro: 'The eldest princess of Idris, brought up from birth to marry the God King of Hallandren.',
    wiki: 'Vivenna',
    group: 'idris',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The right princess',
        text: 'She was prepared for this wedding from birth. She runs after her sister to save her, trusts the wrong people, and loses everything she was proud of. What is left is better.',
        powers:
          'Royal Locks, and a great number of Breaths. She learns to give them to cloth and rope: Awakening.',
      },
    ],
  },
  {
    character: 'dedelin',
    name: 'Dedelin',
    intro: 'The king of Idris, a small country in the mountains that owes a daughter to its enemy.',
    wiki: 'Dedelin',
    group: 'idris',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'King of Idris',
        text: 'He signed a treaty with a daughter in it. When the day comes he sends the one he can bear to lose, and knows what that makes him.',
      },
    ],
  },
  {
    character: 'fafen',
    name: 'Fafen',
    intro: 'The third daughter of Idris, a monk since she was a child.',
    wiki: 'Fafen',
    group: 'idris',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The middle sister',
        text: 'She has given herself to the monastery, and picks flowers for people who need them.',
      },
    ],
  },
  {
    character: 'ridger',
    name: 'Ridger',
    intro: 'The only son of the king of Idris.',
    wiki: 'Ridger',
    group: 'idris',
    weight: 2,
    entries: [
      { book: 1, role: 'The brother', text: 'The heir, in a kingdom that may not last until his turn.' },
    ],
  },
  {
    character: 'mab',
    name: 'Mab',
    intro: 'The palace cook in Idris, with a past in the lowlands.',
    wiki: 'Mab',
    group: 'idris',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'Cook',
        text: 'She has seen the city of colours, and tells the princess what mothers do not say.',
      },
    ],
  },
  {
    character: 'parlin',
    name: 'Parlin',
    intro: 'A trader from the woods of Idris, and a friend of Vivenna since childhood. He speaks little.',
    wiki: 'Parlin',
    group: 'idris',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Friend, woodsman',
        text: 'Everybody thought that he would marry Vivenna. He wears a silly hat in the big city, and he is the first one to pay for her mistakes.',
      },
    ],
  },
  {
    character: 'lemex',
    name: 'Lemex',
    intro: 'An old agent of Idris in the capital of the enemy. He is very ill when Vivenna finds him.',
    wiki: 'Lemex',
    group: 'idris',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: "The king's spy",
        text: 'He served his king well, and stole from him a little. On his deathbed he gives a princess the gift that she was taught to hate.',
        powers: 'He collected hundreds of Breaths, which is what his king forbids.',
      },
    ],
  },
  // The Court of Gods
  {
    character: 'susebron',
    name: 'Susebron',
    intro:
      'The God King of Hallandren, dressed in white. Nobody may speak to him, or look at him for too long.',
    wiki: 'Susebron',
    group: 'gods',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The God King',
        text: "He holds more power than anybody alive, and his priests have cut out his tongue. He learns his letters from a children's book, with his wife. When he can speak at last, he does it with all the colours in the city.",
        powers: 'He holds more Breath than anybody else alive. White light breaks into colours around him.',
      },
    ],
  },
  {
    character: 'lightsong',
    name: 'Lightsong',
    intro:
      'A god of Hallandren who died a hero and came back without a memory. He is lazy, funny, and sure that he does not deserve prayers.',
    wiki: 'Lightsong',
    group: 'gods',
    weight: 9,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'God of bravery, against his will',
        text: 'He does not believe in himself, and says so to anybody who prays to him. He investigates a murder out of boredom. He came back from death for a reason, and he finds it in a dungeon.',
        powers: 'Returned: he can heal one person, once, and it costs him his life.',
        also: ['Lightsong the Bold', 'Stennimar'],
      },
    ],
  },
  {
    character: 'llarimar',
    name: 'Llarimar',
    intro: "Lightsong's high priest, who answers every joke with patience and writes everything down.",
    wiki: 'Llarimar',
    group: 'gods',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'High priest',
        text: 'He writes down the dreams of a god who mocks him. He loses his patience only once, and tells him who he used to be: his brother.',
        also: ['Scoot'],
      },
    ],
  },
  {
    character: 'blushweaver',
    name: 'Blushweaver',
    intro:
      'The goddess of honesty, beautiful and dangerous. She worries about a war, and hides it behind silk.',
    wiki: 'Blushweaver',
    group: 'gods',
    weight: 7,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Goddess of honesty',
        text: 'She flirts as other people breathe, and she is getting ready for a war. She is one of the few who take the danger seriously, and it does not save her.',
        powers: 'Returned: a god by right, with one life to give away.',
      },
    ],
  },
  {
    character: 'allmother',
    name: 'Allmother',
    intro: 'The goddess of matrons and families, who really listens to those who ask for help.',
    wiki: 'Allmother',
    group: 'gods',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Goddess of matrons',
        text: 'She receives everyone who asks. She has no time for Lightsong, until he tells her the truth.',
        powers: 'Returned: a god by right, with one life to give away.',
      },
    ],
  },
  {
    character: 'hopefinder',
    name: 'Hopefinder',
    intro:
      'A god who died at the age of two and came back. He looks twelve, and is a serious player of games.',
    wiki: 'Hopefinder',
    group: 'gods',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'A god who is a child',
        text: 'He came back at two years old, and commands ten thousand soldiers.',
        powers: 'Returned: a god by right, with one life to give away.',
      },
    ],
  },
  {
    character: 'mercystar',
    name: 'Mercystar',
    intro: 'A goddess who enjoys attention, and makes a scene when there is none.',
    wiki: 'Mercystar',
    group: 'gods',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Goddess with a taste for drama',
        text: 'There has been a murder in her palace, and she is offended.',
        powers: 'Returned: a god by right, with one life to give away.',
      },
    ],
  },
  {
    character: 'treledees',
    name: 'Treledees',
    intro: 'The high priest of the God King, tall, dry, and very clear about what a queen is for.',
    wiki: 'Treledees',
    group: 'gods',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'High priest of the God King',
        text: 'He is cold, and gives horrible instructions. He was protecting his god in his own way, and says so too late.',
      },
    ],
  },
  {
    character: 'bluefingers',
    name: 'Bluefingers',
    intro: "The head scribe of the God King's palace. He is always counting something, and always nervous.",
    wiki: 'Bluefingers',
    group: 'gods',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Secretary',
        text: 'Ink on his hands, a list under his arm, always in a hurry. His people owned this land once, and he is starting a war to get it back.',
      },
    ],
  },
  {
    character: 'nanrovah',
    name: 'Nanrovah',
    intro: 'A priest who speaks in the Court of Gods, against a war at first.',
    wiki: 'Nanrovah',
    group: 'gods',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Priest with a loud voice',
        text: 'He speaks for the war, because somebody has taken his daughter.',
      },
    ],
  },
  // People with swords
  {
    character: 'vasher',
    name: 'Vasher',
    intro:
      'An unshaven man in torn clothes who gets himself thrown into prison on purpose. He carries a sword that nobody should draw.',
    wiki: 'Vasher',
    group: 'streets',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'A shabby man with a talking sword',
        text: 'He makes ropes and cloaks obey him, and people avoid him. He ended a war three hundred years ago, and has been called hero and monster for it. He hides that he is one of the gods, because he does not think he deserves a palace.',
        powers:
          'Awakener: he gives his Breaths to cloth and rope, and they obey. He is also one of the Returned.',
        also: ['Talaxin', 'Peacegiver', 'Warbreaker'],
      },
    ],
  },
  {
    character: 'nightblood',
    name: 'Nightblood',
    intro: 'A black sword in a silver sheath, which talks in the head of whoever holds it.',
    wiki: 'Nightblood',
    group: 'streets',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'A sword that wants to help',
        text: 'It was made of steel and told to destroy evil. It does not know what evil is. It is always cheerful, and nobody should ever draw it.',
        powers: 'It eats Breath, and everything it cuts turns to smoke.',
      },
    ],
  },
  {
    character: 'denth',
    name: 'Denth',
    intro: 'A mercenary with a sense of humour, hired to help Vivenna in a city she does not know.',
    wiki: 'Denth',
    group: 'streets',
    weight: 7,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'A mercenary with good jokes',
        text: 'He makes fun of his own trade, and everybody relaxes. He had been hired from the start, and not by her. He and Vasher have a very old account to settle.',
        powers: 'One of the Five Scholars and one of the Returned, though he hides both.',
      },
    ],
  },
  {
    character: 'tonk-fah',
    name: 'Tonk Fah',
    intro: "Denth's partner: large, slow, always asleep or eating.",
    wiki: 'Tonk_Fah',
    group: 'streets',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'His friend',
        text: 'Big, sleepy, fond of animals. The animals never last, and it takes a while to understand why.',
      },
    ],
  },
  {
    character: 'jewels',
    name: 'Jewels',
    intro: "The third of Denth's mercenaries, a proud believer in the gods of Hallandren.",
    wiki: 'Jewels',
    group: 'streets',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The one who sews',
        text: "She gave away her soul for her family's debts. She looks after the Lifeless, and shouts at anybody who calls him a thing.",
      },
    ],
  },
  {
    character: 'clod',
    name: 'Clod',
    intro: "A Lifeless: a dead man who obeys orders, and carries things for Denth's team.",
    wiki: 'Clod',
    group: 'streets',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A soldier who is dead',
        text: 'Grey skin and a sword, obedient. Sometimes he looks at people as if he had something to say.',
        powers: 'Lifeless: he does not eat, sleep or feel pain.',
      },
    ],
  },
  {
    character: 'vahr',
    name: 'Vahr',
    intro: 'A rebel from Pahn Kahl, hanging in a cell when the story opens.',
    wiki: 'Vahr',
    group: 'streets',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Rebel in a cell',
        text: 'His people gave him their Breaths to start a revolution. He sells them to Vasher for a quick death.',
        powers: 'He was given the Breaths of a whole village of workers.',
      },
    ],
  },
  {
    character: 'arsteel',
    name: 'Arsteel',
    intro: 'An old friend of Denth and Vasher who died some time ago. Neither likes to talk about it.',
    wiki: 'Arsteel',
    group: 'streets',
    weight: 2,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The one they both miss',
        text: 'He was the best of them, and he is dead. Denth says that Vasher did it, and has never understood how.',
      },
    ],
  },
  {
    character: 'shashara',
    name: 'Shashara',
    intro: 'A name that Vasher and Denth do not say.',
    late: true,
    wiki: 'Shashara',
    group: 'streets',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The one who made the sword',
        text: 'She found a way to wake steel, and wanted to teach it to everybody. Her husband stopped her.',
        powers: 'One of the Five Scholars: she was the first to Awaken steel.',
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Hoid',
    intro: 'A storyteller who performs for the court, with sand and dust falling from his hands.',
    wiki: 'Hoid',
    group: 'streets',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Storyteller',
        text: 'He tells a queen how the world went wrong, with coloured dust falling from his hands. He knows more than history books do.',
      },
    ],
  },
];
