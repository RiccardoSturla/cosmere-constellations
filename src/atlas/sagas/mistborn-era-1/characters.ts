import type { Appearance } from '../../types';

/**
 * Each entry says what a reader knows after finishing that book, so it must not hint at later ones.
 * `alias` hides a name that would be a spoiler.
 */
export const characters: Appearance[] = [
  // Kelsier's crew
  {
    character: 'vin',
    name: 'Vin',
    wiki: 'Vin',
    group: 'crew',
    weight: 10,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'Street thief, Mistborn',
        text: 'She grew up waiting for everyone to betray her. Kelsier shows her that her “luck” is Allomancy, and she learns two things at once: how to fly over the roofs of Luthadel, and how to trust someone.',
      },
      {
        book: 2,
        role: "Elend's knife",
        text: 'She has killed a god and now stands guard over a king. By night she patrols the mists. By day she wonders if someone like her can stand beside someone like Elend.',
      },
      {
        book: 3,
        role: 'Empress of the mists',
        text: 'She set the wrong thing free and spends the book trying to put it right. In the end she takes up the power of Preservation, and dies taking Ruin with her.',
      },
    ],
  },
  {
    character: 'kelsier',
    name: 'Kelsier',
    wiki: 'Kelsier',
    group: 'crew',
    weight: 10,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The Survivor of Hathsin',
        text: 'He walked out of mines that nobody leaves, and he walked out smiling. He gathers a crew to rob an empire. He dies in a square in front of the skaa, and his death was part of the plan.',
      },
      {
        book: 2,
        role: 'A very present dead man',
        text: 'He is gone, but the skaa pray to him. His friends have to govern a city in the shadow of his legend.',
      },
      {
        book: 3,
        role: 'God of a new faith',
        text: 'Everyone uses his name now, even those who should not: Quellion to rule, and Ruin to make Spook listen.',
      },
    ],
  },
  {
    character: 'dockson',
    name: 'Dockson',
    wiki: 'Dockson',
    group: 'crew',
    weight: 5,
    diesIn: 2,
    entries: [
      {
        book: 1,
        role: 'The right hand',
        text: 'Kelsier has the ideas, Dox makes them work. He finds houses, carts, money and food, and hates the nobility more than he lets on.',
      },
      {
        book: 2,
        role: 'The administrator',
        text: "He keeps Elend's kingdom running without ever quite trusting him. He dies in the battle of Luthadel.",
      },
    ],
  },
  {
    character: 'ham',
    name: 'Ham',
    wiki: 'Ham',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The philosopher with a stick',
        text: 'A Thug who burns pewter and prefers impossible questions to brawls. He trains the soldiers of the rebellion.',
      },
      {
        book: 2,
        role: 'Reluctant general',
        text: 'He commands the city guard and stays the calmest of the group.',
      },
      {
        book: 3,
        role: 'General of the empire',
        text: 'At Elend’s side until the end, always with an ethical doubt at hand.',
      },
    ],
  },
  {
    character: 'breeze',
    name: 'Breeze',
    wiki: 'Edgard_Ladrian',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The elegant Soother',
        text: 'Waistcoat, cane, a cup of wine in his hand. He calms the emotions of others without asking, and without hiding it very much.',
      },
      {
        book: 2,
        role: 'A man with a secret',
        text: 'He pretends to think only of himself, yet during the siege he spends every drop of power to give the soldiers courage. The battle breaks him.',
      },
      {
        book: 3,
        role: 'Ambassador to Urteau',
        text: 'He goes with Sazed to bargain with Quellion, and worries about his friend far more than he admits.',
      },
    ],
  },
  {
    character: 'clubs',
    name: 'Clubs',
    wiki: 'Clubs',
    group: 'crew',
    weight: 4,
    diesIn: 2,
    entries: [
      {
        book: 1,
        role: 'The grumpy carpenter',
        text: 'His shop is the hideout of the crew. He is a Smoker: he hides anyone using Allomancy near him from the Inquisitors.',
      },
      {
        book: 2,
        role: 'The limping general',
        text: 'He used to be a soldier and knows very well how the siege will end. He stays anyway, and dies in the battle.',
      },
    ],
  },
  {
    character: 'spook',
    name: 'Spook',
    wiki: 'Spook',
    group: 'crew',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The boy nobody understands',
        text: 'He speaks an eastern street slang that no one can decode, and works as lookout. He burns tin: he sees and hears everything.',
      },
      {
        book: 2,
        role: 'Last in line',
        text: 'He wants to matter. He is sent away before the battle and does not forgive himself.',
      },
      {
        book: 3,
        role: 'The Survivor of the Flames',
        text: 'In Urteau he burns tin until it eats him alive, and becomes a hero. A voice that sounds like Kelsier guides him, and it is not Kelsier.',
      },
    ],
  },
  {
    character: 'mare',
    name: 'Mare',
    wiki: 'Mare',
    group: 'crew',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The woman who dreamed of flowers',
        text: 'Kelsier’s wife, who died in the Pits of Hathsin. She kept a drawing of a flower, in a world that has none left.',
      },
    ],
  },
  {
    character: 'reen',
    name: 'Reen',
    wiki: 'Reen',
    group: 'crew',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The voice in Vin’s head',
        text: 'He taught her to survive with blows and suspicion. She believes he abandoned her. In truth he died without giving her up to the Inquisitors.',
      },
      {
        book: 3,
        role: 'A borrowed voice',
        text: 'Part of what Vin heard as “Reen” was something else: Ruin, speaking to her.',
      },
    ],
  },
  {
    character: 'camon',
    name: 'Camon',
    wiki: 'Camon',
    group: 'crew',
    weight: 2,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The crewleader',
        text: 'He uses Vin’s “luck” for his scams and beats her when they go wrong. The Inquisitors make an example of him.',
      },
    ],
  },
  {
    character: 'yeden',
    name: 'Yeden',
    wiki: 'Yeden',
    group: 'crew',
    weight: 2,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The client',
        text: 'Leader of the skaa rebellion. He hires Kelsier for a job he does not believe possible, and dies when the army attacks too soon.',
      },
    ],
  },

  // The great houses
  {
    character: 'elend',
    name: 'Elend Venture',
    wiki: 'Elend_Venture',
    group: 'houses',
    weight: 9,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'Distracted heir',
        text: 'At balls he reads forbidden books instead of dancing. It looks like a way to annoy his father, until his ideas on government become the only thing left standing.',
      },
      {
        book: 2,
        role: 'King without a crown',
        text: 'He writes laws so fair that the Assembly uses them to depose him. While armies surround the city he learns to lead, and at the end he becomes a Mistborn.',
      },
      {
        book: 3,
        role: 'Emperor',
        text: 'The idealist now leads armies of koloss and wonders what he has turned into. He falls to Marsh in the last battle.',
      },
    ],
  },
  {
    character: 'straff',
    name: 'Straff Venture',
    wiki: 'Straff_Venture',
    group: 'houses',
    weight: 5,
    diesIn: 2,
    entries: [
      {
        book: 1,
        role: 'Elend’s father',
        text: 'He leads the most powerful house in Luthadel and sees his son as an investment gone wrong.',
      },
      {
        book: 2,
        role: 'The first army',
        text: 'He besieges his son’s city and lets the koloss do the dirty work. Vin cuts him in two.',
      },
    ],
  },
  {
    character: 'zane',
    name: 'Zane Venture',
    wiki: 'Zane_Venture',
    group: 'houses',
    weight: 6,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The Mistborn who hears a voice',
        text: 'Straff’s illegitimate son and his assassin. He sees in Vin someone like him and offers her an escape. The voice in his head tells him to kill everyone, except her.',
      },
      {
        book: 3,
        role: 'A pawn',
        text: 'The voice he took for madness was real, and it had a purpose.',
      },
    ],
  },
  {
    character: 'shan',
    name: 'Shan Elariel',
    wiki: 'Shan_Elariel',
    group: 'houses',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The rival',
        text: 'Noble, perfect, cruel, and secretly a Mistborn. Vin faces her on the night she comes to have Elend killed.',
      },
    ],
  },
  {
    character: 'jastes',
    name: 'Jastes Lekal',
    wiki: 'Jastes_Lekal',
    group: 'houses',
    weight: 2,
    diesIn: 2,
    entries: [
      {
        book: 1,
        role: 'The friend with books',
        text: 'One of the young nobles who talk politics with Elend until late at night.',
      },
      {
        book: 2,
        role: 'King of the koloss',
        text: 'He buys an army of monsters with false coins and loses control of it. Elend sentences him to death and carries it out himself.',
      },
    ],
  },
  {
    character: 'telden',
    name: 'Telden',
    wiki: 'Telden_Hasting',
    group: 'houses',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The fashionable noble',
        text: 'The third of the friends who imagine a better world between one drink and the next.',
      },
      {
        book: 3,
        role: 'A face from the past',
        text: 'Elend finds him again at a ball in Fadrex, when their youth seems centuries away.',
      },
    ],
  },

  // Throne and Ministry
  {
    character: 'lord-ruler',
    name: 'The Lord Ruler',
    wiki: 'Rashek',
    group: 'ministry',
    weight: 9,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'God and emperor',
        text: 'He has ruled for a thousand years and everyone believes him immortal. He is not the hero of the legend: he is Rashek, the Terris packman who killed that hero and took his place.',
      },
      {
        book: 2,
        role: 'An enemy who is missed',
        text: 'Once he is dead, people discover how many things he was holding in place. He did use the power at the Well, in his own way.',
      },
      {
        book: 3,
        role: 'The tyrant who planned ahead',
        text: 'He knew what would return. He left stores of food, and messages cut into metal, for those who would have to hold out after him.',
      },
    ],
  },
  {
    character: 'marsh',
    name: 'Marsh',
    wiki: 'Marsh',
    group: 'ministry',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The serious brother',
        text: 'He used to lead the skaa rebellion, then gave it up. He infiltrates the Ministry so well that they turn him into an Inquisitor.',
      },
      {
        book: 2,
        role: 'Steel Inquisitor',
        text: 'He goes with Sazed to a stronghold of the Inquisitors. He is already less his own master than he seems.',
      },
      {
        book: 3,
        role: 'Prisoner in his own body',
        text: 'Ruin moves him like a puppet. He waits for a single moment of freedom, and when it comes he uses it to tear out Vin’s earring.',
      },
    ],
  },
  {
    character: 'tevidian',
    name: 'Tevidian',
    wiki: 'Tevidian',
    group: 'ministry',
    weight: 2,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Lord Prelan',
        text: 'The head of the obligators. He had a daughter with a skaa woman, which is forbidden, and the Inquisitors use the scandal to get rid of him.',
      },
    ],
  },
  {
    character: 'yomen',
    name: 'Aradan Yomen',
    wiki: 'Aradan_Yomen',
    group: 'ministry',
    weight: 5,
    entries: [
      {
        book: 3,
        role: 'The obligator king',
        text: 'He rules Fadrex and still believes in the Lord Ruler. He is an honest opponent, and that makes everything harder.',
      },
    ],
  },

  // Terris
  {
    character: 'sazed',
    name: 'Sazed',
    wiki: 'Sazed',
    group: 'terris',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'Terris Keeper',
        text: 'He carries hundreds of lost religions in his metalminds and offers one to anybody who might need it. He serves as a steward, but disobeys with great courtesy.',
      },
      {
        book: 2,
        role: 'Scholar at war',
        text: 'He follows an inscription that contradicts everything people believed about the Hero of Ages. He holds a city gate against the koloss, and loses Tindwyl.',
      },
      {
        book: 3,
        role: 'The Hero of Ages',
        text: 'In mourning, he takes his religions apart one by one and stops believing in any of them. Yet the prophecy spoke of him: he gathers both powers and puts the world back together.',
      },
    ],
  },
  {
    character: 'tindwyl',
    name: 'Tindwyl',
    wiki: 'Tindwyl',
    group: 'terris',
    weight: 5,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The stern Keeper',
        text: 'A specialist in the lives of great leaders. She takes an awkward young king and teaches him to stand up straight. She dies defending the city.',
      },
      {
        book: 3,
        role: 'The absence',
        text: 'She is the reason Sazed can no longer believe in anything.',
      },
    ],
  },
  {
    character: 'alendi',
    name: 'Alendi',
    wiki: 'Alendi',
    group: 'terris',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 2,
        role: 'The wrong hero',
        text: 'A thousand years ago everyone thought he was the Hero of Ages. His logbook tells of a good, tired man who never got to use the power.',
      },
    ],
  },
  {
    character: 'kwaan',
    name: 'Kwaan',
    wiki: 'Kwaan',
    group: 'terris',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 2,
        role: 'The man who engraved the truth',
        text: 'He proclaimed Alendi a hero, then understood his mistake. He wrote it in metal because he trusted nothing else.',
      },
      {
        book: 3,
        role: 'He was right',
        text: 'Only metal is safe: Ruin can change any other text.',
      },
    ],
  },

  // The kandra
  {
    character: 'oreseur',
    name: 'OreSeur',
    wiki: 'OreSeur',
    group: 'kandra',
    weight: 4,
    diesIn: 2,
    entries: [
      {
        book: 1,
        role: 'Lord Renoux, more or less',
        text: 'A kandra, a creature that takes the shape of the dead. Under Contract, he plays the nobleman who passes for Vin’s uncle.',
      },
      {
        book: 2,
        role: 'Absent',
        text: 'Vin thinks he is beside her in the body of a wolfhound. The real OreSeur has already been killed and replaced.',
      },
    ],
  },
  {
    character: 'tensoon',
    name: 'TenSoon',
    wiki: 'TenSoon',
    group: 'kandra',
    weight: 7,
    entries: [
      {
        book: 2,
        role: 'The spy inside the dog',
        text: 'He took OreSeur’s place to watch Vin. He ends up caring for her, and breaks his Contract to save her.',
      },
      {
        book: 3,
        role: 'The accused',
        text: 'He gives himself up to his people to warn them that the world is ending, and is condemned. He escapes, and runs to find Vin.',
      },
    ],
  },
  {
    character: 'kanpaar',
    name: 'KanPaar',
    wiki: 'KanPaar',
    group: 'kandra',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The accuser',
        text: 'Voice of the Second Generation. He defends the rules of the kandra until he forgets what they were for.',
      },
    ],
  },
  {
    character: 'melaan',
    name: 'MeLaan',
    wiki: 'MeLaan',
    group: 'kandra',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The pupil',
        text: 'A young kandra raised by TenSoon. She helps him escape by bringing back the bones of the wolfhound.',
      },
    ],
  },
  {
    character: 'haddek',
    name: 'Haddek',
    wiki: 'Haddek',
    group: 'kandra',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The eldest',
        text: 'Leader of the First Generation. He remembers being a man, and keeps the truth about where his people come from.',
      },
    ],
  },

  // Soldiers and rulers
  {
    character: 'demoux',
    name: 'Demoux',
    wiki: 'Demoux',
    group: 'rulers',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The soldier picked from the crowd',
        text: 'Kelsier has him fight in front of everyone, to show what faith can do.',
      },
      {
        book: 2,
        role: 'The devout captain',
        text: 'One of the first in the Church of the Survivor, he looks at Vin with a little too much reverence.',
      },
      {
        book: 3,
        role: 'Elend’s general',
        text: 'He leads the men who lived through the mist sickness.',
      },
    ],
  },
  {
    character: 'goradel',
    name: 'Goradel',
    wiki: 'Goradel',
    group: 'rulers',
    weight: 2,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'The guard who changes sides',
        text: 'Vin could kill him in the palace and lets him choose instead. He chooses well.',
      },
      {
        book: 3,
        role: 'The messenger',
        text: 'He leaves Urteau with a message from Spook cut into metal. Marsh stops him, but the words still do their work.',
      },
    ],
  },
  {
    character: 'cett',
    name: 'Ashweather Cett',
    wiki: 'Ashweather_Cett',
    group: 'rulers',
    weight: 4,
    entries: [
      {
        book: 2,
        role: 'The second army',
        text: 'A self-made king, foul-mouthed and very sharp, who cannot walk. He comes to take Luthadel and ends up helping to save it.',
      },
      {
        book: 3,
        role: 'The awkward adviser',
        text: 'He tells Elend what nobody else dares to say. Fadrex was his home, and now another man holds it.',
      },
    ],
  },
  {
    character: 'allrianne',
    name: 'Allrianne Cett',
    wiki: 'Allrianne_Cett',
    group: 'rulers',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'Less silly than she looks',
        text: 'She enters the city in lace and perfume and decides that Breeze is the man for her. She can stir emotions as well as he can calm them.',
      },
      {
        book: 3,
        role: 'Beside Breeze',
        text: 'She follows him to Urteau, and understands people better than many diplomats do.',
      },
    ],
  },
  {
    character: 'penrod',
    name: 'Ferson Penrod',
    wiki: 'Ferson_Penrod',
    group: 'rulers',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'The king chosen by the Assembly',
        text: 'A respected nobleman who takes Elend’s place through a lawful vote. After the siege he swears loyalty to him.',
      },
      {
        book: 3,
        role: 'King of Luthadel',
        text: 'Marsh drives a metal spike into him, and from then on Ruin has an ear at court.',
      },
    ],
  },
  {
    character: 'human',
    name: 'Human',
    wiki: 'Human',
    group: 'rulers',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The koloss who wanted to be something else',
        text: 'He says he is human, and he is almost right. His words help Vin understand where the koloss come from.',
      },
    ],
  },
  {
    character: 'fatren',
    name: 'Fatren',
    wiki: 'Fatren',
    group: 'rulers',
    weight: 2,
    entries: [
      {
        book: 3,
        role: 'Leader by accident',
        text: 'He holds a desperate town together. A man in white arrives from nowhere and tells him he is his emperor.',
      },
    ],
  },
  {
    character: 'slowswift',
    name: 'Slowswift',
    wiki: 'Slowswift',
    group: 'rulers',
    weight: 2,
    entries: [
      {
        book: 3,
        role: 'The old man reading at the ball',
        text: 'A nobleman of Fadrex with a sharp tongue. Vin goes to him for news.',
      },
    ],
  },

  // Urteau
  {
    character: 'quellion',
    name: 'Quellion',
    wiki: 'Quellion',
    group: 'urteau',
    weight: 5,
    entries: [
      {
        book: 3,
        role: 'The Citizen',
        text: 'He has turned the freedom of the skaa into a rule of burnings. He claims to speak for Kelsier, and he has a spike in his arm.',
      },
    ],
  },
  {
    character: 'beldre',
    name: 'Beldre',
    wiki: 'Beldre',
    group: 'urteau',
    weight: 4,
    entries: [
      {
        book: 3,
        role: 'The Citizen’s sister',
        text: 'She tries to save at least someone from her brother’s fires. Spook watches her from afar, then finds the courage to speak to her.',
      },
    ],
  },
  {
    character: 'durn',
    name: 'Durn',
    wiki: 'Durn',
    group: 'urteau',
    weight: 2,
    entries: [
      {
        book: 3,
        role: 'King of the beggars',
        text: 'He runs the underworld of Urteau’s canals and knows what a well-placed rumour is worth.',
      },
    ],
  },

  // The powers
  {
    character: 'ruin',
    name: 'Ruin',
    wiki: 'Ruin',
    group: 'powers',
    weight: 9,
    diesIn: 3,
    entries: [
      {
        book: 2,
        alias: 'The thing in the Well',
        role: 'Prisoner of the Well',
        text: 'Something was waiting inside the Well of Ascension. Vin gives up the power to save the world, and that is exactly what the thing wanted.',
      },
      {
        book: 3,
        role: 'The end of all things',
        text: 'A patient force that wants to unmake the world. It rewrites texts, borrows the voices of the dead and speaks to those who carry metal in their bodies. Its own body is atium.',
      },
    ],
  },
  {
    character: 'preservation',
    name: 'Preservation',
    wiki: 'Preservation',
    group: 'powers',
    weight: 7,
    diesIn: 3,
    entries: [
      {
        book: 2,
        alias: 'The mist spirit',
        role: 'A shape in the mists',
        text: 'A figure appears to Vin, and wounds Elend right beside the Well. It looks like an enemy, but it may have been trying to warn them.',
      },
      {
        book: 3,
        role: 'What is left of a god',
        text: 'It gave up part of itself to create people, and betrayed Ruin to imprison it. The mists are its power, waiting for someone to take it up.',
      },
    ],
  },

  // Passing through
  {
    character: 'hoid',
    name: 'Hoid',
    wiki: 'Hoid',
    group: 'strangers',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'An informant on a street corner',
        text: 'He sells news to whoever drops a coin in his hand. He has one scene and a name, and nothing explains him.',
      },
      {
        book: 3,
        role: 'A beggar in Fadrex',
        text: 'He is in another city, still selling news. Vin is about to talk to him when something tells her not to.',
      },
    ],
  },
  {
    character: 'felt',
    name: 'Felt',
    wiki: 'Felt_(Mistborn)',
    group: 'strangers',
    weight: 2,
    entries: [
      {
        book: 2,
        role: 'A spy of House Venture',
        text: 'His work is to watch without being seen, and he is good at it: almost nobody remembers his name.',
      },
    ],
  },
];
