import type { Bond } from '../../types';

/** A bond can change kind from one book to the next: add one stage for each book that changes it. */
export const bonds: Bond[] = [
  // Vin
  {
    between: ['vin', 'kelsier'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'He takes her from a violent crewleader and teaches her to be a Mistborn.',
      },
    ],
  },
  {
    between: ['vin', 'elend'],
    stages: [
      { book: 1, kind: 'love', text: 'They meet at the balls, where she pretends to be a noblewoman.' },
      { book: 2, kind: 'love', text: 'She fears she is only his weapon. They marry during the siege.' },
      { book: 3, kind: 'love', text: 'They reign together, and are buried together.' },
    ],
  },
  {
    between: ['vin', 'sazed'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He goes with her to the balls as her steward, and frees her from the palace cells.',
      },
      { book: 3, kind: 'alliance', text: 'He is the one who gathers the power she leaves behind.' },
    ],
  },
  {
    between: ['vin', 'reen'],
    stages: [{ book: 1, kind: 'family', text: 'Her half-brother. His rules still speak in her head.' }],
  },
  {
    between: ['vin', 'tevidian'],
    stages: [{ book: 1, kind: 'family', text: 'He is her father, and she never gets to know him.' }],
  },
  {
    between: ['vin', 'camon'],
    stages: [{ book: 1, kind: 'conflict', text: 'He exploits and beats her, until Kelsier arrives.' }],
  },
  {
    between: ['vin', 'shan'],
    stages: [
      { book: 1, kind: 'conflict', text: 'They fight with words at the balls, then with metals above them.' },
    ],
  },
  {
    between: ['vin', 'lord-ruler'],
    stages: [{ book: 1, kind: 'conflict', text: 'She works out the secret of his age, and kills him.' }],
  },
  {
    between: ['vin', 'ham'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He teaches her to burn pewter and to fight.' },
      { book: 2, kind: 'alliance', text: 'They spar together in the palace courtyard.' },
    ],
  },
  {
    between: ['vin', 'breeze'],
    stages: [{ book: 1, kind: 'mentor', text: 'He teaches her to read emotions, and to move them.' }],
  },
  {
    between: ['vin', 'clubs'],
    stages: [{ book: 1, kind: 'alliance', text: 'He puts her up in his shop, grumbling.' }],
  },
  {
    between: ['vin', 'spook'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He has a crush on her and gives her a handkerchief.' },
      { book: 3, kind: 'alliance', text: 'His message in metal concerns her more than anyone else.' },
    ],
  },
  {
    between: ['vin', 'dockson'],
    stages: [{ book: 1, kind: 'alliance', text: 'One of the first to treat her as an equal.' }],
  },
  {
    between: ['vin', 'marsh'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He teaches her to burn bronze and sense other Allomancers.' },
      {
        book: 3,
        kind: 'conflict',
        text: 'He fights her on Ruin’s orders, but tears out her earring and sets her free.',
      },
    ],
  },
  {
    between: ['vin', 'goradel'],
    stages: [{ book: 1, kind: 'alliance', text: 'She spares him, and he comes over to her side.' }],
  },
  {
    between: ['vin', 'oreseur'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He plays the part of her uncle, Lord Renoux.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'She inherits his Contract, and cannot forgive him for having used Kelsier’s bones.',
      },
    ],
  },
  {
    between: ['vin', 'zane'],
    stages: [
      { book: 2, kind: 'conflict', text: 'He offers her another life, then tries to kill her. She wins.' },
    ],
  },
  {
    between: ['vin', 'straff'],
    stages: [{ book: 2, kind: 'conflict', text: 'She ends his siege with a single blow.' }],
  },
  {
    between: ['vin', 'tensoon'],
    stages: [
      { book: 2, kind: 'alliance', text: 'He spies on her for months, then chooses her.' },
      { book: 3, kind: 'alliance', text: 'He risks his life to return to her service.' },
    ],
  },
  {
    between: ['vin', 'tindwyl'],
    stages: [{ book: 2, kind: 'alliance', text: 'They study each other with suspicion, then with respect.' }],
  },
  {
    between: ['vin', 'cett'],
    stages: [
      { book: 2, kind: 'conflict', text: 'She storms his keep together with Zane, and leaves him alive.' },
      { book: 3, kind: 'alliance', text: 'Now they fight on the same side.' },
    ],
  },
  {
    between: ['vin', 'demoux'],
    stages: [
      { book: 2, kind: 'alliance', text: 'To him she is the Heir of the Survivor. It embarrasses her.' },
    ],
  },
  {
    between: ['vin', 'ruin'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'She frees it from the Well, believing she is doing the right thing.',
      },
      { book: 3, kind: 'conflict', text: 'She destroys it, and dies with it.' },
    ],
  },
  {
    between: ['vin', 'preservation'],
    stages: [
      { book: 2, kind: 'conflict', text: 'She cannot tell if the shape is threatening her or warning her.' },
      { book: 3, kind: 'alliance', text: 'She takes up its power, and its place.' },
    ],
  },
  {
    between: ['vin', 'yomen'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'He captures and questions her. She cannot bring herself to despise him.',
      },
    ],
  },
  {
    between: ['vin', 'human'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'She controls him with Allomancy, and asks him questions nobody had asked before.',
      },
    ],
  },
  {
    between: ['vin', 'slowswift'],
    stages: [{ book: 3, kind: 'alliance', text: 'She asks him about Yomen and the city.' }],
  },

  // Kelsier
  {
    between: ['kelsier', 'marsh'],
    stages: [{ book: 1, kind: 'family', text: 'Brothers. One laughs at everything, the other at nothing.' }],
  },
  {
    between: ['kelsier', 'mare'],
    stages: [{ book: 1, kind: 'love', text: 'His wife. For years he wonders if she betrayed him.' }],
  },
  {
    between: ['marsh', 'mare'],
    stages: [{ book: 1, kind: 'love', text: 'He loved her too, and has never stopped thinking about her.' }],
  },
  {
    between: ['kelsier', 'dockson'],
    stages: [{ book: 1, kind: 'alliance', text: 'His best friend, and his practical half.' }],
  },
  {
    between: ['kelsier', 'ham'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He follows him into a mad venture without asking for guarantees.' },
    ],
  },
  {
    between: ['kelsier', 'breeze'],
    stages: [{ book: 1, kind: 'alliance', text: 'He recruits him to move the hearts of the rebels.' }],
  },
  {
    between: ['kelsier', 'clubs'],
    stages: [{ book: 1, kind: 'alliance', text: 'He asks him for a hideout and a Smoker, and gets both.' }],
  },
  {
    between: ['kelsier', 'spook'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He is the one who gives him his nickname.' },
      { book: 3, kind: 'conflict', text: 'Spook hears his voice, but the one speaking is Ruin.' },
    ],
  },
  {
    between: ['kelsier', 'sazed'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'They share a hatred of the empire and a taste for forgotten religions.',
      },
    ],
  },
  {
    between: ['kelsier', 'yeden'],
    stages: [{ book: 1, kind: 'alliance', text: 'He orders the heist of the century from him.' }],
  },
  {
    between: ['kelsier', 'camon'],
    stages: [{ book: 1, kind: 'conflict', text: 'He takes away both Vin and the crew.' }],
  },
  {
    between: ['kelsier', 'oreseur'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He holds his Contract, and leaves him one last task after his death.',
      },
    ],
  },
  {
    between: ['kelsier', 'demoux'],
    stages: [{ book: 1, kind: 'alliance', text: 'He gives him the victory that makes him a believer.' }],
  },
  {
    between: ['kelsier', 'lord-ruler'],
    stages: [
      { book: 1, kind: 'conflict', text: 'He defies him in the square and dies. That is how he beats him.' },
    ],
  },
  {
    between: ['kelsier', 'quellion'],
    stages: [
      { book: 3, kind: 'alliance', text: 'Quellion rules in the name of the Survivor, in his own way.' },
    ],
  },

  // The Lord Ruler
  {
    between: ['lord-ruler', 'tevidian'],
    stages: [{ book: 1, kind: 'alliance', text: 'Head of his clergy, until he becomes inconvenient.' }],
  },
  {
    between: ['lord-ruler', 'marsh'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'His Ministry makes Marsh an Inquisitor, and Marsh turns against him.',
      },
    ],
  },
  {
    between: ['lord-ruler', 'sazed'],
    stages: [{ book: 1, kind: 'conflict', text: 'He has hunted the Keepers for centuries.' }],
  },
  {
    between: ['lord-ruler', 'alendi'],
    stages: [{ book: 2, kind: 'conflict', text: 'Rashek killed him and took the power in his place.' }],
  },
  {
    between: ['lord-ruler', 'kwaan'],
    stages: [
      {
        book: 2,
        kind: 'family',
        text: 'Rashek was his nephew. Kwaan is the one who sent him against Alendi.',
      },
    ],
  },
  {
    between: ['lord-ruler', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'He kept it at bay for a thousand years.' }],
  },
  {
    between: ['lord-ruler', 'yomen'],
    stages: [{ book: 3, kind: 'alliance', text: 'Yomen still worships him as a god.' }],
  },
  {
    between: ['lord-ruler', 'haddek'],
    stages: [{ book: 3, kind: 'alliance', text: 'They were friends, before he made him a kandra.' }],
  },

  // Terris
  {
    between: ['alendi', 'kwaan'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'The friend who proclaimed him a hero, and then tried to stop him.',
      },
    ],
  },
  {
    between: ['kwaan', 'sazed'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Sazed takes a rubbing of his words and builds a theory on it.' },
    ],
  },
  {
    between: ['kwaan', 'tindwyl'],
    stages: [{ book: 2, kind: 'alliance', text: 'She studies his inscription together with Sazed.' }],
  },

  // Elend
  {
    between: ['elend', 'straff'],
    stages: [
      { book: 1, kind: 'family', text: 'Father and son, each disappointed in the other.' },
      { book: 2, kind: 'family', text: 'The father lays siege to him. The son tries to negotiate.' },
    ],
  },
  {
    between: ['elend', 'shan'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'An engagement arranged by their families, then a plot to kill him.',
      },
    ],
  },
  {
    between: ['elend', 'jastes'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Old friends, among books and arguments.' },
      { book: 2, kind: 'conflict', text: 'He executes him for what he did with the koloss.' },
    ],
  },
  {
    between: ['elend', 'telden'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Friends in balls and in philosophy.' },
      { book: 3, kind: 'alliance', text: 'They meet again in Fadrex, on different sides.' },
    ],
  },
  {
    between: ['elend', 'zane'],
    stages: [{ book: 2, kind: 'family', text: 'Half-brothers. Zane envies him, and does not kill him.' }],
  },
  {
    between: ['elend', 'tindwyl'],
    stages: [{ book: 2, kind: 'mentor', text: 'She teaches him to look like a king until he becomes one.' }],
  },
  {
    between: ['elend', 'cett'],
    stages: [
      { book: 2, kind: 'conflict', text: 'He comes to take the city from him.' },
      { book: 3, kind: 'alliance', text: 'Now he is the adviser who contradicts him.' },
    ],
  },
  {
    between: ['elend', 'penrod'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'He takes the throne from him by lawful vote, then acknowledges him.',
      },
      { book: 3, kind: 'alliance', text: 'He holds Luthadel on his behalf.' },
    ],
  },
  {
    between: ['elend', 'ham'],
    stages: [{ book: 2, kind: 'alliance', text: 'His general, and one of the few calm voices.' }],
  },
  {
    between: ['elend', 'dockson'],
    stages: [{ book: 2, kind: 'alliance', text: 'They work together without full trust.' }],
  },
  {
    between: ['elend', 'sazed'],
    stages: [{ book: 2, kind: 'alliance', text: 'He advises him on everything, from laws to faith.' }],
  },
  {
    between: ['elend', 'demoux'],
    stages: [{ book: 2, kind: 'alliance', text: 'One of his most loyal officers.' }],
  },
  {
    between: ['elend', 'marsh'],
    stages: [{ book: 3, kind: 'conflict', text: 'He dies by his axe, while Ruin moves it.' }],
  },
  {
    between: ['elend', 'yomen'],
    stages: [
      { book: 3, kind: 'conflict', text: 'He besieges his city and debates faith and government with him.' },
    ],
  },
  {
    between: ['elend', 'human'],
    stages: [{ book: 3, kind: 'alliance', text: 'In the end he is the one who commands him in battle.' }],
  },
  {
    between: ['elend', 'fatren'],
    stages: [{ book: 3, kind: 'alliance', text: 'He saves his town, and asks for his obedience.' }],
  },
  {
    between: ['elend', 'preservation'],
    stages: [
      { book: 2, kind: 'conflict', text: 'It wounds him beside the Well, to push Vin to use the power.' },
      { book: 3, kind: 'alliance', text: 'It appears to him in the mists and tries to guide him.' },
    ],
  },

  // House Venture
  {
    between: ['straff', 'zane'],
    stages: [{ book: 2, kind: 'family', text: 'A son used as a knife.' }],
  },
  {
    between: ['straff', 'tensoon'],
    stages: [{ book: 2, kind: 'alliance', text: 'He holds his Contract, and passes it on to Zane.' }],
  },
  {
    between: ['straff', 'cett'],
    stages: [{ book: 2, kind: 'conflict', text: 'Two armies, a single city.' }],
  },
  {
    between: ['straff', 'penrod'],
    stages: [{ book: 2, kind: 'alliance', text: 'They secretly negotiate the surrender of Luthadel.' }],
  },
  {
    between: ['zane', 'tensoon'],
    stages: [{ book: 2, kind: 'alliance', text: 'He is his master, until the night it really matters.' }],
  },
  {
    between: ['zane', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'The voice Zane heard was Ruin’s.' }],
  },

  // The kandra
  {
    between: ['tensoon', 'oreseur'],
    stages: [
      { book: 2, kind: 'conflict', text: 'He killed him to take his place. He does not forgive himself.' },
    ],
  },
  {
    between: ['tensoon', 'kanpaar'],
    stages: [{ book: 3, kind: 'conflict', text: 'He puts him on trial in front of all the kandra.' }],
  },
  {
    between: ['tensoon', 'melaan'],
    stages: [{ book: 3, kind: 'mentor', text: 'He raised her. She risks everything to free him.' }],
  },
  {
    between: ['tensoon', 'sazed'],
    stages: [{ book: 3, kind: 'alliance', text: 'He helps him in the kandra Homeland.' }],
  },
  {
    between: ['kanpaar', 'haddek'],
    stages: [{ book: 3, kind: 'conflict', text: 'He rebels against the generation he should serve.' }],
  },
  {
    between: ['sazed', 'haddek'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Haddek tells him where the kandra come from, and about the faith of Terris.',
      },
    ],
  },

  // Sazed
  {
    between: ['sazed', 'tindwyl'],
    stages: [
      { book: 2, kind: 'love', text: 'Two scholars, one library, too little time.' },
      { book: 3, kind: 'love', text: 'Her death takes all faith from him.' },
    ],
  },
  {
    between: ['sazed', 'marsh'],
    stages: [{ book: 2, kind: 'alliance', text: 'They explore a stronghold of the Inquisitors together.' }],
  },
  {
    between: ['sazed', 'breeze'],
    stages: [{ book: 3, kind: 'alliance', text: 'They negotiate with Urteau together.' }],
  },
  {
    between: ['sazed', 'spook'],
    stages: [{ book: 3, kind: 'alliance', text: 'They work together in Urteau to stop the fires.' }],
  },
  {
    between: ['sazed', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'He gathers its power after its end.' }],
  },
  {
    between: ['sazed', 'preservation'],
    stages: [{ book: 3, kind: 'alliance', text: 'He joins its power to that of Ruin: Harmony is born.' }],
  },

  // The crew and the city
  {
    between: ['ham', 'breeze'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'They have argued about philosophy for years. It is their way of being fond of each other.',
      },
    ],
  },
  {
    between: ['ham', 'demoux'],
    stages: [{ book: 1, kind: 'mentor', text: 'He trains him among the soldiers of the rebellion.' }],
  },
  {
    between: ['breeze', 'allrianne'],
    stages: [{ book: 2, kind: 'love', text: 'He tries to discourage her, without much effort.' }],
  },
  {
    between: ['breeze', 'clubs'],
    stages: [{ book: 2, kind: 'alliance', text: 'A friendship made almost only of insults.' }],
  },
  {
    between: ['breeze', 'quellion'],
    stages: [{ book: 3, kind: 'conflict', text: 'He seeks a deal with a man who wants none.' }],
  },
  {
    between: ['clubs', 'spook'],
    stages: [
      { book: 1, kind: 'family', text: 'Uncle and nephew. He is the one who brought him into the crew.' },
    ],
  },
  {
    between: ['allrianne', 'cett'],
    stages: [{ book: 2, kind: 'family', text: 'Father and daughter, equally stubborn.' }],
  },
  {
    between: ['cett', 'yomen'],
    stages: [{ book: 3, kind: 'conflict', text: 'Yomen took Fadrex from him while he was away at war.' }],
  },
  {
    between: ['marsh', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'Ruin controls him through the spikes in his body.' }],
  },
  {
    between: ['marsh', 'penrod'],
    stages: [{ book: 3, kind: 'conflict', text: 'He drives a spike into him on behalf of Ruin.' }],
  },
  {
    between: ['marsh', 'goradel'],
    stages: [{ book: 3, kind: 'conflict', text: 'He kills him to keep the message from arriving.' }],
  },

  // Urteau and the powers
  {
    between: ['spook', 'goradel'],
    stages: [{ book: 3, kind: 'alliance', text: 'He trusts him with the most important message.' }],
  },
  {
    between: ['spook', 'beldre'],
    stages: [{ book: 3, kind: 'love', text: 'He watches her, abducts her, apologises. They stay together.' }],
  },
  {
    between: ['spook', 'quellion'],
    stages: [
      { book: 3, kind: 'conflict', text: 'He wants to bring him down, then learns he was a puppet too.' },
    ],
  },
  {
    between: ['spook', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'It speaks to him in the voice of Kelsier.' }],
  },
  {
    between: ['spook', 'durn'],
    stages: [{ book: 3, kind: 'alliance', text: 'He asks him to spread his legend through the city.' }],
  },
  {
    between: ['beldre', 'quellion'],
    stages: [{ book: 3, kind: 'family', text: 'Sister and brother, on two sides of the fires.' }],
  },
  {
    between: ['quellion', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'A spike in his arm makes him a puppet.' }],
  },
  {
    between: ['ruin', 'preservation'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'They made the world together. One wanted to end it, the other to save it.',
      },
    ],
  },

  // Passing through
  {
    between: ['hoid', 'kelsier'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He sells him what the street says about the great houses.' },
    ],
  },
  {
    between: ['hoid', 'vin'],
    stages: [
      { book: 3, kind: 'conflict', text: 'Her instinct says to stay away from him, and she listens.' },
    ],
  },
  {
    between: ['felt', 'straff'],
    stages: [{ book: 2, kind: 'alliance', text: 'He spied for his house.' }],
  },
];
