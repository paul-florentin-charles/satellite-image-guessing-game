import type { ScenarioText } from './scenario.ts'

/**
 * Told after Homer. Where each stop lies follows ancient tradition, except
 * Bonifacio, which is a modern idea (Ernle Bradford, "Ulysses Found").
 */
export const odyssey: ScenarioText = {
  id: 'odyssey',
  title: 'The Odyssey',
  summary:
    'Follow Odysseus from the ruins of Troy to his home in Ithaca, past giants, witches and monsters.',
  language: 'en',
  intro: [
    'Troy has fallen. After ten years of war, the Greek kings load their ships and sail for home. For Odysseus, king of the small island of Ithaca, it should take a few weeks. It will take him ten more years.',
    'His journey is told in the Odyssey, a poem attributed to Homer and composed around the 8th century BC. Read each part of the story, find on the map where it takes you, and watch his route grow.',
    'The Odyssey is a myth. Troy and Ithaca are on the map, but people have argued since antiquity about where the rest happened, or whether it happened anywhere. This route follows places that tradition has linked to the story, and tells you how sure each one is.',
  ],
  ending: [
    'Twenty years after he left for the war, Odysseus is home. Of the twelve ships that sailed with him from Troy, not one came back, and of their crews, he alone.',
    'The ancient scholar Eratosthenes did not believe in maps like this one. You will find where Odysseus wandered, he said, when you find the cobbler who sewed up the bag of winds.',
  ],
  view: [6, 32.5, 28, 43],
  stops: [
    {
      id: 'odyssey-troy',
      name: 'Troy, Turkey',
      article: 'Troy',
      lat: 39.9575,
      lon: 26.2389,
      widthKm: 16,
      radiusKm: 4,
      title: 'Troy',
      source: 'Odyssey, book 8',
      story: [
        'For ten years the Greeks have besieged Troy, and its walls still stand. Then Odysseus has an idea. The Greeks build a huge wooden horse, hide their best warriors inside, and pretend to sail away.',
        'The Trojans drag the horse into their city and celebrate. At night, the warriors climb out and open the gates.',
      ],
      quest:
        '**Find Troy**, the city near the strait that leads from the Aegean towards the Black Sea.',
      hint: 'It lies in the north-west corner of Turkey, by the entrance to the Dardanelles.',
      outcome: [
        'The city burns, and the war is over. Odysseus sets out for Ithaca with twelve ships, full of men who have not seen their families for ten years.',
      ],
      place:
        'This one is widely accepted. The ruins on the hill of Hisarlık have been excavated since the 19th century, and are a World Heritage Site. Whether the war of the poems took place is another question.',
      route: [],
    },
    {
      id: 'odyssey-ismaros',
      name: 'Maroneia, Greece',
      article: 'Maroneia',
      lat: 40.88,
      lon: 25.51,
      widthKm: 24,
      radiusKm: 8,
      title: 'The Cicones',
      source: 'Odyssey, book 9',
      story: [
        'The wind first carries the ships to Ismaros, the city of the Cicones, who had been allies of Troy. Odysseus and his men storm it and share out the loot.',
        'He wants to leave at once. His men would rather stay on the beach, with the wine and the sheep.',
      ],
      quest:
        '**Find Ismaros**, on the coast of Thrace, a short sail from Troy across the north of the Aegean.',
      hint: 'Look at the coast of north-eastern Greece, north of the island of Samothrace.',
      outcome: [
        'At dawn the Cicones come back with their neighbours. Six men of every ship are dead before the Greeks get away.',
        'One good thing comes of it: Maron, a priest whom Odysseus spared, has given him a very strong wine. It will save his life.',
      ],
      place:
        'Fairly sure: the Cicones were known as a people of Thrace. The exact site of the city is not, but nearby Maroneia was said to be named after Maron.',
      route: [
        [26.1, 40],
        [26, 40.35],
      ],
    },
    {
      id: 'odyssey-lotus-eaters',
      name: 'Djerba, Tunisia',
      article: 'Djerba',
      lat: 33.8,
      lon: 10.88,
      widthKm: 50,
      island: true,
      title: 'The lotus-eaters',
      source: 'Odyssey, book 9',
      story: [
        'The ships are about to round Cape Malea, the southern tip of Greece. Ithaca is only days away. Then a north wind catches them and drives them across the open sea for nine days.',
        'On the tenth they reach a land they do not know. Its people are friendly, and offer the scouts their food: the sweet fruit of the lotus.',
      ],
      quest:
        '**Find the land of the lotus-eaters**, a large and flat island off the coast of North Africa.',
      hint: 'It lies in the Gulf of Gabès, in the south of Tunisia, almost touching the mainland.',
      outcome: [
        'Whoever tastes the lotus forgets his home, and wants nothing but to stay and eat more. Odysseus drags his weeping scouts back to the ships and ties them under the benches.',
      ],
      place:
        'An ancient tradition: the historian Polybius chose Djerba in the 2nd century BC. Before him, Herodotus had put the lotus-eaters on the coast of Libya. From here on, nobody can be sure.',
      route: [
        [25.1, 40.4],
        [24.7, 39.9],
        [24.9, 38.6],
        [24.68, 38],
        [24.6, 37.88],
        [24.21, 37.7],
        [24.15, 37.5],
        [23.5, 36.8],
        [23.4, 36.3],
        [23, 36],
        [11.5, 34.2],
      ],
    },
    {
      id: 'odyssey-cyclops',
      name: 'Cyclopean Isles, Italy',
      article: 'Cyclopean Isles',
      lat: 37.5615,
      lon: 15.1663,
      widthKm: 12,
      radiusKm: 3,
      title: 'The Cyclops',
      source: 'Odyssey, book 9',
      story: [
        'Odysseus and twelve men explore a cave full of cheese and lambs. In the evening its owner comes home: Polyphemus, a giant with one eye, a son of the sea god Poseidon. He rolls a rock across the entrance and eats two of the men.',
        'By the next evening, six are gone. Odysseus pours him the strong wine of Maron and says that his own name is “Nobody”.',
      ],
      quest:
        '**Find the shore of the Cyclopes**, at the foot of the highest volcano in Italy.',
      hint: 'The volcano is Etna. Look at the coast below it, in the east of Sicily, near Catania.',
      outcome: [
        'When the giant falls asleep, the Greeks blind him with a burning stake. “Nobody is hurting me!” he screams, so his neighbours go back to bed. In the morning the men escape, clinging to the bellies of his sheep.',
        'From his ship, Odysseus cannot resist shouting his real name. Polyphemus hurls rocks after him, and asks his father Poseidon for revenge.',
      ],
      place:
        'An ancient tradition: most ancient writers put the Cyclopes in Sicily, though Homer never says so. The dark rocks in the sea off Aci Trezza are said to be the ones that Polyphemus threw.',
      route: [
        [11.5, 34.2],
        [15.5, 36.2],
        [15.5, 37.2],
      ],
    },
    {
      id: 'odyssey-aeolus',
      name: 'Lipari, Italy',
      article: 'Lipari',
      lat: 38.48,
      lon: 14.94,
      widthKm: 20,
      island: true,
      title: 'The keeper of the winds',
      source: 'Odyssey, book 10',
      story: [
        'Aeolus, the keeper of the winds, lives on a floating island with his six sons and six daughters. For a month he feasts his guests and asks about the war.',
        'As a farewell gift, he locks all the dangerous winds in a leather bag. Only the gentle west wind stays free, to blow the ships home.',
      ],
      quest:
        '**Find the island of Aeolus**, in a group of volcanic islands that bears his name.',
      hint: 'The Aeolian Islands lie just north of Sicily. Look for the largest one.',
      outcome: [
        'After nine days they see the fires of Ithaca. Odysseus, who has steered all the way, falls asleep. His men think the bag is full of gold and silver, and open it.',
        'The storm throws them all the way back. This time Aeolus sends them away: the gods must hate such a man.',
      ],
      place:
        'An ancient tradition: the geographer Strabo named Lipari, and the islands are still called Aeolian. The smoke of the volcano Stromboli nearby was said to tell which wind was coming.',
      route: [
        [15.45, 37.1],
        [15.3, 36.5],
        [14, 36.6],
        [12.6, 37.3],
        [11.8, 37.6],
        [12.1, 38.2],
        [13.3, 38.45],
      ],
    },
    {
      id: 'odyssey-laestrygonians',
      name: 'Bonifacio, France',
      article: 'Bonifacio, Corse-du-Sud',
      lat: 41.387,
      lon: 9.157,
      widthKm: 12,
      radiusKm: 4,
      title: 'The Laestrygonians',
      source: 'Odyssey, book 10',
      story: [
        'Without wind, the men row for six days. On the seventh they find a perfect harbour: a narrow entrance between two headlands, high cliffs all around, water without a wave.',
        'Eleven ships moor inside, side by side. Odysseus ties his own to a rock outside.',
      ],
      quest:
        '**Find the harbour of the Laestrygonians**, below white cliffs on the strait between two large islands.',
      hint: 'The islands are Corsica and Sardinia. The harbour is at the southern tip of Corsica.',
      outcome: [
        'The people of this land are giants, and they eat men. They throw boulders from the cliffs, smash the ships, and spear the sailors like fish.',
        'Odysseus cuts his rope and flees. Of twelve ships, one is left.',
      ],
      place:
        'A modern idea. Ancient writers mostly put these giants in Sicily, but in the 20th century the sailor and author Ernle Bradford thought that Bonifacio fits the harbour Homer describes.',
      route: [
        [14.3, 38.6],
        [9.7, 41.25],
        [9.4, 41.32],
      ],
    },
    {
      id: 'odyssey-circe',
      name: 'Mount Circeo, Italy',
      article: 'Mount Circeo',
      lat: 41.2333,
      lon: 13.05,
      widthKm: 16,
      radiusKm: 5,
      title: 'Circe',
      source: 'Odyssey, book 10',
      story: [
        'The last ship lands on Aeaea, the home of the goddess Circe. Tame wolves and lions walk around her house. She invites the scouts in, gives them cheese, honey and wine, and touches them with her wand.',
        'They turn into pigs. Only one man, who stayed outside, comes back to tell.',
      ],
      quest:
        '**Find the home of Circe**, a lone mountain that rises from the sea on the west coast of Italy.',
      hint: 'It is about halfway between Rome and Naples.',
      outcome: [
        'The god Hermes gives Odysseus a herb, moly, that protects him from her magic. Circe gives up, turns the pigs back into men, and becomes his lover.',
        'They stay for a year. Then his men remind him of home. Circe lets him go, but first, she says, he must ask the dead for the way.',
      ],
      place:
        'An ancient tradition, alive in the name of the mountain. Homer speaks of an island, and seen from the sea, above the plain behind it, Mount Circeo looks like one.',
      route: [
        [9.4, 41.32],
        [9.7, 41.25],
        [12.9, 41.15],
      ],
    },
    {
      id: 'odyssey-underworld',
      name: 'Lake Avernus, Italy',
      article: 'Lake Avernus',
      lat: 40.8383,
      lon: 14.075,
      widthKm: 12,
      radiusKm: 2,
      title: 'The land of the dead',
      source: 'Odyssey, book 11',
      story: [
        'No living man has sailed there before. At the edge of the world, Odysseus digs a pit and fills it with the blood of a ram and a black ewe.',
        'The dead come up in crowds, drawn by the blood. He holds them back with his sword, waiting for one: the blind prophet Tiresias.',
      ],
      quest:
        '**Find the entrance to the underworld**, a lake in an old volcanic crater near a great city of southern Italy.',
      hint: 'The city is Naples. The lake is just to its west, close to the coast.',
      outcome: [
        'Tiresias warns him: he can still get home, but only if nobody touches the cattle of the sun god. Odysseus also meets Achilles, and his own mother, who died longing for him. Three times he tries to embrace her, and three times she slips away like a shadow.',
      ],
      place:
        'A Roman tradition. Homer puts the land of the dead at the far edge of the ocean, but for the Romans, this crater lake was a way down to it.',
      route: [
        [13.1, 41.1],
        [13.6, 41],
        [13.98, 40.83],
      ],
    },
    {
      id: 'odyssey-sirens',
      name: 'Li Galli, Italy',
      article: 'Sirenuse',
      lat: 40.581,
      lon: 14.433,
      widthKm: 12,
      radiusKm: 2,
      title: 'The Sirens',
      source: 'Odyssey, book 12',
      story: [
        'After a stop at Circe’s home, the ship sails south. She has warned Odysseus about the Sirens: whoever hears them sing sails to them, and never leaves. Around them lie the bones of their listeners.',
        'He fills the ears of his men with wax. But he wants to hear the song himself.',
      ],
      quest:
        '**Find the rocks of the Sirens**, tiny islands off a famous steep coast south of Naples.',
      hint: 'They lie off the Amalfi Coast, between Capri and Positano.',
      outcome: [
        'His men tie him to the mast. The Sirens promise him all the knowledge in the world, and he begs to be untied. As ordered, his men only tie him tighter, and row on until the song has faded.',
      ],
      place:
        'An ancient tradition, one of several along this coast. The islands were called Sirenusai, and their name today, “the cocks”, recalls that the ancient Greeks drew Sirens as birds with the heads of women.',
      route: [
        [14.1, 40.75],
        [14.295, 40.565],
        [14.35, 40.55],
      ],
    },
    {
      id: 'odyssey-scylla-charybdis',
      name: 'Strait of Messina, Italy',
      article: 'Strait of Messina',
      lat: 38.2458,
      lon: 15.6325,
      widthKm: 30,
      radiusKm: 8,
      title: 'Scylla and Charybdis',
      source: 'Odyssey, book 12',
      story: [
        'Next comes a narrow strait with a monster on each side. Charybdis swallows the sea and spits it out again, three times a day. Across from her, in a cave high in the cliff, lives Scylla, with six heads on six long necks.',
        'Sail near Charybdis, and lose the ship. Sail near Scylla, and lose six men. Circe’s advice is clear: choose Scylla.',
      ],
      quest:
        '**Find the strait of Scylla and Charybdis**, only about 3 km wide at its narrowest.',
      hint: 'It separates Sicily from the toe of the Italian boot.',
      outcome: [
        'While all stare at the whirlpool, Scylla snatches six men. It is the most pitiful thing Odysseus ever saw at sea.',
        'Then, on the island of the sun god, his hungry men kill the sacred cattle after all. Zeus strikes the ship with lightning. Only Odysseus survives, adrift on the wreckage for nine days.',
      ],
      place:
        'An ancient tradition, and one of the most popular: the strait really does have strong currents and whirlpools. On the mainland side, the town of Scilla carries the name of the monster.',
      route: [
        [15, 39.5],
        [15.6, 38.5],
      ],
    },
    {
      id: 'odyssey-calypso',
      name: 'Gozo, Malta',
      article: 'Gozo',
      lat: 36.05,
      lon: 14.25,
      widthKm: 20,
      island: true,
      title: 'Calypso',
      source: 'Odyssey, books 5 and 12',
      story: [
        'The waves carry him to Ogygia, an island far from everything, where the nymph Calypso lives in a cave among vines and springs. She saves him, falls in love, and does not let him go.',
        'She offers to make him immortal. Every day he sits on the shore and looks out over the sea.',
      ],
      quest:
        '**Find the island of Calypso**, the smaller neighbour of an island nation south of Sicily.',
      hint: 'The nation is Malta. The island lies just to the north-west of its main one.',
      outcome: [
        'He stays for seven years. At last the gods take pity, and send Hermes to tell Calypso to let him go. She gives him tools, bread and wine, and he builds himself a raft.',
      ],
      place:
        'An ancient tradition: the poet Callimachus already named Gozo. A cave above Ramla Bay is shown as Calypso’s. Others put Ogygia far out in the Atlantic.',
      route: [
        [15.6, 38.1],
        [15.4, 37.5],
        [15.4, 36.5],
        [14.5, 36.15],
      ],
    },
    {
      id: 'odyssey-phaeacians',
      name: 'Corfu, Greece',
      article: 'Corfu',
      lat: 39.6,
      lon: 19.87,
      widthKm: 70,
      island: true,
      title: 'The Phaeacians',
      source: 'Odyssey, books 5 to 8',
      story: [
        'On the eighteenth day on his raft, Odysseus sees mountains. So does Poseidon, who has not forgotten his son, the Cyclops. A storm breaks the raft to pieces.',
        'He swims for two days and two nights, and crawls ashore on Scheria. There Nausicaa, the daughter of the king, is playing ball with her friends while the laundry dries.',
      ],
      quest:
        '**Find the island of the Phaeacians**, a green island where the Adriatic meets the Ionian Sea.',
      hint: 'It is a Greek island, just off the coast of Albania.',
      outcome: [
        'Nausicaa sends the stranger to her parents’ palace. At dinner a singer tells of the wooden horse, and Odysseus weeps. The king asks who he is, and he tells them the whole story that you have just followed.',
      ],
      place:
        'An ancient tradition: in the 5th century BC, Thucydides already wrote that the Phaeacians had lived on Corfu. Homer places them far from other people.',
      route: [
        [14.6, 36.2],
        [16.5, 36.6],
        [19.3, 39.4],
      ],
    },
    {
      id: 'odyssey-ithaca',
      name: 'Ithaca, Greece',
      article: 'Ithaca (island)',
      lat: 38.36,
      lon: 20.73,
      widthKm: 32,
      island: true,
      title: 'Ithaca',
      source: 'Odyssey, books 13 to 23',
      story: [
        'The Phaeacians bring him home in one night, asleep on the deck of a fast ship. When he wakes up on the beach, he does not recognise his own island.',
        'It is in trouble. For years, 108 men have camped in his palace, eating his herds and pressing his wife Penelope to marry one of them. The goddess Athena disguises him as an old beggar.',
      ],
      quest:
        '**Find Ithaca**, a small and rocky island off the west coast of Greece.',
      hint: 'It is one of the Ionian Islands, right beside the much larger Cephalonia.',
      outcome: [
        'Only his old dog Argos knows him, and dies content. Penelope promises to marry whoever can string the bow of Odysseus and shoot through twelve axes. The beggar does, and then turns the bow on her suitors.',
        'Penelope still tests him: move our bed, she says. It cannot be moved, he answers. He built it himself, around a living olive tree. Now she knows.',
      ],
      place:
        'Widely accepted: the island has long borne the name. But Homer’s description does not fit well, so some look for his Ithaca on nearby Lefkada, or on the west of Cephalonia.',
      route: [
        [19.6, 39.3],
        [20.35, 38.8],
        [20.55, 38.53],
        [20.72, 38.52],
        [20.77, 38.4],
      ],
    },
  ],
}
