import type { ScenarioTexts } from '../scenario.ts'
import type { VinlandStop } from './stops.ts'

export const en: ScenarioTexts<VinlandStop> = {
  title: 'The Road to Vinland',
  dates: 'About 960–1000',
  summary:
    'Sail west with Erik the Red, Bjarni Herjólfsson and Leif Erikson, from Norway to Greenland and to America, 500 years before Columbus.',
  intro: [
    'Around the year 1000, people from Iceland and Greenland reach America, in open ships with one sail and no compass. Three sailors lead the way there: an outlaw, a merchant who loses his way, and the outlaw’s son.',
    'Follow Erik the Red, Bjarni Herjólfsson and Leif Erikson across the North Atlantic. Read each part of the story, find on the map where it takes you, and watch the route grow.',
    'Two Icelandic sagas tell of these voyages, the Saga of the Greenlanders and the Saga of Erik the Red. They were written down in the 13th century, 200 years or more after the events, and contradict each other: in the second, Leif finds America by accident, and Bjarni does not appear. We mostly follow the first. Each stop tells you how sure its place is.',
  ],
  ending: [
    'The memory did not quite die. Around 1340 a friar in Milan, Galvano Fiamma, wrote of a land west of Greenland, with giants, trees and animals. He called it Marckalada: Markland. A century and a half later, Columbus sailed.',
    'For a long time the sagas were all there was, and many took Vinland for a legend. Then, in 1960, a villager, George Decker, showed the grassy mounds near his home to the Norwegian explorer Helge Ingstad. With his wife, the archaeologist Anne Stine Ingstad, he dug up the houses you have found.',
    'They are still the only certain trace of Norse houses in America outside Greenland. Everything else, from the grapes to the graves, is still being looked for.',
  ],
  travellers: [
    'Erik the Red',
    'Bjarni Herjólfsson',
    'Leif Erikson',
    'Those who followed',
  ],
  stops: {
    jaeren: {
      name: 'Jæren, Norway',
      title: 'Jæren',
      source: 'About 960',
      summary:
        'Erik the Red grows up here, until his father is banished for killings and the family leaves for Iceland.',
      story: [
        'Erik Thorvaldsson is a boy, called “the Red” most likely for his hair. His father Thorvald has a farm on the coast of Norway.',
        'Then Thorvald is involved in some killings. The sagas do not say who died, or why, but the family has to leave the country.',
      ],
      quest:
        '**Find Jæren**, a flat coast with long beaches in the south-west of mountainous Norway.',
      hint: 'It lies just south of the city of Stavanger, at the south-western corner of Norway.',
      outcome: [
        'They load a ship and sail west, to Iceland. Norwegians have been settling there for about a century, and the good land is taken. The family has to make do with the cold, steep coast of the far north-west.',
        'Thorvald dies there. Erik marries Thjodhild, and moves south with her, to her family’s valley.',
      ],
      place:
        'Certain as a region: both sagas name Jæren. Nobody knows which farm it was.',
    },
    haukadalur: {
      name: 'Eiríksstaðir, Iceland',
      title: 'Haukadalur',
      source: 'About 970–982',
      summary:
        'Erik builds a farm and Leif is probably born, but two feuds end in deaths, and Erik is outlawed for three years.',
      story: [
        'In Haukadalur, the “valley of hawks”, Erik clears land and builds a house of turf. Leif is probably born in it.',
        'One day Erik’s slaves set off a landslide that hits a neighbour’s farm. A relative of the neighbour kills them. Erik kills him in turn, and another man, a famous duellist.',
      ],
      quest:
        '**Find Haukadalur**, a green valley in the west of Iceland, inland from the wide bay of Breiðafjörður.',
      hint: 'It lies about 100 km north of Reykjavík, near the innermost end of the bay, just south of the Westfjords.',
      outcome: [
        'Banished from the valley, Erik moves to the islands in the bay. There he lends carved boards from his house to a man named Thorgest, who will not give them back. Erik takes them, Thorgest gives chase, and two of Thorgest’s sons die.',
        'The assembly outlaws Erik for three years: anybody may kill him. Friends hide him among the islands while his enemies search for him.',
      ],
      place:
        'Almost certain: archaeologists have dug up a turf house of that time, with a long fire in the middle, where the sagas place the farm. A copy stands beside it.',
    },
    snaefellsjokull: {
      name: 'Snæfellsjökull, Iceland',
      title: 'Snæfellsjökull',
      source: '982',
      summary:
        'Erik leaves Iceland from below this glacier, to look for a land that a sailor once saw in the west.',
      story: [
        'Where can an outlaw go? Erik remembers a story. Decades ago a sailor named Gunnbjörn was blown far to the west, and saw rocks there, and land.',
        'Erik tells his friends that he will look for it, and come back if he finds it. They sail with him past the last islands, and part as friends.',
      ],
      quest:
        '**Find Snæfellsjökull**, the glacier on a volcano that is the last sailors see of Iceland as they head west.',
      hint: 'It is at the very tip of the long peninsula in western Iceland, north-west of Reykjavík across the bay.',
      outcome: [
        'With the glacier behind him, Erik steers west. In clear weather it can be seen from very far out at sea, which helps to keep a straight course.',
        'Centuries later Jules Verne will send his heroes down this volcano, on their way to the centre of the Earth.',
      ],
      place:
        'Certain: both sagas say that he set out from this glacier, and it still has its name.',
    },
    gunnbjorn: {
      name: 'Tasiilaq, Greenland',
      title: 'The wall of ice',
      source: '982',
      summary:
        'Erik reaches the east coast of Greenland, all mountains and ice, and turns south to look for better land.',
      story: [
        'After days at sea, mountains rise out of the water, black rock with ice behind it. It is the land Gunnbjörn spoke of.',
        'It is no place to live. Ice drifts along the coast, and glaciers come down to the sea. The sagas call the first mountain Erik sees “Black shirt”.',
      ],
      quest:
        '**Find the coast where Erik first saw Greenland**, across the sea from Iceland, a little north of due west.',
      hint: 'Look on the east coast of Greenland, roughly level with the north of Iceland, just south of the Arctic Circle.',
      outcome: [
        'Erik does not land to stay. He follows the coast south, looking for a place fit for people, and rounds the southern tip of Greenland.',
        'Others had tried before him: a few years earlier, a group led by Snæbjörn galti had spent a terrible winter in this country, and failed.',
      ],
      place:
        'Unknown: nobody can tell which mountain it was. Gunnbjörn’s rocks may have been near today’s Tasiilaq, where this image was taken. They may even have been a mirage. A click within 180 km of there is right.',
    },
    brattahlid: {
      name: 'Qassiarsuk, Greenland',
      title: 'Brattahlíð',
      source: '982–985',
      summary:
        'Erik explores for three years, picks the best land deep in a fjord, and names the country Greenland.',
      story: [
        'West of the tip, everything changes. Long fjords reach far inland, and at their ends, sheltered from the sea, there is grass.',
        'Erik spends three winters exploring, and gives names to the places. He keeps the best one for himself: Brattahlíð, “the steep slope”, on the fjord he calls Eriksfjord.',
      ],
      quest:
        '**Find Brattahlíð**, Erik’s farm, almost 100 km from the open sea at the head of a fjord in the south of Greenland.',
      hint: 'It is in the far south-west of Greenland, about 180 km north-west of its southern tip. Follow the long fjord behind Qaqortoq.',
      outcome: [
        'When his three years are over, Erik goes back to tell the others. He calls the country Greenland because, he says, people will want to go there if it has a good name.',
        'He will rule here to the end of his life. When his wife becomes a Christian, she has a church built, but not too near the house: Erik keeps to the old gods. She refuses to live with him any more, and that, says the saga, annoys him very much.',
      ],
      place:
        'Almost certain: ruins of a large Norse farm lie here, and in 1961 a tiny turf church was found, much like the one in the saga.',
    },
    eyrarbakki: {
      name: 'Eyrarbakki, Iceland',
      title: 'Eyrar',
      source: '985 or 986',
      summary:
        'Bjarni comes home from Norway to spend the winter with his father, and finds that he has left for Greenland.',
      story: [
        'Erik’s good name works. About 25 ships leave Iceland with him, full of families, cattle and tools. Only 14 arrive; the others turn back, or are lost.',
        'That same summer Bjarni Herjólfsson, a young merchant, comes from Norway with a full ship. He spends every other winter with his father. This time the house is empty: his father has gone with Erik.',
      ],
      quest:
        '**Find Eyrar**, the harbour where Bjarni lands, on the flat south coast of Iceland.',
      hint: 'It lies about 50 km south-east of Reykjavík, near the mouth of the river Ölfusá.',
      outcome: [
        'Bjarni does not even unload. He means to spend the winter with his father as always, and asks his crew whether they will come along to Greenland.',
        '“People will think us foolish,” he says, “for none of us has ever been in the Greenland Sea.” They all say yes.',
      ],
      place:
        'Almost certain: Eyrar is the old name of this harbour. For centuries it was the main port of the south.',
    },
    newfoundland: {
      name: 'Newfoundland, Canada',
      title: 'The unknown coast',
      source: '985 or 986',
      summary:
        'Lost in fog, Bjarni sees a coast with forests and low hills: perhaps the first European to see America. He does not land.',
      story: [
        'For three days all goes well. Then the wind turns north and fog comes down. For many days they drift, and do not know where.',
        'At last the sun returns, and they sail on for a day. There is land: not mountains and ice, but low hills covered with forest. “This cannot be Greenland,” says Bjarni.',
      ],
      quest:
        '**Find the land that Bjarni probably saw first**, a large island with forests off the east coast of Canada.',
      hint: 'It is the big triangular island at the mouth of the Gulf of Saint Lawrence.',
      outcome: [
        'The crew wants to land for wood and water. “You are short of neither,” says Bjarni, and sails north. He passes a second land, flat and wooded, then a third, with mountains and glaciers. That one has nothing to offer, he finds, and he does not stop there either.',
        'So he may be the first European to have seen America, and he never set foot on it. People will blame him for having been so little curious.',
      ],
      place:
        'Only likely: the saga gives no more than days of sailing and what the coast looked like. Many historians think of Newfoundland, then Labrador and Baffin Island; others place all three lands elsewhere. A click anywhere on the island is right.',
    },
    herjolfsnes: {
      name: 'Ikigaat, Greenland',
      title: 'Herjolfsnes',
      source: '985 or 986',
      summary:
        'After four more days at sea, Bjarni lands right below his father’s new farm.',
      story: [
        'With a strong wind behind them, they leave the third land and head out to sea. Bjarni has the sail made smaller, so that nothing breaks.',
        'Four days later there is a fourth coast. “This is most like what I have been told of Greenland,” says Bjarni. “Here we will land.”',
      ],
      quest:
        '**Find Herjolfsnes**, “Herjólf’s headland”, a Norse farm close to the southern tip of Greenland.',
      hint: 'It is on the south-west coast, only about 50 km north-west of Cape Farewell.',
      outcome: [
        'In the evening they land below a headland where a boat is lying. On it lives Herjólf, Bjarni’s father. Without a map, and after weeks astray, he has found the right house.',
        'Bjarni gives up sailing and stays. Later Herjolfsnes is a well-known harbour, and its graves have kept the clothes of the people buried there: hoods and dresses that museums still show.',
      ],
      place:
        'Almost certain: a church, farms and many graves have been dug up at this spot, though the sea has carried off part of them.',
    },
    nidaros: {
      name: 'Trondheim, Norway',
      title: 'Nidaros',
      source: 'About 1000',
      summary:
        'Leif spends a winter with King Olaf and is baptised. In Norway people talk about the lands Bjarni saw.',
      story: [
        'Years go by. Erik’s son Leif is now a man: large, strong, and wise, says the saga. He sails to Norway, to the court of King Olaf Tryggvason.',
        'On the way storms keep him in the Hebrides for most of a summer, and he falls in love there with a noblewoman, Thorgunna. She will bear him a son.',
      ],
      quest:
        '**Find Nidaros**, the town that King Olaf has just founded, by a fjord in the middle of Norway.',
      hint: 'It is Norway’s third city today, on the south side of a wide fjord, about 390 km north of Oslo.',
      outcome: [
        'The king speaks to Leif of his faith, and Leif and his crew are baptised. According to one saga, Olaf then sends him home to make Greenland Christian. Some historians doubt that.',
        'Bjarni has been in Norway too, and told of the lands he saw. People find that he lacked curiosity.',
      ],
      place:
        'Certain: Nidaros is the old name of Trondheim. Its great cathedral was built later, over the grave of another King Olaf.',
    },
    homecoming: {
      name: 'Qassiarsuk, Greenland',
      title: 'Back to his father',
      source: 'About 1000',
      summary:
        'Leif comes home, buys Bjarni’s ship and asks his father to lead the voyage. A fall from his horse keeps Erik at home.',
      story: [
        'Leif sails home to his father, and brings the new faith with him. According to one saga many people take it up, his mother Thjodhild among the first. Erik is in no hurry to give up his old gods.',
        'In Greenland everybody now talks of exploring. Leif goes to Bjarni, buys his ship, and gathers a crew of 35.',
      ],
      quest:
        '**Find his father’s farm in Greenland again**: you have been there before, with Erik.',
      hint: 'It is stop 5, at the head of a long fjord in the south-west of Greenland.',
      outcome: [
        'Leif asks his father to lead the voyage. Erik feels too old, but gives in. Close to the ship his horse stumbles, and he falls and hurts his foot. “I am not meant to find more lands than this one,” he says, and goes home.',
        'The other saga puts the fall before a later voyage. Erik has just hidden a chest of gold and silver when he falls from his horse and breaks his ribs. He blames the hidden treasure, and sends his wife word to fetch it.',
      ],
      place:
        'Almost certain, as before: it is the same farm, seen from higher up. The fjord leads from here to the open sea, and to the lands in the west.',
    },
    helluland: {
      name: 'Baffin Island, Canada',
      title: 'Helluland',
      source: 'About 1000',
      summary:
        'Leif follows Bjarni’s route backwards. His first land is all rock and glaciers: he names it “land of flat stones”.',
      story: [
        'Leif leaves his father’s farm with 35 men, on the very ship that carried Bjarni past the unknown coasts.',
        'He takes Bjarni’s route the other way round, and comes first to the land that Bjarni saw last.',
      ],
      quest:
        '**Find Helluland**, a huge island of rock and ice, across the sea to the west of Greenland.',
      hint: 'It is the largest island of Canada, between Greenland and Hudson Bay.',
      outcome: [
        'They row ashore. There is no grass: glaciers inland, and from there to the sea nothing but flat rock. “At least we have done better than Bjarni, and gone ashore,” says Leif.',
        'He names it Helluland, “land of flat stones”, and leaves. The other saga adds that it was full of Arctic foxes.',
      ],
      place:
        'Likely: most scholars think of Baffin Island, some of the north of Labrador. Whether the Norse ever stayed here is disputed. The place on the image is only an example, and a click anywhere on the island is right.',
    },
    markland: {
      name: 'Cape Porcupine, Canada',
      title: 'Markland',
      source: 'About 1000',
      summary:
        'Forests and long white beaches: Leif names it “forest land”. Greenlanders will come here for wood for centuries.',
      story: [
        'Leif sails south, and finds a second land. This one is flat, and covered with forest, with wide beaches of white sand that slope gently into the sea.',
        'For people from Greenland, where hardly a tree grows, that is a treasure. Ships, roofs and coffins all need wood.',
      ],
      quest:
        '**Find Markland**, “forest land”, on the coast of Labrador, where a beach of white sand goes on for tens of kilometres.',
      hint: 'Look on the coast of eastern Canada, about 280 km north of the tip of Newfoundland, near a large bay.',
      outcome: [
        '“This land shall be named for what it has,” says Leif. They do not stay long: the wind is from the north-east, and they sail on.',
        'The other saga speaks of beaches so long that they were called Furðustrandir, “wonder beaches”. And as late as 1347 a ship on its way back from Markland drifted to Iceland.',
      ],
      place:
        'Likely as a region: Markland was almost certainly part of Labrador. Cape Porcupine, with the longest beaches of that coast, is a popular guess, but nothing Norse has been found there.',
    },
    'leifs-houses': {
      name: 'L’Anse aux Meadows, Canada',
      title: 'Leif’s houses',
      source: 'About 1000',
      summary:
        'Leif spends the winter in Vinland. Eight Norse buildings have been found here, and wood cut in the year 1021.',
      story: [
        'After two days at sea they reach an island, and taste the dew on its grass: nothing was ever so sweet. Behind it a cape points north. Their ship runs aground at low tide, but they cannot wait, and run ashore.',
        'There is a river, a lake, and larger salmon than they have ever seen. They decide to stay for the winter, and build big houses.',
      ],
      quest:
        '**Find the only Norse houses ever discovered in America** outside Greenland, on a grassy bay in Newfoundland.',
      hint: 'They are at the northernmost tip of the island of Newfoundland, by the strait that separates it from Labrador.',
      outcome: [
        'Eight buildings of turf stood here, with room for dozens of people. The Norse worked iron, repaired their ships, and left a bronze pin and a spindle, a sign that women were here too.',
        'Wood found here had been cut with metal blades. A solar storm in 993 had left its mark in the tree rings, and by counting the rings from there, researchers found the year when the trees were felled: 1021, exactly.',
      ],
      place:
        'Certain that the Norse lived here. Whether these are the very houses of Leif, nobody can prove: the wood is some twenty years younger than his voyage, and no grapes grow this far north.',
    },
    grapes: {
      name: 'Miramichi Bay, Canada',
      title: 'The land of grapes',
      source: 'About 1000',
      summary:
        'Tyrkir finds grapes, and Leif names the country Vinland. Nuts found at the houses came from around here.',
      story: [
        'Leif sends out half of his men each day to explore. One evening one is missing: old Tyrkir, a German, who helped to bring Leif up. Leif goes looking for him with twelve men.',
        'Tyrkir comes to meet them in high spirits, rolling his eyes and talking German. At last he says it in Norse: “I have found vines and grapes!” Is he sure? “I was born where there is no lack of either.”',
      ],
      quest:
        '**Find the region where they may have picked grapes**, on the Canadian coast in the south-west of the Gulf of Saint Lawrence.',
      hint: 'It is a bay on the east coast of New Brunswick, north-west of Prince Edward Island.',
      outcome: [
        'All winter they gather grapes and fell trees. In spring they sail home with a full ship, and Leif names the country for what it gives: Vinland, “wine land”.',
        'Near Greenland he sees people on a rock in the sea, and saves all fifteen of them from their wreck. From then on he is called Leif the Lucky.',
      ],
      place:
        'Only a guess, but one with a clue: butternuts were found at the Norse houses in Newfoundland. They grow no further north than here, and so do wild grapes. Both also grow further south, so Vinland may have reached beyond. A click within 170 km is right.',
    },
    hvalsey: {
      name: 'Hvalsey, Greenland',
      title: 'Hvalsey',
      source: 'About 1000–1408',
      summary:
        'The others who go to Vinland do not stay. In Greenland the Norse live on for four centuries, until a last wedding.',
      story: [
        'Erik dies the winter after Leif’s return, and Leif never goes back. His brother Thorvald does. He meets nine people asleep under skin boats, and has eight killed. Many more come, and an arrow kills Thorvald.',
        'Then Gudrid and Thorfinn Karlsefni try to settle there with some sixty people. Their son Snorri is born in Vinland. They trade furs with the people of the country, then fight, and see that they will never live in peace on land that is already inhabited. They go home.',
      ],
      quest:
        '**Find Hvalsey**, “whale island”, the best-preserved Norse church of Greenland, by a fjord near Erik’s farm.',
      hint: 'It is in the south of Greenland, about 18 km north-east of the town of Qaqortoq, and 40 km south of Brattahlíð.',
      outcome: [
        'Greenland’s Norse farms last for more than 400 years. On a day in September 1408, Thorstein Olafsson and Sigrid Björnsdóttir marry in this church. They move to Iceland, and letters about their wedding are the last written news of Norse Greenland.',
        'Nobody knows for sure what happened then. A colder climate, less trade, and young people leaving probably all played a part. When a missionary came looking for them in 1721, there were only ruins. The Inuit were still there.',
      ],
      place:
        'Certain: the walls of the church still stand almost as high as they were, and the wedding is known from several letters.',
    },
  },
}
