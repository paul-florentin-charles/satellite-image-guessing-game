import type { ScenarioTexts } from '../scenario.ts'
import type { PoloStop } from './stops.ts'

export const en: ScenarioTexts<PoloStop> = {
  title: 'The Travels of Marco Polo',
  dates: '1271–1298',
  summary:
    'Leave Venice at 17 and come home 24 years later: along the Silk Road to the court of Kublai Khan, through China as his envoy, and back by the seas of India.',
  intro: [
    'In 1271 three merchants leave Venice: Niccolò Polo, his brother Maffeo and his son Marco, who is about 17. They are going to the far end of the known world, to the court of Kublai Khan, ruler of the Mongols and master of a growing part of China.',
    'Follow Marco there, on two journeys through China, and home by sea. Read each part of the story, find on the map where it takes you, and watch the routes grow, one colour for each journey.',
    'We know all this from one book, which Marco dictated to a writer, Rustichello of Pisa. The original is lost, and about 150 copies differ from each other. It mixes what he saw with what he heard, and rarely says which. A few historians doubt that he ever reached China. Most believe that he did, because he knew things that no other traveller wrote down. Each stop tells you how sure it is.',
  ],
  ending: [
    'Marco was set free in 1299 and went home. He married Donata Badoer, had three daughters with her, and traded in Venice for the rest of his life. When he died in January 1324 he left money to a servant he called Peter the Tartar, and gave him his freedom.',
    'Many did not believe him. A story told soon after his death says that his friends asked him, on his deathbed, to take back what was not true in the book. He answered that he had not told half of what he had really seen.',
    'The book was copied all over Europe. In 1375 its names filled the east of the Catalan Atlas, and Christopher Columbus read it and wrote notes in the margins. He was looking for the land of the Great Khan when he found America.',
  ],
  travellers: [
    'To the Great Khan, 1271–1275',
    'Envoy to the south-west',
    'The rich south',
    'The voyage home, about 1291–1298',
  ],
  stops: {
    venice: {
      name: 'Venice, Italy',
      title: 'Venice',
      source: '1271',
      summary:
        'Marco, about 17, leaves with a father and an uncle he has known for only two years.',
      story: [
        'Marco was 15 when he first met his father. Niccolò and Maffeo Polo had left on business before he was born, and had been away for many years. His mother had died in the meantime.',
        'The brothers came back with an incredible story. They had been to the court of the Great Khan. He had given them a tablet of gold, which opened every road in his empire, and a letter for the Pope: he asked for a hundred learned men, to argue for the Christian faith.',
      ],
      quest: '**Find Venice**, a city built on islands in a lagoon.',
      hint: 'It lies at the northern end of the Adriatic Sea, near the mouths of the Po and the Piave.',
      outcome: [
        'There is no Pope to give the letter to: the last one is dead, and the cardinals have been arguing for more than two years about the next. The brothers do not want to keep the Khan waiting any longer.',
        'So they set sail without an answer. This time they take Marco with them.',
      ],
      place:
        'Certain: he was a citizen of Venice, as his will shows. The house of the family stood near the Rialto.',
    },
    acre: {
      name: 'Acre, Israel',
      title: 'Acre',
      source: '1271',
      summary:
        'In the last great port of the crusaders, a friend of the Polos is about to become Pope without knowing it.',
      story: [
        'The first port in the East is the main city that the crusaders still hold. A churchman lives here whom the brothers know from their last journey, Theobald of Piacenza.',
        'The Khan has also asked for oil from the lamp that burns at the Holy Sepulchre. The Polos ride to Jerusalem to fetch some, and come back. Theobald writes letters to explain why they come without an answer from the Pope.',
      ],
      quest: '**Find Acre**, an old walled port on the coast of the Holy Land.',
      hint: 'It is at the northern end of a wide bay, across the water from Haifa.',
      outcome: [
        'They have hardly left when the cardinals make their choice at last. The new Pope is Theobald himself, who takes the name Gregory X.',
        'Twenty years later, in 1291, the Mamluks of Egypt take this city, and the crusaders lose the Holy Land.',
      ],
      place:
        'Certain: the book names the city several times, and Theobald was there when he was elected.',
    },
    ayas: {
      name: 'Yumurtalık, Turkey',
      title: 'Ayas',
      source: 'Late 1271',
      summary:
        'Two friars are to go with them to China. They get no further than the first harbour.',
      story: [
        'In the Christian kingdom of Lesser Armenia lies a harbour where all the spices and silks from the East arrive. Whoever wants to travel inland starts here, says the book.',
        'Here the Polos hear the news about their friend. The king of Armenia lends them a galley to go back to him. The new Pope cannot send a hundred learned men. He sends two friars.',
      ],
      quest:
        '**Find Ayas**, now a small Turkish seaside town with the ruins of a castle in the water.',
      hint: 'It is in the north-east corner of the Mediterranean, on the west side of the Gulf of Alexandretta, about 40 km from Adana.',
      outcome: [
        'They have just returned when the sultan of Egypt invades Armenia. The friars are so afraid that they hand all their letters and presents to the Polos, and turn around.',
        'The three Venetians go on alone. The journey will take them three and a half years.',
      ],
      place:
        'Almost certain: Ayas, or Laiazzo as the Italians called it, is an old name of this town.',
    },
    tabriz: {
      name: 'Tabriz, Iran',
      title: 'Tabriz',
      source: 'About 1272',
      summary:
        'In the great market of Persia, merchants from India, Baghdad and Genoa trade in silk, gold and pearls.',
      story: [
        'The road leads through the mountains of Armenia into Persia. The land belongs to the Ilkhanate, the empire of the Khan’s family in the west.',
        'Its biggest market is a city surrounded by gardens full of fruit. People weave silk and gold here, and buy precious stones. Marco notices who lives together in it: Muslims, Armenians, Georgians, and Christians of the East whom he calls Nestorians.',
      ],
      quest:
        '**Find the city of Tauris**, as the Italians called it, in the north-west of Persia.',
      hint: 'It lies in a valley between lines of reddish mountains, east of the big salt lake of Urmia.',
      outcome: [
        '“It is a city where merchants make large profits”, says the book. For a Venetian there is no higher praise. The Genoese, the great rivals of Venice, are here already.',
        'Marco will come through Persia again, more than twenty years later, with a princess.',
      ],
      place:
        'Almost certain: the city is well described and easy to recognise. When he saw it, on the way out or only on the way home, is not known.',
    },
    hormuz: {
      name: 'Old Hormuz, near Minab, Iran',
      title: 'Hormuz',
      source: 'About 1272',
      summary:
        'The Polos reach the ocean, look at the ships, and seem to prefer the desert and the highest mountains of the world.',
      story: [
        'From Persia one can go to China by sea. The Polos ride south for weeks, through deserts, then down to a hot plain full of date palms, birds and robbers.',
        'On the shore they find a harbour where ships from India unload spices, pearls and elephants’ teeth. The sun is terrible. When a foreign merchant dies here, the king takes all he owns.',
      ],
      quest:
        '**Find the old harbour of the kingdom**, on the mainland, where a river reaches the sea.',
      hint: 'It is at the narrow entrance of the Persian Gulf, on its north side, near the town of Minab. The famous island is a little to the west.',
      outcome: [
        'The ships are “wretched affairs, and many of them get lost”. Their planks are sewn together with string made of coconuts, because there are no iron nails. Horses stand on top of the cargo, on the way to India.',
        'The book does not say why they turned around. Perhaps it was these ships. They go back north, and take the way over land.',
      ],
      place:
        'Almost certain as the town. Its ruins lie inland today, because the river has filled up the creek. Around 1300 the people moved to the island that now has the name.',
    },
    balkh: {
      name: 'Balkh, Afghanistan',
      title: 'Balkh',
      source: 'About 1273',
      summary:
        'A noble city lies in ruins, fifty years after the Mongols came through.',
      story: [
        'For weeks they cross the deserts of eastern Persia. Then they reach a city that was once among the greatest of Asia. The Greeks called it Bactra, and people say that Alexander the Great married the daughter of Darius here.',
        'In 1220 Genghis Khan came, the grandfather of the man they are travelling to.',
      ],
      quest:
        '**Find Bactra**, an old city with round walls in the plain of northern Afghanistan.',
      hint: 'It is about 20 km north-west of Mazar-i-Sharif, where the mountains end and the plain of the Amu Darya begins.',
      outcome: [
        'The marble palaces are still there, as ruins. Beyond the city they ride for twelve days without seeing a house: the people have fled to the mountains from robbers and armies.',
        'The book tells it without a word against the Mongols. Marco would work for them for seventeen years.',
      ],
      place:
        'Almost certain: the name, the ruins and the way on fit. The wedding is a legend: Alexander married Roxana near here, and the daughter of Darius in Susa.',
    },
    pamir: {
      name: 'Pamir Mountains, Tajikistan and Afghanistan',
      title: 'The Roof of the World',
      source: 'About 1273–1274',
      summary:
        'On the highest plain he ever heard of, fire burns badly and no bird flies.',
      story: [
        'The road climbs along the river Oxus, through the narrow land of Wakhan. After that it goes up for three more days, “to such a height that it is said to be the highest place in the world”.',
        'Between two mountains lies a lake, and a river flows out of it through the finest pasture there is. A thin animal gets fat here in ten days. Wild sheep live here, with horns as long as six hands.',
      ],
      quest:
        '**Find the lake on the high plain** where one branch of the river Oxus begins.',
      hint: 'Look at the far north-east corner of Afghanistan, on the border with Tajikistan. The lake is more than 4,000 m high.',
      outcome: [
        'For twelve days they see no house and nothing green. It is so cold that no birds fly. The fire is not as bright as usual, Marco says, and cooks food badly.',
        'He blames the cold. In fact it is the height: water boils at a lower temperature up here. The sheep with the long horns now carry his name in science, Ovis ammon polii.',
      ],
      place:
        'Almost certain as the region. Which of the two valleys he took, and so which lake he saw, is not known. Lake Zorkul, shown here, fits well.',
    },
    kashgar: {
      name: 'Kashgar, China',
      title: 'Kashgar',
      source: 'About 1274',
      summary:
        'Down from the mountains, he reaches the first great oasis in the lands of the Great Khan.',
      story: [
        'On the other side of the mountains lies a desert as big as Germany. The Silk Road goes around it, from one oasis to the next.',
        'The first and finest has gardens, vineyards and fields of cotton. Its merchants travel all over the world. Marco does not like them: he calls them stingy, and says that they eat and drink badly.',
      ],
      quest:
        '**Find the western gate of China**, an oasis at the foot of the mountains.',
      hint: 'It is the westernmost city of China, where the mountains of Kyrgyzstan and Tajikistan meet the Taklamakan Desert.',
      outcome: [
        'From here on the land belongs to the Great Khan. The people are Muslims, says the book, and there are Christians who have their own churches.',
        'The Polos take the southern road. It passes Yarkand and Khotan, where people look for jade in the rivers.',
      ],
      place:
        'Almost certain: the name is hardly changed, and it lies on the only road that fits.',
    },
    lop: {
      name: 'Lop Desert, China',
      title: 'The Desert of Lop',
      source: 'About 1274',
      summary:
        'For a month they cross a desert where spirits call travellers by their names.',
      story: [
        'In the last town before the desert, everybody rests for a week and buys food for a month. There is nothing to eat out there, not even wild animals. There is water in about 28 places, for fifty or a hundred people at a time.',
        'Whoever falls behind at night hears voices. They sound like his friends and call him by name, and lead him away until nobody ever finds him. Even by day one hears drums and music in the air.',
      ],
      quest:
        '**Find the great desert** between the oases of the west and the first towns of China.',
      hint: 'It lies east of the Taklamakan. Look for the dry bed of a huge salt lake, whose old shores look like an ear from above.',
      outcome: [
        'So the travellers stay close together. They tie bells to their animals, and before they sleep they put up a sign that shows the way for the next morning.',
        'After thirty days they are through. The sounds are real, by the way: when dry sand slides down the dunes it can hum, and even boom like a drum.',
      ],
      place:
        'Almost certain as the desert. The lake dried up in the 20th century. His exact way is not known. It probably ran along the south of the lake.',
    },
    dunhuang: {
      name: 'Dunhuang, China',
      title: 'The City of Sand',
      source: 'About 1274',
      summary:
        'At the end of the desert he meets Buddhism, with more temples and statues than he can count.',
      story: [
        'After thirty days in the desert comes a green island. Here the roads around the desert meet, and here China begins.',
        'The town is full of monasteries and “idols of many fashions”. Parents bring a sheep to the statue at New Year, to protect their children. They cook it, set it before the statue, and pray. Then they take it home and eat it with their family.',
      ],
      quest: '**Find Sachiu, the city of sand**, an oasis next to high dunes.',
      hint: 'It is in the far west of the province of Gansu. The dunes begin directly south of the town.',
      outcome: [
        'Close by, monks have cut hundreds of caves into a cliff, and painted them for almost a thousand years: the Mogao Caves. The book does not mention them.',
        'Marco tells more about funerals. The dead wait for months at home, until an astrologer has found the right day. Then they are burned with paper figures of servants, camels and horses, which will be real in the other world.',
      ],
      place:
        'Almost certain: Sachiu is Shazhou, “sand district”, the name of the town at that time.',
    },
    zhangye: {
      name: 'Zhangye, China',
      title: 'Campichu',
      source: 'About 1274',
      summary:
        'In a city of giant golden Buddhas the Polos stay for a whole year.',
      story: [
        'The road runs between snowy mountains and the desert, through a corridor only a few dozen kilometres wide. In its middle lies the capital of the province.',
        'Christians have three beautiful churches here. The Buddhists have many temples, with huge statues covered in gold. The biggest lie on their side, with smaller figures around them that seem to worship them.',
      ],
      quest:
        '**Find Campichu**, the old capital in the middle of the corridor of Gansu.',
      hint: 'It is a green oasis about 500 km south-east of the city of sand, with the Qilian Mountains to the south.',
      outcome: [
        'The book says that Maffeo and Marco lived here for a whole year, on a mission. It does not say which one, or when.',
        'A sleeping Buddha from about the year 1100 is still here. He is more than 30 metres long, and may be one of those that Marco saw.',
      ],
      place:
        'Almost certain: Campichu is Ganzhou, the old name of the city, and the lying statue is still there. The year in it could also belong to a later journey.',
    },
    shangdu: {
      name: 'Shangdu (Xanadu), Inner Mongolia, China',
      title: 'The Summer Palace',
      source: 'Summer 1275',
      summary:
        'After three and a half years they kneel before the Great Khan, and he asks who the young man is.',
      story: [
        'The Khan hears that they are coming, and sends people forty days ahead to meet them. He spends the hot months in the grassland of Mongolia, in a palace of marble with gilded rooms.',
        'Around it a wall protects a park with streams, meadows and deer. In it stands a second palace, made of bamboo and held by two hundred ropes of silk. It can be taken down like a tent.',
      ],
      quest:
        '**Find the summer capital of Kublai Khan**, square walls in the empty grassland.',
      hint: 'It is about 270 km north of Beijing, in Inner Mongolia. From above one can still see the lines of the walls.',
      outcome: [
        'They kneel, and hand over the letters and the holy oil. “Who is that with you?” asks the Khan. “My son, and your servant”, says Niccolò. “He is welcome too.”',
        'The English poet Coleridge read about this place one day in 1797, fell asleep, and dreamt a poem: “In Xanadu did Kubla Khan a stately pleasure-dome decree”.',
      ],
      place:
        'Almost certain: the ruins fit his description, and are world heritage today. The book calls the place of the first meeting Kemenfu, an older name for it.',
    },
    khanbaliq: {
      name: 'Beijing, China',
      title: 'Khanbaliq',
      source: 'From 1275',
      summary:
        'In the new capital of the Khan everything is bigger than in Venice, and people pay with paper.',
      story: [
        'In winter the Khan lives in his new capital, “the city of the Khan”. The streets are so straight that one can see from one gate to the other, and the blocks lie like the squares of a chessboard.',
        'What surprises the merchant most is the money. The Khan makes it out of the bark of mulberry trees, and has it stamped with a red seal. It costs him nothing, and he buys gold, silver and pearls with it. Whoever refuses it, or copies it, risks his life.',
      ],
      quest:
        '**Find the winter capital of the Khan**, today the capital of a much bigger country.',
      hint: 'It lies at the northern edge of the great plain of China, with mountains to the north and west, about 150 km from the sea.',
      outcome: [
        'Marco learns the customs and the languages of the court. He notices something else: other envoys come back and only report on their business, and the Khan calls them fools. He would rather hear about strange countries.',
        'So on every journey Marco remembers all that is new or odd. It makes him the Khan’s favourite storyteller, and later it fills his book.',
      ],
      place:
        'Certain as the city: its plan can still be seen in the streets of Beijing. The palace stood where the Forbidden City was built later.',
    },
    xian: {
      name: 'Xi’an, China',
      title: 'Kenjanfu',
      source: 'About 1277–1280',
      summary:
        'On his first mission he crosses a famous bridge, and comes to a city of silk that once ruled China.',
      story: [
        'The Khan sends the young man on a mission to a country six months away. South of the capital he crosses a marble bridge with rows of stone lions, and thinks that it has no equal in the world.',
        'After weeks among mulberry trees and silkworms he reaches a big city that was the seat of mighty kings. Now a son of the Khan, Mangalai, rules there.',
      ],
      quest:
        '**Find Kenjanfu**, an old capital of emperors in the valley of the river Wei.',
      hint: 'It is in the province of Shaanxi, just north of the Qinling Mountains. Its city wall still forms a perfect rectangle.',
      outcome: [
        'People weave silk and gold here, and make equipment for the army. Outside the city stands the prince’s palace, with halls painted in gold. He rules well and is loved, says the book.',
        'What it does not say: 1,500 years before, the first emperor of China was buried near here, with an army of clay. Nobody knew about the soldiers. They were found in 1974.',
      ],
      place:
        'Almost certain: Kenjanfu is Jingzhao, the name of the city at that time, and the prince is known from Chinese books too. The dates of this journey are a guess.',
    },
    chengdu: {
      name: 'Chengdu, China',
      title: 'Sindafu',
      source: 'About 1277–1280',
      summary:
        'Behind the mountains lies a city of canals, with a covered bridge full of shops.',
      story: [
        'For twenty days he rides through wooded mountains. Then the land opens, and a rich plain lies before him.',
        'A king once divided its capital between his three sons, each with a wall of his own. Through the middle runs a river so wide, says the book, that it looks like a sea, with more ships than anybody at home would believe.',
      ],
      quest:
        '**Find Sindafu**, the capital of Sichuan, in a plain surrounded by mountains.',
      hint: 'It is about 600 km south-west of the last stop. To its west the land climbs straight up to Tibet.',
      outcome: [
        'Over the river goes a bridge with a painted roof on marble columns. In the morning people put up wooden shops on it, and in the evening they take them down. The Khan’s toll brings in a thousand gold pieces a day.',
        'Further on, war has emptied the land, and tigers roam. At night travellers throw green bamboo on the fire: it bursts so loudly that no animal comes near, and horses must have their ears covered.',
      ],
      place:
        'Almost certain: the name and the plain fit. The rivers of the city are much smaller today, but bridges with shops on them still exist here.',
    },
    kunming: {
      name: 'Kunming, China',
      title: 'Yachi',
      source: 'About 1277–1280',
      summary:
        'In a province conquered only a few years before, people pay with seashells and eat raw meat with garlic.',
      story: [
        'Now he comes to the far south-west, which Kublai himself conquered before he was emperor. One of the Khan’s grandsons rules here.',
        'The people have good horses and salt from deep wells. Muslims, Buddhists and a few Christians live in the capital. Near it is a big lake, full of the best fish in the world.',
      ],
      quest:
        '**Find Yachi**, a city on the northern end of a long lake, in the highlands of Yunnan.',
      hint: 'It is the capital of Yunnan today, almost 1,900 m high. The lake south of it is called Dian.',
      outcome: [
        'Here even paper money is of little use. People pay with cowries, small white shells that come from the sea far away: eighty for a little silver.',
        'It is one of the best proofs that Marco was really in China. Documents and finds of that time show that he is right, and no other foreign writer mentions it so exactly.',
      ],
      place:
        'Almost certain: scholars agree that Yachi is Kunming, because of the lake and of the way that leads there.',
    },
    dali: {
      name: 'Dali, China',
      title: 'Carajan',
      source: 'About 1277–1280',
      summary:
        'In the rivers of an old kingdom there is gold, and there are serpents that can swallow a man.',
      story: [
        'Ten days further west lies another capital, between a lake and a wall of mountains. Until 1253 kings of its own ruled here. Then Kublai’s army came over the mountains.',
        'There is so much gold in the rivers that people give it away for only six times its weight in silver.',
      ],
      quest:
        '**Find the old capital of the kingdom**, on the west shore of a lake shaped like an ear.',
      hint: 'It is in the west of Yunnan, about 250 km from the last stop. Snow often lies on the mountains behind it.',
      outcome: [
        'Then the book describes a monster: ten paces long and as thick as a barrel, with two short legs, claws like a lion, and a mouth that can swallow a whole man. By day it hides from the heat, by night it goes to drink. Hunters bury blades in its track.',
        'It was most likely a crocodile. He gave it two legs too few, so perhaps he had only heard of it. It was hunted for its gall, a medicine that was worth a lot.',
      ],
      place:
        'Almost certain: Carajan was the name of the whole province, and this was its old capital. He goes on to tell of Burma, but it is not clear that he went there.',
    },
    yangzhou: {
      name: 'Yangzhou, China',
      title: 'Yanju',
      source: 'About 1282–1285',
      summary:
        'Marco governed this rich city for three years, says the book. Most historians doubt it.',
      story: [
        'In 1279 Kublai defeats the last fleet of the Song dynasty, and all of China is his. The south is richer than anything in the north. The way there is the Grand Canal, on which thousands of boats carry rice and salt.',
        'Near the Yangtze lies a city that has 27 others under it. The people live from trade, and from making armour and saddles for the army.',
      ],
      quest:
        '**Find Yanju**, where the Grand Canal comes to the great river Yangtze.',
      hint: 'It is on the north side of the Yangtze, about 70 km north-east of Nanjing.',
      outcome: [
        '“Messer Marco Polo himself governed this city for three full years, by order of the Great Khan.” It is the boldest sentence in the book.',
        'The lists of governors survive, and he is not in them. Perhaps he had a smaller office, or somebody copied a word wrongly. He knows a lot about salt and its taxes, so he may have worked for the salt office.',
      ],
      place:
        'Almost certain as the city. That he lived here is possible, that he governed it unlikely. No Chinese source is known that names him.',
    },
    hangzhou: {
      name: 'Hangzhou, China',
      title: 'Kinsay, the City of Heaven',
      source: 'About 1285',
      summary:
        'Between a lake and a river lies “the finest city in the world”, with twelve thousand bridges.',
      story: [
        'Until 1276 the emperors of the Song lived here. When the Khan’s army came near, the empress described the city in a letter to its general, so that he would spare it. He did.',
        'The streets and canals are wide, and boats and carts bring everything one could wish for. On market days 40,000 or 50,000 people come to each of the ten squares.',
      ],
      quest:
        '**Find the City of Heaven**, between a small lake and the wide mouth of a river.',
      hint: 'It is at the southern end of the Grand Canal, about 170 km south-west of Shanghai.',
      outcome: [
        'Marco says that he was here often. He tells of painted boats for parties on the lake, of silk clothes and hot baths, and of a guard on a tower who beats on a board when there is a fire. There are twelve thousand bridges, he says. Even a friend of numbers must have smiled.',
        'Still, he was not so wrong: perhaps a million people lived here. It was probably the biggest city in the world, and Venice had about a tenth of that.',
      ],
      place:
        'Almost certain: Kinsay comes from the Chinese for “temporary residence” of the emperor. “City of Heaven” is a mistake, or the memory of an old saying about this city as a paradise.',
    },
    quanzhou: {
      name: 'Quanzhou, China',
      title: 'Zayton',
      source: 'About 1291',
      summary:
        'The Khan does not want to let them go. A princess of 17 gives them the way home.',
      story: [
        'After seventeen years the Polos want to go home. They are rich, and the Khan is old. What if he dies, and his successor does not like foreigners? But each time they ask, he says no.',
        'Then envoys arrive from Arghun, who rules Persia. His wife has died, and he wants a new one from her family. The Khan chooses Kököchin, 17 years old. The road is closed by war, so she must go by sea. And who knows the sea? The three Venetians.',
      ],
      quest:
        '**Find the harbour of Zayton**, in the province across the water from Taiwan.',
      hint: 'It is on the coast of Fujian, between Fuzhou and Xiamen, at the mouth of the river Jin.',
      outcome: [
        'For every ship with pepper that goes to Alexandria, a hundred come here, says Marco: it is one of the two greatest ports in the world. Porcelain is so cheap that one buys three fine bowls for a small coin from Venice.',
        'Kublai gives them two tablets of gold and letters to the kings of Europe. With thirteen ships of four masts each and 600 people, not counting the sailors, they set sail.',
      ],
      place:
        'Almost certain as Zayton, one of the great ports of that time. The book does not say where they went on board, but it lets the sea route begin here.',
    },
    champa: {
      name: 'Vijaya, near Quy Nhon, Vietnam',
      title: 'Champa',
      source: 'About 1285 or 1291',
      summary:
        'An old king has saved his country by sending elephants to the Khan.',
      story: [
        'Beyond the Chinese sea lies the kingdom of Champa. In the 1280s the Khan sent an army there. It destroyed much, but could not hold the land.',
        'The book tells it like this: the king was very old, and sorry for his people. He offered the Khan as many elephants each year as he liked, if only the army went away. The Khan felt pity, and agreed: twenty of the biggest and finest.',
      ],
      quest:
        '**Find the coast of the old kingdom**, in the middle of today’s Vietnam. Its capital was near the city of Quy Nhon.',
      hint: 'Look south of Da Nang and north of Nha Trang, where the country is narrow and the mountains come close to the sea.',
      outcome: [
        'Marco was here himself, says the book, in the year 1285: so he had been at sea for the Khan before. The king had 326 children.',
        'The forests are full of elephants, of ebony for chessmen, and of a scented wood that people burn as incense.',
      ],
      place:
        'Almost certain as the kingdom, likely as the place: the book names no town. The red brick towers of the Cham still stand on the hills around Quy Nhon.',
    },
    sumatra: {
      name: 'Pasai, Sumatra, Indonesia',
      title: 'Java the Less',
      source: 'About 1292',
      summary:
        'For five months the wind holds them on an island where Marco sees unicorns, and is disappointed.',
      story: [
        'Through a strait between low coasts the ships come to a big island. Here they must wait until the wind turns. That takes five months.',
        'About 2,000 people go on land. They dig a ditch around their camp and build wooden towers, because they have heard that there are man-eaters. But the people of the island come to trade, and bring them food.',
      ],
      quest:
        '**Find the harbour of Samara**, on the north coast of the island that is now called Sumatra.',
      hint: 'It is in the province of Aceh, close to the northern end of the island, near the town of Lhokseumawe.',
      outcome: [
        'There are unicorns! But they are “very ugly”: almost as big as elephants, with hair like a buffalo and a thick black horn. They love mud, and would never lay their head in a young girl’s lap. It is the first European report of the rhinoceros of Sumatra.',
        'Marco tastes palm wine and coconuts, and eats bread made from a tree. He takes home seeds of a wood for dyeing. In Venice nothing comes up: too cold, he thinks.',
      ],
      place:
        'Almost certain as the north of Sumatra. Samara is probably Samudra, the town that later gave its name to the whole island.',
    },
    ceylon: {
      name: 'Sri Lanka',
      title: 'Seilan',
      source: 'About 1292–1293',
      summary:
        '“The best island of its size in the world” has the largest ruby on earth, and the grave of the first man on a mountain.',
      story: [
        'Across the open ocean they come to an island that is, says the book, the best of its size in the world. Its king owns a ruby as long as a hand and as thick as an arm, “red as fire”. The Khan offered a city for it. The king said no: it came from his ancestors.',
        'In the middle stands a steep mountain. Chains hang on the rock, so that people can climb it. Muslims say that Adam is buried on top. Buddhists say that it is the first of their holy men.',
      ],
      quest:
        '**Find the island of Seilan**, shaped like a drop, close to the south of India.',
      hint: 'Colombo is its largest city. A chain of sandbanks almost connects it with India.',
      outcome: [
        'Marco tells the life of the Buddha, a prince who saw an old man and a dead man for the first time, and left his palace. No European before him had told it as well. “Had he been a Christian, he would have been a great saint.”',
        'People still climb the mountain, at night, to see the sun rise. It is called Adam’s Peak, and at the top one can see a footprint: of Buddha, of Shiva or of Adam.',
      ],
      place:
        'Almost certain: Seilan is Ceylon, the name of Sri Lanka until 1972. The picture shows the mountain. It is not known if he climbed it.',
    },
    mylapore: {
      name: 'Mylapore, Chennai, India',
      title: 'The Tomb of Saint Thomas',
      source: 'About 1293',
      summary:
        'In a small Indian town, Christians and Muslims pray at the grave of an apostle.',
      story: [
        'On the coast of India people dive for pearls, and the king wears nothing but a cloth, and more jewels than a city is worth.',
        'In a little town where merchants hardly ever go lies the body of Saint Thomas, the apostle who did not want to believe. Christians and Muslims go there on pilgrimage. They take home a little of the red earth, and give it to people who have a fever.',
      ],
      quest:
        '**Find the tomb of Saint Thomas**, by the sea in the south-east of India.',
      hint: 'It is in the largest city of Tamil Nadu, which was called Madras for a long time, a few kilometres south of its harbour.',
      outcome: [
        'Marco hears of a miracle that happened only a few years before. A lord had filled the houses of the pilgrims with his rice. At night the saint appeared, put a fork to his throat, and told him to clear them. The next morning the houses were empty.',
        'And he hears how Thomas died: he was praying in the wood among his peacocks when a hunter aimed at one of the birds, and hit the saint.',
      ],
      place:
        'Almost certain as the place of the grave, over which a church stands today. That Marco went there himself is likely, not sure. That Thomas died here is an old tradition.',
    },
    kollam: {
      name: 'Kollam, India',
      title: 'Coilum',
      source: 'About 1293',
      summary:
        'On the coast of pepper everything is different from home, “and finer and better”.',
      story: [
        'Around the southern tip of India the ships come to the coast from which Europe gets its pepper. Few people at home have ever seen how it grows.',
        'It does not grow wild, Marco explains. People plant and water it, and pick it from May to July. Ships come here from China and from Arabia. Hindus, Christians and Jews live in the kingdom.',
      ],
      quest: '**Find Coilum**, an old pepper port in the south-west of India.',
      hint: 'It is in Kerala, about 60 km north-west of Thiruvananthapuram, between the sea and a lake with many arms.',
      outcome: [
        'It is so hot that you could boil an egg in the river, he says. There are black lions, white parrots, and peacocks bigger than ours. “Everything they have is different from ours, and finer and better.”',
        'For a man from Venice this was more than a nice story. Every sack of pepper went through many hands before it got there, and each one took its share. Two hundred years later the Portuguese came to fetch it themselves.',
      ],
      place:
        'Almost certain: Coilum is Kollam, also known as Quilon, one of the great ports of India for a thousand years.',
    },
    trebizond: {
      name: 'Trabzon, Turkey',
      title: 'Trebizond',
      source: 'About 1294–1295',
      summary:
        'Of 600 people hardly anyone is alive. The princess is, and weeps when they leave.',
      story: [
        'The voyage from China to Persia takes about two years. Of the 600 travellers nearly all die, says the book, and does not say how. The three Venetians and the princess survive.',
        'Arghun, whom she was to marry, is dead too. So she marries his son Ghazan. When the Polos say goodbye, she weeps: they had cared for her like a daughter.',
      ],
      quest:
        '**Find the port on the Black Sea** where their long way over land ends.',
      hint: 'It is in the north-east of Turkey, at the foot of green mountains. It was the capital of a small Greek empire of its own.',
      outcome: [
        'They travel on with gold tablets, which order everybody to give them horses, food and guards, sometimes two hundred riders. On the way they learn that Kublai Khan is dead.',
        'So there is no way back to the East. In this city the lands of the Mongols end, and with them the power of the tablets. From here the Polos sail on like all other merchants from Italy.',
      ],
      place:
        'Almost certain: the book names the city, and it lies on the usual way from Tabriz to Constantinople.',
    },
    homecoming: {
      name: 'Venice, the house of the Polos',
      title: 'Home',
      source: '1295',
      summary:
        'Three strangers in rags knock at their own door, and nobody lets them in.',
      story: [
        'By Constantinople and the Greek islands they sail home. It is 1295. They have been away for 24 years, and everybody believes that they died long ago.',
        'Two hundred and fifty years later people in the city still told how they came to their door: three men in torn Mongol coats, who had almost forgotten their own language. Relatives lived in the house, and did not want to let them in.',
      ],
      quest:
        '**Find the home of the Polos**, near the Rialto, in the city where it all began.',
      hint: 'It is where the first journey started, at the top of the Adriatic.',
      outcome: [
        'So they gave a great dinner, the story goes. At the end Marco brought in the three old coats, and cut open the seams. Out fell rubies, sapphires, diamonds and emeralds. Now everybody recognised them.',
        'The courtyard where the house stood is still called Corte del Milion, after Marco’s nickname, “Milione”. Perhaps he got it for all the millions in his stories.',
      ],
      place:
        'Certain as the city and almost certain as the house. The dinner is a legend, written down by Ramusio in the 16th century.',
    },
    genoa: {
      name: 'Genoa, Italy',
      title: 'The Prison',
      source: '1298',
      summary:
        'A prisoner of war tells his life to a writer in the same prison, and one of the most famous books in the world is born.',
      story: [
        'Venice is at war with its great rival. Marco goes to sea against it, and is captured. Now he sits in the enemy’s city and has time.',
        'With him is Rustichello of Pisa, a prisoner for years, who writes novels about the knights of King Arthur. Marco talks. Rustichello writes, in French, the language for good stories.',
      ],
      quest:
        '**Find the city of the prison**, the great rival of Venice on the other sea of Italy.',
      hint: 'It is a port in the north-west, between the sea and steep mountains, in the middle of the coast of Liguria.',
      outcome: [
        '“Emperors and kings, dukes and marquesses, counts, knights and townsfolk, take this book and have it read to you”, it begins. No man has ever seen so much of the world, it says, since God made Adam.',
        'Without the war Marco would perhaps have remained a merchant with good stories for dinner. In 1299 the two cities make peace, and he goes home.',
      ],
      place:
        'Certain as the city: the book itself says so. The Palazzo San Giorgio is said to have been the prison. In which battle he was captured is disputed.',
    },
  },
}
