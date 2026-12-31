import type { ScenarioTexts } from '../scenario.ts'
import type { AlexanderStop } from './stops.ts'

export const en: ScenarioTexts<AlexanderStop> = {
  title: 'Alexander the Great',
  dates: '356–323 BC',
  summary:
    'Ride with Alexander from his first battles as a boy to the edge of India, and to his death in Babylon at 32.',
  intro: [
    'In 356 BC a prince is born in Macedonia, a kingdom in the north of Greece. When he dies, not quite 33 years old, he rules from the Adriatic to the Indus, and has never lost a battle.',
    'Follow Alexander on his whole journey, more than 20,000 km of it. Read each part of the story, find on the map where it takes you, and watch the route grow.',
    'This is history, but told late. The best accounts we have, by Arrian and Plutarch, were written over 400 years afterwards, from books by men who had been there and that are now lost. They admire him, and do not always agree. Each stop tells you how sure its place is.',
  ],
  ending: [
    'His son was not yet born. Within a few years his generals were fighting over the empire, and it broke into kingdoms where Greek was spoken from Egypt to Afghanistan. His mother, his wife Roxana and his son were all murdered.',
    'His body was taken to Egypt, and Roman emperors came to see it in Alexandria. Since then the tomb has been lost. More than a hundred expeditions have looked for it.',
    'Some remember a genius, others the cities he burned and the people he sold. The ancient authors already argued about it.',
  ],
  stops: {
    pella: {
      name: 'Pella, Greece',
      title: 'Pella',
      source: '356–340 BC',
      summary:
        'Alexander grows up at the court of his father Philip, tames the horse Bucephalus and is taught by Aristotle.',
      story: [
        'King Philip II has turned Macedonia into the strongest power in Greece. One day a dealer offers him a splendid black horse, Bucephalus, that nobody can ride. Philip sends it away.',
        'His young son Alexander has noticed something: the horse is afraid of its own shadow. He turns it towards the sun, strokes it, and leaps on its back.',
      ],
      quest:
        '**Find Pella**, the capital of Macedonia, in the plain west of today’s Thessaloniki.',
      hint: 'It lies in the north of Greece, about 40 km north-west of the innermost end of the Thermaic Gulf.',
      outcome: [
        '“My son, look for a kingdom equal to yourself,” says Philip. “Macedonia is too small for you.” Bucephalus will carry Alexander as far as India.',
        'At 13 he gets a teacher: Aristotle, the greatest philosopher of his time. The lessons take place at Mieza, not far from here.',
      ],
      place:
        'Certain: the ruins of the city, with its palace and mosaics, can be visited. Then it was close to the sea; rivers have filled up the gulf since.',
    },
    maedi: {
      name: 'Sandanski, Bulgaria',
      title: 'The first campaign',
      source: '340 BC, aged 16',
      summary:
        'Regent at 16, Alexander defeats the Maedi of Thrace and founds the first city with his name.',
      story: [
        'Philip leaves to besiege Byzantium, and gives the royal seal to his son. Alexander is 16, and rules Macedonia in his absence.',
        'The Maedi, a Thracian people in the mountains to the north, see their chance and revolt. Alexander does not wait for his father.',
      ],
      quest:
        '**Find the land of the Maedi**, along the middle course of the river Strymon, which flows from the mountains of Thrace to the Aegean.',
      hint: 'Today the river is called Struma. Look in the south-west corner of Bulgaria, near the border with Greece.',
      outcome: [
        'He defeats them, takes their city and drives them out. He settles other people there, and calls the place Alexandropolis, “the city of Alexander”. It is the first of many.',
      ],
      place:
        'The region is known, the city is not: it has never been found. Some archaeologists look for it between Petrich and Sandanski, where this image was taken.',
    },
    chaeronea: {
      name: 'Chaeronea, Greece',
      title: 'Chaeronea',
      source: '338 BC, aged 18',
      summary:
        'Philip defeats Athens and Thebes. Alexander is said to have been the first to break into the Sacred Band.',
      story: [
        'Athens and Thebes join forces against Philip. Their strongest unit is the Sacred Band of Thebes, 300 chosen men who have the name of being unbeatable.',
        'Philip leads one wing of the Macedonians himself. His son, 18 years old, fights on the other, facing the Thebans.',
      ],
      quest:
        '**Find Chaeronea**, a small town on the plain between Delphi and Thebes, on the road into central Greece.',
      hint: 'It lies in Boeotia, about 100 km north-west of Athens, not far from the foot of Mount Parnassus.',
      outcome: [
        'They say that Alexander is the first to break the lines of the Sacred Band. Its men die where they stand. Philip is now master of Greece, and plans to attack the Persian Empire.',
        'Two years later he is murdered at the wedding of his daughter. Alexander becomes king at 20.',
      ],
      place:
        'Certain: a stone lion still stands on the battlefield, by a grave with 254 skeletons. They are often thought to be the men of the Sacred Band.',
    },
    danube: {
      name: 'Zimnicea, Romania',
      title: 'Across the Danube',
      source: '335 BC, aged 20',
      summary:
        'Alexander crosses the Danube in one night. Then he destroys Thebes, which has revolted.',
      story: [
        'The peoples of the north think little of the young king. He marches across the Balkan mountains to the Danube, the largest river he knows. On the other bank wait 14,000 warriors of the Getae.',
        'Alexander is seized by a longing to go across. His men stuff their leather tents with hay to use them as floats, and collect the fishermen’s boats.',
      ],
      quest:
        '**Find the Danube** where it flows north of the Balkan mountains, between today’s Bulgaria and Romania.',
      hint: 'Follow the border between the two countries, and look near its southernmost bend, about halfway.',
      outcome: [
        'More than 5,000 men cross in a single night and land in a field of tall corn. The Getae cannot believe their eyes, and flee.',
        'Meanwhile a rumour in Greece says that Alexander is dead. Thebes revolts. He is back within weeks, and destroys the city: 6,000 people are killed, and 30,000 sold as slaves. No other city dares to move.',
      ],
      place:
        'The river is certain, the spot is a guess. This is one possible stretch: near Zimnicea there was a fortress of the Getae and Dacians.',
    },
    granicus: {
      name: 'Biga River, Turkey',
      title: 'The Granicus',
      source: '334 BC, aged 21',
      summary:
        'First victory over the Persians. In the fight at the river, Cleitus saves Alexander’s life.',
      story: [
        'Alexander crosses into Asia with some 40,000 men. He first visits Troy, where he honours Achilles, his hero, and takes a sacred shield from the temple.',
        'The Persian governors wait for him behind a river with steep banks. It is late, and his general Parmenion advises him to camp. Alexander replies that he would be ashamed to be stopped by a brook, having crossed the Hellespont.',
      ],
      quest:
        '**Find the river Granicus**, which flows into the Sea of Marmara, a few days’ march east of Troy.',
      hint: 'It is in the north-west of Turkey, between the Dardanelles and the peninsula of Kapıdağ.',
      outcome: [
        'He rides into the water, his white plumes visible to all. A Persian lifts his sword behind him, but Cleitus, an officer, cuts off his arm. Remember his name.',
        'The way into Asia Minor is open. Sardis surrenders; Miletus and Halicarnassus are taken by siege.',
      ],
      place:
        'Almost certain: the Granicus is today’s Biga River. Where exactly they fought is debated, since the river may have moved.',
    },
    gordion: {
      name: 'Yassıhüyük, Turkey',
      title: 'The Gordian knot',
      source: '333 BC, aged 22',
      summary:
        'Who loosens the knot will rule Asia. Alexander finds a way, by the sword or by a trick.',
      story: [
        'In the citadel of Gordion, the old capital of Phrygia, stands an ancient wagon. Its yoke is tied on with a knot of bark that shows neither beginning nor end.',
        'Whoever loosens it, people say, will rule Asia. Everybody is watching as Alexander looks for an end, and finds none.',
      ],
      quest:
        '**Find Gordion**, on the high plain in the middle of Asia Minor, where the road crosses the river Sakarya.',
      hint: 'It lies about 80 km south-west of Ankara.',
      outcome: [
        'Most authors say that he drew his sword and cut the knot in two. Aristobulus, who was with him, says that he simply pulled out the pin that held it. At night there was thunder and lightning, and all took it as a sign that the gods agreed.',
      ],
      place:
        'Certain: the citadel has been excavated since 1900 near the village of Yassıhüyük, among more than a hundred burial mounds.',
    },
    issus: {
      name: 'Payas, Turkey',
      title: 'Issus',
      source: '333 BC, aged 23',
      summary:
        'On a narrow plain by the sea, Alexander defeats Darius III, who flees and leaves his family behind.',
      story: [
        'Darius III, the Great King of Persia, now comes himself, with a huge army. The two miss each other in the mountains, and suddenly Darius is behind Alexander, on the coast.',
        'Alexander turns back. The plain between the mountains and the sea is narrow: here the Persians cannot make use of their numbers.',
      ],
      quest:
        '**Find the battlefield of Issus**, on the coast where Asia Minor bends towards Syria.',
      hint: 'It is at the north-eastern corner of the Mediterranean, at the end of the Gulf of Iskenderun.',
      outcome: [
        'Alexander charges straight at Darius, who turns his chariot and flees. He leaves behind his shield, his cloak, his bow, and in the camp his mother, his wife and his children. Alexander has them treated as royalty.',
        'Darius later offers him land and money for peace. Alexander refuses.',
      ],
      place:
        'The plain is almost certain, the river is not: the armies stood on either side of the Pinarus, which is either today’s Deli or the Payas, some 10 km apart.',
    },
    tyre: {
      name: 'Tyre, Lebanon',
      title: 'Tyre',
      source: '332 BC, aged 23',
      summary:
        'The island city resists for seven months, until Alexander has built a causeway through the sea.',
      story: [
        'The cities of Phoenicia open their gates, and with them the Persians lose their fleet. Only one refuses to let him in: Tyre, on an island with high walls, almost a kilometre from the coast.',
        'Alexander has no fleet to take it. So he decides to walk there, and orders a road to be built through the sea.',
      ],
      quest:
        '**Find Tyre**, once an island off the coast of Phoenicia, in today’s Lebanon.',
      hint: 'It is in the very south of Lebanon, about 20 km from the border with Israel.',
      outcome: [
        'The Tyrians burn his towers with a fire ship. He makes the road wider, fetches ships from Sidon and Cyprus, and after seven months breaks through the wall. About 8,000 Tyrians are killed, and 30,000 sold as slaves.',
        'Tyre never became an island again. Sand gathered along the road, and the city now stands on a peninsula.',
      ],
      place:
        'Certain, and visible from space: the neck of land in the image has formed around Alexander’s causeway.',
    },
    alexandria: {
      name: 'Alexandria, Egypt',
      title: 'Alexandria',
      source: '331 BC, aged 24',
      summary:
        'Egypt welcomes Alexander. He chooses the place for the most famous of the cities with his name.',
      story: [
        'Egypt has had enough of the Persians, and surrenders without a fight. Alexander wants to found a Greek city by the sea.',
        'In a dream, says Plutarch, an old man recites a verse of Homer to him, about an island called Pharos that lies off Egypt. In the morning he goes there, and sees a strip of land between the sea and a lagoon.',
      ],
      quest:
        '**Find Alexandria**, on the Mediterranean coast, at the western edge of the Nile Delta.',
      hint: 'It is about 180 km north-west of Cairo.',
      outcome: [
        'There is no chalk to mark the streets, so they use barley meal. Flocks of birds come and eat it all. A bad sign? No, say the seers: this city will feed many.',
        'They are right. It becomes one of the greatest cities of antiquity, with its library and lighthouse. Alexander will never see a house of it.',
      ],
      place:
        'Certain: the city has never been abandoned. Pharos is now joined to the coast.',
    },
    siwa: {
      name: 'Siwa Oasis, Egypt',
      title: 'The oracle of Ammon',
      source: '331 BC, aged 24',
      summary:
        'After a march through the desert, the priest greets Alexander as the son of a god.',
      story: [
        'Far in the desert lies an oasis with an oracle of the god Ammon, whom the Greeks take for Zeus. Alexander wants to ask it a question.',
        'First he follows the coast to the west, then turns into the desert. The sand covers the tracks, and even the guides are lost. Two ravens, some say, showed the way.',
      ],
      quest:
        '**Find the oasis of Ammon**, deep in the desert in the west of Egypt.',
      hint: 'It is about 50 km from the border with Libya, and 300 km south of the Mediterranean, by large salt lakes.',
      outcome: [
        'The priest greets him as the son of Zeus. According to one story it was a slip: he wanted to say “my boy” in Greek, and got the ending wrong. Alexander liked the mistake.',
        'He never told anyone what he had asked. He only said that he had heard what he wished to hear.',
      ],
      place:
        'Certain: the ruins of the temple of the oracle stand on a rock in the oasis.',
    },
    gaugamela: {
      name: 'Tel Gomel, Iraq',
      title: 'Gaugamela',
      source: '331 BC, aged 25',
      summary:
        'Alexander finds a gap in the huge army of Darius. The Persian Empire is his.',
      story: [
        'Darius has gathered a new army from all over his empire, with chariots that have blades on their wheels, and 15 elephants. This time he chooses a wide plain, and has it levelled for the chariots.',
        'Ancient authors speak of a million men. That is almost certainly far too many, but Alexander’s 47,000 are clearly outnumbered.',
      ],
      quest:
        '**Find the plain of Gaugamela**, beyond the Tigris, near the ruins of Nineveh.',
      hint: 'It is in the north of Iraq, between Mosul and the first mountains of Kurdistan.',
      outcome: [
        'Alexander rides far to the right, and the Persians follow, until a gap opens in their line. He forms a wedge of horsemen and charges through it at Darius, who flees once more.',
        'Babylon and Susa open their gates. Alexander is now called king of Asia.',
      ],
      place:
        'Probable: Tel Gomel is the most popular of several mounds in the plain east of Mosul. The name has something to do with a camel.',
    },
    persepolis: {
      name: 'Persepolis, Iran',
      title: 'Persepolis',
      source: '330 BC, aged 25',
      summary:
        'Alexander burns down the palace of the Persian kings. Soon after, Darius is murdered by his own men.',
      story: [
        'In the heart of Persia, the Great Kings have built a city of columns and stairways, and filled it with treasure. It takes thousands of mules and camels to carry it all away.',
        'The Macedonians spend the winter there. One night, at a drinking party, Thaïs of Athens gives a speech: she would like to set fire to the house of Xerxes, who once burned her city.',
      ],
      quest:
        '**Find Persepolis**, the city of the Persian kings, on a high plain in the Zagros mountains.',
      hint: 'It lies in the south of Iran, about 60 km north-east of Shiraz.',
      outcome: [
        'Alexander takes a torch and leads the way. So says Plutarch. According to Arrian it was no whim but revenge for Greece, and unwise: he was burning what was already his own.',
        'He then hunts Darius to the north-east, and finds him dying, stabbed by his own governor Bessus. He sends the body back to be buried with the kings.',
      ],
      place:
        'Certain: the terrace, the reliefs and some columns are still there. Traces of the fire were found in the palaces.',
    },
    'hindu-kush': {
      name: 'Khawak Pass, Afghanistan',
      title: 'The Hindu Kush',
      source: '329 BC, aged 26',
      summary:
        'The army crosses the snow of the Hindu Kush to catch Bessus, the murderer of Darius.',
      story: [
        'Bessus has fled to Bactria, beyond the mountains, and calls himself Great King. He has laid waste the land at their foot, so that nobody can follow.',
        'Alexander founds yet another Alexandria, north of today’s Kabul. In spring, while the snow is deep, he starts to climb.',
      ],
      quest:
        '**Find the pass over the Hindu Kush**, the high mountains between Kabul and the plains of Central Asia.',
      hint: 'It is at the upper end of the Panjshir valley, about 140 km north-east of Kabul.',
      outcome: [
        'The army has almost nothing to eat, but gets across. Bessus burns his boats on the river Oxus and flees on. Soon his own men hand him over, and Alexander has him executed.',
      ],
      place:
        'A tradition: most take it to be the Khawak Pass, 3,848 m high. There are others, and no proof.',
    },
    jaxartes: {
      name: 'Khujand, Tajikistan',
      title: 'Alexandria the Farthest',
      source: '329 BC, aged 27',
      summary:
        'On the river Jaxartes, Alexander builds a city in twenty days, and fights the Scythian riders.',
      story: [
        'Alexander reaches the river Jaxartes, at the edge of the Persian Empire. Beyond it live the Scythians, a people of horsemen.',
        'He wants a city here to guard the border: Alexandria Eschate, “the Farthest”. Then the whole region revolts behind his back.',
      ],
      quest:
        '**Find Alexandria the Farthest**, where the river Jaxartes leaves the Fergana valley.',
      hint: 'The river is today’s Syr Darya. Look in the north of Tajikistan, about 120 km south of Tashkent.',
      outcome: [
        'The walls are up in twenty days. The Scythians shoot across the river and mock him, so he crosses it on floats stuffed with hay, as he once did on the Danube, with catapults to cover him.',
        'He wins, but falls ill from bad water. The revolt will keep him in this region for two years.',
      ],
      place:
        'Almost certain: it was at or near Khujand, on the south bank of the river.',
    },
    maracanda: {
      name: 'Samarkand, Uzbekistan',
      title: 'The death of Cleitus',
      source: '328 BC, aged 28',
      summary:
        'In a drunken quarrel, Alexander kills Cleitus, who had saved his life. The next year he marries Roxana.',
      story: [
        'Alexander now wears Persian clothes and expects to be greeted like a Persian king. His old soldiers do not like it.',
        'At a feast with much wine, flatterers place him above the heroes, and a singer mocks Macedonian officers who lost a fight. Cleitus, who saved his life at the Granicus, stands up: it was Macedonian blood that made Alexander great.',
      ],
      quest:
        '**Find Maracanda**, the capital of Sogdiana, later a famous city on the Silk Road.',
      hint: 'It is in the east of Uzbekistan, in the valley of the river Zeravshan.',
      outcome: [
        'Friends lead Cleitus out, but he comes back in. Alexander seizes a spear and runs it through him. At once he is horrified. He lies in his tent for days without eating.',
        'In 327 BC he attacks a fortress on a rock whose defenders tell him to find soldiers with wings. Three hundred climb up at night with ropes and tent pegs. Among the prisoners is Roxana, and he marries her.',
      ],
      place:
        'Certain: ancient Maracanda is the hill of Afrasiab, on the edge of today’s city. Where Roxana’s rock stood, nobody knows.',
    },
    hydaspes: {
      name: 'Jhelum River, Pakistan',
      title: 'The elephants of Porus',
      source: '326 BC, aged 29',
      summary:
        'Alexander defeats King Porus and his elephants, and gives him back his kingdom. Bucephalus dies.',
      story: [
        'Alexander enters India. On the far bank of the river Hydaspes, swollen by melting snow, stands King Porus, a giant of a man, with a row of war elephants. Horses are afraid of them, so nobody can land.',
        'For nights on end Alexander has his men make noise up and down the bank, until Porus takes no more notice.',
      ],
      quest:
        '**Find the river Hydaspes**, the first of the five rivers of the Punjab when you come from the west.',
      hint: 'It is in the north of Pakistan, about 120 km south-east of Islamabad, where the river leaves the mountains.',
      outcome: [
        'In a night of storm and rain, he crosses upstream, hidden by an island. In the battle the wounded elephants trample friend and foe. Porus fights to the end. How does he want to be treated? “Like a king.” Alexander gives him back his kingdom, and more land.',
        'Old Bucephalus dies here. Alexander names a city after him.',
      ],
      place:
        'The river is certain: today it is the Jhelum. The place of the crossing is debated, along some 50 km of its bank.',
    },
    hyphasis: {
      name: 'Beas River, India',
      title: 'No further',
      source: '326 BC, aged 30',
      summary:
        'After eight years, the soldiers refuse to go on. Alexander turns back.',
      story: [
        'Beyond the next river, people say, lie rich lands, with kings who have thousands of elephants. Alexander wants to go on, to the end of the world.',
        'His soldiers have been away for eight years. It has been raining for weeks. They gather in the camp, and say they will not take another step.',
      ],
      quest:
        '**Find the river Hyphasis**, one of the five rivers of the Punjab, the farthest that Alexander reached in the east.',
      hint: 'It is in the north-west of India, east of the city of Amritsar.',
      outcome: [
        'Alexander gives a speech. Silence. He shuts himself in his tent for three days, but nobody gives in. At last he has the gods consulted: the signs are against crossing. The soldiers weep for joy.',
        'He has twelve altars built, as high as towers, to show how far he came. Then he turns back.',
      ],
      place:
        'The river is certain: it is the Beas. The altars have never been found, so this is only one possible stretch of it.',
    },
    malli: {
      name: 'Multan, Pakistan',
      title: 'Alone inside the walls',
      source: '325 BC, aged 30',
      summary:
        'Alexander jumps alone into a fortress of the Malli, and an arrow pierces his chest.',
      story: [
        'The army travels down the rivers towards the ocean, on a fleet built for the purpose. On the way it attacks the Malli, who will not submit. They are killed by the thousand.',
        'At their citadel, the attack is too slow for Alexander. He grabs a ladder and climbs up first. Behind him the ladders break. He stands on the wall with three men, an easy target.',
      ],
      quest:
        '**Find the city of the Malli**, in the plain where the rivers of the Punjab flow together.',
      hint: 'It is in the centre of Pakistan, east of the river Chenab, about 300 km south-west of Lahore.',
      outcome: [
        'He jumps, but to the inside. With his back to the wall he fights, until an arrow goes through his armour into his chest. Peucestas covers him with the shield from Troy. The soldiers break in, and spare nobody.',
        'The army believes he is dead. When he can move, he has himself taken past the camp on a boat, and raises his hand.',
      ],
      place:
        'Likely, not certain: most identify the city with Multan, one of the oldest in Pakistan.',
    },
    indus: {
      name: 'Indus Delta, Pakistan',
      title: 'The ocean',
      source: '325 BC, aged 31',
      summary:
        'Alexander reaches the ocean, whose tides frighten his men, and sends a fleet to the Persian Gulf.',
      story: [
        'At Patala the great river splits in two. Alexander has a harbour built, and sails down one of the branches.',
        'Suddenly the water disappears, and the ships lie on dry ground. The Macedonians know only the Mediterranean, which has hardly any tides. They are even more frightened when the sea comes back.',
      ],
      quest:
        '**Find the mouths of the river Indus**, where it flows into the Arabian Sea.',
      hint: 'They are in the south of Pakistan, just south-east of Karachi.',
      outcome: [
        'Alexander sails out to sea, so that he can say he did. He sacrifices bulls to Poseidon, and throws golden cups into the waves.',
        'His friend Nearchus is to sail along the unknown coast to the Persian Gulf. He himself will go by land.',
      ],
      place:
        'The delta is certain, but the river has changed its course many times since, and the coast has moved. The site of Patala is unknown.',
    },
    gedrosia: {
      name: 'Makran, Pakistan',
      title: 'The desert of Gedrosia',
      source: '325 BC, aged 31',
      summary:
        'Sixty days of heat, sand and thirst destroy a great part of the army.',
      story: [
        'Alexander chooses the worst way home: the desert of Gedrosia. People say that no army has ever come through it alive, except a handful of the men of Queen Semiramis and of Cyrus. He wants to do better, and to bring supplies to the fleet.',
        'They march at night because of the heat. The sand is as deep as snow. Whoever falls asleep is left behind.',
      ],
      quest:
        '**Find the desert of Gedrosia**, along the coast between the Indus and the entrance to the Persian Gulf.',
      hint: 'Look at the coast in the south-west of Pakistan, near the border with Iran.',
      outcome: [
        'When there is almost no water, soldiers bring him a little in a helmet. He pours it out in front of everybody: he will not drink if they cannot.',
        'One night a flash flood sweeps away the women and children in the camp. After sixty days they reach Pura. It was worse, writes Arrian, than all they had suffered in Asia.',
      ],
      place:
        'The region is certain, the exact route is not: it went partly along the coast, partly inland, to Pura, probably near Bampur in Iran.',
    },
    susa: {
      name: 'Susa, Iran',
      title: 'Susa',
      source: '324 BC, aged 31',
      summary:
        'Alexander and eighty of his men marry Persian women. A few months later, his friend Hephaestion dies.',
      story: [
        'Back in Persia, Alexander punishes governors who had not expected him to return. Then he gives the largest wedding party of his time.',
        'He himself marries a daughter of Darius, although he already has a wife. His closest friend, Hephaestion, gets her sister: their children are to be cousins.',
      ],
      quest:
        '**Find Susa**, the winter capital of the Persian kings, on the plain east of the Tigris.',
      hint: 'It is in the south-west of Iran, about 100 km north of Ahvaz.',
      outcome: [
        'Eighty of his officers marry noble Persian women on the same day, in the Persian way. Ten thousand soldiers who already live with Asian women get presents. Macedonians and Persians are to rule together, but few like the idea.',
        'In autumn, at Ecbatana, Hephaestion falls ill and dies. Alexander is beside himself.',
      ],
      place:
        'Certain: the ruins lie by the town of Shush. People have lived there for more than 6,000 years.',
    },
    babylon: {
      name: 'Babylon, Iraq',
      title: 'Babylon',
      source: '323 BC, aged 32',
      summary:
        'Alexander plans to conquer Arabia, but falls ill after a feast, and dies at 32.',
      story: [
        'Priests of Babylon warn Alexander not to enter their city. He does. Ravens fall dead at his feet, and a stranger sits down on his throne. Everybody sees bad signs.',
        'He is planning again: a fleet, a harbour, a campaign to Arabia. Then he spends two nights drinking with a friend named Medius, and feels feverish.',
      ],
      quest:
        '**Find Babylon**, the great city on the Euphrates where the journey ends.',
      hint: 'It is in Iraq, about 85 km south of Baghdad.',
      outcome: [
        'The fever does not go away. When he can no longer speak, the soldiers insist on seeing him. They file past his bed one by one, and he greets each with a movement of his head or his eyes.',
        'To whom does he leave his empire? “To the strongest,” he is said to have answered. He dies in June 323 BC, before his 33rd birthday.',
      ],
      place:
        'Certain: a Babylonian clay tablet even notes the death of the king. The cause is not known: malaria, typhoid, wine or poison have all been suggested.',
    },
  },
}
