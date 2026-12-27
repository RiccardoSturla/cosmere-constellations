import type { Appearance } from '../../types';

/**
 * Each entry says what a reader knows after finishing that book, so it must not hint at later ones.
 * `alias` hides a name that would be a spoiler.
 */
export const characters: Appearance[] = [
  // Bridge Four
  {
    character: 'kaladin',
    name: 'Kaladin',
    wiki: 'Kaladin',
    group: 'bridge',
    weight: 10,
    entries: [
      {
        book: 1,
        role: "Slave, bridgeman, surgeon's son",
        text: 'He learned to heal before he learned to kill. Betrayed and branded, he is sent to carry bridges under arrow fire, where men last a few weeks. He decides that his crew will live, and the storm answers him.',
      },
      {
        book: 2,
        role: 'Captain of the guard',
        text: 'He protects the prince he has learned to respect and hates the king he has sworn to guard. The lie nearly costs him Syl. When he finds the right words he stands in the sky and fights the Assassin in White.',
      },
      {
        book: 3,
        role: 'Windrunner',
        text: 'He flies home, and finds that the enemy are frightened families. In Kholinar people he loves kill each other in front of him, and for the first time his body stops. The next words will not come.',
      },
      {
        book: 4,
        role: 'The surgeon, again',
        text: 'Dalinar takes him off the battlefield because his mind is breaking. When the tower falls he is one of the few Radiants still standing. He accepts that he cannot save everyone, and the armour comes.',
      },
      {
        book: 5,
        role: 'Herald',
        text: 'He goes to Shinovar with a flute and an assassin, to heal people instead of fighting them. At the end he takes the place of the king of the Heralds, so that someone else does not have to.',
      },
    ],
  },
  {
    character: 'syl',
    name: 'Syl',
    wiki: 'Sylphrena',
    group: 'bridge',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'A windspren with too many questions',
        text: 'She looks like a girl made of light and at first remembers nothing. Following Kaladin she recalls what she is: an honorspren, one of those who bind themselves to people.',
      },
      {
        book: 2,
        role: 'The blade that would not be a blade',
        text: 'His broken promise almost kills her. She comes back as a weapon that takes any shape he needs, and she comes back angry on his behalf.',
      },
      {
        book: 3,
        role: 'Ancient Daughter',
        text: 'On the other side of the world she has a body, and other honorspren want to take her home by force.',
      },
      {
        book: 4,
        role: 'The one who wants to understand',
        text: 'She asks for help to feel what Kaladin feels, because watching him hurt without understanding is worse.',
      },
      {
        book: 5,
        role: 'More than a weapon',
        text: 'She grows as tall as a person, learns to hold things, and decides what she wants for herself. Then she goes with him all the same.',
      },
    ],
  },
  {
    character: 'teft',
    name: 'Teft',
    wiki: 'Teft',
    group: 'bridge',
    weight: 6,
    diesIn: 4,
    entries: [
      {
        book: 1,
        role: 'The old sergeant',
        text: 'He is the first to follow Kaladin and the first to know what the glowing means. His family belonged to a sect that waited for the Radiants, and that is a story he does not like.',
      },
      {
        book: 2,
        role: 'The trainer',
        text: 'He shouts at new recruits, and at a captain who would rather not be a miracle.',
      },
      {
        book: 3,
        role: 'The man who does not deserve it',
        text: 'He is a slave to firemoss and hides it badly. An honorspren chooses him anyway, and he says the words because he hates himself and wants to do better.',
      },
      {
        book: 4,
        role: 'The one who stayed',
        text: 'He stands by Kaladin in the fallen tower. Moash kills his spren, then him, for no reason except to break a friend.',
      },
    ],
  },
  {
    character: 'rock',
    name: 'Rock',
    wiki: 'Rock',
    group: 'bridge',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The Horneater cook',
        text: 'He says he may not fight, for reasons of birth, so he makes stew. The stew does more for Bridge Four than any order.',
      },
      {
        book: 3,
        role: 'The man with the bow',
        text: 'His family crosses the world to find him. To save Dalinar he picks up a great bow, does what he swore not to do, and kills a man who had stopped being one.',
      },
      {
        book: 4,
        role: 'The one who goes home',
        text: 'He leaves for the Peaks with his family, to be judged for that arrow.',
      },
    ],
  },
  {
    character: 'moash',
    name: 'Moash',
    wiki: 'Moash',
    group: 'bridge',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The bridgeman with a grudge',
        text: 'The last to trust Kaladin and the best with a spear. He wants to kill lighteyes and does not hide it.',
      },
      {
        book: 2,
        role: 'A friend with a plot',
        text: 'A king let his grandparents die in prison. He is offered a chance to kill him, and asks Kaladin to look away.',
      },
      {
        book: 3,
        role: 'The man who gave up his pain',
        text: 'He serves the enemy because they ask nothing of his heart. He kills Elhokar in front of his son, then a Herald, and receives a new name: Vyre.',
      },
      {
        book: 4,
        role: 'He Who Quiets',
        text: 'He gives his guilt to Odium and feels nothing. He kills Teft to push Kaladin to the edge. The light of the tower takes his eyes.',
      },
      {
        book: 5,
        role: 'The man with crystal eyes',
        text: 'Odium gives him new sight and a war to use it in. He goes back to the plains where he was a bridgeman, and kills his own crew.',
      },
    ],
  },
  {
    character: 'sigzil',
    name: 'Sigzil',
    wiki: 'Sigzil',
    group: 'bridge',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The scholar of the crew',
        text: 'An Azish man with perfect manners among slaves. He was once the apprentice of a man who told stories on every road of the world.',
      },
      {
        book: 2,
        role: 'The one who measures',
        text: 'When his captain begins to glow, he makes a list of experiments.',
      },
      {
        book: 4,
        role: 'The new commander',
        text: 'With Kaladin at rest, he has to lead the Windrunners, and writes good reports about it.',
      },
      {
        book: 5,
        role: 'The one who broke his oath',
        text: 'He commands the defence of the Shattered Plains. To save his spren he gives up his oaths, and loses everything else. Then Wit hands him something too dangerous to keep, and he has to run.',
      },
    ],
  },
  {
    character: 'lopen',
    name: 'Lopen',
    wiki: 'Lopen',
    group: 'bridge',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The one-armed Herdazian',
        text: 'He has one arm, a joke for every day of the week and a cousin for every need. Kaladin takes him when nobody else would.',
      },
      {
        book: 2,
        role: 'The one whose arm grows back',
        text: 'He tries for weeks to breathe in the light. When it works, the first thing he does is make a rude gesture with a new hand.',
      },
      {
        book: 3,
        role: 'The Lopen, Radiant',
        text: 'He has two arms and a spren who laughs at the same things.',
      },
    ],
  },
  {
    character: 'skar',
    name: 'Skar',
    wiki: 'Skar',
    group: 'bridge',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A bridgeman who will not quit',
        text: 'He takes the front row when the arrows come, and never says that it is unfair.',
      },
      {
        book: 3,
        role: 'The teacher who cannot do it',
        text: 'He teaches the others how to draw in the light and cannot manage it himself, until he stops looking at his own hands.',
      },
    ],
  },
  {
    character: 'drehy',
    name: 'Drehy',
    wiki: 'Drehy',
    group: 'bridge',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The tall one',
        text: 'One of the first to train with Kaladin at the bottom of the chasms.',
      },
      {
        book: 3,
        role: 'The one who got the boy out',
        text: 'When Kholinar falls he and Skar stay behind, and bring back the prince alive.',
      },
    ],
  },
  {
    character: 'leyten',
    name: 'Leyten',
    wiki: 'Leyten',
    group: 'bridge',
    weight: 3,
    diesIn: 5,
    entries: [
      {
        book: 1,
        role: 'The armourer',
        text: 'He knows how to fit armour, even when it is made of what lies in the chasms.',
      },
      {
        book: 5,
        role: 'A Radiant to the end',
        text: 'He dies on the Shattered Plains, killed by a man who used to eat from the same pot.',
      },
    ],
  },
  {
    character: 'dabbid',
    name: 'Dabbid',
    wiki: 'Dabbid',
    group: 'bridge',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The one who does not speak',
        text: 'Something in him stopped after his first bridge run. The crew feeds him and never leaves him behind.',
      },
      {
        book: 4,
        role: 'The one who speaks',
        text: 'Everybody thought he had nothing to say. In the occupied tower he carries messages for its hidden spirit, and tells Kaladin what he was ashamed to tell.',
      },
    ],
  },
  {
    character: 'rlain',
    name: 'Rlain',
    wiki: 'Rlain',
    group: 'bridge',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The parshman of the crew',
        text: 'Given to Bridge Four as an insult, he carries his weight and never says a word. The others start to save him some stew.',
        alias: 'Shen',
      },
      {
        book: 2,
        role: 'A spy among friends',
        text: 'He was a Parshendi soldier all along, sent to watch. He leaves to warn his people, and comes back with his real name, because he has nowhere else to go.',
      },
      {
        book: 3,
        role: 'The only one of his kind',
        text: 'He wears the uniform of Bridge Four, and people still step aside when he passes.',
      },
      {
        book: 4,
        role: 'The one the spren chose late',
        text: 'The honorspren do not want him. He helps Kaladin in the tower and Venli out of it, and a spren of another colour comes for him.',
      },
      {
        book: 5,
        role: 'Bridger of minds',
        text: 'In visions of the past he finds both a way to forgive and Renarin. Together they open the prison of the Unmade who once spoke for his people.',
      },
    ],
  },
  {
    character: 'cord',
    name: 'Cord',
    wiki: 'Cord',
    group: 'bridge',
    weight: 3,
    entries: [
      {
        book: 3,
        role: "Rock's daughter",
        text: 'She guides Shallan and the others through the battle at Thaylen City, and finds a suit of armour that nobody had claimed for ages.',
      },
    ],
  },
  {
    character: 'lyn',
    name: 'Lyn',
    wiki: 'Lyn',
    group: 'bridge',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The scout who learns to fly',
        text: 'Bridge Four asks her to keep their books. She asks for a spear.',
      },
      {
        book: 4,
        role: 'A Windrunner',
        text: 'She loved Kaladin for a while, and was honest enough to say why it did not work.',
      },
    ],
  },
  {
    character: 'phendorana',
    name: 'Phendorana',
    wiki: 'Phendorana',
    group: 'bridge',
    weight: 3,
    diesIn: 4,
    entries: [
      {
        book: 4,
        role: "Teft's honorspren",
        text: 'She is older than Syl and does not let him pity himself. She is the first spren to be killed by a new kind of light.',
      },
    ],
  },
  // Hearthstone
  {
    character: 'tien',
    name: 'Tien',
    wiki: 'Tien',
    group: 'hearth',
    weight: 5,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The brother who found pretty stones',
        text: 'He could make Kaladin smile in the season of rain. He was sent to the war at an age when he should have been carving wood, and Kaladin went with him and could not save him.',
      },
    ],
  },
  {
    character: 'lirin',
    name: 'Lirin',
    wiki: 'Lirin',
    group: 'hearth',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The surgeon of Hearthstone',
        text: 'He teaches his son that there are two kinds of people, those who take lives and those who save them. He stood up to a powerful man, and his family paid.',
      },
      {
        book: 3,
        role: 'The father who thought his son was dead',
        text: 'Kaladin comes to his door in the storm, alive, with a spear.',
      },
      {
        book: 4,
        role: 'A surgeon in an occupied tower',
        text: 'He believes that every fight makes more wounded. He and Kaladin say terrible things to each other, and then he lets them paint the mark on his forehead.',
      },
    ],
  },
  {
    character: 'hesina',
    name: 'Hesina',
    wiki: 'Hesina',
    group: 'hearth',
    weight: 4,
    entries: [
      {
        book: 1,
        role: "Kaladin's mother",
        text: 'She works beside her husband, laughs where he cannot, and once gave up a better name to marry him.',
      },
      {
        book: 4,
        role: 'The one who keeps the peace',
        text: 'In the tower she stands between two stubborn men and is right about both.',
      },
    ],
  },
  {
    character: 'oroden',
    name: 'Oroden',
    wiki: 'Oroden',
    group: 'hearth',
    weight: 2,
    entries: [
      {
        book: 3,
        role: 'A little brother',
        text: 'Kaladin comes home and finds a baby who was born after they stopped waiting for him.',
      },
    ],
  },
  {
    character: 'roshone',
    name: 'Roshone',
    wiki: 'Roshone',
    group: 'hearth',
    weight: 4,
    diesIn: 4,
    entries: [
      {
        book: 1,
        role: 'The lord sent to a small town',
        text: 'A bitter man in disgrace, he blames Lirin for the death of his son, and sends Tien to war to make him pay.',
      },
      {
        book: 2,
        role: 'A name in an old story',
        text: 'The grandparents of Moash died because of him. He was sent to Hearthstone as a punishment, and brought the harm with him.',
      },
      {
        book: 3,
        role: 'The lord who hides in his cellar',
        text: 'Kaladin hits him once. He had waited years.',
      },
      { book: 4, role: 'A sentence', text: 'Moash comes for him when the town is taken.' },
    ],
  },
  {
    character: 'laral',
    name: 'Laral',
    wiki: 'Laral',
    group: 'hearth',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The girl on the hill',
        text: 'She and Kaladin were meant for each other, until his father lost his place in town.',
      },
      {
        book: 3,
        role: 'The lady of the manor',
        text: 'She married Roshone, holds the town together and lets nobody feel sorry for her.',
      },
      {
        book: 4,
        role: 'The leader of those who left',
        text: 'She brings the people of Hearthstone to safety in the tower.',
      },
    ],
  },
  // House Kholin
  {
    character: 'dalinar',
    name: 'Dalinar',
    wiki: 'Dalinar_Kholin',
    group: 'kholin',
    weight: 10,
    diesIn: 5,
    entries: [
      {
        book: 1,
        role: 'The Blackthorn, reading a book',
        text: 'Once the terror of the world, he now sees visions in the storms and wonders if he is going mad. Betrayed on the battlefield, he pays for the lives of a few slaves with a sword worth a kingdom.',
      },
      {
        book: 2,
        role: 'Highprince of War',
        text: 'He tries to make ten princes march together. On top of a lost city he speaks to the storm itself, and binds it.',
      },
      {
        book: 3,
        role: 'The man who takes the next step',
        text: 'His memory returns, and with it a burned city and the wife he killed there. Odium asks for that pain in exchange for peace. He keeps it, and three realms meet in his hands.',
      },
      {
        book: 4,
        role: 'The one who sets the terms',
        text: 'He learns to write, listens to the past and makes a bargain with a god: one duel, ten days away.',
      },
      {
        book: 5,
        role: 'The one who lets go',
        text: 'He takes the power of Honor, understands where the duel leads and breaks his own oath. He dies holding his grandson, with a trap closing behind him.',
      },
    ],
  },
  {
    character: 'adolin',
    name: 'Adolin',
    wiki: 'Adolin_Kholin',
    group: 'kholin',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The best duellist in the army',
        text: 'He loves swords, good coats and his father, in an order that changes. He fears that his father is losing his mind.',
      },
      {
        book: 2,
        role: 'The one who did it',
        text: 'He fights four men at once and almost dies. Later, in a dark corridor, he meets the man who tried to murder his father, and there is no duel.',
      },
      {
        book: 3,
        role: 'The prince who does not want a crown',
        text: 'No spren has chosen him and he keeps going. He marries Shallan, refuses the throne and starts saying good morning to his sword.',
      },
      {
        book: 4,
        role: 'The one on trial',
        text: 'He goes to the honorspren to answer for the sins of all humans, with nothing to offer except himself.',
      },
      {
        book: 5,
        role: 'The one who stood',
        text: 'He holds a city that is not his with whoever is left. He loses a leg and a father, and founds an order for people who keep promises without an oath.',
      },
    ],
  },
  {
    character: 'maya',
    name: 'Maya',
    wiki: 'Mayalaran',
    group: 'kholin',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'The sword',
        text: 'Her eyes were scratched out when her knight broke his oath, long ago. She has been a weapon ever since, and she has just told Adolin her name.',
      },
      {
        book: 4,
        role: 'The witness',
        text: 'Everyone thinks she cannot speak. At the trial she stands up and says that the spren were not victims: they chose.',
      },
      {
        book: 5,
        role: 'The one who calls the others',
        text: 'She wakes a little more each day. She leaves to find those like her, and comes back with an army.',
      },
    ],
  },
  {
    character: 'renarin',
    name: 'Renarin',
    wiki: 'Renarin_Kholin',
    group: 'kholin',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The second son',
        text: 'His blood is weak, people make him nervous and he does not know where to put his hands. He runs in front of a monster to save his father anyway.',
      },
      {
        book: 2,
        role: 'The one who wrote on the walls',
        text: 'He joins Bridge Four and washes the pots. The numbers that count down to the end are his: he sees what is coming and thinks that it is a sickness.',
      },
      {
        book: 3,
        role: 'A Radiant of the wrong colour',
        text: 'His spren was touched by an Unmade, and his visions show what Odium sees. Jasnah comes to kill him, and cannot.',
      },
      {
        book: 4,
        role: 'The one who is not sure',
        text: 'His visions show Moash the man that he could have been, and that is a weapon nobody had tried.',
      },
      {
        book: 5,
        role: 'The one who sees and chooses',
        text: 'He walks through the past with Rlain, stops hiding and sets an old wrong right. Afterwards he helps to rule, and refuses to be king.',
      },
    ],
  },
  {
    character: 'glys',
    name: 'Glys',
    wiki: 'Glys',
    group: 'kholin',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'A spren that has changed',
        text: 'A spren of mist turned red, who says that he was made different, not worse.',
      },
    ],
  },
  {
    character: 'navani',
    name: 'Navani',
    wiki: 'Navani_Kholin',
    group: 'kholin',
    weight: 9,
    entries: [
      {
        book: 1,
        role: "The king's mother",
        text: 'She builds machines, runs a court that was never hers and has decided to stop pretending about Dalinar.',
      },
      {
        book: 2,
        role: 'The engineer of the war',
        text: "She finds Dalinar's visions in the records and proves that he is not mad. She invents things that other people take the credit for.",
      },
      {
        book: 3,
        role: 'A queen in all but name',
        text: 'She marries Dalinar, with the storm as a witness, and runs a tower that nobody knows how to run.',
      },
      {
        book: 4,
        role: 'The scholar',
        text: 'Her first husband told her that she was not one. Prisoner in her own tower, she discovers what light is made of, and the tower answers her.',
      },
      {
        book: 5,
        role: 'The light of the tower',
        text: 'She crosses the past to look for a way out for everybody. In the end she and the Sibling sleep in crystal, so that the tower can stay awake.',
      },
    ],
  },
  {
    character: 'jasnah',
    name: 'Jasnah',
    wiki: 'Jasnah_Kholin',
    group: 'kholin',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The heretic',
        text: 'The best scholar alive, and she believes in no god. She lets a girl from the country study with her, and keeps a power that she tells nobody about.',
      },
      {
        book: 2,
        role: 'The one who died at sea',
        text: 'Knives in the night, a ship that sinks. She comes back months later from another world, with bad news and spotless notes.',
      },
      {
        book: 3,
        role: 'The queen who does not flinch',
        text: 'She is ready to kill her own cousin for the good of the world. She finds out that she is not, and is given a crown.',
      },
      {
        book: 4,
        role: 'The queen at war',
        text: 'She ends slavery with a law, goes into battle to learn what it is and shares her evenings with Wit.',
      },
      {
        book: 5,
        role: 'The one who lost the debate',
        text: 'A god uses her own arguments against her, and an ally walks away. It is the first time that being right is not enough.',
      },
    ],
  },
  {
    character: 'ivory',
    name: 'Ivory',
    wiki: 'Ivory',
    group: 'kholin',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The spren in the oil-black suit',
        text: 'He bonded with Jasnah against the will of his people, and thinks that a kind of trust can come back.',
      },
    ],
  },
  {
    character: 'elhokar',
    name: 'Elhokar',
    wiki: 'Elhokar_Kholin',
    group: 'kholin',
    weight: 6,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'The king who sees assassins',
        text: 'He is afraid of shadows with strange heads and of being less than his father. He cut the strap of his own saddle so that someone would believe him.',
      },
      {
        book: 2,
        role: 'The king who asks how',
        text: 'He gets drunk while others die for him. Then he asks a bridgeman to teach him to be a hero.',
      },
      {
        book: 3,
        role: 'The king who goes home',
        text: 'He goes back to Kholinar for his wife and son. He is on his knees, saying the first words of an oath, when Moash kills him.',
      },
    ],
  },
  {
    character: 'gavilar',
    name: 'Gavilar',
    wiki: 'Gavilar_Kholin',
    group: 'kholin',
    weight: 7,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The murdered king',
        text: "He put a kingdom together with his brother's sword, then found an old book and changed. He was killed on the night of a treaty, and the war started from there.",
      },
      {
        book: 4,
        role: 'What he was at home',
        text: 'He humiliated his wife and played with powers that he did not understand. He wanted to be remembered.',
      },
      {
        book: 5,
        role: 'The one who wanted to live forever',
        text: 'He heard the storm speak, and tried to buy a place among the Heralds. The storm saw what he was and left him.',
      },
    ],
  },
  {
    character: 'evi',
    name: 'Evi',
    wiki: 'Evi',
    group: 'kholin',
    weight: 6,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The wife who has no name',
        text: "A magic older than the kingdom took her from Dalinar's memory. When people say her name he hears only a hush, and he does not remember why he asked for that.",
        alias: 'Shshshsh',
      },
      {
        book: 3,
        role: 'The one who asked for mercy',
        text: 'She came from far away with a suit of armour, a brother and the idea that people can be kind. She went to a rebel city to make peace, and she burned with it, because of Dalinar.',
      },
    ],
  },
  {
    character: 'aesudan',
    name: 'Aesudan',
    wiki: 'Aesudan_Kholin',
    group: 'kholin',
    weight: 4,
    diesIn: 3,
    entries: [
      {
        book: 3,
        role: 'The queen of a mad city',
        text: 'Left to govern Kholinar, she lets an Unmade into the palace and another one inside herself.',
      },
    ],
  },
  {
    character: 'gavinor',
    name: 'Gavinor',
    wiki: 'Gavinor_Kholin',
    group: 'kholin',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'The little prince',
        text: 'He is found in the ruined palace, with things around him that wore friendly faces.',
      },
      {
        book: 4,
        role: 'A child with a wooden sword',
        text: 'He is afraid of everything, and wants to learn to fight the man who killed his father.',
      },
      {
        book: 5,
        role: 'The champion',
        text: 'Odium takes him, and for him twenty years go by. He comes back a grown man, taught to hate, to face the grandfather who will not strike him.',
      },
    ],
  },
  {
    character: 'kadash',
    name: 'Kadash',
    wiki: 'Kadash',
    group: 'kholin',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The ardent with a scar',
        text: 'He was a soldier of the Blackthorn before he was a priest, and the two men still know each other.',
      },
      {
        book: 3,
        role: 'The one who remembers Rathalas',
        text: 'He was there when the city burned. It is why he put on a robe.',
      },
    ],
  },
  {
    character: 'rushu',
    name: 'Rushu',
    wiki: 'Rushu',
    group: 'kholin',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'The brilliant distracted ardent',
        text: 'The best helper Navani could ask for, as long as somebody reminds her where she was going.',
      },
    ],
  },
  // The highprinces
  {
    character: 'sadeas',
    name: 'Sadeas',
    wiki: 'Torol_Sadeas',
    group: 'camps',
    weight: 7,
    diesIn: 2,
    entries: [
      {
        book: 1,
        role: 'The friend who left',
        text: 'He helped Gavilar take the kingdom. He uses bridgemen as arrow bait, and one day he turns his army around and leaves Dalinar to die on a plateau.',
      },
      {
        book: 2,
        role: 'The one who would not stop',
        text: 'He promises to destroy Dalinar and smiles while he says it. Adolin finds him alone, and kills him.',
      },
    ],
  },
  {
    character: 'ialai',
    name: 'Ialai',
    wiki: 'Ialai_Sadeas',
    group: 'camps',
    weight: 5,
    diesIn: 4,
    entries: [
      {
        book: 1,
        role: 'The other half of Sadeas',
        text: 'She has spies in every camp and a laugh that means trouble. They are very happy together.',
      },
      { book: 3, role: 'The widow', text: "She puts Amaram in her husband's place and waits." },
      {
        book: 4,
        role: 'A widow with secrets',
        text: 'She leads what is left of the Sons of Honor. Somebody poisons her before she can say what she knows.',
      },
    ],
  },
  {
    character: 'amaram',
    name: 'Amaram',
    wiki: 'Meridas_Amaram',
    group: 'camps',
    weight: 7,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'The honourable officer',
        text: 'Every soldier wants to serve under him. Kaladin saved his life, and he took the reward, killed the witnesses and had Kaladin branded as a slave.',
      },
      {
        book: 2,
        role: 'The one who wants the storm',
        text: 'He believes that the Heralds will come back if the enemy does, so he works for the enemy to come back.',
      },
      {
        book: 3,
        role: 'The one with nine hearts',
        text: 'He cannot live with what he has done, so he sells it. He swallows a gem with an Unmade inside, and an arrow ends it.',
      },
    ],
  },
  {
    character: 'sebarial',
    name: 'Sebarial',
    wiki: 'Turinad_Sebarial',
    group: 'camps',
    weight: 4,
    entries: [
      {
        book: 2,
        role: 'The highprince who sells laundry',
        text: 'Everyone laughs at him because he farms and runs shops instead of fighting. He is the only one who is getting rich.',
      },
    ],
  },
  {
    character: 'palona',
    name: 'Palona',
    wiki: 'Palona',
    group: 'camps',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'The one who really runs the camp',
        text: 'Officially she is a mistress, which means that she does all the work and gets to complain about it.',
      },
    ],
  },
  {
    character: 'aladar',
    name: 'Aladar',
    wiki: 'Aladar',
    group: 'camps',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'One of the ten princes',
        text: 'He plays the game of the warcamps well, and keeps out of its way.',
      },
      {
        book: 2,
        role: 'The one who marches',
        text: 'He joins Dalinar when it costs him something, and finds that he likes it.',
      },
    ],
  },
  {
    character: 'roion',
    name: 'Roion',
    wiki: 'Roion',
    group: 'camps',
    weight: 2,
    diesIn: 2,
    entries: [
      { book: 1, role: 'The least of the ten', text: 'His army is small and his voice is smaller.' },
      {
        book: 2,
        role: 'The one who came anyway',
        text: 'He marches with Dalinar to the centre of the plains and dies there.',
      },
    ],
  },
  {
    character: 'ruthar',
    name: 'Ruthar',
    wiki: 'Ruthar',
    group: 'camps',
    weight: 2,
    entries: [
      { book: 1, role: 'A loud highprince', text: 'He is always near someone more powerful, agreeing.' },
      {
        book: 4,
        role: 'The one who insulted a queen',
        text: 'He speaks too much in front of Jasnah, and leaves without his title.',
      },
    ],
  },
  {
    character: 'relis',
    name: 'Relis',
    wiki: 'Relis',
    group: 'camps',
    weight: 2,
    entries: [
      {
        book: 2,
        role: 'The duellist who brings friends',
        text: 'Adolin challenges him and anyone he wants to bring. He brings three.',
      },
    ],
  },
  // Shallan's people
  {
    character: 'shallan',
    name: 'Shallan',
    wiki: 'Shallan_Davar',
    group: 'davar',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'The thief who draws',
        text: 'Her family is ruined, so she crosses the sea to rob the most famous scholar alive. She draws everything she sees, including things that are not there. She has killed someone, and says so only at the end.',
      },
      {
        book: 2,
        role: 'The girl who becomes others',
        text: 'Shipwrecked, she lies her way across a desert with an army of deserters. She remembers what she did as a child, and finds the way to a lost city.',
      },
      {
        book: 3,
        role: 'Three women',
        text: 'Shallan, Veil who drinks and spies, Radiant who fights. She is not sure which one is the disguise. She marries Adolin as herself.',
      },
      {
        book: 4,
        role: 'The one with a door in her head',
        text: 'Behind it stands the worst thing that she ever did. She opens it, and what she finds is looking at her without eyes, and forgives her.',
      },
      {
        book: 5,
        role: 'The one who hunts the hunters',
        text: 'She ends her war with the Ghostbloods inside the memories of the world, and meets the mother she killed. She is left on the wrong side, far from Adolin.',
      },
    ],
  },
  {
    character: 'pattern',
    name: 'Pattern',
    wiki: 'Pattern',
    group: 'davar',
    weight: 7,
    entries: [
      {
        book: 2,
        role: 'A design that likes lies',
        text: 'He is a moving pattern on a wall, then on a dress. He hums, collects human nonsense and is quite sure that Shallan will kill him one day.',
      },
      {
        book: 3,
        role: 'Mmm',
        text: 'He watches people with great interest and is a terrible keeper of secrets.',
      },
      {
        book: 4,
        role: 'The one who lied once',
        text: 'He had been hiding something from her, to protect her. It is the only lie he was ever good at.',
      },
    ],
  },
  {
    character: 'testament',
    name: 'Testament',
    wiki: 'Testament',
    group: 'davar',
    weight: 5,
    entries: [
      {
        book: 4,
        role: 'The first one',
        text: 'A Cryptic with a broken pattern. She came to a child who needed her, and that child broke the bond. She would do it again.',
      },
    ],
  },
  {
    character: 'helaran',
    name: 'Helaran',
    wiki: 'Helaran_Davar',
    group: 'davar',
    weight: 5,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The eldest brother',
        text: 'He left home with a Shardblade and promises. He was the man in the armour whom Kaladin killed to save Amaram.',
      },
      {
        book: 3,
        role: 'A Skybreaker in waiting',
        text: 'He had been chosen by an order that was never really gone, and was sent to kill a man who deserved it.',
      },
    ],
  },
  {
    character: 'lin-davar',
    name: 'Lin Davar',
    wiki: 'Lin_Davar',
    group: 'davar',
    weight: 5,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The father',
        text: 'He was in debt to dangerous people and dangerous himself. He is dead when the story begins, and Shallan knows how.',
      },
      {
        book: 2,
        role: 'A man who lied for his daughter',
        text: 'He let the whole world think that he had killed his wife. The lie ate him. Shallan ended it with a necklace and a lullaby.',
      },
    ],
  },
  {
    character: 'balat',
    name: 'Balat',
    wiki: 'Balat_Davar',
    group: 'davar',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The brother in charge',
        text: 'He writes to Shallan by spanreed, tries to keep the house standing and does it badly.',
      },
      {
        book: 3,
        role: 'A brother in the tower',
        text: 'He arrives in Urithiru alive, which is more than she had hoped for.',
      },
    ],
  },
  {
    character: 'wikim',
    name: 'Wikim',
    wiki: 'Wikim_Davar',
    group: 'davar',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The brother who gave up',
        text: 'Shallan used to bring him problems in numbers, so that he would have a reason to get up.',
      },
    ],
  },
  {
    character: 'jushu',
    name: 'Jushu',
    wiki: 'Jushu_Davar',
    group: 'davar',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The brother who gambles',
        text: 'He once gambled himself away, and his sister bought him back.',
      },
    ],
  },
  {
    character: 'chana',
    name: 'Chana',
    wiki: 'Chanarach',
    group: 'davar',
    weight: 6,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The one who came with a knife',
        text: 'She found out what her little girl could do and tried to kill her. The girl had a sword that nobody could see.',
        alias: "Shallan's mother",
      },
      {
        book: 5,
        role: 'A Herald with a family',
        text: 'She was one of the ten. She had wanted a small life, and lost it on the day she was asked to choose between an order and her daughter.',
      },
    ],
  },
  {
    character: 'malise',
    name: 'Malise',
    group: 'davar',
    weight: 2,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The second wife',
        text: 'She tries to be kind to children who are not hers, in a house where kindness is dangerous.',
      },
    ],
  },
  {
    character: 'tyn',
    name: 'Tyn',
    wiki: 'Tyn',
    group: 'davar',
    weight: 4,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The teacher of tricks',
        text: 'A con artist who takes Shallan for a colleague and teaches her how to be somebody else. Then she reads the name of her next target.',
      },
    ],
  },
  {
    character: 'gaz',
    name: 'Gaz',
    wiki: 'Gaz',
    group: 'davar',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The sergeant with one eye',
        text: 'He sends bridgemen to die and takes a cut of their pay. He is in debt, and afraid of the dark on his blind side.',
      },
      {
        book: 2,
        role: 'A deserter with a sketch in his pocket',
        text: 'Shallan draws him as the soldier he could be. He looks at it for a long time.',
      },
    ],
  },
  {
    character: 'vathah',
    name: 'Vathah',
    wiki: 'Vathah',
    group: 'davar',
    weight: 4,
    entries: [
      {
        book: 2,
        role: 'The deserter captain',
        text: 'He leads men who have run away from everything. A girl on a cart speaks to him as if he were a hero, and it works.',
      },
      {
        book: 4,
        role: 'A Lightweaver who grumbles',
        text: 'He turns stone into bronze and denies any talent.',
      },
    ],
  },
  {
    character: 'ishnah',
    name: 'Ishnah',
    wiki: 'Ishnah',
    group: 'davar',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The one who wanted to be a spy',
        text: 'She follows the Ghostbloods because they are mysterious. Veil offers her something better.',
      },
    ],
  },
  {
    character: 'red',
    name: 'Red',
    wiki: 'Red',
    group: 'davar',
    weight: 2,
    entries: [{ book: 2, role: 'One of the deserters', text: 'He laughs more than the others, and stays.' }],
  },
  {
    character: 'beryl',
    name: 'Beryl',
    wiki: 'Beryl',
    group: 'davar',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'The new Lightweaver',
        text: 'The latest to join, and the first to be suspected when somebody inside is sending messages.',
      },
    ],
  },
  {
    character: 'yalb',
    name: 'Yalb',
    wiki: 'Yalb',
    group: 'davar',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'A sailor who gives good advice',
        text: 'He takes Shallan around Kharbranth and teaches her how to pay a porter without being robbed.',
      },
      {
        book: 2,
        role: 'Lost with the ship',
        text: 'The ship goes down in the night, and nobody sees him come up.',
      },
    ],
  },
  {
    character: 'tvlakv',
    name: 'Tvlakv',
    wiki: 'Tvlakv',
    group: 'davar',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The slaver with a wagon',
        text: 'He sells Kaladin to the army, and seems almost sorry.',
      },
      {
        book: 2,
        role: 'The slaver with a passenger',
        text: 'He picks up a shipwrecked lady, and little by little stops being in charge of his own wagons.',
      },
    ],
  },
  // Ghostbloods
  {
    character: 'mraize',
    name: 'Mraize',
    wiki: 'Mraize',
    group: 'ghosts',
    weight: 7,
    diesIn: 5,
    entries: [
      {
        book: 2,
        role: 'The hunter with a scarred face',
        text: 'He likes strange creatures, fine clothes and dangerous students. He gives Shallan tasks, and pays in answers.',
      },
      {
        book: 4,
        role: 'The one with a cage',
        text: 'He tells her where the Ghostbloods come from: farther than she had imagined. He wants light that can be carried between worlds.',
      },
      {
        book: 5,
        role: 'The end of the hunt',
        text: 'He goes after the same prison as Shallan, still sure that he has something to teach her. She kills him.',
      },
    ],
  },
  {
    character: 'iyatil',
    name: 'Iyatil',
    wiki: 'Iyatil',
    group: 'ghosts',
    weight: 5,
    diesIn: 5,
    entries: [
      {
        book: 2,
        role: 'The small one with a mask',
        text: 'She never takes it off. She is the teacher of Mraize, and he is afraid of her.',
      },
      {
        book: 5,
        role: 'The mask comes off',
        text: 'She hunts Shallan with the face of somebody else. It is a trick that Shallan knows better.',
      },
    ],
  },
  {
    character: 'kelsier',
    name: 'Thaidakar',
    wiki: 'Thaidakar',
    group: 'ghosts',
    weight: 6,
    entries: [
      {
        book: 2,
        role: 'A master nobody has seen',
        text: 'A name spoken with care by people who fear nothing else.',
      },
      {
        book: 4,
        role: 'The Lord of Scars',
        text: 'He leads the Ghostbloods from another world and cannot leave it. Wit has a message for him, and it is not polite.',
      },
      {
        book: 5,
        role: 'A voice in a box',
        text: 'Years ago he was already talking to Gavilar from another world, and asking for things.',
      },
    ],
  },
  {
    character: 'kabsal',
    name: 'Kabsal',
    wiki: 'Kabsal',
    group: 'ghosts',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The kind ardent with the jam',
        text: 'He brings Shallan bread, jokes and attention. He is there to kill Jasnah, and dies of his own poison.',
      },
    ],
  },
  // Singers and Fused
  {
    character: 'eshonai',
    name: 'Eshonai',
    wiki: 'Eshonai',
    group: 'singers',
    weight: 8,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'A knight on the wrong side',
        text: 'In the middle of the battle this enemy stops and looks at Dalinar, as if there were something to say.',
        alias: 'The Parshendi Shardbearer',
      },
      {
        book: 2,
        role: 'The last general',
        text: 'An explorer who had to become a soldier. She wants peace, takes a new form to save her people, and it sings louder than she does.',
      },
      {
        book: 3,
        role: 'The one in the chasm',
        text: 'Her body lies at the bottom of the plains, still in its armour, with a small light beside it.',
      },
      {
        book: 4,
        role: 'The one who ran towards the storm',
        text: 'In her last moments she is herself again. She speaks the first words of an oath, and sees the whole world from above, as she had always wanted.',
      },
    ],
  },
  {
    character: 'venli',
    name: 'Venli',
    wiki: 'Venli',
    group: 'singers',
    weight: 8,
    entries: [
      {
        book: 2,
        role: 'The sister who had an idea',
        text: 'A brilliant scholar who finds the old forms and hands them to her people. She does not say where the idea came from.',
      },
      {
        book: 3,
        role: 'The prophet of the enemy',
        text: 'Her people are gone, and she gives speeches for those who took them. A small light hides inside her, and hums another rhythm.',
      },
      {
        book: 4,
        role: 'The one who did it',
        text: 'She remembers all of it: the envy, the voice in the gem, the choice. She says words that she is ashamed of and means them, and goes to find those who are left.',
      },
      {
        book: 5,
        role: 'A listener again',
        text: 'She comes home, talks to the stone and to the beasts of the chasms, and helps her people to win a land by treaty.',
      },
    ],
  },
  {
    character: 'timbre',
    name: 'Timbre',
    wiki: 'Timbre',
    group: 'singers',
    weight: 4,
    entries: [
      {
        book: 3,
        role: 'The little comet',
        text: 'A spren of light who had chosen Eshonai. She waits beside her, then chooses the sister and starts to teach her.',
      },
    ],
  },
  {
    character: 'jaxlim',
    name: 'Jaxlim',
    wiki: 'Jaxlim',
    group: 'singers',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'The keeper of songs',
        text: 'The mother of Eshonai and Venli knew every song of the listeners. When she began to forget, one daughter would have done anything to help.',
      },
    ],
  },
  {
    character: 'thude',
    name: 'Thude',
    wiki: 'Thude',
    group: 'singers',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'The friend who said no',
        text: 'He looks at the red eyes of his general and leads away those who want to stay as they are.',
      },
      {
        book: 4,
        role: 'The one who survived',
        text: 'He kept the last listeners alive, with help from the great beasts.',
      },
    ],
  },
  {
    character: 'demid',
    name: 'Demid',
    wiki: 'Demid',
    group: 'singers',
    weight: 2,
    diesIn: 3,
    entries: [
      { book: 2, role: 'The one who followed Venli', text: 'He takes the new form because she asked.' },
      {
        book: 3,
        role: 'A body for someone else',
        text: 'An ancient soul takes him, and does not give him back.',
      },
    ],
  },
  {
    character: 'ulim',
    name: 'Ulim',
    wiki: 'Ulim',
    group: 'singers',
    weight: 4,
    entries: [
      {
        book: 4,
        role: 'The voice in the gem',
        text: 'A small red spren with a loud mouth. He told Venli everything she wanted to hear.',
      },
    ],
  },
  {
    character: 'leshwi',
    name: 'Leshwi',
    wiki: 'Leshwi',
    group: 'singers',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'The one who salutes',
        text: 'A Fused who fights in the sky with a spear and rules. Kaladin killed her once, and she respects him for it.',
      },
      {
        book: 4,
        role: 'The one who asked for forgiveness',
        text: 'She has fought for thousands of years. When she hears an old friendly spren in the body of Venli she weeps, and changes sides.',
      },
      {
        book: 5,
        role: 'One without powers',
        text: 'She paid for that choice with everything that made her a Fused.',
      },
    ],
  },
  {
    character: 'khen',
    name: 'Khen',
    wiki: 'Khen',
    group: 'singers',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'A parshwoman who woke up',
        text: 'She had been a slave for all her life and wakes up to be a soldier for somebody else. Moash teaches her to use a spear.',
      },
    ],
  },
  {
    character: 'sah',
    name: 'Sah',
    wiki: 'Sah',
    group: 'singers',
    weight: 3,
    diesIn: 3,
    entries: [
      {
        book: 3,
        role: 'The father with a pack of cards',
        text: 'One morning his mind is clear, and he takes his daughter and walks away. Kaladin finds him, helps him, and meets him again on the other side.',
      },
    ],
  },
  {
    character: 'raboniel',
    name: 'Raboniel',
    wiki: 'Raboniel',
    group: 'singers',
    weight: 7,
    diesIn: 4,
    entries: [
      {
        book: 4,
        role: 'The Lady of Wishes',
        text: 'She once tried to end the war with a plague. She is ancient, courteous and tired, and Navani is the best colleague that she has ever had.',
      },
    ],
  },
  {
    character: 'lezian',
    name: 'Lezian',
    wiki: 'Lezian',
    group: 'singers',
    weight: 5,
    diesIn: 4,
    entries: [
      {
        book: 4,
        role: 'The Pursuer',
        text: 'He kills whoever has killed him: that is the tradition, and he invented it. Kaladin beats him in front of everyone, and those above him do not forgive it.',
      },
    ],
  },
  {
    character: 'el',
    name: 'El',
    wiki: 'El',
    group: 'singers',
    weight: 5,
    entries: [
      {
        book: 4,
        role: 'The one without a title',
        text: 'Metal grows where his carapace should be. He finds humans interesting, and nobody finds that a comfort.',
      },
      {
        book: 5,
        role: 'The one who admired the enemy',
        text: 'He commands on the Shattered Plains and loses to a contract. He seems to enjoy it.',
      },
    ],
  },
  {
    character: 'abidi',
    name: 'Abidi',
    wiki: 'Abidi',
    group: 'singers',
    weight: 3,
    entries: [
      {
        book: 5,
        role: 'The Monarch',
        text: "He leads the attack on Azimir and wants its throne. He puts on Adolin's armour, and the armour has its own opinion.",
      },
    ],
  },
  // The Heralds
  {
    character: 'taln',
    name: 'Taln',
    wiki: 'Taln',
    group: 'heralds',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The one they left behind',
        text: 'Ten Heralds held the line, and nine walked away. He was the one who had died, so he paid for all of them. On the last page a man with a sword walks up to a city and falls.',
      },
      {
        book: 2,
        role: 'The madman with a list',
        text: 'He repeats how long it takes to train soldiers and forge bronze. Nobody believes who he says he is. Somebody has swapped his sword.',
      },
      {
        book: 3,
        role: 'The one who never broke',
        text: 'He held alone for four thousand five hundred years. In the noise of a battle he wakes up for a moment, and thanks the others for the rest that they had.',
      },
      {
        book: 5,
        role: 'The one who gets some rest',
        text: 'A new Oathpact is made, and for the first time it does not hurt.',
      },
    ],
  },
  {
    character: 'jezrien',
    name: 'Jezrien',
    wiki: 'Jezrien',
    group: 'heralds',
    weight: 6,
    diesIn: 3,
    entries: [
      {
        book: 1,
        role: 'The king who put down his sword',
        text: 'He leads the ten, and it is he who says that it is over. He drives his blade into the stone and does not look back.',
      },
      {
        book: 3,
        role: 'A drunk at the door of a palace',
        text: 'People call him Ahu and leave him food. Moash finds him and kills him with a golden knife, and this time he does not return.',
      },
    ],
  },
  {
    character: 'kalak',
    name: 'Kalak',
    wiki: 'Kalak',
    group: 'heralds',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The one who could not go back',
        text: 'He comes to the meeting after the battle, sees the swords in the ground and is too tired to say no.',
      },
      {
        book: 4,
        role: 'The one who hid among spren',
        text: "He used the name Restares and led the Sons of Honor. Now he sits as a judge at Adolin's trial, and is afraid of everything.",
      },
      {
        book: 5,
        role: 'The one who wakes up',
        text: 'After thousands of years a stranger holds out a hand to him, and says that they will begin with something simple.',
      },
    ],
  },
  {
    character: 'nale',
    name: 'Nale',
    wiki: 'Nale',
    group: 'heralds',
    weight: 7,
    entries: [
      {
        book: 2,
        role: 'A man who executes by the book',
        text: 'He finds people who are about to become Radiant and has them killed, always with the right papers. He catches a dead assassin before death is final and gives him a sword.',
      },
      {
        book: 3,
        role: 'The judge who changed sides',
        text: 'He leads the Skybreakers. He decides that the land belonged to the singers first, and that the law is with them.',
      },
      {
        book: 5,
        role: 'The one who remembers a song',
        text: 'Kaladin will not fight him, and tells him a story instead. He recalls who he was before he was a rule.',
      },
    ],
  },
  {
    character: 'ash',
    name: 'Ash',
    wiki: 'Shalash',
    group: 'heralds',
    weight: 5,
    entries: [
      {
        book: 3,
        role: 'The one who destroys her own face',
        text: 'She smashes statues and tears up paintings, always of the same woman. She goes looking for Taln, because she owes him an apology.',
      },
      {
        book: 5,
        role: 'A patron without a mask',
        text: 'She holds the hand of Taln while the ten make another promise.',
      },
    ],
  },
  {
    character: 'ishar',
    name: 'Ishar',
    wiki: 'Ishar',
    group: 'heralds',
    weight: 6,
    entries: [
      {
        book: 4,
        role: 'The god-king of Tukar',
        text: 'The wisest of the ten believes that he is the Almighty. He tries to pull spren into the world, and it goes very badly.',
      },
      {
        book: 5,
        role: 'The voice in the land of stone',
        text: 'He wanted soldiers to beat Odium and used Odium to make them. When his mind clears he is the one who knows how to forge a new pact.',
      },
    ],
  },
  {
    character: 'battar',
    name: 'Battar',
    wiki: 'Battar',
    group: 'heralds',
    weight: 3,
    entries: [
      {
        book: 5,
        role: 'The ardent who was a Herald',
        text: "She sat among Taravangian's friends under the name of Dova. She is the one who had been advising him.",
      },
    ],
  },
  // Gods and legends
  {
    character: 'stormfather',
    name: 'Stormfather',
    wiki: 'Stormfather',
    group: 'gods',
    weight: 8,
    diesIn: 5,
    entries: [
      {
        book: 1,
        role: 'The face in the storm',
        text: 'He carries the visions sent to Dalinar and does not answer questions. He speaks to Kaladin once, and is not kind.',
      },
      {
        book: 2,
        role: 'The one who refuses to be ridden',
        text: 'He is what is left of Honor. He bonds with Dalinar, and makes it clear that he will not be a sword.',
      },
      {
        book: 3,
        role: 'An old storm learning',
        text: 'He lets others into the visions, grumbles about it and is hurt when Dalinar calls him like a servant.',
      },
      {
        book: 5,
        role: 'The one who lied',
        text: "He remembered more than he had said: he is the shadow of Honor himself. He dies with Dalinar's oath.",
      },
    ],
  },
  {
    character: 'honor',
    name: 'Honor',
    wiki: 'Honor',
    group: 'gods',
    weight: 7,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The voice in the visions',
        text: 'He tells Dalinar to unite them, and to prepare. In the last vision he explains that he cannot answer, because he is dead, and that Odium killed him.',
      },
      {
        book: 5,
        role: 'Tanavast',
        text: 'He was a man before he was a god, and he was afraid. He betrayed the singers, and maybe the humans too.',
      },
    ],
  },
  {
    character: 'odium',
    name: 'Odium',
    wiki: 'Odium',
    group: 'gods',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The enemy with a name',
        text: 'One line in a vision: he killed the Almighty and is held prisoner somewhere near.',
      },
      {
        book: 3,
        role: 'The old man with a golden staff',
        text: 'He is polite. He offers to take away what hurts, and asks for so little: that it was never your fault.',
      },
      {
        book: 4,
        role: 'A new hand',
        text: 'He signs a contract with Dalinar. A few hours later the man who held the power is dead, and someone cleverer has it.',
      },
      {
        book: 5,
        role: 'Retribution',
        text: 'Two powers in one hand. The other gods have noticed, and they are afraid.',
      },
    ],
  },
  {
    character: 'cultivation',
    name: 'Cultivation',
    wiki: 'Cultivation',
    group: 'gods',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'The one who prunes',
        text: 'A goddess who answers Dalinar in person. She takes his memory so that it can grow back when he is strong enough.',
      },
      {
        book: 4,
        role: 'The one who plays far ahead',
        text: 'She prepared a man for years to take the place of Odium. It works, and she may be sorry.',
      },
      {
        book: 5,
        role: 'The one who runs',
        text: 'She threatens what the new god loves, and he answers by burning it himself. When the powers join she leaves.',
      },
    ],
  },
  {
    character: 'nightwatcher',
    name: 'Nightwatcher',
    wiki: 'Nightwatcher',
    group: 'gods',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The Old Magic',
        text: 'In a valley to the west she grants one wish and lays one curse, and does not say if they are connected.',
      },
      {
        book: 3,
        role: 'A child of a goddess',
        text: 'She is a spren who wants to understand people, and never quite does.',
      },
    ],
  },
  {
    character: 'sibling',
    name: 'The Sibling',
    wiki: 'Sibling',
    group: 'gods',
    weight: 6,
    entries: [
      {
        book: 4,
        role: 'The spirit of the tower',
        text: 'Not a man and not a woman, and very tired of humans. The Sibling pretended to be dead for a long time, and needs a friend who will not put spren in cages.',
      },
      {
        book: 5,
        role: 'The one who stays awake',
        text: 'Bound to Navani, the Sibling closes around her and keeps the light on for everybody.',
      },
    ],
  },
  {
    character: 'nohadon',
    name: 'Nohadon',
    wiki: 'Nohadon',
    group: 'gods',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'A king who walked',
        text: 'He wrote a book called The Way of Kings after walking to a far city like anybody else. Dalinar has it read to him every night.',
      },
      {
        book: 5,
        role: 'The one with fresh bread',
        text: 'Dalinar meets him in a last vision. He asks good questions and does not give answers.',
      },
    ],
  },
  {
    character: 'sja-anat',
    name: 'Sja-anat',
    wiki: 'Sja-anat',
    group: 'gods',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'The Taker of Secrets',
        text: 'An Unmade who changes other spren. She says that she wants to help, and speaks to Shallan from inside a mirror.',
      },
      {
        book: 4,
        role: 'A mother who changes sides',
        text: 'She gives her changed children to Radiants, a few at a time, and calls that safety.',
      },
      {
        book: 5,
        role: 'A mother who wants them back',
        text: 'She lent her children to Shallan. They come home.',
      },
    ],
  },
  {
    character: 're-shephir',
    name: 'Re-Shephir',
    wiki: 'Re-Shephir',
    group: 'gods',
    weight: 4,
    entries: [
      {
        book: 3,
        role: 'The Midnight Mother',
        text: 'She lies in the dark under Urithiru and copies the murders of people, because she wants to understand them. Shallan makes her run.',
      },
    ],
  },
  {
    character: 'nergaoul',
    name: 'Nergaoul',
    wiki: 'Nergaoul',
    group: 'gods',
    weight: 4,
    entries: [
      {
        book: 3,
        role: 'The Thrill',
        text: 'Dalinar knew it as the joy of battle. It is an Unmade, a red mist that loves him, and he puts it in a ruby like an old friend.',
      },
    ],
  },
  {
    character: 'yelig-nar',
    name: 'Yelig-nar',
    wiki: 'Yelig-nar',
    group: 'gods',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The Blightwind',
        text: 'Whoever swallows its gem has every power, for a short time. Then it swallows them.',
      },
    ],
  },
  {
    character: 'moelach',
    name: 'Moelach',
    wiki: 'Moelach',
    group: 'gods',
    weight: 2,
    entries: [
      {
        book: 3,
        role: 'The one behind the last words',
        text: 'An Unmade that lets the dying see a little ahead. Someone has been writing down what they say.',
      },
    ],
  },
  {
    character: 'mishram',
    name: 'Ba-Ado-Mishram',
    wiki: 'Ba-Ado-Mishram',
    group: 'gods',
    weight: 6,
    entries: [
      {
        book: 3,
        role: 'The one in the gem',
        text: 'An Unmade who once gave powers to the singers, without Odium. When she was locked up they lost their minds, all of them.',
      },
      {
        book: 4,
        role: 'A prison that people look for',
        text: 'The Ghostbloods want to know where she is. So does anyone who has understood what she could do.',
      },
      {
        book: 5,
        role: 'The one who was betrayed',
        text: 'She came to make peace and was imprisoned for it. She is angry with everyone, and Rlain and Renarin open the door.',
      },
    ],
  },
  {
    character: 'wind',
    name: 'The Wind',
    wiki: 'Wind',
    group: 'gods',
    weight: 4,
    entries: [
      {
        book: 5,
        role: 'The oldest voice',
        text: 'She was here before the gods. Almost nobody hears her now. She asks Kaladin for help, and brings him a song.',
      },
    ],
  },
  // Kharbranth
  {
    character: 'taravangian',
    name: 'Taravangian',
    wiki: 'Taravangian',
    group: 'kharbranth',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The slow, kind king',
        text: 'He opens hospitals for the poor. In a hidden room of those hospitals people are drained to death while someone notes their last words, and the Assassin in White works for him.',
      },
      {
        book: 2,
        role: 'The man of one perfect day',
        text: 'He asked for the power to save the world, and his mind changes every morning. On the best day he wrote a plan for everything. He follows it, and it is full of corpses.',
      },
      {
        book: 3,
        role: 'The king of two kingdoms',
        text: "He joins Dalinar's coalition to break it at the right moment. Odium shows him how small his plan was, and lets him save one city.",
      },
      {
        book: 4,
        role: 'The one who struck a god',
        text: 'On a stupid day, full of feeling, he takes a black sword and kills the man who holds Odium. Then he picks up the power.',
      },
      {
        book: 5,
        role: 'The god who did the sums',
        text: 'He knows every argument and has every means. He burns the city that he had sold the world to save.',
      },
    ],
  },
  {
    character: 'adrotagia',
    name: 'Adrotagia',
    wiki: 'Adrotagia',
    group: 'kharbranth',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'The friend from childhood',
        text: 'She studies the Diagram and reads his face every morning to know which king she will have today.',
      },
    ],
  },
  {
    character: 'graves',
    name: 'Graves',
    wiki: 'Graves',
    group: 'kharbranth',
    weight: 4,
    diesIn: 3,
    entries: [
      {
        book: 2,
        role: 'The patriot with a Shardblade',
        text: 'He gathers people who want Elhokar dead for the good of the kingdom. The orders come from further away.',
      },
      {
        book: 3,
        role: 'A traveller on the wrong road',
        text: 'The Fused find his wagon in the hills, and only Moash walks away.',
      },
    ],
  },
  {
    character: 'malata',
    name: 'Malata',
    wiki: 'Malata',
    group: 'kharbranth',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The Dustbringer',
        text: 'She likes to break things, and her spren agrees that humans had it coming. She works the gate for Dalinar, and reports to somebody else.',
      },
    ],
  },
  // Shinovar
  {
    character: 'szeth',
    name: 'Szeth',
    wiki: 'Szeth',
    group: 'shin',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The Assassin in White',
        text: 'He weeps while he kills. Whoever holds his stone holds him, and his masters keep passing him on. He killed the king of the Alethi in white, so that he would be seen.',
      },
      {
        book: 2,
        role: 'The one who was right',
        text: 'He falls from the sky, beaten by a Windrunner, and understands that his punishment was built on a lie. He dies, and is brought back.',
      },
      {
        book: 3,
        role: 'A follower in search of a law',
        text: 'He trains with the Skybreakers and a sword that talks. He chooses to follow Dalinar, because a man can be better than a rule.',
      },
      {
        book: 4,
        role: 'The quiet guard',
        text: 'He stands beside Dalinar with another face on. He is waiting to go home.',
      },
      {
        book: 5,
        role: 'The one who says no',
        text: 'He walks from monastery to monastery to cleanse his land, with someone who asks him what he would like. He says the last oath, then gives it back. He loses an arm and keeps himself.',
      },
    ],
  },
  {
    character: 'nightblood',
    name: 'Nightblood',
    wiki: 'Nightblood',
    group: 'shin',
    weight: 6,
    entries: [
      {
        book: 2,
        role: 'A cheerful voice in a sheath',
        text: 'Hello. Would you like to destroy some evil today? It leaks black smoke, and it is delighted with its new friend.',
        alias: 'The black sword',
      },
      {
        book: 3,
        role: 'The sword that eats',
        text: 'It drinks the light of whoever draws it, then the rest of them. It thinks that Szeth is doing very well.',
      },
      {
        book: 4,
        role: 'The weapon that killed a god',
        text: 'It was made to destroy evil and has never known what that means. This time it cut something that cannot be cut.',
      },
      {
        book: 5,
        role: 'The one who is learning',
        text: 'It tries not to eat people, and it is a real effort.',
      },
    ],
  },
  {
    character: 'neturo',
    name: 'Neturo',
    wiki: 'Neturo',
    group: 'shin',
    weight: 4,
    diesIn: 5,
    entries: [
      {
        book: 5,
        role: 'The father who went along',
        text: 'A gentle shepherd who followed his son into the monasteries, and did what the voice asked in order to stay close to him.',
      },
    ],
  },
  {
    character: 'elid',
    name: 'Elid',
    wiki: 'Elid',
    group: 'shin',
    weight: 4,
    diesIn: 5,
    entries: [
      {
        book: 5,
        role: 'The sister',
        text: 'She took care of the sheep, and lost her brother to swords. When he comes back she is holding one.',
      },
    ],
  },
  {
    character: '12124',
    name: '12124',
    wiki: '12124',
    group: 'shin',
    weight: 3,
    entries: [
      {
        book: 5,
        role: 'A highspren with doubts',
        text: 'He has a number for a name and a rule for everything. He is supposed to judge Szeth, and instead begins to listen.',
      },
    ],
  },
  {
    character: 'pozen',
    name: 'Pozen',
    wiki: 'Pozen',
    group: 'shin',
    weight: 3,
    diesIn: 5,
    entries: [
      {
        book: 5,
        role: 'The master of the assassin',
        text: 'He taught Szeth, and helped to call him a liar when he told the truth about the enemy.',
      },
    ],
  },
  // Nations and roads
  {
    character: 'lift',
    name: 'Lift',
    wiki: 'Lift',
    group: 'nations',
    weight: 7,
    entries: [
      {
        book: 2,
        role: 'The girl who steals dinners',
        text: 'She says that she is ten and that she has decided to stay ten. She turns food into light, breaks into a palace to eat and brings a dead friend back to life.',
      },
      {
        book: 3,
        role: 'A Radiant with crumbs on her face',
        text: "She walks through Dalinar's visions without being invited, and tells him that he has a nice behind. She heals the wounded on the walls of Thaylen City.",
      },
      {
        book: 4,
        role: 'The one in the cage',
        text: 'Prisoner of the Fused, she finds a way through the walls, and gives Kaladin back his friends.',
      },
      {
        book: 5,
        role: 'The one who keeps growing',
        text: 'Something has gone wrong with her wish. She goes to rescue an old swordmaster, and complains the whole way.',
      },
    ],
  },
  {
    character: 'wyndle',
    name: 'Wyndle',
    wiki: 'Wyndle',
    group: 'nations',
    weight: 4,
    entries: [
      {
        book: 2,
        role: 'The spren who keeps gardens',
        text: 'He looks like a vine with a face. He wanted to grow chairs, and was given Lift.',
      },
    ],
  },
  {
    character: 'yanagawn',
    name: 'Yanagawn',
    wiki: 'Yanagawn',
    group: 'nations',
    weight: 5,
    entries: [
      {
        book: 2,
        role: 'A thief who became emperor',
        text: 'He comes to rob a palace with Lift. He dies, comes back, and the priests decide that this is a sign.',
        alias: 'Gawx',
      },
      {
        book: 3,
        role: 'The Prime',
        text: 'A boy with a very large hat who has to say yes or no to Dalinar.',
      },
      {
        book: 5,
        role: 'The emperor who learns to fight',
        text: 'Adolin teaches him cards, war, and that he may have friends. He stands in the last line with a spear.',
      },
    ],
  },
  {
    character: 'noura',
    name: 'Noura',
    wiki: 'Noura',
    group: 'nations',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The vizier',
        text: 'She holds the empire together with documents, and is not impressed by swords.',
      },
    ],
  },
  {
    character: 'fen',
    name: 'Fen',
    wiki: 'Fen_Rnamdi',
    group: 'nations',
    weight: 5,
    entries: [
      {
        book: 3,
        role: 'The queen of Thaylenah',
        text: 'She has no patience for Alethi speeches. When the wall of her city falls she fights in the street.',
      },
      {
        book: 5,
        role: 'The one who signed',
        text: 'A god offers her city a better contract than her friends can. She has a people to think of.',
      },
    ],
  },
  {
    character: 'kmakl',
    name: 'Kmakl',
    wiki: 'Kmakl',
    group: 'nations',
    weight: 2,
    entries: [
      {
        book: 3,
        role: 'The prince consort',
        text: 'An old sailor who is still visibly in love with his queen.',
      },
    ],
  },
  {
    character: 'rysn',
    name: 'Rysn',
    wiki: 'Rysn',
    group: 'nations',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The apprentice trader',
        text: 'She comes to the land of the Shin with a small pot of grass and a lot of pride. Her master is teaching her patience.',
      },
      {
        book: 2,
        role: 'The one who fell',
        text: 'To seal a deal on the back of a giant beast she does something brave and stupid. She loses the use of her legs and gains a very strange pet.',
      },
      {
        book: 3,
        role: 'The guard of a vault',
        text: 'She is given a boring job in a bank, and finds a thief in it.',
      },
    ],
  },
  {
    character: 'vstim',
    name: 'Vstim',
    wiki: 'Vstim',
    group: 'nations',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The master trader',
        text: 'He has traded with the Shin for years, and knows that a deal is mostly respect.',
      },
      {
        book: 3,
        role: 'The one who gave her a job',
        text: 'He puts Rysn in charge again, whether she wants it or not.',
      },
    ],
  },
  {
    character: 'chiri',
    name: 'Chiri-Chiri',
    wiki: 'Chiri-Chiri',
    group: 'nations',
    weight: 3,
    entries: [
      {
        book: 2,
        role: 'A very small larkin',
        text: 'She has wings and a shell, and eats light. Everybody thought that there were none left.',
      },
    ],
  },
  {
    character: 'ym',
    name: 'Ym',
    wiki: 'Ym',
    group: 'nations',
    weight: 2,
    diesIn: 2,
    entries: [
      {
        book: 2,
        role: 'The old cobbler',
        text: 'He gives shoes to children and heals a cut foot without understanding how. A stranger comes to his shop with a list.',
      },
    ],
  },
  {
    character: 'axies',
    name: 'Axies',
    wiki: 'Axies_the_Collector',
    group: 'nations',
    weight: 1,
    entries: [
      {
        book: 1,
        role: 'The collector of spren',
        text: 'He wants to write down every spren in the world, and he wakes up in a gutter without his trousers.',
      },
    ],
  },
  {
    character: 'baxil',
    name: 'Baxil',
    wiki: 'Baxil',
    group: 'nations',
    weight: 1,
    entries: [
      {
        book: 1,
        role: 'A servant with a hammer',
        text: 'He breaks into rich houses to help his mistress to destroy works of art. He would like to know why.',
      },
    ],
  },
  {
    character: 'kushkam',
    name: 'Kushkam',
    wiki: 'Kushkam',
    group: 'nations',
    weight: 3,
    entries: [
      {
        book: 5,
        role: 'The commandant of Azimir',
        text: 'He knows how to defend a dome with half the soldiers he needs, and he keeps doing it after everyone has told him that it is over.',
      },
    ],
  },
  {
    character: 'notum',
    name: 'Notum',
    wiki: 'Notum',
    group: 'nations',
    weight: 4,
    entries: [
      {
        book: 3,
        role: 'The captain who obeyed',
        text: 'An honorspren with a ship and orders to bring Syl home. He keeps to the orders, up to a point.',
      },
      {
        book: 4,
        role: 'The one in chains',
        text: 'He helped a human once and was punished for it. Adolin is the only one who stops to help him.',
      },
      {
        book: 5,
        role: 'The one who came back',
        text: 'He appears in a siege that his people had decided to ignore.',
      },
    ],
  },
  {
    character: 'mink',
    name: 'The Mink',
    wiki: 'Dieno',
    group: 'nations',
    weight: 5,
    entries: [
      {
        book: 4,
        role: 'The general who always escapes',
        text: 'He kept Herdaz fighting for a year. He can get out of any room and any chain, and he checks that every time he sits down.',
      },
    ],
  },
  {
    character: 'sekeir',
    name: 'Sekeir',
    wiki: 'Sekeir',
    group: 'nations',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'The honorspren who accuses',
        text: 'He wants Adolin to answer for the Recreance. He gets an answer that he did not want.',
      },
    ],
  },
  {
    character: 'godeke',
    name: 'Godeke',
    wiki: 'Godeke',
    group: 'nations',
    weight: 2,
    entries: [
      {
        book: 4,
        role: 'The ardent who became an Edgedancer',
        text: 'He goes into Shadesmar with Adolin, and is happy to be there in a way that nobody else is.',
      },
    ],
  },
  // Strangers
  {
    character: 'hoid',
    name: 'Wit',
    wiki: 'Wit',
    group: 'strangers',
    weight: 9,
    entries: [
      {
        book: 1,
        role: "The King's Wit",
        text: 'His job is to insult the court so that the king does not have to. He tells Kaladin a story about a ship that sailed off the edge, tells Dalinar to call him Hoid, and waits at a gate for something bad.',
      },
      {
        book: 2,
        role: 'The one with a story for Shallan',
        text: 'He met her when she was a silent child, and she remembers. He says that he will help this world, and that he would watch it burn if he had to.',
      },
      {
        book: 3,
        role: 'A beggar in a fallen city',
        text: 'He stays in Kholinar when it falls, tells Shallan about a girl who climbed a wall and leaves with a Cryptic in his pocket.',
      },
      {
        book: 4,
        role: 'The one who wrote the contract',
        text: 'He loves Jasnah as far as he can. He helps to write the terms of the duel, and after a pleasant talk with Odium he has lost a few minutes and does not know it.',
      },
      {
        book: 5,
        role: 'The one who came too late',
        text: 'He finds the hole in his memory. He gives away the most dangerous thing that he owns, and a god turns him to vapour. He wakes up on another world.',
      },
    ],
  },
  {
    character: 'design',
    name: 'Design',
    wiki: 'Design',
    group: 'strangers',
    weight: 4,
    entries: [
      {
        book: 3,
        role: 'A Cryptic in the rubble',
        text: 'She was looking for somebody interesting in the ruins of Kholinar, and found the most interesting person there is.',
      },
      {
        book: 4,
        role: 'The spren who says it all',
        text: 'She lives with Wit and tells people exactly what he told her not to.',
      },
    ],
  },
  {
    character: 'vasher',
    name: 'Zahel',
    wiki: 'Zahel',
    group: 'strangers',
    weight: 5,
    entries: [
      {
        book: 2,
        role: 'The swordmaster who smells of old cloth',
        text: 'An ardent who fights better than any lighteyes, and says strange things about colours. He teaches Kaladin and has no patience at all.',
      },
      {
        book: 4,
        role: 'The one who fights with laundry',
        text: 'He gives Kaladin a lesson and an opinion: a man who cannot stop fighting should not go looking for peace.',
      },
      {
        book: 5,
        role: 'The one they took',
        text: 'The Ghostbloods keep him prisoner in the tower. Lift gets him out.',
      },
    ],
  },
  {
    character: 'vivenna',
    name: 'Azure',
    wiki: 'Azure',
    group: 'strangers',
    weight: 5,
    entries: [
      {
        book: 3,
        role: 'The highmarshal of the wall',
        text: 'A woman with a sword of a strange kind who holds the wall of Kholinar and feeds the city. She is looking for a criminal and for another sword.',
      },
    ],
  },
  {
    character: 'felt',
    name: 'Felt',
    wiki: 'Felt_(Stormlight)',
    group: 'strangers',
    weight: 3,
    entries: [
      {
        book: 3,
        role: 'The foreign scout',
        text: 'He went with Dalinar to the valley of the Nightwatcher, years ago. He is good at his work and never talks about home.',
      },
      {
        book: 4,
        role: 'A guide in Shadesmar',
        text: 'He goes with Adolin and Shallan, and is calmer there than a man should be.',
      },
    ],
  },
  {
    character: 'demoux',
    name: 'Thinker',
    wiki: 'Thinker',
    group: 'strangers',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'One of three foreigners',
        text: 'He pays a fisherman to find a man with white hair and a sharp tongue. He is the one who thinks before he speaks.',
      },
    ],
  },
  {
    character: 'galladon',
    name: 'Grump',
    wiki: 'Grump',
    group: 'strangers',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'One of three foreigners',
        text: 'He walks through a warm lake and complains about the lake.',
      },
    ],
  },
  {
    character: 'baon',
    name: 'Blunt',
    wiki: 'Blunt',
    group: 'strangers',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'One of three foreigners',
        text: 'He is tall and stiff and says things straight, usually orders.',
      },
    ],
  },
  {
    character: 'axindweth',
    name: 'Axindweth',
    wiki: 'Axindweth',
    group: 'strangers',
    weight: 3,
    entries: [
      {
        book: 4,
        role: 'The ambassador with metal on her arms',
        text: 'She gives Venli a gem with a voice inside. Nobody on Roshar can say where she comes from.',
      },
    ],
  },
];
