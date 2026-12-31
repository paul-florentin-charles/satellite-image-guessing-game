import type { ScenarioTexts } from '../scenario.ts'
import type { ColumbusStop } from './stops.ts'

export const en: ScenarioTexts<ColumbusStop> = {
  title: 'The Voyages of Christopher Columbus',
  dates: '1492–1506',
  summary:
    'Sail west to reach Asia, and run into a continent nobody in Europe has heard of. Four crossings, from three small ships to a beach in Jamaica, and what they did to the people who lived there.',
  intro: [
    'In 1492 Christopher Columbus, a sailor from Genoa, wants to reach the riches of Asia by sailing west. He thinks the Earth is much smaller than it is. The experts say so, and they are right. But Queen Isabella of Castile and King Ferdinand of Aragon let him try.',
    'Follow him on four voyages. Read each part of the story, find on the map where it takes you, and watch the routes grow, one colour for each voyage.',
    'His own journal is lost. We have a long summary by the friar Bartolomé de las Casas, along with letters by Columbus and by people who sailed with him. All of them are Spanish or in the service of Spain. The people of the islands left no written account, so we see them only through the eyes of those who took their land. Each stop tells you how sure the place is.',
  ],
  ending: [
    'Columbus never clearly gave up the belief that he had reached Asia. So the new continent was not named after him. In 1507 a mapmaker called it America, after Amerigo Vespucci, who had written that it was a new world.',
    'For the people of the islands, it was the end of their world. Diseases from Europe, forced labour, hunger and war killed them so fast that after a few decades only hundreds were left of the Taíno of Hispaniola, where there had been tens or hundreds of thousands. Ships then brought enslaved Africans to work in their place.',
    'The Taíno did not vanish altogether. Many people in the Caribbean descend from them, and some call themselves Taíno today. You use their words too: hammock, canoe, hurricane, tobacco and barbecue.',
  ],
  travellers: [
    'First voyage, 1492–1493',
    'Second voyage, 1493–1496',
    'Third voyage, 1498–1500',
    'Fourth voyage, 1502–1504',
  ],
  stops: {
    palos: {
      name: 'Palos de la Frontera, Spain',
      title: 'Palos',
      source: '3 August 1492',
      summary:
        'Three small ships and about 90 men leave a little river port to look for Asia in the west.',
      story: [
        'Columbus has waited years for this. Portugal has turned him down, and Spain did too at first. Now the king and queen promise him the title of admiral, the rule of all the lands he finds, and a tenth of their riches.',
        'A small port has to provide two of the ships, as a punishment for an old offence. Sailors do not trust the stranger. Martín Alonso Pinzón, a captain whom everyone here knows, persuades them to come.',
      ],
      quest:
        '**Find Palos**, a small town on a river in the south-west of Spain, near the border with Portugal.',
      hint: 'It is in Andalusia, across the water from Huelva, where the rivers Tinto and Odiel meet the Atlantic.',
      outcome: [
        'On Friday 3 August, at eight in the morning, the Santa María, the Pinta and the Niña cross the bar at the mouth of the river.',
        'He does not sail west at once. He turns south, to the Canary Islands, the last land that Spain owns in the ocean.',
      ],
      place:
        'Certain: the journal names the port and the hour. The river has since filled with mud, and the old harbour is dry.',
    },
    gomera: {
      name: 'La Gomera, Canary Islands',
      title: 'La Gomera',
      source: 'August – 6 September 1492',
      summary:
        'Repairs, water, wood and meat at the edge of the known world. Then nothing but ocean.',
      story: [
        'After three days the rudder of the Pinta breaks loose. Columbus suspects its owner, who did not want to go. It takes weeks to mend, in the Canaries. On the way the crews see fire come out of the great mountain of Tenerife.',
        'Then the ships gather at a smaller, round island to load water, wood and meat. People there swear that every year they see land far out in the west.',
      ],
      quest:
        '**Find La Gomera**, a small round island in the west of the Canaries.',
      hint: 'It lies just west of Tenerife, and is about 25 km across, with deep valleys running from its centre to the sea.',
      outcome: [
        'On 6 September they set sail. Soon there is no land in sight. Columbus writes down two distances each day: the true one, and a shorter one for the crew, “so that they might not be frightened”.',
        'Weeks go by. The compass needles no longer point where they should. By 10 October the men can bear no more, and he answers that complaining is useless: he will go on until he finds the Indies.',
      ],
      place: 'Certain: the journal names the island and the day he left.',
    },
    guanahani: {
      name: 'San Salvador, Bahamas',
      title: 'Guanahani',
      source: '12 October 1492',
      summary:
        'Two hours after midnight a sailor sees land. By evening Columbus is already thinking of servants.',
      story: [
        'On 11 October a carved stick floats by, and a branch full of berries. That evening the sailors sing the Salve Regina, as they do every day. At ten o’clock Columbus thinks he sees a light, “like a wax candle rising and falling”.',
        'Two hours after midnight Rodrigo de Triana, on the Pinta, sees land. In the morning people come down to the beach. They are Lucayans, and they call their island Guanahani.',
      ],
      quest:
        '**Find Guanahani**, a low island with lakes in the middle, on the outer edge of the Bahamas.',
      hint: 'It is most likely the island that faces the open Atlantic about 600 km south-east of Miami. It is some 20 km long.',
      outcome: [
        'Columbus lands with the royal banner and declares that the island belongs to Spain. He hands out red caps and glass beads. People swim to the boats with parrots, cotton and spears. He names the island San Salvador, and them “Indians”.',
        'They “should be good servants”, he writes on that first day. Two days later he takes seven of them by force to be his interpreters, and notes that with fifty men he could make all the others do as he likes.',
      ],
      place:
        'Uncertain: the journal describes a flat green island with a large lake and a reef around it. Most think of this one, which got the name San Salvador in 1925 for that reason. Several others have been proposed.',
    },
    bariay: {
      name: 'Bariay, Cuba',
      title: 'Bariay',
      source: '28 October 1492',
      summary:
        'He takes Cuba for Asia, and sends a man who speaks Hebrew and Arabic to look for its king.',
      story: [
        'The people he has taken tell him of a great island called Colba. It must be Cipango, he thinks, the Japan of Marco Polo, and beyond it the land of the Great Khan.',
        'He sails into a river between trees and palms. It is “the most beautiful land that eyes have seen”. The fishermen have fled, and only a dog is left, which never barks. One mountain has a small one on top, “like a graceful mosque”.',
      ],
      quest: '**Find the bay of Bariay**, on the north-east coast of Cuba.',
      hint: 'It is in the province of Holguín, some 35 km north-east of the city of that name, between Gibara and the beaches of Guardalavaca.',
      outcome: [
        'Farther along the coast he sends two men inland to the king. One is Luis de Torres, who knows Hebrew and some Arabic, useful languages at the court of the Khan. They find a village of about fifty houses, and are received with great honour.',
        'On the way back they meet people who breathe in the smoke of a burning roll of leaves. It is the first time that Europeans see tobacco.',
      ],
      place:
        'Almost certain: the mountain that looks like a mosque stands behind this bay. A few others along the coast claim him too.',
    },
    navidad: {
      name: 'Caracol, Haiti',
      title: 'La Navidad',
      source: '25 December 1492',
      summary:
        'On Christmas night a boy is at the helm, and the Santa María runs aground.',
      story: [
        'From Cuba he crosses to a large island and calls it La Española, Hispaniola. The Taíno who live here wear gold. One of their kings, Guacanagarí, invites him to visit.',
        'On the night of Christmas Eve the sea is as calm as water in a bowl. Everyone sleeps, and the sailor at the tiller hands it to a boy, which is forbidden. Around midnight the Santa María slides onto a sandbank, so gently that hardly anyone notices.',
      ],
      quest: '**Find La Navidad**, on a wide bay on the north coast of Haiti.',
      hint: 'It lies about 15 km east of the city of Cap-Haïtien, near the border with the Dominican Republic.',
      outcome: [
        'The ship is lost. Guacanagarí weeps when he hears it, and his people carry everything ashore. Not even a needle is missing. “They love their neighbours as themselves”, Columbus writes.',
        'He takes it as a sign from God that he should leave men here. They build a fort from the timber of the ship and name it after Christmas, Navidad. 39 stay, to find gold until he comes back.',
      ],
      place:
        'Probable: the bay fits the journal, and things that may come from the fort were dug up here in 1977. There is no final proof, and the ship has never been found.',
    },
    samana: {
      name: 'Samaná Bay, Dominican Republic',
      title: 'The Gulf of Arrows',
      source: '13 January 1493',
      summary:
        'People with long bows do not want to sell all their weapons. It comes to the first fight.',
      story: [
        'On the way east, looking for a wind to take him home, he anchors in a great bay. The people here are different. Their faces are black with charcoal, their hair is long and tied behind, and they carry bows as tall as those of the English. They are probably Ciguayos.',
        'Seven sailors go ashore to buy bows. The men sell two. Then more than fifty of them run to fetch their weapons and ropes.',
      ],
      quest:
        '**Find the Gulf of Arrows**, a long, narrow bay in the east of Hispaniola.',
      hint: 'It is on the north-east coast of the Dominican Republic, south of a mountainous peninsula. Humpback whales come here in winter.',
      outcome: [
        'The sailors attack first. They wound two men, and the others flee, leaving their arrows behind. It is the first blood between Spaniards and the people of these islands that the journal records.',
        'The next day their chief comes to the ship in peace, and Columbus gives him biscuit and honey. On 16 January he sets sail for Spain.',
      ],
      place:
        'Almost certain that it was in or beside this bay. Which beach it was, nobody knows.',
    },
    'santa-maria': {
      name: 'Santa Maria, Azores',
      title: 'Santa Maria',
      source: '14–24 February 1493',
      summary:
        'They survive a terrible storm, go to church in their shirts to give thanks, and are arrested.',
      story: [
        'Pinzón has come back with the Pinta. In mid-February a storm hits the two small ships, and they lose sight of each other. On the Niña the men draw chickpeas from a cap to choose who will go on a pilgrimage. Columbus draws the one marked with a cross.',
        'He fears that nobody will ever know what he found. He writes it on parchment, wraps it in waxed cloth, seals it in a barrel and throws it into the sea.',
      ],
      quest:
        '**Find the first island** they reach, in the south-east of the Azores.',
      hint: 'It is small, about 15 km long, and lies south of São Miguel, far out in the Atlantic at the latitude of southern Spain.',
      outcome: [
        'Half the crew walk to a chapel in their shirts, as they have vowed. While they pray, the Portuguese arrest them. The captain wants Columbus as well.',
        'He threatens and negotiates, and the wind tears his cables. After several days a notary and two priests read his papers, and the men are set free. The barrel was never found.',
      ],
      place:
        'Certain: the journal gives its name. The chapel is said to be the one at Anjos, on the north coast.',
    },
    lisbon: {
      name: 'Lisbon, Portugal',
      title: 'Lisbon',
      source: '4–13 March 1493',
      summary: 'Another storm drives him to the king who once sent him away.',
      story: [
        'He wants to reach Spain, but a new storm splits all his sails and drives him towards the rocks. On 4 March he saves himself in the mouth of a great river, in Portugal of all places.',
        'Beside him lies a large warship. Its master is Bartolomeu Dias, who has sailed around the southern tip of Africa. Then crowds come in boats to look at the “Indians”, so many that the water is covered.',
      ],
      quest:
        '**Find Lisbon**, the port from which Portugal sends its ships to Africa.',
      hint: 'It lies on the Tagus, close to where the river meets the Atlantic.',
      outcome: [
        'King John II receives him with honour. Years ago he refused to pay for this voyage. Now he remarks that, by an old treaty, the new lands belong to him.',
        'The two kingdoms argue until the Treaty of Tordesillas of 1494, which cuts the ocean in two: the west for Spain, the east for Portugal. Nobody asks the people who live there.',
      ],
      place:
        'Certain: he anchored at Restelo, today’s Belém. He met the king in a monastery some 50 km away.',
    },
    barcelona: {
      name: 'Barcelona, Spain',
      title: 'Barcelona',
      source: 'April 1493',
      summary:
        'With parrots, gold and six captives he comes before the king and queen, and may sit down.',
      story: [
        'On 15 March he is back in the river he left seven months before. Pinzón has come home too, ill, and dies soon after. The court is at the other end of the country.',
        'Columbus crosses Spain with parrots, masks of gold and the people he has taken from the islands. A letter to the court has gone ahead. Printed that spring, it soon carries the news across Europe.',
      ],
      quest: '**Find Barcelona**, where the king and queen are staying.',
      hint: 'It is the great Mediterranean port of Catalonia, between two rivers and a range of hills.',
      outcome: [
        'Ferdinand and Isabella rise to greet him and let him sit beside them, a rare honour. He is now Admiral of the Ocean Sea, and Viceroy of the Indies.',
        'In the letter he promises them gold, cotton, spices, and “slaves, as many” as they “shall command to be shipped”. They want him to go back at once, with many more ships.',
      ],
      place:
        'Certain: the court was here that spring. In which building he was received is not known. Some say the royal palace, on the Plaça del Rei.',
    },
    cadiz: {
      name: 'Cádiz, Spain',
      title: 'Cádiz',
      source: '25 September 1493',
      summary:
        'This time there are 17 ships and more than a thousand men, who come to stay.',
      story: [
        'Six months later nobody has to be persuaded any more. Soldiers, farmers, craftsmen, priests and young nobles all want to come. They load horses, pigs, wheat, sugar cane and guns.',
        'A physician of the court comes as well. Dr Chanca will describe the voyage in a long letter to his city, Seville.',
      ],
      quest:
        '**Find Cádiz**, an old port on a narrow tongue of land in the south of Spain.',
      hint: 'It lies on the Atlantic, north-west of the Strait of Gibraltar, almost entirely surrounded by water.',
      outcome: [
        'On 25 September 17 ships leave with about 1,200 men. This is no longer an exploration. They come to found a colony.',
        'He steers farther south than the first time. Beyond the Canaries the trade wind takes them across the ocean in only three weeks.',
      ],
      place: 'Certain: Dr Chanca names the port and the day.',
    },
    dominica: {
      name: 'Dominica',
      title: 'The Island of Sunday',
      source: '3 November 1493',
      summary:
        'At dawn on a Sunday the pilot cries out, and a green mountain stands before them.',
      story: [
        'The men are sick of the bad food, and of pumping water out of the leaking ships. “All sighed most anxiously for land”, says Dr Chanca.',
        'At dawn on Sunday 3 November a pilot calls out: “The reward, I see the land!” Before them stands a high mountainous island, green right down to the water. Five more come into sight that same day.',
      ],
      quest:
        '**Find the island named after Sunday**, in the middle of the arc of the Lesser Antilles.',
      hint: 'It is one of the most mountainous islands of the Caribbean, between Guadeloupe and Martinique, and a country of its own.',
      outcome: [
        'They search its coast for a harbour for more than a league and find none, so they anchor at a flat island nearby. Some sailors there taste an unknown fruit. Their faces swell and they almost go mad with pain.',
        'Its people, the Kalinago, called it Wai’tu kubuli. They still live there today, and hold a territory of their own on the east coast.',
      ],
      place:
        'Almost certain: Dominica has kept the name, and is where Dr Chanca puts it.',
    },
    guadeloupe: {
      name: 'Guadeloupe, France',
      title: 'Guadeloupe',
      source: '4–10 November 1493',
      summary:
        'A waterfall seems to drop from the sky, seven men get lost in the forest, and a rumour becomes an excuse.',
      story: [
        'The next island has a mountain “that seemed almost to reach the skies”. From three leagues away they see something white on it, and make bets: rock or water? It is a waterfall.',
        'The villages are empty, for the people have fled. In the houses the Spaniards find fine cotton cloth, and human bones. They are sure now that these are the Caribs, who are said to eat people.',
      ],
      quest:
        '**Find Guadeloupe**, two islands that almost touch, like the wings of a butterfly.',
      hint: 'It is north of Dominica. They landed on the western wing, which is high and has a volcano.',
      outcome: [
        'One captain gets lost in the forest with six men. It is so thick that they cannot see the stars, and it takes them four days to get back. Women held captive on the island come to the ships and ask to be taken along.',
        'Today many historians doubt what is said here about eating people. The bones may have been those of ancestors, kept with honour. For Spain the word “Carib” soon had a use: those who were called that could be enslaved by law.',
      ],
      place:
        'Certain: it has kept the name he gave it, after a monastery in Spain. The waterfall is probably one of the Carbet Falls.',
    },
    'saint-croix': {
      name: 'Saint Croix, US Virgin Islands',
      title: 'Santa Cruz',
      source: '14 November 1493',
      summary:
        'Four men and two women in a canoe defend themselves against twenty-five Spaniards.',
      story: [
        'At noon they reach an island that is farmed from end to end. A boat goes ashore, and takes women and boys from a village.',
        'As it returns, a canoe comes around the point: four men, two women and a boy. They see the fleet, and for an hour they do not move, so astonished are they.',
      ],
      quest:
        '**Find Santa Cruz**, a long island on its own, south of the other Virgin Islands.',
      hint: 'It is about 100 km south-east of Puerto Rico. The bay is in the middle of its north coast.',
      outcome: [
        'The Spaniards cut them off. Then the six take up their bows, women as well as men, “most courageously”, writes Dr Chanca. Even when their canoe is overturned, they go on shooting in the water. Two Spaniards are hit, and one of them dies.',
        'All are captured, one of them mortally wounded. A nobleman on board, Michele da Cuneo, later boasts in a letter that Columbus gave him one of the women, and that he beat and raped her. It is one of the few accounts that say openly what conquest meant.',
      ],
      place:
        'Almost certain: Salt River Bay fits the accounts. It is the only place in today’s United States where men of Columbus are known to have landed.',
    },
    'navidad-burned': {
      name: 'Caracol, Haiti',
      title: 'La Navidad, eleven months later',
      source: '27–28 November 1493',
      summary:
        'He fires two cannons to greet the 39 men he left behind. Nobody answers.',
      story: [
        'He hurries back to the men in the fort. On a river bank along the way his people find four bodies, two of them with ropes. One of the four has a beard. The people of the islands have none.',
        'In the night they lie off the place where the Santa María was lost. Columbus has two cannons fired. No answer comes, and there is no light on the shore.',
      ],
      quest:
        '**Go back to La Navidad**, the fort built from the wood of the Santa María. This time you know the way.',
      hint: 'It is on the north coast of Haiti, east of Cap-Haïtien, where he spent his first Christmas in the islands.',
      outcome: [
        'The fort has been burned to the ground, and all 39 men are dead. They had fought each other over gold and women, and some had taken three or four women each. Then the cacique Caonabo came down from the mountains and killed the rest.',
        'Guacanagarí says that he fought on their side and was wounded. Dr Chanca looks at his leg, and finds nothing. Columbus lets it pass, but the friendship is over.',
      ],
      place:
        'Probable, like the first time: the fort has never been found for certain.',
    },
    isabela: {
      name: 'La Isabela, Dominican Republic',
      title: 'La Isabela',
      source: 'January 1494 – March 1496',
      summary:
        'The first Spanish town in America: hunger, fever, and a tribute of gold that nobody can pay.',
      story: [
        'The wind is so much against them that the way back along the coast costs more effort than the whole ocean. Exhausted, they land at the first good place, and Columbus founds a town there. He names it after the queen.',
        'It has a church, a storehouse and a stone house for him. But within a few days a third of the men are ill, and the food runs out. Many are young gentlemen who never meant to work. Now they have to, and they hate him for it.',
      ],
      quest:
        '**Find La Isabela**, the first town that Spain founded in America, on the north coast of Hispaniola.',
      hint: 'It is in the Dominican Republic, west of Puerto Plata, on a small point beside a river.',
      outcome: [
        'There is gold in the hills of the Cibao, but too little. In 1495 Columbus sends about 500 people to Spain to be sold as slaves, and wages war with horses and dogs on those who resist.',
        'Then he demands tribute. In the gold country, everyone aged 14 and over has to fill a hawk’s bell with gold dust every three months. It is more than the rivers hold. Those who cannot pay are punished. Many flee, many starve. By 1500 the town is deserted.',
      ],
      place:
        'Certain: its foundations have been excavated, and can be visited.',
    },
    juventud: {
      name: 'Isla de la Juventud, Cuba',
      title: 'La Evangelista',
      source: 'June 1494',
      summary: 'Every man on board has to swear that Cuba is not an island.',
      story: [
        'In April he leaves the colony to his brother Diego and goes to look for China. He follows the south coast of Cuba for weeks, through a maze of tiny islands, in water that is sometimes white as milk.',
        'It has to be a mainland. An island cannot be this long. But the ships leak, the food is rotting, and the crews want to go home.',
      ],
      quest:
        '**Find La Evangelista**, the large island where he turns back, south of the west of Cuba.',
      hint: 'It is almost round, some 60 km across, and has had many names since, among them Isle of Pines.',
      outcome: [
        'On 12 June he sends a notary from ship to ship. All must swear that Cuba is the mainland of Asia. Whoever later says otherwise is to pay a fine and have his tongue cut out.',
        'The end of the island is not far away any more, but he does not know it. Instead he fills his water barrels here and turns around. He reaches La Isabela so ill that he can hardly see.',
      ],
      place:
        'Almost certain: the only large island off that coast. The oath was sworn just before, along the coast of Cuba.',
    },
    sanlucar: {
      name: 'Sanlúcar de Barrameda, Spain',
      title: 'Sanlúcar',
      source: '30 May 1498',
      summary:
        'His fame has faded, and it takes two years to find six ships and enough men.',
      story: [
        'He came home in 1496, and the complaints of the settlers came with him. The gold has not paid for the ships. Few people want to go to the Indies any more, so convicts are offered a pardon if they do.',
        'It takes until 1498 to equip six ships. The king of Portugal, it is said, believed that there was a great land in the south. Columbus wants to see whether he was right.',
      ],
      quest:
        '**Find Sanlúcar**, at the mouth of the river that leads to Seville.',
      hint: 'It is where the Guadalquivir meets the Atlantic, about 35 km north of Cádiz, facing the marshes of Doñana.',
      outcome: [
        'He leaves on 30 May “in the name of the Most Holy Trinity”. French warships are waiting for him, so he makes a detour by Madeira.',
        'In the Canaries he sends three ships straight to Hispaniola with supplies. With the other three he heads south, farther than ever before.',
      ],
      place: 'Certain: Las Casas names the port and the day.',
    },
    'boa-vista': {
      name: 'Boa Vista, Cape Verde',
      title: 'Boa Vista',
      source: '27 June 1498',
      summary:
        'An island called “good sight”, where nothing is green and the sick eat turtles.',
      story: [
        'Off Africa lie islands that belong to Portugal. Their name is false, he remarks: they are called after a green cape, but are so dry that he sees nothing green on them.',
        'He anchors at the second one. People with leprosy come here to be cured. They eat turtles, and wash in their blood.',
      ],
      quest:
        '**Find Boa Vista**, a dry island of dunes in the east of Cape Verde.',
      hint: 'It is the island of Cape Verde that lies closest to Africa, south of Sal, and almost round.',
      outcome: [
        'There are only six or seven houses here, and very many goats. He takes on salt and meat. On the next island he waits eight days for cattle for his colony, in vain.',
        'In July the wind dies altogether. For eight days the ships lie in such heat that the men think they will burn. Wine barrels burst, and the meat rots. When the wind returns, he runs straight west before it.',
      ],
      place: 'Certain: Las Casas gives the name that it still has.',
    },
    trinidad: {
      name: 'Trinidad, Trinidad and Tobago',
      title: 'Trinidad',
      source: '31 July 1498',
      summary:
        'When the water is almost gone, a sailor sees three mountains. The welcome dance goes wrong.',
      story: [
        'After weeks at sea they are short of water. Columbus gives up on the west and turns north, to the islands he knows. At noon that day his servant Alonso Pérez climbs to the top of the mast and sees three mountains, joined at the foot.',
        'Before leaving he had promised to name the first land he found after the Trinity, three in one. It seems to him a miracle.',
      ],
      quest:
        '**Find Trinidad**, a large square island just off the coast of South America.',
      hint: 'It is the southernmost island of the Caribbean, at its closest only about 11 km from Venezuela.',
      outcome: [
        'A canoe comes with 25 young men in it. To please them, Columbus has a tambourine played and boys dance on deck. They take it for a war dance, drop their paddles, and shoot a cloud of arrows.',
        'To the south he sees another coast. He takes it for one more island. It is South America.',
      ],
      place:
        'Certain: it has kept its name. The three mountains are probably the Trinity Hills in the south-east.',
    },
    paria: {
      name: 'Gulf of Paria, Venezuela',
      title: 'Paria',
      source: 'August 1498',
      summary:
        'So much fresh water flows here that it can only come from a continent.',
      story: [
        'At night, in the strait, he hears a terrible roar. A wave as high as the ship rolls in, lifts it, and drops it again. He writes that he can still feel the fear in his body. He calls the strait the Mouth of the Serpent.',
        'Behind it lies a calm gulf. The more he sails into it, the less salty the water is. In the end it is sweet enough to drink.',
      ],
      quest:
        '**Find the gulf of Paria**, an almost closed sea between Trinidad and the mainland.',
      hint: 'It is in the far north-east of Venezuela. A long mountainous peninsula closes it to the north, and the delta of the Orinoco lies to the south.',
      outcome: [
        'On about 5 August his men land on the peninsula. As far as we know, no Europeans had stood on South America before. The people are friendly, live in fine houses, and wear gold and pearls. He takes six of them away.',
        'So much water needs a huge land. He writes to the king and queen of “these lands, so very great, which are another world”. Then he has another thought. The Bible says that a great river comes out of the Earthly Paradise, and everyone says that it lies at the end of the east. Perhaps he is near it.',
      ],
      place:
        'Certain that it was this gulf. Where exactly the first men landed on the peninsula is debated.',
    },
    'santo-domingo': {
      name: 'Santo Domingo, Dominican Republic',
      title: 'Santo Domingo',
      source: 'August 1498 – October 1500',
      summary: 'The Viceroy of the Indies is put in chains and shipped home.',
      story: [
        'His brother Bartholomew has moved the colony to the south coast of Hispaniola. When Columbus arrives, half blind with sore eyes, a good part of the settlers are in revolt.',
        'He cannot restore order. He gives the rebels land, and the Taíno who live on it to work for them. Others he has hanged. Complaints reach Spain by every ship, and the court sends a judge, Francisco de Bobadilla.',
      ],
      quest:
        '**Find Santo Domingo**, the new capital of the colony, at the mouth of a river.',
      hint: 'It is on the south coast of Hispaniola, and today the capital of the Dominican Republic.',
      outcome: [
        'When Bobadilla sails in, in August 1500, bodies hang from the gallows. He moves into the admiral’s house, and has all three brothers put in irons. No witness is hard to find.',
        'At sea the captain offers to take the chains off. According to his son, Columbus refuses: only the king and queen may do that. They do, and are ashamed. But he will never govern again.',
      ],
      place:
        'Certain: the city has never moved far. It first stood on the other bank of the river.',
    },
    hurricane: {
      name: 'Santo Domingo, Dominican Republic',
      title: 'The Closed Harbour',
      source: '29 June 1502',
      summary:
        'He warns of a hurricane, and nobody believes him. A fleet of about thirty ships sets sail.',
      story: [
        'He is over 50 and ill. With four old ships he may sail once more, to look for a passage to India. His son Ferdinand, 13, is on board. One order is strict: he must not land in his own colony.',
        'But one ship is hardly seaworthy, and he sees the signs of a great storm. So he anchors before the very port where he was put in chains, asks for shelter, and warns the governor not to let his fleet sail.',
      ],
      quest:
        '**Find the harbour that is closed to him**. You have been here before.',
      hint: 'It is the capital that his brother founded, on the south coast of Hispaniola.',
      outcome: [
        'Governor Ovando refuses, and people laugh at the prophet. The fleet leaves for Spain, laden with gold. Two days later the hurricane strikes. Some twenty ships go down with about 500 people. Among them are Bobadilla and a captive cacique, Guarionex.',
        'Columbus has sheltered close to the coast, and his four ships survive. Of the great fleet only one reaches Spain, it is said: the one that carries his own gold. His enemies say he conjured up the storm.',
      ],
      place:
        'Certain: his letter from Jamaica tells of it. He rode out the storm a little farther west.',
    },
    guanaja: {
      name: 'Guanaja, Honduras',
      title: 'The Island of Pines',
      source: '30 July 1502',
      summary:
        'A canoe as long as a galley comes by, full of things that no one on the islands has.',
      story: [
        'Currents carry him across the sea to a small wooded island, not far from a high coast. He names it after its pine trees.',
        'Then a canoe arrives, made of a single trunk and as long as a galley. Twenty-five men paddle it. In the middle, under a roof of palm leaves, sits a man with his women and children.',
      ],
      quest:
        '**Find the Island of Pines**, one of the Bay Islands off the north coast of Honduras.',
      hint: 'It is the easternmost of the three large ones, beyond Roatán, about 15 km long.',
      outcome: [
        'It is laden with coloured cotton cloth, copper axes and bells, wooden swords edged with stone, maize beer, and brown beans that must be precious, for everyone stoops when one of them falls. They are cacao beans, which serve as money. As far as we know, no European has seen them before.',
        'The merchants were perhaps Maya, and tell of a rich country in the west. If he had followed them, he might have found the cities of Mexico. But he is looking for a strait. He takes what he likes, keeps one old man as a guide, and turns east.',
      ],
      place:
        'Almost certain: his son describes the island, and maps soon show it here.',
    },
    gracias: {
      name: 'Cabo Gracias a Dios, Nicaragua and Honduras',
      title: 'Cape Thanks to God',
      source: '12 September 1502',
      summary:
        'After weeks of rain and thunder the coast turns south at last, and so does the wind.',
      story: [
        'Along the mainland he sails against wind, current and rain. “I saw neither sun nor stars”, he writes. The sails are torn, the men confess their sins to one another, and expect the end of the world.',
        'He is so ill that he commands from a small cabin built on deck. What hurts him most is to see his son in all this. But the boy cheers up the others, “as if he had been eighty years at sea”.',
      ],
      quest:
        '**Find the cape he thanked God for**, where the coast of Central America turns sharply south.',
      hint: 'It is at the mouth of the river Coco, on the border between Honduras and Nicaragua.',
      outcome: [
        'On 12 September they round a low cape, and suddenly the wind is with them. He thanks God, and gives the cape that name.',
        'Now he follows the coast to the south, past today’s Nicaragua and Costa Rica. People wear discs of gold around their necks. They tell him of a rich land by the sea, nine days’ walk away across the mountains. From there, he reckons, it is only ten days to the Ganges. That sea was probably the Pacific.',
      ],
      place: 'Certain: the cape still has the name.',
    },
    portobelo: {
      name: 'Portobelo, Panama',
      title: 'Portobelo',
      source: 'November 1502',
      summary:
        'A beautiful harbour, 70 km from the Pacific. He never finds out.',
      story: [
        'On 2 November he sails into a bay so fine, with fields and houses all around, that he calls it “beautiful harbour”. Rain keeps him there for a week.',
        'He goes a little farther east, and turns around. Then the worst storm of his life begins. “Never was the sea seen so high, so terrific, and so covered with foam.” The sky burns like a furnace day and night.',
      ],
      quest: '**Find Portobelo**, a deep bay on the Caribbean coast of Panama.',
      hint: 'It is about 30 km north-east of Colón, where the Panama Canal begins today.',
      outcome: [
        'For a month the wind throws him back and forth along this coast, until after Christmas.',
        'There is no strait here. But the other ocean is only 70 km away. In 1513 Vasco Núñez de Balboa will cross the mountains and see it. The gold of Peru will later be shipped from this bay.',
      ],
      place: 'Certain: the town has kept the name he gave the bay.',
    },
    belen: {
      name: 'Río Belén, Panama',
      title: 'Belén',
      source: 'January – April 1503',
      summary:
        'He builds a village on a river full of gold, and captures the king whose land it is.',
      story: [
        'On 6 January, the day of the Three Kings, he finds shelter in a river and calls it Belén, Bethlehem. This is Veragua, the land of gold. In two hours his men pick up gold between the roots of the trees.',
        'He decides to leave his brother here with 80 men, and has houses built. The king of the land, whom the Spaniards call the Quibían, watches them. “I plainly saw that harmony would not last long”, writes Columbus. After all, he had taken the king’s land.',
      ],
      quest:
        '**Find Belén**, a small river on the wild Caribbean coast of Panama.',
      hint: 'It flows into the sea west of Colón, about 110 km away, where there are hardly any roads even today.',
      outcome: [
        'His captain Diego Méndez finds out that warriors are gathering. So the Spaniards seize the Quibían in his own house, with his family. That night he leaps out of the boat, tied up as he is, and escapes. Some of the other captives kill themselves in the hold of a ship.',
        'Then he attacks. A dozen men in a boat are killed, and the village cannot be held. Columbus lies outside the bar with a fever, and hears a voice from heaven. At Easter he takes the others on board, and leaves one ship behind, eaten by worms.',
      ],
      place:
        'Almost certain: the river has kept the name. The remains of the village have not been found.',
    },
    jamaica: {
      name: 'Saint Ann’s Bay, Jamaica',
      title: 'Santa Gloria',
      source: 'June 1503 – June 1504',
      summary:
        'Stranded for a year with rotten ships, he uses an eclipse of the moon to get food.',
      story: [
        'Shipworms have bored through the hulls until they are like honeycombs. The men pump day and night, with kettles and pots as well. On 25 June 1503 he runs his last two ships onto the beach in a bay of Jamaica, side by side.',
        'No ship ever passes here. Diego Méndez sets out for Hispaniola in a canoe, across 200 km of open sea. On the beach half the men mutiny. The Taíno have fed them for months, and now they have had enough.',
      ],
      quest:
        '**Find the bay of Santa Gloria**, in the middle of the north coast of Jamaica.',
      hint: 'It is west of Ocho Rios, in the parish named after Saint Ann.',
      outcome: [
        'Columbus has an almanac that foretells an eclipse of the moon for 29 February 1504. He calls the chiefs together: his God is angry, and will take away the moon. When it turns dark and red, they come running with food, and beg him to pray for them.',
        'Méndez has reached Hispaniola, but Governor Ovando keeps him waiting for months. Only after a year are they rescued. Of the 147 men who left Spain, 110 are still alive.',
      ],
      place:
        'Almost certain: Spain founded its first town in Jamaica here in 1509. The two ships have been searched for, and not found.',
    },
    valladolid: {
      name: 'Valladolid, Spain',
      title: 'Valladolid',
      source: '20 May 1506',
      summary: 'He dies in Spain, still asking for all that he was promised.',
      story: [
        'He came back in November 1504. Three weeks later Queen Isabella, who had believed in him, died. Now he follows King Ferdinand from town to town on a mule, sick with pain in his joints, asking for the titles that he was promised.',
        'The king is polite, and gives him nothing. Spain has no need of him any more.',
      ],
      quest:
        '**Find Valladolid**, where the court is staying, in the heart of Old Castile.',
      hint: 'It is on the river Pisuerga, about 160 km north-west of Madrid.',
      outcome: [
        'He dies here on 20 May 1506, aged about 54. As far as we know he still believed that he had been to Asia.',
        'His body went on travelling: to Seville, to Santo Domingo, to Havana, and back to Seville. Tests of DNA support that bones in the cathedral there are his. Santo Domingo says that it has him too.',
      ],
      place:
        'Certain: his last will was signed here the day before. In which house he died is not known.',
    },
  },
}
