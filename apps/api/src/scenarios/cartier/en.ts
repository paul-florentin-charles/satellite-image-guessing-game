import type { ScenarioTexts } from '../scenario.ts'
import type { CartierStop } from './stops.ts'

export const en: ScenarioTexts<CartierStop> = {
  title: 'The Voyages of Jacques Cartier',
  dates: '1534–1542',
  summary:
    'Cross the Atlantic three times with the captain from Saint-Malo, from 1534 to 1542, and follow a great river into the country he calls Canada.',
  intro: [
    'In 1534 King Francis I of France sends a sailor from Brittany, Jacques Cartier, to the far side of the Atlantic. European fishermen know the outer coast of Newfoundland already. What lies behind it no map shows. The king hopes for gold, and for a passage to Asia.',
    'Follow Cartier on his three voyages. Read each part of the story, find on the map where it takes you, and watch the routes grow, one colour for each voyage.',
    'We know them from accounts written by Cartier himself or by somebody on board. The first two survive in French. The third survives only in the English of Richard Hakluyt, and breaks off in the middle. All of them tell the French side: what the people who lived there thought, we can only guess. Each stop tells you how sure its place is.',
  ],
  ending: [
    'The treasure was worthless. The gold was most likely pyrite and the diamonds were quartz, and France had a new saying: “false as a diamond of Canada”. Roberval’s settlers spent one winter in Cartier’s abandoned fort. About fifty died of scurvy, and in 1543 the others went home.',
    'Cartier never crossed the ocean again, as far as we know. He lived in Saint-Malo and on his farm nearby, and died on 1 September 1557. No portrait made in his lifetime is known.',
    'When the French came back to stay, in 1608, Stadacona and Hochelaga were gone, and so were their people. War, perhaps also disease from Europe: nobody knows for certain why. Their word “kanata”, a village, is now the name of the second largest country in the world.',
  ],
  travellers: [
    'First voyage, 1534',
    'Second voyage, 1535–1536',
    'Third voyage, 1541–1542',
  ],
  stops: {
    'saint-malo': {
      name: 'Saint-Malo, France',
      title: 'Saint-Malo',
      source: '20 April 1534',
      summary:
        'Cartier sails from his home town with two ships and 61 men, to look for new lands and a way to Asia.',
      story: [
        'Jacques Cartier is a sailor and the son of this port, about 42 years old. He seems to know the way to Newfoundland already, and perhaps Brazil.',
        'The bishop of the town has recommended him to the king. His orders are to find islands and lands where there is said to be much gold.',
      ],
      quest:
        '**Find Saint-Malo**, a walled port on the north coast of Brittany.',
      hint: 'It lies at the mouth of the river Rance, facing the English Channel, about 40 km west of Mont-Saint-Michel.',
      outcome: [
        'On 20 April two ships of about 60 tons each leave, with 61 men. All swear to serve the king well.',
        'The wind is kind. They cross the ocean in twenty days.',
      ],
      place:
        'Certain: the account names the port, and Cartier lived here. All three voyages begin in it.',
    },
    bonavista: {
      name: 'Cape Bonavista, Newfoundland',
      title: 'Bonavista',
      source: '10 May 1534',
      summary:
        'The first land they see is a cape in Newfoundland, with so much ice that they have to wait ten days.',
      story: [
        'On 10 May they see land: a rocky cape that sailors before them have named “good sight”.',
        'But the winter is not over here. Drift ice lies all along the shore, and two wooden ships had better not touch it.',
      ],
      quest:
        '**Find the cape of Bonavista**, at the tip of a long peninsula on the east coast of Newfoundland.',
      hint: 'It is on the side of the island that faces Europe, about 140 km north of St. John’s, between two large bays.',
      outcome: [
        'They shelter in a harbour some 25 km to the south, and get their boats ready while the ice moves off.',
        'It takes ten days. Then a west wind lets them sail north.',
      ],
      place:
        'Almost certain: the account gives the cape this name, and a latitude only 25 km off.',
    },
    'funk-island': {
      name: 'Funk Island, Newfoundland',
      title: 'The Island of Birds',
      source: '21 May 1534',
      summary:
        'On a bare rock in the ocean the crews kill hundreds of great auks, birds that cannot fly.',
      story: [
        'Far from the coast lies a rock with a ring of broken ice around it. The air above it is full of birds, and there are a hundred times more on the ground.',
        'Some are as big as geese, black and white, and so fat that it is a marvel. Their wings are half as long as a hand, and they cannot fly.',
      ],
      quest:
        '**Find the Island of Birds**, a tiny flat rock in the open ocean off the north-east coast of Newfoundland.',
      hint: 'It is less than a kilometre long, and lies about 60 km from the coast, north of the cape where Cartier first saw land.',
      outcome: [
        'In less than half an hour the men fill two boats with great auks. Each ship salts four or five barrels of them. Other birds, white ones, “bite like dogs”.',
        'A polar bear has swum here to eat too, “as big as a cow and as white as a swan”. It leaps into the sea before them. The next day they catch it swimming, and eat it. The birds were killed here for three more centuries, until not one was left.',
      ],
      place:
        'Almost certain: no other island fits the distance, the size and the birds. The bones of great auks still lie in its soil.',
    },
    'blanc-sablon': {
      name: 'Blanc-Sablon, Quebec',
      title: 'Blanc-Sablon',
      source: 'June 1534',
      summary:
        'Beyond a strait full of ice, Cartier finds good harbours and such poor land that he thinks God gave it to Cain.',
      story: [
        'Between Newfoundland and the mainland runs a strait. For two weeks ice and wind hold the ships at its entrance. On 9 June they get in.',
        'Fishermen know these harbours: Cartier even meets a big ship from La Rochelle that has lost its way. He explores the coast to the west in his boats. Nothing but “stones and horrible rough rocks”.',
      ],
      quest:
        '**Find Blanc-Sablon**, “white sand”, a bay on the mainland side of the strait.',
      hint: 'It is where the strait opens into the gulf, exactly on today’s border between Quebec and Labrador.',
      outcome: [
        '“I did not see one cartload of earth” on the whole north coast, says the account, except at Blanc-Sablon. “I rather think that this is the land God gave to Cain.”',
        'He meets people here who have come from warmer lands to hunt seals, in boats of birch bark. Then he turns south, along the unknown west coast of Newfoundland.',
      ],
      place:
        'Certain: the bay still has its name. The hard words are about the coast to its west.',
    },
    brion: {
      name: 'Brion Island, Quebec',
      title: 'Brion Island',
      source: '25–26 June 1534',
      summary:
        'After weeks of rock and fog comes a small green island, better than all of Newfoundland.',
      story: [
        'After storms and fog the ships cross open water, and come to red cliffs and more birds. Beyond them lies a small island.',
        'It has fine trees and meadows, wild wheat, peas in flower “as thick as in Brittany”, strawberries and roses. One acre of it, says the account, is worth more than all the New Land.',
      ],
      quest:
        '**Find Brion Island**, on its own just north of the Magdalen Islands, in the middle of the Gulf of St. Lawrence.',
      hint: 'The Magdalen Islands are a long chain of dunes between Newfoundland and Prince Edward Island. This one is 15 km north of them, about 7 km long.',
      outcome: [
        'Around it swim great beasts “like oxen, with two teeth like an elephant”: walruses. The sailors try to catch one asleep on the beach, but it throws itself into the sea.',
        'Cartier names the island after Philippe Chabot, lord of Brion, the admiral who sent him. He also watches the tides, and suspects a second way to the ocean, south of Newfoundland. He is right, and will use it two years later.',
      ],
      place: 'Almost certain: it has kept the name, and fits the description.',
    },
    'prince-edward': {
      name: 'Prince Edward Island, Canada',
      title: 'The Land Without Harbours',
      source: '29 June – 1 July 1534',
      summary:
        'Cartier finds the fairest land so far, does not see that it is an island, and leaves a gift for a man who runs away.',
      story: [
        'To the south-west the ships reach a low red coast, “the fairest land one could see”, with cedars, pines, elms and meadows. They land at four places. It lacks only one thing: a good harbour.',
        'A man runs along the shore and makes signs to them. When they row up to him, he flees.',
      ],
      quest:
        '**Find the land without harbours**, a long, low island in the south of the Gulf of St. Lawrence.',
      hint: 'It is shaped like a crescent, and lies just off New Brunswick and Nova Scotia. It is the smallest province of Canada.',
      outcome: [
        'They put a knife and a woollen belt on a stick for him, and go back to their ships.',
        'Cartier never learns that he was on an island. He takes the strait behind it for a bay, and sails on to the north.',
      ],
      place:
        'Almost certain as an island. He followed its north-west coast, but which four places he landed at is not known.',
    },
    chaleur: {
      name: 'Chaleur Bay, Canada',
      title: 'Chaleur Bay',
      source: '3–12 July 1534',
      summary:
        'A deep bay looks like the way to Asia. It is not, but on its shore the French trade with 300 people.',
      story: [
        'A wide opening leads west, with no land at its end. Is this the passage? Cartier calls its southern point the Cape of Hope.',
        'As he explores in a single boat, forty or fifty canoes appear, and people hold up furs on sticks. Seven canoes surround him. They are friendly, but he is afraid, and has two small cannons fired over their heads.',
      ],
      quest:
        '**Find Chaleur Bay**, the “bay of heat”, on the west side of the Gulf of St. Lawrence.',
      hint: 'It cuts between New Brunswick and the Gaspé Peninsula, and is about 130 km long.',
      outcome: [
        'The next day they come back, and both sides trade: furs for knives, beads, and a red hat for the chief. They were almost certainly Mi’kmaq. Some 300 gather, women dance and sing standing in the sea, and they sell all they wear.',
        'Then the boats reach the end of the bay. There is no passage, and the men are “grieved and displeased”. The land is warmer than Spain, though, so the bay gets its name.',
      ],
      place: 'Certain: the bay still has the name that Cartier gave it.',
    },
    gaspe: {
      name: 'Gaspé, Quebec',
      title: 'Gaspé',
      source: '24 July 1534',
      summary:
        'Cartier puts up a cross for the king of France. A chief protests, and Cartier takes his two sons away.',
      story: [
        'Bad weather drives the ships into a bay. More than 200 people are there to fish for mackerel. Their home is far away, up a river that Cartier has not heard of.',
        'On 24 July the French raise a wooden cross, nine metres high, with three lilies and the words “Long live the king of France”.',
      ],
      quest:
        '**Find Gaspé**, on a deep bay at the eastern tip of a large peninsula, south of the mouth of the St. Lawrence.',
      hint: 'It lies in Quebec, about 50 km north of the famous pierced rock of Percé, where the land ends.',
      outcome: [
        'Their chief, Donnacona, comes in a canoe, in an old black bearskin. He points to the cross and then all around: this land is his, and nobody asked him. The French lure him closer with an axe, seize the canoe, and make him come aboard.',
        'They feed him and tell him that the cross is only a landmark. That is a lie. Two of his sons, Domagaya and Taignoagny, are dressed in shirts and red caps, and taken to France. Cartier promises to bring them back. They are St. Lawrence Iroquoians, and he needs interpreters.',
      ],
      place:
        'Almost certain as a bay. The exact spot of the cross is not known.',
    },
    anticosti: {
      name: 'Anticosti Island, Quebec',
      title: 'Anticosti',
      source: '27 July – 5 August 1534',
      summary:
        'The current north of a great island is so strong that Cartier turns back, at the gate of the river he is looking for.',
      story: [
        'Fog hides the water to the west, and Cartier believes that he sees land all the way across. So he sails around the east of a great wooded coast, and up its north side.',
        'There the wind and the tide turn against him. Thirteen men row as hard as they can, and do not get a stone’s throw further.',
      ],
      quest:
        '**Find Anticosti**, a huge island in the mouth of the St. Lawrence, and with it the strait where Cartier turned back.',
      hint: 'It lies between the Gaspé Peninsula and the north shore of Quebec. It is over 200 km long, and almost nobody lives there.',
      outcome: [
        'Cartier calls his captains, pilots and sailors together. Summer is ending, the storms are coming, and nobody knows what lies ahead. They vote to go home.',
        'On 5 September they are in Saint-Malo. Cartier brings no gold and no passage, but two young men who know that behind the island there is a river, and where it goes.',
      ],
      place:
        'Certain as an island. The place where they turned back, near its western end, is likely.',
    },
    'saint-laurent': {
      name: 'Sainte-Geneviève Bay, Quebec',
      title: 'The Bay of Saint Lawrence',
      source: '10 August 1535',
      summary:
        'On the second voyage, Cartier names a small bay after the saint of the day. The name will spread to a gulf and a river.',
      story: [
        'The king pays for a second voyage, with food for 15 months. On 19 May 1535 three ships leave: the Grande Hermine, the Petite Hermine and the Émérillon. About 110 men are on board, and with them Domagaya and Taignoagny.',
        'Storms part the ships, and they meet again only at Blanc-Sablon in late July. As they follow the north shore westward, a contrary wind sends them into a bay full of islands. It is 10 August, the feast of Saint Lawrence.',
      ],
      quest:
        '**Find the bay of Saint Lawrence**, on the north shore of the gulf, facing Anticosti.',
      hint: 'Look about 35 km east of the village of Havre-Saint-Pierre, among the low islands of the Mingan Archipelago.',
      outcome: [
        'Later mapmakers will write the name over the whole gulf, and then over the river. The little bay will lose it.',
        'Now the two young men begin to recognise the country. The land to the south is an island, they say. Two days further on begins the kingdom of Saguenay, where red copper comes from. And beyond is the “great river of Hochelaga and the way to Canada”, so long that nobody has seen its end.',
      ],
      place:
        'Likely: historians place it here from the islands and a hill “like a heap of corn”. The name today is that of another saint, Genevieve.',
    },
    saguenay: {
      name: 'Tadoussac, Quebec',
      title: 'The Mouth of the Saguenay',
      source: '1 September 1535',
      summary:
        'A deep dark river comes out between bare cliffs. It is said to lead to a kingdom rich in copper.',
      story: [
        'The great river narrows. From the north another one joins it, deep and fast, between high mountains of bare rock.',
        'Big trees grow straight out of the stone. One would do as the mast of a ship of 30 tons, “as green as could be, without any earth”.',
      ],
      quest:
        '**Find the mouth of the Saguenay**, where this river comes out of its fjord into the St. Lawrence.',
      hint: 'It is on the north side, about 180 km downstream of the city of Quebec.',
      outcome: [
        'Four canoes come near, full of fear, until one of Cartier’s interpreters calls out his name. This, he says, is the road to the kingdom of Saguenay. Cartier does not take it. He wants to see Hochelaga first.',
        'Two days later white animals rise around the ships, big as porpoises, with the head of a greyhound, “white as snow”: belugas. They still live here.',
      ],
      place:
        'Certain: the river has kept its name, and the description fits it exactly.',
    },
    coudres: {
      name: 'L’Isle-aux-Coudres, Quebec',
      title: 'The Island of Hazel Trees',
      source: '6 September 1535',
      summary:
        'A short stop at an island full of nuts, on a river where the tide runs like a torrent.',
      story: [
        'The tides are as fast here as before Bordeaux. The ships look for shelter behind an island in the middle of the river.',
        'It is covered with trees, and among them are many hazels, laden with nuts.',
      ],
      quest:
        '**Find the island of hazel trees**, in the St. Lawrence between the Saguenay and the city of Quebec.',
      hint: 'It is about 11 km long and lies close to the north shore, opposite Baie-Saint-Paul.',
      outcome: [
        'The nuts are bigger and taste better than those at home, only a little harder. The island is named after the trees, and still is.',
        'Around it the people of the river catch belugas. The next day the ships go on, to a group of 14 islands. “There begins the land of Canada.”',
      ],
      place: 'Certain: it has kept the name that Cartier gave it.',
    },
    orleans: {
      name: 'Île d’Orléans, Quebec',
      title: 'The Island of Bacchus',
      source: '7 September 1535',
      summary:
        'Two sons come home, wild vines cover the trees, and Donnacona welcomes the French.',
      story: [
        'At the largest of the 14 islands people are fishing. They flee from the strangers, until two voices call to them: Domagaya and Taignoagny are back.',
        'Then there is dancing. The people bring eels, maize and big melons. Wild vines climb over all the trees, so Cartier names the island after Bacchus.',
      ],
      quest:
        '**Find the Island of Bacchus**, a large island in the river, just before it narrows at Quebec.',
      hint: 'It is about 34 km long and lies directly downstream of the city, where the water turns from salt to fresh.',
      outcome: [
        'The next day Donnacona comes with twelve canoes. He listens to what his sons tell of France, then kisses Cartier’s arms and lays them around his own neck. They share bread and wine.',
        'His village, Stadacona, is close by. The country around it is “Canada”, the word for a village. Cartier soon gives the island another name, after a son of the king, the Duke of Orléans.',
      ],
      place:
        'Certain: the account describes it well, and the second name stayed.',
    },
    lake: {
      name: 'Lake Saint-Pierre, Quebec',
      title: 'The Lake of Angoulême',
      source: '28 September 1535',
      summary:
        'On the way to Hochelaga the river widens into a shallow lake, and the ship can go no further.',
      story: [
        'Donnacona does not want the French to go on to Hochelaga. Three men dressed as devils, with long horns, come down the river: a god has sent word that all will die of the cold. Cartier laughs, and leaves on the smallest ship, without interpreters.',
        'For nine days they sail between fine trees, vines and birds. Then the river opens into a lake, and no way out seems to be deep enough.',
      ],
      quest:
        '**Find the lake**, where the St. Lawrence grows wide between Quebec and Montreal.',
      hint: 'It is about 30 km long and begins just upstream of Trois-Rivières. Many islands lie at its western end.',
      outcome: [
        'On one of the islands five hunters greet them without any fear. One of them lifts Cartier out of the boat and carries him ashore “as easily as a child of five”. Hochelaga? Three more days.',
        'They leave the ship behind, and row on in two boats. Cartier called the lake Angoulême. The name it has now was given by Samuel de Champlain, on Saint Peter’s day in 1603.',
      ],
      place:
        'Almost certain: there is only one such lake on the way, and the islands are where the account has them.',
    },
    hochelaga: {
      name: 'Mount Royal, Montreal',
      title: 'Hochelaga',
      source: '2–3 October 1535',
      summary:
        'A thousand people greet the French at a walled town, and from the hill above it Cartier sees how far the river goes.',
      story: [
        'More than a thousand people wait on the bank. They dance, and throw so much bread into the boats that it seems to rain from the air. All night they keep fires burning on the shore.',
        'In the morning Cartier walks through oak woods and fields of maize to Hochelaga, a round town behind three walls of tree trunks, with a single gate. Inside stand some fifty longhouses, each for several families.',
      ],
      quest:
        '**Find Hochelaga**, at the foot of a hill on a large island in the St. Lawrence.',
      hint: 'The hill gave its name to the city that surrounds it today, the largest in Quebec.',
      outcome: [
        'The chief cannot walk. Men carry him in on a deerskin, and he asks Cartier to touch his arms and legs. Then the sick, the blind and the old are brought. Cartier reads to them from the Gospel, hands out gifts, and has the trumpets sounded.',
        'From the top of the hill, which he calls Mont Royal, they see the river stretch away to the west, and white water that no boat can pass. The people point to a silver chain and a gilded dagger: such metals come from beyond.',
      ],
      place:
        'Almost certain as an island and a hill. Where exactly the town stood is not known.',
    },
    stadacona: {
      name: 'Quebec City, Canada',
      title: 'Stadacona',
      source: 'October 1535 – May 1536',
      summary:
        'A terrible winter: 25 of the French die of scurvy, until Domagaya shows them a tree. Cartier repays his people badly.',
      story: [
        'The ships stay in a small river near Stadacona, beside a fort. From mid-November to mid-April they are frozen in. The snow is higher than their sides, and there is ice inside.',
        'Then comes an illness that nobody knows. Legs swell and turn black, teeth fall out. It is scurvy. By February hardly ten of the 110 are well. Cartier has the men hammer loudly, so that the people outside do not learn how weak the French are.',
      ],
      quest:
        '**Find Stadacona**, below a high cape where the St. Lawrence becomes narrow.',
      hint: 'A French city was founded here in 1608. It is the capital of the province, and still has its walls.',
      outcome: [
        'Domagaya was ill too, and is well again. How? With the leaves and bark of a tree, the annedda. He has women fetch branches, and shows how to boil them. In six days the French use up a whole big tree, and are cured. Twenty-five have died.',
        'On 3 May 1536 they raise another cross. Cartier has heard that Donnacona has a rival, and that he knows of gold. He has him seized, with both sons and two others. All night their people howl “like wolves” on the shore. They bring 24 collars of wampum, their most precious thing. Cartier promises to bring the chief back within a year, and sails with ten of them.',
      ],
      place:
        'Almost certain: the fort was in today’s Quebec, where the river Lairet met the Saint-Charles. The village has never been found.',
    },
    'saint-pierre': {
      name: 'Saint-Pierre, Saint-Pierre and Miquelon',
      title: 'Saint-Pierre',
      source: '11–16 June 1536',
      summary:
        'The way home leads by a new route, past islands where French fishing ships already lie at anchor.',
      story: [
        'One ship is left behind, because there are not enough men to sail three. The other two follow the river down, and this time pass south of Anticosti.',
        'Cartier was right in the first summer: there is an opening between Newfoundland and Cape Breton. At its end lie a few bare islands.',
      ],
      quest:
        '**Find Saint-Pierre**, a small island off the south coast of Newfoundland.',
      hint: 'It is the last piece of France in North America, about 20 km from the Burin Peninsula.',
      outcome: [
        'They are not alone: several ships from France and Brittany are fishing there. In July 1536 they reach Saint-Malo.',
        'Donnacona meets the king, and tells of mines full of gold, of cloves and pepper, and of men who fly like bats. Perhaps he hopes to be taken home. But the promised year goes by, and then four more. He dies in France, probably in 1539. Of the ten, nobody ever comes back.',
      ],
      place:
        'Certain: the account names the islands, and they still have the name.',
    },
    quirpon: {
      name: 'Quirpon, Newfoundland',
      title: 'Quirpon',
      source: 'Summer of 1541',
      summary:
        'On the third voyage Cartier is no longer in command, and waits in vain for the man who is.',
      story: [
        'Now the king wants a colony. But he puts a nobleman above Cartier: Jean-François de La Rocque de Roberval. Roberval’s cannons are not ready, so Cartier leaves without him, on 23 May 1541, with five ships.',
        'The crossing is terrible. For weeks the ships lose sight of each other. There are cows, goats and pigs on board for the new farms, and when the water runs out, they are given cider.',
      ],
      quest:
        '**Find Quirpon**, a harbour at the northern tip of Newfoundland, where the ships meet again.',
      hint: 'It lies at the entrance to the strait, just east of L’Anse aux Meadows, where Vikings lived 500 years earlier.',
      outcome: [
        'Cartier knows this harbour: ice held him here on his first voyage. The ships take in wood and water, and wait. Roberval does not come.',
        'They go on without him. It is late August when they see Stadacona, after three months.',
      ],
      place:
        'Almost certain: the account calls it Carpont, an old form of the name.',
    },
    charlesbourg: {
      name: 'Cap-Rouge, Quebec City',
      title: 'Charlesbourg-Royal',
      source: '23 August – 7 September 1541',
      summary:
        'France’s first colony in America: two forts, sprouting cabbages, and stones that glitter like diamonds.',
      story: [
        'At Stadacona everybody asks for Donnacona. He has died, Cartier says, and the others live in France as great lords, and do not want to return. Half of it is a lie: all are dead but one girl.',
        'The new chief, Agona, puts his own leather crown on Cartier’s head. Cartier still prefers to live further away. He picks a place 15 km upstream, where a small river comes in below a cliff.',
      ],
      quest:
        '**Find Charlesbourg-Royal**, at a red cape on the north bank, just upstream of Stadacona.',
      hint: 'It is in the west of today’s Quebec City, near the great railway viaduct and the two bridges.',
      outcome: [
        'They build one fort by the river and one on the cliff. Cabbages and turnips come up in eight days. Among the rocks they find “diamonds” that glisten like sparks of fire, and leaves of gold as thick as a fingernail.',
        'On 2 September two ships carry the news home, under Cartier’s brother-in-law, Macé Jalobert. The cape is still there. The fort was forgotten for over 450 years, until archaeologists found burnt timbers and pottery in 2005.',
      ],
      place:
        'Certain: the dig found the remains of the fort, and pieces of an Italian plate from that time.',
    },
    lachine: {
      name: 'Lachine Rapids, Montreal',
      title: 'The Great Rapids',
      source: '11 September 1541',
      summary:
        'Cartier tries to pass the white water on the way to the kingdom of Saguenay, and does not get beyond.',
      story: [
        'Before the winter Cartier wants to see the rapids that block the way to Saguenay. On 7 September he leaves with two boats. On the way he leaves two French boys with a friendly chief, to learn the language.',
        'At the first white water they double the rowers of one boat. The rocks are too many and the current too strong, so they go on by foot.',
      ],
      quest:
        '**Find the great rapids**, where the St. Lawrence rushes past the south of Montreal’s island.',
      hint: 'They are just upstream of the city centre, near the borough of LaSalle.',
      outcome: [
        'Young men guide them along a well-worn path. With small sticks they lay out the river on the ground: there is another rapid ahead, and boats cannot reach Saguenay this way.',
        'So Cartier turns back. He never gets further west. In the next century the French were still looking for China beyond these rapids, and people here mocked one of them, La Salle, for it: that, it is said, is why the place is called Lachine.',
      ],
      place:
        'Almost certain as the rapids around Montreal. Some think that he only reached a smaller one, to the north or east.',
    },
    'st-johns': {
      name: 'St. John’s, Newfoundland',
      title: 'St. John’s',
      source: 'June 1542',
      summary:
        'Cartier gives up the colony, meets Roberval on the way home, and slips away from him by night.',
      story: [
        'At the fort, fear has set in. The people of the river no longer come to trade. Here the account breaks off. We know from others that they attacked during the winter, and claimed to have killed more than 35 of the French.',
        'In June 1542 Cartier gives up, and sails for home with the survivors and barrels of his gold and diamonds. In a harbour full of fishing ships he meets, of all people, Roberval, who is only now arriving with 200 settlers.',
      ],
      quest:
        '**Find St. John’s**, a harbour with a narrow entrance on the east coast of Newfoundland.',
      hint: 'It is the capital of the province, close to the easternmost point of North America.',
      outcome: [
        'Cartier shows him the gold, and it passes the test in the furnace. Canada, he says, is a rich country, but with so few men he could not hold it. Roberval has the higher rank, and orders him to turn around.',
        'The next night Cartier’s ships leave without a word, and sail for Brittany. Roberval’s account says that he and his men wanted all the glory for themselves.',
      ],
      place:
        'Certain: the account of Roberval’s voyage names the harbour, and counts 17 fishing ships in it.',
    },
  },
}
