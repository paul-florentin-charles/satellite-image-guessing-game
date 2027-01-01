import type { ScenarioTexts } from '../scenario.ts'
import type { TeachStop } from './stops.ts'

export const en: ScenarioTexts<TeachStop> = {
  title: 'Blackbeard the Pirate',
  dates: '1716–1718',
  summary:
    'For two years Edward Teach robs ships from the Caribbean to Philadelphia, and holds a whole town to ransom for a chest of medicine. Follow the pirate through the documents, and watch the legend being made.',
  intro: [
    'In 1717 a name begins to turn up in letters and newspapers all over the Caribbean and the American coast: Teach, Thatch or Tach, a pirate with a very long black beard. Little more than a year later he is dead.',
    'Most of what people tell about him comes from one book, A General History of the Pyrates, printed in London in 1724. It is a great read, and not always true. But there are also witnesses: captains whom he robbed, sailors who served under him, governors who feared him.',
    'Follow him from one place to the next. Find on the map where each part of the story takes you, and watch the route grow, one colour for each chapter. Each stop tells you who says so, and how sure it is. Dates are those of the English calendar of the time, eleven days behind ours.',
  ],
  ending: [
    'Teach was a pirate for about two years. No document shows that he killed anyone before his last fight. He did rob, burn, threaten and whip, and he took and sold people as part of the loot. His black beard did much of the work for him: crews gave up when they saw it.',
    'Soon after his death Benjamin Franklin, a boy of about thirteen, sold a song about him in the streets of Boston. Then came the book of 1724, with the burning fuses under his hat, the fourteen wives and the treasure that only he and the Devil could find. No witness mentions any of them, and nobody has ever found a buried treasure.',
    'His ship was found, though. In 1996 divers came upon a heap of cannon and anchors off the coast of North Carolina. Hundreds of thousands of objects have been brought up since: cannon still loaded, medical instruments, grains of gold, and scraps of a book of sea voyages that had been stuffed into a gun.',
  ],
  travellers: [
    'With other pirates, 1716–1717',
    'A ship of his own, winter 1717',
    'The fleet, spring 1718',
    'Pardon and death, 1718',
  ],
  stops: {
    'port-royal': {
      name: 'Port Royal, Jamaica',
      title: 'Port Royal',
      source: 'Before 1716',
      summary:
        'Nobody knows where he comes from. The trail begins in a harbour of privateers.',
      story: [
        'Who was he? The book of 1724 says that he was born in Bristol, in England. A newspaper says that he used to sail as a mate out of Philadelphia. In our time a historian found a family called Thache, with a son Edward, among the well-to-do of Jamaica. None of it is proven. Even his name is spelt in a dozen ways.',
        'The book also says that he served on privateers from Jamaica in the War of the Spanish Succession. They robbed Spanish and French ships with the blessing of the Crown. In 1713 came peace, and thousands of sailors who knew how to take a ship were out of work.',
      ],
      quest:
        '**Find Port Royal**, the old harbour of the privateers, at the tip of a long sandspit in the south of Jamaica.',
      hint: 'The sandspit closes off the harbour of Kingston, the capital. The airport lies on it too.',
      outcome: [
        'Port Royal had been the richest and wildest town of the English Caribbean, until an earthquake in 1692 sent most of it to the bottom of the sea in a few minutes.',
        'What the sailors had done in the war under a flag, many now went on doing without one.',
      ],
      place:
        'Uncertain: only the book of 1724 says that he sailed from Jamaica, and it does not name a harbour. Port Royal was the usual one for privateers.',
    },
    nassau: {
      name: 'Nassau, Bahamas',
      title: 'Nassau',
      source: 'Late 1716 – spring 1717',
      summary:
        'A harbour without a governor becomes the capital of the pirates.',
      story: [
        'The Bahamas belong to England, but nobody governs them. The harbour is too shallow for big warships, and the busiest sea route of the Spanish passes nearby. Hundreds of pirates have settled here in tents and huts.',
        'One of their leaders is Benjamin Hornigold. Late in 1716, says the book, he takes Teach under his wing and gives him a captured sloop.',
      ],
      quest:
        '**Find Nassau**, the nest of the pirates, on the north coast of a small island in the Bahamas.',
      hint: 'The island is called New Providence. It lies between long Andros in the west and thin Eleuthera in the east. Today the city is the capital of the country.',
      outcome: [
        'In July 1717 a captain who was shipwrecked in these islands writes to London that five pirates have made this harbour their meeting place. One of them is “Thatch, a sloop 6 guns and about 70 men”. It is the first time that his name appears on paper.',
        'A year later a governor arrives with warships and a pardon from the king. His name is Woodes Rogers. By then Teach is long gone.',
      ],
      place:
        'Certain: the letter of 1717 names him and the harbour. What he did before is known from the book alone.',
    },
    'cape-charles': {
      name: 'Cape Charles, Virginia',
      title: 'Cape Charles',
      source: 'About 29 September 1717',
      summary: 'The pirates are after the wine. The rest goes to the bottom.',
      story: [
        'In summer pirates go north, where the sea is cooler and the merchants are many. Teach sails up the American coast with his quartermaster, William Howard. The quartermaster is the second man on board: he shares out the food and the loot.',
        'Near the mouth of the great bay of Virginia they meet a sloop called Betty.',
      ],
      quest:
        '**Find Cape Charles**, at the mouth of a great bay on the east coast of the United States.',
      hint: 'It is the southern tip of the long peninsula between Chesapeake Bay and the Atlantic. Norfolk lies across the water.',
      outcome: [
        'They take some casks of Madeira and a few other goods. Then they sink the Betty with everything else still in her.',
        'We know this from the charges that were brought against Howard a year later. He had settled in Virginia as if nothing had happened, with two enslaved people taken from other ships.',
      ],
      place:
        'Almost certain: the charges say “near Cape Charles”, on or about 29 September.',
    },
    delaware: {
      name: 'Delaware Bay, United States',
      title: 'Delaware Bay',
      source: 'October 1717',
      summary:
        'A gentleman in a dressing gown strolls on the deck, and Teach commands his ship.',
      story: [
        'In October the ships bound for Philadelphia come in one after the other, and nearly all have the same story to tell. Outside the bay a sloop stopped them, the Revenge, with 12 guns and 150 men. Her captain is called Teach.',
        'Her owner is on board as well. Stede Bonnet, a rich planter from Barbados, bought himself a ship to become a pirate. He knows nothing of the sea. Badly wounded in a fight with a Spanish warship, he now walks about in his morning gown, says the newspaper, “and then to his books, of which he has a good library on board”.',
      ],
      quest:
        '**Find the entrance to Delaware Bay**, the way from the ocean to Philadelphia.',
      hint: 'It is on the east coast of the United States, between Cape May in New Jersey in the north and Cape Henlopen in the south.',
      outcome: [
        'One ship has 150 passengers on board, many of them poor people who have sold years of their work for the crossing. From another Teach takes the mast, the anchors, the cables and the money. On 22 October he robs the Robert and the Good Intent.',
        'The ships of the king are far away. When it gets cold, the pirates sail south.',
      ],
      place:
        'Certain: the newspaper of Boston printed the reports from Philadelphia within weeks, and the charges against Howard name this bay.',
    },
    martinique: {
      name: 'Martinique',
      title: 'Martinique',
      source: '17 November 1717 (28 November in France)',
      summary:
        'A French ship with 455 captives on board is almost there when two sloops come into sight.',
      story: [
        'La Concorde of Nantes is a slave ship. In Ouidah, on the coast of West Africa, her captain Pierre Dosset bought 516 people. In the eight weeks of the crossing 61 of them have died, and 16 of the crew. Another 36 sailors lie sick with scurvy and dysentery.',
        'The ship is less than a hundred miles from the French island where the captives are to be sold. Then two sloops full of armed men come towards her.',
      ],
      quest:
        '**Find Martinique**, the French island that La Concorde was making for.',
      hint: 'It is in the Lesser Antilles, the chain of islands on the eastern edge of the Caribbean, between Dominica in the north and Saint Lucia in the south. It still belongs to France.',
      outcome: [
        'The pirates fire twice, with cannon and muskets. Dosset has hardly anyone left who can fight, and gives up.',
        'The governor’s office writes to Paris that the two sloops were commanded by “Edouard Titche, Englishman”. Hornigold, whom the book of 1724 puts here, is not mentioned. Teach now has a real ship.',
      ],
      place:
        'Almost certain: the French letter gives the latitude and 60 miles from Martinique. So it happened out at sea to the east, and the map shows the nearest land.',
    },
    bequia: {
      name: 'Bequia, Saint Vincent and the Grenadines',
      title: 'Bequia',
      source: 'Late November 1717',
      summary:
        'On a small island the pirates trade ships, and 455 people are only part of the cargo.',
      story: [
        'The pirates take La Concorde to a small island with a sheltered bay. They put the crew ashore, and the captives too.',
        'The cabin boy, Louis Arot, tells them that the officers have hidden gold dust. They search everyone and find it. The boy and three sailors join them of their own will. Ten others have to go along, among them all three surgeons, the carpenters and the cook.',
      ],
      quest:
        '**Find Bequia**, a small island in the south-east of the Caribbean.',
      hint: 'It is the first and largest of the Grenadines, just 15 km south of Saint Vincent.',
      outcome: [
        'Teach keeps the big ship and names her Queen Anne’s Revenge. Why, nobody knows. Queen Anne had been dead for three years, and some who disliked the new king George drank to her family. To the French he leaves his smaller sloop. They call her Mauvaise Rencontre, Bad Encounter.',
        'In two trips Dosset takes the Africans to Martinique after all, where they are sold. Some probably stayed with the pirates. Seven months later a witness counts sixty Black men on Teach’s sloop. Whether they were his sailors or his slaves, he does not say.',
      ],
      place:
        'Certain: Dosset and his lieutenant both named the island when they were back in France.',
    },
    'saint-vincent': {
      name: 'Saint Vincent, Saint Vincent and the Grenadines',
      title: 'Saint Vincent',
      source: 'Late November 1717',
      summary:
        'A captain is whipped to make him say where his money is. Then his ship burns.',
      story: [
        'The first to meet the new flagship is the Great Allen, a large ship on her way from Barbados to Jamaica. Her captain is Christopher Taylor.',
        'The pirates are sure that he is hiding money. They put him in irons for a day and whip him to make him talk.',
      ],
      quest:
        '**Find Saint Vincent**, a mountainous island with a volcano in the south-east of the Caribbean.',
      hint: 'It lies between Saint Lucia in the north and the small Grenadines in the south, west of Barbados.',
      outcome: [
        'They take the silver, and a very fine cup that they later show around. Then they set fire to the ship and put the crew ashore.',
        'The book of 1724 adds that a British warship, the Scarborough, attacked him a few days later and had to give up after hours of fighting. Nothing of the kind has been found in the papers of the navy, and it probably never happened.',
      ],
      place:
        'Probable: the newspaper says “at or near Saint Lucia or Saint Vincent”, and the book says Saint Vincent.',
    },
    'saint-kitts': {
      name: 'Saint Kitts, Saint Kitts and Nevis',
      title: 'Saint Kitts',
      source: 'About 30 November 1717',
      summary:
        'A ship full of sugar goes down in front of an English fortress.',
      story: [
        'The pirates move north from island to island. On the shore of Guadeloupe they seize a ship loaded with white sugar.',
        'At sea a boat rows out to two big ships to ask for letters from home. Just in time the sailors see a skull on the stern.',
      ],
      quest:
        '**Find Saint Kitts**, an island shaped like a tadpole in the north-east of the Caribbean.',
      hint: 'It lies north-west of round Nevis, with which it forms a country today, and west of Antigua.',
      outcome: [
        'Under Brimstone Hill, the fortress of the island, they sink the sugar ship. The governor of the English islands hears of it soon after. “One Captain Teatch” commands, he writes, and “it’s said has a wife and children in London”. They have “committed a great many barbarities”.',
        'It is the only time that someone who was alive then mentions a family. Nobody has ever found a trace of them.',
      ],
      place:
        'Almost certain: the governor wrote that the ship was sunk “just under Brimstone Hill”.',
    },
    vieques: {
      name: 'Vieques, Puerto Rico',
      title: 'Crab Island',
      source: '5 December 1717',
      summary:
        'A captain who loses his cattle gives us the only description by someone who met him.',
      story: [
        'Henry Bostock is carrying cattle and pigs on his sloop Margaret when a large ship and a sloop stop him. He has to come on board.',
        'For some eight hours he sees everything: 36 cannon, some 300 men, a great deal of silver. The pirates take his animals, his weapons, his books and his instruments, but they do not hurt him.',
      ],
      quest:
        '**Find Crab Island**, as the English called a long, narrow island east of Puerto Rico.',
      hint: 'It is about 30 km long and belongs to Puerto Rico. The mainland is some 15 km to the west, and the Virgin Islands begin to the east.',
      outcome: [
        'Two weeks later Bostock tells his story under oath. The captain, he says, is “a tall spare man with a very black beard which he wore very long”. That is all. He saw no burning fuses and no ribbons.',
        'He also told the pirates that the king was expected to offer them a pardon. They “seemed to slight it”. One of his own sailors, Robert Bibby, stayed with them of his own will.',
      ],
      place:
        'Almost certain: Bostock said “off Crab Island”, and that the pirates asked about the traders on the coast of Puerto Rico. That was the English name of Vieques.',
    },
    samana: {
      name: 'Samaná Bay, Dominican Republic',
      title: 'Samaná Bay',
      source: 'Winter 1717–1718',
      summary: 'He talks of a Spanish treasure, and vanishes for three months.',
      story: [
        'The pirates told Bostock what they were planning. First they want to go to the large Spanish island of Hispaniola to careen their ship.',
        'Then they mean to lie in wait for the Spanish ships that come from Havana after Christmas, with the pay for all the soldiers on the islands.',
      ],
      quest:
        '**Find Samaná Bay**, a long, sheltered bay in the east of Hispaniola.',
      hint: 'It is on the north-east coast of the Dominican Republic, south of a narrow, mountainous peninsula. In winter humpback whales come here.',
      outcome: [
        'If he was ever here, he left no trace. British warships looked for him, and heard only that two pirates had “gone down the north side of Hispaniola”. The Spanish money seems to have arrived safely.',
        'No document mentions him again until the end of March. Did he visit Jamaica? Did he spend the winter repairing his ship? Nobody knows.',
      ],
      place:
        'Uncertain: this is only where he was said to be heading. The way from here to his next stop is a guess too.',
    },
    turneffe: {
      name: 'Turneffe Atoll, Belize',
      title: 'Turneffe',
      source: '4 or 5 April 1718',
      summary: 'A sloop mistakes the pirates for friends, and joins the fleet.',
      story: [
        'David Herriot has left Jamaica with his sloop Adventure to fetch wood. Near a ring of low islands he sees a ship at anchor and thinks it is a captain whom he knows. Then he sees two sloops as well, takes them for Spaniards, and turns away.',
        'Too late. A cannon fires, and the Revenge comes after him with the black flag flying.',
      ],
      quest:
        '**Find Turneffe**, a large atoll off the coast of Central America, overgrown with mangroves.',
      hint: 'It is in the Caribbean, about 40 km east of Belize City, in front of the second largest coral reef in the world.',
      outcome: [
        'Teach keeps the Adventure, and Herriot with her. Israel Hands becomes her captain.',
        'On the big ship Herriot meets Stede Bonnet, who no longer commands anything. Six months later he tells all this to a court, in the hope of saving his own life. Much of what we know about this spring comes from him.',
      ],
      place:
        'Certain: Herriot named the islands under oath, “about ten leagues from the Bay of Honduras”.',
    },
    honduras: {
      name: 'Coast of Belize',
      title: 'Bay of Honduras',
      source: '8–12 April 1718',
      summary:
        'One ship dared to shoot back. Teach comes to burn her, and explains why.',
      story: [
        'In March the Revenge had attacked a big ship from Boston, the Protestant Caesar, at night. Captain William Wyer fired back for three hours, and the pirates had to let him go.',
        'Now he lies at anchor on a hot, swampy coast, and his men are loading logwood. On the morning of 8 April five ships come into view. Two fly black flags with skulls, and three fly red ones.',
      ],
      quest:
        '**Find the coast where the English cut logwood**, in the west of the Bay of Honduras.',
      hint: 'It is in Central America, on the Caribbean, where the coast of Mexico ends and turns south. Today the small country there is the only one in the region where English is the official language.',
      outcome: [
        'When Wyer’s men hear who it is, they all row ashore. Three days later Teach sends for the captain and promises not to harm him. He keeps his word. It was wise to run, he says, for his men would have paid dearly.',
        'But he has to burn the ship. In Boston six pirates were hanged, so he burns whatever comes from there. The next day the Protestant Caesar goes up in flames. He burns one of the sloops too, and lets three go.',
      ],
      place:
        'Uncertain within this coast: Herriot and Wyer name the bay, but not the anchorage. The logwood cutters worked along the rivers of today’s Belize.',
    },
    'grand-cayman': {
      name: 'Grand Cayman, Cayman Islands',
      title: 'Grand Cayman',
      source: 'April 1718',
      summary: 'Even a boat with turtles is worth stopping.',
      story: [
        'More than three hundred men have to eat. The fleet sails east, and passes a flat island where hardly anyone lives.',
        'But the beaches are famous. Thousands of turtles come here to lay their eggs. Ships take them on board alive, turned on their backs, as meat that keeps for weeks.',
      ],
      quest:
        '**Find Grand Cayman**, a flat island in the middle of the western Caribbean.',
      hint: 'It lies south of Cuba and about 300 km north-west of Jamaica. A wide, shallow lagoon takes up its north side.',
      outcome: [
        'Here they rob “a small turtler”, says Herriot. He does not waste another word on it.',
        'Most of a pirate’s life was like that. Few ships carried gold. What the crews wanted was food, rope, sails, rum, tools and a doctor.',
      ],
      place:
        'Certain: both Herriot and the book of 1724 name the island. What became of the turtle boat is not known.',
    },
    havana: {
      name: 'Havana, Cuba',
      title: 'Havana',
      source: 'Late April 1718',
      summary:
        'Near the strongest port of the Spanish he picks up a small sloop, his last ship.',
      story: [
        'All the silver of Mexico and Peru passes through this harbour before it crosses the ocean. Three castles guard it, and even a fleet of pirates keeps its distance.',
        'Teach sails past. But he does not leave with empty hands.',
      ],
      quest:
        '**Find Havana**, the port where the Spanish treasure ships gathered.',
      hint: 'It is the capital of Cuba, on the north-west coast of the island. The entrance to its round harbour is long and narrow.',
      outcome: [
        'Near the city the fleet gains a small Spanish sloop. “They found her empty”, says Herriot. They took her by force, say the charges against Howard. She is not much to look at, and carries about eight guns.',
        'Now Teach commands four ships. In eight weeks he will lose the two largest. The little Spanish sloop is the one he dies on.',
      ],
      place:
        'Almost certain: Herriot says “near the Havana”, and the charges “near the island of Cuba”.',
    },
    wrecks: {
      name: 'Vero Beach, Florida',
      title: 'The Spanish wrecks',
      source: 'May 1718',
      summary:
        'Silver lies in shallow water here. It is what drew the pirates to these seas.',
      story: [
        'On a July night in 1715 a hurricane threw a whole Spanish treasure fleet onto the coast. Eleven ships were lost, and some thousand people drowned. Chests full of silver coins lay scattered in the surf.',
        'The Spanish sent divers. Then adventurers came from everywhere, robbed the divers and dived themselves. Many of the pirates of Nassau began like that.',
      ],
      quest:
        '**Find the Spanish wrecks**, on the long, straight east coast of Florida.',
      hint: 'They lie about 200 km north of Miami and south of Cape Canaveral. To this day this stretch is called the Treasure Coast.',
      outcome: [
        'The pirates stop here on their way north. Whether they still found anything after three years, nobody says.',
        'Coins still wash up on the beach after storms. And on the way to Carolina the fleet takes three more ships.',
      ],
      place:
        'Probable: Herriot speaks of “the Bahama Wrecks”. Most historians take them for the ships of 1715. They lie scattered along some 50 km of coast.',
    },
    charleston: {
      name: 'Charleston, South Carolina',
      title: 'Charles Town',
      source: 'Late May 1718',
      summary:
        'With four ships he shuts the harbour of a whole town. His price: a chest of medicine.',
      story: [
        'The largest town south of Philadelphia has just been through a terrible war with the Yamasee. It has no warship. Late in May four pirate ships drop anchor outside the harbour. First they take the pilot boat, then every ship that goes in or comes out, eight or nine in a week.',
        'One of them is the Crowley, bound for London with some of the best-known people of the town. Teach sends a passenger ashore with a message. If a chest of medicine does not arrive, he will send the governor the heads of his prisoners.',
      ],
      quest:
        '**Find Charles Town**, as it was called then, a port on the coast of South Carolina.',
      hint: 'It lies on a point of land where two rivers meet, about halfway between Savannah and Cape Fear. Later the first shots of the American Civil War were fired in its harbour.',
      outcome: [
        'While the council debates, the pirates who came with the message stroll through the streets, and nobody dares to touch them. The chest is sent. Teach lets everyone go, robbed of their money and “almost naked”, as the governor complains.',
        'Not everyone. From a ship from Angola he takes fourteen of the enslaved people on board. And why medicine? Perhaps for syphilis. In the wreck of his ship a syringe with traces of mercury was found, the cure of the time.',
      ],
      place:
        'Certain: the governor wrote to London about it within weeks, and so did others.',
    },
    beaufort: {
      name: 'Beaufort Inlet, North Carolina',
      title: 'Topsail Inlet',
      source: 'About 10 June 1718',
      summary:
        'The great ship runs aground. An accident, or the best trick of his life?',
      story: [
        'A week later the fleet reaches a gap between the sandy islands of North Carolina. The three sloops slip through. The Queen Anne’s Revenge, a good deal deeper, runs onto a sandbank. Hands comes to pull her off with the Adventure, and gets stuck as well. Both ships are lost.',
        'Teach tells Bonnet to go to the governor and fetch his pardon. When Bonnet comes back, Teach is gone, with the small Spanish sloop, the loot and the men whom he likes best.',
      ],
      quest:
        '**Find Topsail Inlet**, as this gap in the islands was called in 1718.',
      hint: 'It is on the coast of North Carolina, just west of Cape Lookout, beside the towns of Beaufort and Morehead City.',
      outcome: [
        'Herriot had asked for his sloop back. Instead he was put ashore on a bare sandbank with about sixteen others, without food, water or a boat. They waited for death for two nights and a day, until Bonnet rescued them.',
        'Everyone believed that he had wrecked the ship on purpose, says Herriot, so that he would not have to share. The boatswain swore to it as well. But both were speaking to save their necks. Bonnet went back to piracy, was caught, and was hanged in Charles Town in December.',
      ],
      place:
        'Certain: a captain of the navy reported it within a month. The wreck that was found here in 1996 is almost certainly the ship.',
    },
    bath: {
      name: 'Bath, North Carolina',
      title: 'Bath',
      source: 'June 1718',
      summary:
        'The most wanted man of the coast becomes an honest citizen, for a few weeks.',
      story: [
        'King George has promised to pardon every pirate who gives himself up. Strictly speaking it holds only for crimes before 5 January. Charles Town was in May.',
        'But Charles Eden, the governor of poor North Carolina, does not look too closely. Teach arrives in the oldest town of the colony with some twenty men, and gets his paper.',
      ],
      quest:
        '**Find the little town of Bath**, on a creek behind the coast of North Carolina.',
      hint: 'It lies on the north bank of the wide Pamlico River, about 80 km inland from the long chain of sandy islands.',
      outcome: [
        'A court even declares that the stolen Spanish sloop is his. He names her Adventure, after the lost one, and sells his sugar and cloth cheaper than the merchants do.',
        'The book of 1724 marries him here to a girl of sixteen, his fourteenth wife, with the governor presiding. There is no record of it. There is none of a house either, though people show you where it stood.',
      ],
      place:
        'Almost certain: many letters say that he gave himself up to the governor of North Carolina, who lived near here. The day is not known.',
    },
    bermuda: {
      name: 'Bermuda',
      title: 'Bermuda',
      source: '22 August 1718',
      summary: 'The honest life ends when two French ships come along.',
      story: [
        'Teach gets permission to sail to the Danish island of Saint Thomas, to ask for a licence to rob Spanish ships. It would make him a lawful privateer again.',
        'He never gets there. Out on the ocean he meets two French ships on their way home from Martinique. One is full of sugar and cocoa, and the other is almost empty.',
      ],
      quest:
        '**Find Bermuda**, a tiny group of islands alone in the Atlantic. The French ships were to the east of it.',
      hint: 'It lies about 1,000 km east of the coast of North Carolina, its nearest land, and has the shape of a fish hook.',
      outcome: [
        'He puts both crews on the empty ship and sends them off. The full one he takes home. There he swears that he found her drifting, without a living soul on board and without papers.',
        'The court believes him. The book of 1724 tells how well it was paid: sixty hogsheads of sugar for the governor, and twenty for his secretary, Tobias Knight.',
      ],
      place:
        'Certain that it was east of Bermuda on 22 August: that came out at the trial of his crew. How far east, it does not say.',
    },
    ocracoke: {
      name: 'Ocracoke, North Carolina',
      title: 'Ocracoke',
      source: 'September – November 1718',
      summary:
        'Sugar in a tent, a burning ship, and a robbery by night. “I come from Hell.”',
      story: [
        'Behind a long sandy island of the Outer Banks he makes his camp. Warships cannot follow him into the shallow water. A tent holds sugar and cocoa. The French ship is burned to the waterline, so that nobody can recognise her.',
        'On the night of 14 September he rows up the river to visit Tobias Knight, with four of his men and presents of chocolate, sugar and sweets. On the way back he sees a boat by the shore.',
      ],
      quest:
        '**Find Ocracoke**, a long, thin island off the coast of North Carolina.',
      hint: 'It is part of the chain of sandy islands in front of Pamlico Sound, south-west of Cape Hatteras. The village lies around a small round harbour at its southern end.',
      outcome: [
        'In the boat are a merchant, William Bell, his son and a Native American. Teach asks for a drink, then calls for his sword and demands the money. Who are you, asks Bell. He came from Hell, says Teach, and would take him there. He beats him so hard that the sword breaks. Then he leaves with the money and a silver cup.',
        'In the autumn another pirate, Charles Vane, comes to visit, and they drink for days. In Virginia Governor Alexander Spotswood hears that pirates want to build a fort here. He decides to put an end to it, though this is not his colony.',
      ],
      place:
        'Certain: his own men told the court about the camp. They and Bell told of the robbery, which happened up the river near Bath.',
    },
    'last-fight': {
      name: 'Teach’s Hole, Ocracoke Island',
      title: 'The last fight',
      source: '22 November 1718',
      summary:
        'Two sloops without cannon come at daybreak. Most of their men are hidden below deck.',
      story: [
        'Spotswood pays for two small sloops, and the navy provides some sixty men. Lieutenant Robert Maynard leads them. In the evening he finds the Adventure at anchor behind the island. There are about twenty men on board, and they have guests and drink through the night.',
        'In the morning the sloops come closer, rowing, for there is no wind. Teach lifts a glass. “Damnation to anyone who gives or asks for mercy.” Then he fires all his guns at once, loaded with small shot and old iron. Some twenty sailors fall.',
      ],
      quest:
        '**Find the place of the last fight.** You already know the island. It was in the narrow channel on its inner side, near the inlet at the southern end.',
      hint: 'The island is Ocracoke, in the Outer Banks of North Carolina. Look just south-west of the village.',
      outcome: [
        'Maynard sends his men below. Teach sees an almost empty deck and jumps across with his men. Then the hatches open. They fight hand to hand for about six minutes, until Teach falls, with five bullet wounds and some twenty cuts in his body.',
        'On the Adventure a Black pirate called Caesar stands in the powder room with a burning match, under orders to blow up everyone. Two prisoners hold him back. Ten pirates are dead, and about as many of the king’s men. Maynard has Teach’s head cut off.',
      ],
      place:
        'Certain: letters and the papers of the navy name this inlet. The channel is still called Teach’s Hole.',
    },
    hampton: {
      name: 'Hampton, Virginia',
      title: 'Hampton',
      source: 'January – March 1719',
      summary:
        'A head on a pole, and a trial in which the word of four witnesses does not count.',
      story: [
        'Maynard sails home with the head hanging from the bowsprit. There is a reward of a hundred pounds on it. They set it up on a pole at the mouth of a river, as a warning to every ship that passes.',
        'In March his men are put on trial in the capital, Williamsburg. Four of them, James Blake, Richard Stiles, James White and Thomas Gates, are Black. They tell the court about the sugar, the chocolate and the night visit to Tobias Knight.',
      ],
      quest:
        '**Find Hampton**, the port in Virginia to which Maynard returned.',
      hint: 'It lies where the James River flows into Chesapeake Bay, across the water from Norfolk. One of the oldest English towns in America, it was called Kecoughtan at first.',
      outcome: [
        'Knight defends himself in North Carolina. These four are “no other than Negro slaves”, he says, and by the laws and customs of America their word is worth nothing against a white man. The council finds him innocent. The four have been hanged by then.',
        'How many died with them is disputed: thirteen in the book of 1724, six according to a historian who read the papers of the navy. Israel Hands was pardoned. Spotswood got no thanks either. North Carolina accused him of breaking into its territory.',
      ],
      place:
        'Almost certain for the return. That the head stood at the place now called Blackbeard’s Point is a tradition.',
    },
  },
}
