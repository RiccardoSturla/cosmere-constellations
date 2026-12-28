import type { Bond } from '../../types';

/** A bond can change kind from one book to the next: add one stage for each book that changes it. */
export const bonds: Bond[] = [
  // Vin
  {
    between: ['vin', 'kelsier'],
    start: {
      kind: 'mentor',
      text: 'Kelsier takes her in, and begins to teach her what her “luck” really is.',
    },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Kelsier takes Vin from a violent crewleader and teaches her to be a Mistborn.',
      },
    ],
  },
  {
    between: ['vin', 'elend'],
    stages: [
      { book: 1, kind: 'love', text: 'They meet at the balls, where she pretends to be a noblewoman.' },
      { book: 2, kind: 'love', text: 'Vin fears she is only a weapon to him. They marry during the siege.' },
      { book: 3, kind: 'love', text: 'They reign together, and are buried together.' },
    ],
  },
  {
    between: ['vin', 'sazed'],
    start: {
      kind: 'alliance',
      text: 'Sazed plays the part of her steward when she has to look like a lady.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Sazed goes with Vin to the balls as her steward, and frees her from the palace cells.',
      },
      { book: 3, kind: 'alliance', text: 'Sazed is the one who gathers the power she leaves behind.' },
    ],
  },
  {
    between: ['vin', 'reen'],
    start: { kind: 'family', text: 'Reen is her half-brother. His rules still speak in her head.' },
    stages: [
      { book: 1, kind: 'family', text: 'Reen is her half-brother. His rules still speak in her head.' },
    ],
  },
  {
    between: ['vin', 'tevidian'],
    stages: [{ book: 1, kind: 'family', text: 'Tevidian is her father, and Vin never gets to know him.' }],
  },
  {
    between: ['vin', 'camon'],
    start: { kind: 'conflict', text: 'Vin works in his crew. Camon uses her luck, and beats her.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Camon exploits and beats Vin, until Kelsier arrives.' }],
  },
  {
    between: ['vin', 'shan'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The two fight with words at the balls, then with metals above them.',
      },
    ],
  },
  {
    between: ['vin', 'lord-ruler'],
    stages: [{ book: 1, kind: 'conflict', text: 'Vin works out the secret of his age, and kills him.' }],
  },
  {
    between: ['vin', 'ham'],
    stages: [
      { book: 1, kind: 'mentor', text: 'Ham teaches Vin to burn pewter and to fight.' },
      { book: 2, kind: 'alliance', text: 'They spar together in the palace courtyard.' },
    ],
  },
  {
    between: ['vin', 'breeze'],
    stages: [{ book: 1, kind: 'mentor', text: 'Breeze teaches Vin to read emotions, and to move them.' }],
  },
  {
    between: ['vin', 'clubs'],
    start: { kind: 'alliance', text: 'The crew hides in his shop, and Vin gets a room there.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Clubs puts Vin up in his shop, grumbling.' }],
  },
  {
    between: ['vin', 'spook'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Spook has a crush on Vin and gives her a handkerchief.' },
      { book: 3, kind: 'alliance', text: "Spook's message in metal concerns Vin more than anyone else." },
    ],
  },
  {
    between: ['vin', 'dockson'],
    stages: [{ book: 1, kind: 'alliance', text: 'Dockson is one of the first to treat Vin as an equal.' }],
  },
  {
    between: ['vin', 'marsh'],
    stages: [
      { book: 1, kind: 'mentor', text: 'Marsh teaches Vin to burn bronze and sense other Allomancers.' },
      {
        book: 3,
        kind: 'conflict',
        text: 'Marsh fights Vin on Ruin’s orders, but tears out her earring and sets her free.',
      },
    ],
  },
  {
    between: ['vin', 'goradel'],
    stages: [{ book: 1, kind: 'alliance', text: 'Vin spares Goradel, and he comes over to her side.' }],
  },
  {
    between: ['vin', 'oreseur'],
    stages: [
      { book: 1, kind: 'alliance', text: 'OreSeur plays the part of her uncle, Lord Renoux.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'Vin inherits his Contract, and cannot forgive OreSeur for having used Kelsier’s bones.',
      },
    ],
  },
  {
    between: ['vin', 'zane'],
    stages: [
      { book: 2, kind: 'conflict', text: 'Zane offers Vin another life, then tries to kill her. She wins.' },
    ],
  },
  {
    between: ['vin', 'straff'],
    stages: [{ book: 2, kind: 'conflict', text: 'Vin ends his siege with a single blow.' }],
  },
  {
    between: ['vin', 'tensoon'],
    stages: [
      { book: 2, kind: 'alliance', text: 'TenSoon spies on Vin for months, then chooses her side.' },
      { book: 3, kind: 'alliance', text: 'TenSoon risks his life to return to her service.' },
    ],
  },
  {
    between: ['vin', 'tindwyl'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'The two women study each other with suspicion, then with respect.',
      },
    ],
  },
  {
    between: ['vin', 'cett'],
    stages: [
      { book: 2, kind: 'conflict', text: "Vin storms Cett's keep together with Zane, and leaves him alive." },
      { book: 3, kind: 'alliance', text: 'Now they fight on the same side.' },
    ],
  },
  {
    between: ['vin', 'demoux'],
    stages: [
      { book: 2, kind: 'alliance', text: 'To Demoux, Vin is the Heir of the Survivor. It embarrasses her.' },
    ],
  },
  {
    between: ['vin', 'ruin'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'Vin frees it from the Well, believing she is doing the right thing.',
      },
      { book: 3, kind: 'conflict', text: 'Vin destroys Ruin, and dies with it.' },
    ],
  },
  {
    between: ['vin', 'preservation'],
    start: {
      kind: 'conflict',
      text: 'The mist spirit keeps appearing to Vin, and she does not know what it wants.',
    },
    stages: [
      { book: 2, kind: 'conflict', text: 'Vin cannot tell if the shape is threatening her or warning her.' },
      { book: 3, kind: 'alliance', text: 'Vin takes up its power, and its place.' },
    ],
  },
  {
    between: ['vin', 'yomen'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'Yomen captures Vin and questions her. She cannot bring herself to despise him.',
      },
    ],
  },
  {
    between: ['vin', 'human'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Vin controls Human with Allomancy, and asks him questions nobody had asked before.',
      },
    ],
  },
  {
    between: ['vin', 'slowswift'],
    stages: [{ book: 3, kind: 'alliance', text: 'Vin asks Slowswift about Yomen and the city.' }],
  },
  // Kelsier
  {
    between: ['kelsier', 'marsh'],
    start: { kind: 'family', text: 'Brothers. One laughs at everything, the other at nothing.' },
    stages: [{ book: 1, kind: 'family', text: 'Brothers. One laughs at everything, the other at nothing.' }],
  },
  {
    between: ['kelsier', 'mare'],
    start: {
      kind: 'love',
      text: 'Mare was his wife. Kelsier still carries the picture of a flower that belonged to her.',
    },
    stages: [
      { book: 1, kind: 'love', text: 'Mare was his wife. For years Kelsier wonders if she betrayed him.' },
    ],
  },
  {
    between: ['marsh', 'mare'],
    stages: [
      { book: 1, kind: 'love', text: 'Marsh loved her too, and has never stopped thinking about her.' },
    ],
  },
  {
    between: ['kelsier', 'dockson'],
    start: { kind: 'alliance', text: 'Best friends for years: Kelsier dreams, Dockson keeps the accounts.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Dockson is his best friend, and his practical half.' }],
  },
  {
    between: ['kelsier', 'ham'],
    start: { kind: 'alliance', text: 'Ham joins the crew without asking for guarantees.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Ham follows Kelsier into a mad venture without asking for guarantees.',
      },
    ],
  },
  {
    between: ['kelsier', 'breeze'],
    start: { kind: 'alliance', text: 'Kelsier wants him in the crew, to move the hearts of people.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Kelsier recruits Breeze to move the hearts of the rebels.' },
    ],
  },
  {
    between: ['kelsier', 'clubs'],
    start: { kind: 'alliance', text: 'Kelsier needs a hideout and a Smoker. Clubs is both.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Kelsier asks Clubs for a hideout and a Smoker, and gets both.' },
    ],
  },
  {
    between: ['kelsier', 'spook'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Kelsier is the one who gives Spook his nickname.' },
      { book: 3, kind: 'conflict', text: 'Spook hears his voice, but the one speaking is Ruin.' },
    ],
  },
  {
    between: ['kelsier', 'sazed'],
    start: {
      kind: 'alliance',
      text: 'The two share a hatred of the empire and a taste for forgotten religions.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'The two share a hatred of the empire and a taste for forgotten religions.',
      },
    ],
  },
  {
    between: ['kelsier', 'yeden'],
    start: { kind: 'alliance', text: 'Yeden pays, and Kelsier promises him an empire.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Yeden orders the heist of the century from Kelsier.' }],
  },
  {
    between: ['kelsier', 'camon'],
    stages: [{ book: 1, kind: 'conflict', text: 'Kelsier takes both Vin and the crew away from Camon.' }],
  },
  {
    between: ['kelsier', 'oreseur'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Kelsier holds his Contract, and leaves OreSeur one last task after his death.',
      },
    ],
  },
  {
    between: ['kelsier', 'demoux'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Kelsier gives Demoux the victory that makes him a believer.' },
    ],
  },
  {
    between: ['kelsier', 'lord-ruler'],
    start: { kind: 'conflict', text: 'Kelsier wants to rob the Lord Ruler, and bring down his empire.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Kelsier defies the Lord Ruler in the square and dies. That is how he beats him.',
      },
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
    start: { kind: 'alliance', text: 'Tevidian leads the clergy that worships the Lord Ruler.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Tevidian leads his clergy, until he becomes inconvenient.' },
    ],
  },
  {
    between: ['lord-ruler', 'marsh'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The Ministry makes Marsh an Inquisitor, and Marsh turns against its god.',
      },
    ],
  },
  {
    between: ['lord-ruler', 'sazed'],
    start: { kind: 'conflict', text: 'The Lord Ruler hunts the Keepers, and Sazed is one of them.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'The Lord Ruler has hunted Keepers like Sazed for centuries.' },
    ],
  },
  {
    between: ['lord-ruler', 'alendi'],
    stages: [{ book: 2, kind: 'conflict', text: 'Rashek killed Alendi and took the power in his place.' }],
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
    stages: [{ book: 3, kind: 'conflict', text: 'The Lord Ruler kept Ruin at bay for a thousand years.' }],
  },
  {
    between: ['lord-ruler', 'yomen'],
    start: { kind: 'alliance', text: 'Yomen still worships him as a god.' },
    stages: [{ book: 3, kind: 'alliance', text: 'Yomen still worships him as a god.' }],
  },
  {
    between: ['lord-ruler', 'haddek'],
    stages: [
      { book: 3, kind: 'alliance', text: 'The two were friends, before Rashek made Haddek a kandra.' },
    ],
  },
  // Terris
  {
    between: ['alendi', 'kwaan'],
    start: { kind: 'conflict', text: 'Kwaan proclaimed Alendi a hero, then said that he had been wrong.' },
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'Kwaan proclaimed his friend Alendi a hero, and then tried to stop him.',
      },
    ],
  },
  {
    between: ['kwaan', 'sazed'],
    start: {
      kind: 'alliance',
      text: 'Sazed finds the words that Kwaan cut in steel, and starts to study them.',
    },
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: "Sazed takes a rubbing of Kwaan's words and builds a theory on it.",
      },
    ],
  },
  {
    between: ['kwaan', 'tindwyl'],
    stages: [{ book: 2, kind: 'alliance', text: 'Tindwyl studies his inscription together with Sazed.' }],
  },
  // Elend
  {
    between: ['elend', 'straff'],
    start: { kind: 'family', text: 'Father and son, each disappointed in the other.' },
    stages: [
      { book: 1, kind: 'family', text: 'Father and son, each disappointed in the other.' },
      { book: 2, kind: 'family', text: 'The father lays siege to him. The son tries to negotiate.' },
    ],
  },
  {
    between: ['elend', 'shan'],
    start: { kind: 'conflict', text: 'Their families once arranged a marriage. Elend prefers to read.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Their families had arranged an engagement. Then Shan plots to kill Elend.',
      },
    ],
  },
  {
    between: ['elend', 'jastes'],
    start: { kind: 'alliance', text: 'Old friends, among books and arguments.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Old friends, among books and arguments.' },
      { book: 2, kind: 'conflict', text: 'Elend executes Jastes for what he did with the koloss.' },
    ],
  },
  {
    between: ['elend', 'telden'],
    start: { kind: 'alliance', text: 'Friends in balls and in philosophy.' },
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
    start: { kind: 'mentor', text: 'Tindwyl decides that Elend needs lessons in being a king.' },
    stages: [
      { book: 2, kind: 'mentor', text: 'Tindwyl teaches Elend to look like a king until he becomes one.' },
    ],
  },
  {
    between: ['elend', 'cett'],
    start: { kind: 'conflict', text: "Cett's army is one of those camped outside Elend's city." },
    stages: [
      { book: 2, kind: 'conflict', text: 'Cett comes to take the city from Elend.' },
      { book: 3, kind: 'alliance', text: 'Cett is now the adviser who contradicts Elend.' },
    ],
  },
  {
    between: ['elend', 'penrod'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'Penrod takes the throne from Elend by lawful vote, then acknowledges him.',
      },
      { book: 3, kind: 'alliance', text: "Penrod holds Luthadel on Elend's behalf." },
    ],
  },
  {
    between: ['elend', 'ham'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Ham is his general, and one of the few calm voices around him.' },
    ],
  },
  {
    between: ['elend', 'dockson'],
    stages: [{ book: 2, kind: 'alliance', text: 'They work together without full trust.' }],
  },
  {
    between: ['elend', 'sazed'],
    stages: [{ book: 2, kind: 'alliance', text: 'Sazed advises Elend on everything, from laws to faith.' }],
  },
  {
    between: ['elend', 'demoux'],
    stages: [{ book: 2, kind: 'alliance', text: 'Demoux is one of his most loyal officers.' }],
  },
  {
    between: ['elend', 'marsh'],
    stages: [{ book: 3, kind: 'conflict', text: "Elend dies by Marsh's axe, while Ruin moves it." }],
  },
  {
    between: ['elend', 'yomen'],
    start: { kind: 'conflict', text: "Elend's army surrounds Yomen's city." },
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: "Elend besieges Yomen's city, and debates faith and government with him.",
      },
    ],
  },
  {
    between: ['elend', 'human'],
    stages: [
      { book: 3, kind: 'alliance', text: 'In the end Elend is the one who commands Human in battle.' },
    ],
  },
  {
    between: ['elend', 'fatren'],
    start: { kind: 'alliance', text: 'Elend rides into his town and says that he is the emperor.' },
    stages: [{ book: 3, kind: 'alliance', text: "Elend saves Fatren's town, and asks for his obedience." }],
  },
  {
    between: ['elend', 'preservation'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'The mist spirit wounds Elend beside the Well, to push Vin to use the power.',
      },
      {
        book: 3,
        kind: 'alliance',
        text: 'Preservation appears to Elend in the mists and tries to guide him.',
      },
    ],
  },
  // House Venture
  {
    between: ['straff', 'zane'],
    start: { kind: 'family', text: 'Straff uses his son as a knife, and does not turn his back on him.' },
    stages: [{ book: 2, kind: 'family', text: 'Zane is a son used as a knife.' }],
  },
  {
    between: ['straff', 'tensoon'],
    stages: [
      { book: 2, kind: 'alliance', text: "Straff holds TenSoon's Contract, and passes it on to Zane." },
    ],
  },
  {
    between: ['straff', 'cett'],
    start: { kind: 'conflict', text: 'Two armies, a single city.' },
    stages: [{ book: 2, kind: 'conflict', text: 'Two armies, a single city.' }],
  },
  {
    between: ['straff', 'penrod'],
    stages: [{ book: 2, kind: 'alliance', text: 'They secretly negotiate the surrender of Luthadel.' }],
  },
  {
    between: ['zane', 'tensoon'],
    stages: [{ book: 2, kind: 'alliance', text: 'Zane is his master, until the night it really matters.' }],
  },
  {
    between: ['zane', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'The voice Zane heard was Ruin’s.' }],
  },
  // The kandra
  {
    between: ['tensoon', 'oreseur'],
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'TenSoon killed OreSeur to take his place, and does not forgive himself.',
      },
    ],
  },
  {
    between: ['tensoon', 'kanpaar'],
    start: { kind: 'conflict', text: 'KanPaar speaks against TenSoon in front of all the kandra.' },
    stages: [
      { book: 3, kind: 'conflict', text: 'KanPaar puts TenSoon on trial in front of all the kandra.' },
    ],
  },
  {
    between: ['tensoon', 'melaan'],
    start: { kind: 'mentor', text: 'TenSoon brought her up.' },
    stages: [{ book: 3, kind: 'mentor', text: 'TenSoon raised MeLaan. She risks everything to free him.' }],
  },
  {
    between: ['tensoon', 'sazed'],
    stages: [{ book: 3, kind: 'alliance', text: 'TenSoon helps Sazed in the kandra Homeland.' }],
  },
  {
    between: ['kanpaar', 'haddek'],
    stages: [{ book: 3, kind: 'conflict', text: 'KanPaar rebels against the generation he should serve.' }],
  },
  {
    between: ['sazed', 'haddek'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Haddek tells Sazed where the kandra come from, and about the faith of Terris.',
      },
    ],
  },
  // Sazed
  {
    between: ['sazed', 'tindwyl'],
    stages: [
      { book: 2, kind: 'love', text: 'Two scholars, one library, too little time.' },
      { book: 3, kind: 'love', text: "Tindwyl's death takes all faith from Sazed." },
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
    stages: [{ book: 3, kind: 'conflict', text: 'Sazed gathers the power of Ruin after its end.' }],
  },
  {
    between: ['sazed', 'preservation'],
    stages: [
      {
        book: 3,
        kind: 'alliance',
        text: 'Sazed joins the power of Preservation to that of Ruin: Harmony is born.',
      },
    ],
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
    stages: [{ book: 1, kind: 'mentor', text: 'Ham trains Demoux among the soldiers of the rebellion.' }],
  },
  {
    between: ['breeze', 'allrianne'],
    stages: [{ book: 2, kind: 'love', text: 'Breeze tries to discourage Allrianne, without much effort.' }],
  },
  {
    between: ['breeze', 'clubs'],
    stages: [{ book: 2, kind: 'alliance', text: 'A friendship made almost only of insults.' }],
  },
  {
    between: ['breeze', 'quellion'],
    stages: [{ book: 3, kind: 'conflict', text: 'Breeze seeks a deal with a man who wants none.' }],
  },
  {
    between: ['clubs', 'spook'],
    start: { kind: 'family', text: 'Uncle and nephew. Clubs brought him into the crew.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Uncle and nephew. Clubs is the one who brought Spook into the crew.',
      },
    ],
  },
  {
    between: ['allrianne', 'cett'],
    start: { kind: 'family', text: 'Father and daughter, equally stubborn.' },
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
    stages: [{ book: 3, kind: 'conflict', text: 'Marsh drives a spike into Penrod on behalf of Ruin.' }],
  },
  {
    between: ['marsh', 'goradel'],
    stages: [{ book: 3, kind: 'conflict', text: 'Marsh kills Goradel to keep the message from arriving.' }],
  },
  // Urteau and the powers
  {
    between: ['spook', 'goradel'],
    stages: [{ book: 3, kind: 'alliance', text: 'Spook trusts Goradel with the most important message.' }],
  },
  {
    between: ['spook', 'beldre'],
    stages: [
      { book: 3, kind: 'love', text: 'Spook watches Beldre, abducts her, apologises. They stay together.' },
    ],
  },
  {
    between: ['spook', 'quellion'],
    start: { kind: 'conflict', text: 'Spook is in Urteau to find out how the Citizen can be brought down.' },
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'Spook wants to bring Quellion down, then learns that he was a puppet too.',
      },
    ],
  },
  {
    between: ['spook', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'Ruin speaks to Spook in the voice of Kelsier.' }],
  },
  {
    between: ['spook', 'durn'],
    stages: [{ book: 3, kind: 'alliance', text: 'Spook asks Durn to spread his legend through the city.' }],
  },
  {
    between: ['beldre', 'quellion'],
    start: { kind: 'family', text: 'Sister and brother, side by side at the burnings.' },
    stages: [{ book: 3, kind: 'family', text: 'Sister and brother, on two sides of the fires.' }],
  },
  {
    between: ['quellion', 'ruin'],
    stages: [{ book: 3, kind: 'conflict', text: 'A spike in his arm makes Quellion a puppet.' }],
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
      { book: 1, kind: 'alliance', text: 'Hoid sells Kelsier what the street says about the great houses.' },
    ],
  },
  {
    between: ['hoid', 'vin'],
    stages: [
      { book: 3, kind: 'conflict', text: "Vin's instinct says to stay away from Hoid, and she listens." },
    ],
  },
  {
    between: ['felt', 'straff'],
    start: { kind: 'alliance', text: 'Felt spies for his house.' },
    stages: [{ book: 2, kind: 'alliance', text: 'Felt spies for House Venture.' }],
  },
];
