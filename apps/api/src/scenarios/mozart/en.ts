import type { ScenarioTexts } from '../scenario.ts'
import type { MozartStop } from './stops.ts'

export const en: ScenarioTexts<MozartStop> = {
  title: 'The Mozarts on Tour',
  dates: '1763–1766',
  summary:
    'Cross Europe by coach with Wolfgang, aged seven, and his sister Nannerl, aged eleven, from court to court, to Paris, London and The Hague.',
  intro: [
    'In June 1763 a musician from Salzburg packs his family into a coach. Leopold Mozart wants to show Europe his two children: Nannerl, who is eleven and plays the harpsichord like a master, and Wolfgang, who is seven and already composes.',
    'They will be away for almost three and a half years. Travel with them from court to court: read each part of the story, find on the map where it takes you, and watch the route grow.',
    'We know the journey from Leopold’s letters home, from Nannerl’s memories and from the newspapers of the time. The music you hear is Wolfgang’s own: little pieces from Nannerl’s music book, where his first works were written down, and passages from the symphonies he composed on the way.',
  ],
  ending: [
    'The journey made Wolfgang famous, and he learned from the best musicians of Europe. He would travel for much of his life, and leave more than 800 works when he died in Vienna in 1791, only 35 years old.',
    'Nannerl’s travels ended much sooner. When Leopold took Wolfgang to Italy in 1769, she was 18, too old for a child prodigy, and had to stay at home. She taught the piano, and it is thanks to her memories that we know so much of this story.',
    'She composed too. “I am in awe that you can compose so well,” Wolfgang wrote to her about a song, which is lost. For a long time nothing of hers was thought to survive. In 2026 a library in New York showed the last piece of a small work by her, the only one known, which had been taken for her brother’s.',
  ],
  stops: {
    salzburg: {
      name: 'Salzburg, Austria',
      title: 'Salzburg',
      source: '9 June 1763',
      summary:
        'Leopold Mozart sets out with his wife and his two gifted children to show them to the courts of Europe.',
      story: [
        'Nannerl was seven when her father began to teach her. Her little brother, three years old, sat down at the keys after her and looked for notes that sound well together. At five he was making up pieces of his own.',
        'Last autumn the children played for Empress Maria Theresa in Vienna. Wolfgang jumped onto her lap and kissed her. Now Leopold plans something bolder: all the way to Paris, by way of every court that will listen.',
      ],
      quest:
        '**Find Salzburg**, the city of the Mozarts, at the northern edge of the Alps.',
      hint: 'It is in Austria, right on the border with Germany, about 115 km east of Munich.',
      outcome: [
        'The family lives on the third floor of a house in Getreidegasse, a narrow street in the old town. Wolfgang was born there. The landlord, the merchant Lorenz Hagenauer, lends them money for the road, and will get most of Leopold’s letters.',
        'On 9 June 1763 they leave: Leopold, his wife Anna Maria, Nannerl and Wolfgang. Nannerl’s music book comes along. It still has blank pages.',
      ],
      place:
        'Certain: the house where Wolfgang was born still stands at Getreidegasse 9, and has been a museum since 1880.',
    },
    wasserburg: {
      name: 'Wasserburg am Inn, Germany',
      title: 'Wasserburg',
      source: 'June 1763',
      summary:
        'A wheel of the coach breaks. To pass the time, Wolfgang tries the pedals of a church organ for the first time.',
      story: [
        'The great journey begins badly. They have not gone far when a wheel of the coach breaks, and the repair takes a whole day.',
        'What do musicians do when they are bored? They go to see the organ in the church. Leopold explains to Wolfgang what the pedals are for.',
      ],
      quest:
        '**Find Wasserburg**, an old town almost surrounded by a loop of the river Inn, on the road to Munich.',
      hint: 'It is in Bavaria, about 50 km east of Munich, on the way from Salzburg.',
      outcome: [
        'Wolfgang pushes the stool aside, since his legs are too short to sit, and plays standing up, treading the pedals “as if he had practised it for months”. Leopold writes that everybody was amazed.',
        'From now on he plays the organ wherever he can find one. People admire him for it, says his father, even more than at the harpsichord.',
      ],
      place:
        'Certain: Leopold tells of it in a letter. The river still flows around the old town, and you can see it well in the image.',
    },
    nymphenburg: {
      name: 'Nymphenburg Palace, Munich, Germany',
      title: 'Nymphenburg',
      source: '12 June 1763',
      summary:
        'The children play for the Elector of Bavaria in his summer palace, and Wolfgang performs a violin concerto.',
      story: [
        'It is summer, and princes are not in their capitals. They hunt and hold parties at their country palaces, so that is where the Mozarts go.',
        'On 12 June they arrive in Munich, and go straight on to the Elector of Bavaria. The Prince of Zweibrücken puts in a good word for them.',
      ],
      quest:
        '**Find Nymphenburg**, the summer palace of the rulers of Bavaria, with its long canals, at the edge of Munich.',
      hint: 'It is in the west of Munich, the largest city in southern Germany.',
      outcome: [
        'They play for the Elector again and again. Wolfgang performs a concerto on the violin, and makes up the solo passages “out of his own head”. Two evenings bring in half of what Leopold earns in a year.',
        'In Augsburg, Leopold’s home town, there are three concerts. His own mother does not come to any: the two have fallen out.',
      ],
      place:
        'Certain: the palace is still there, with its park and its canals, and Leopold’s letters tell of the visit.',
    },
    schwetzingen: {
      name: 'Schwetzingen, Germany',
      title: 'Schwetzingen',
      source: '18 July 1763',
      summary:
        'Four hours of music in the palace of the Elector Palatine, with what Leopold calls the best orchestra in Germany.',
      story: [
        'The days in the coach are long. Wolfgang invents a country to pass the time: the kingdom of Rücken, where only children live, and he is their king. He makes up laws for it, and has a servant draw a map.',
        'Ahead of them lies the summer court of Karl Theodor, an Elector who loves music more than anything else and keeps a famous orchestra.',
      ],
      quest:
        '**Find Schwetzingen**, a palace with a huge round garden, in the plain of the Rhine.',
      hint: 'It is in the south-west of Germany, between Heidelberg and Mannheim, not far from the Rhine.',
      outcome: [
        'On 18 July the court listens from five to nine in the evening. The children, writes Leopold, have set all Schwetzingen in commotion.',
        'He in turn admires the orchestra: young men of good manners, “neither tipplers, nor gamblers”. He does not need to say whom he compares them with. In nearby Heidelberg, Wolfgang plays the organ so well that his name is written on it.',
      ],
      place:
        'Certain: the palace and its garden are still there. The writing on the organ in Heidelberg is lost.',
    },
    frankfurt: {
      name: 'Frankfurt am Main, Germany',
      title: 'Frankfurt',
      source: 'August 1763',
      summary:
        'One concert becomes four. In the audience sits a boy of fourteen: Goethe.',
      story: [
        'In Mainz the ruler is ill, so there is nothing to earn at court. The family gives three concerts in the town, and takes a boat up the river Main.',
        'Here there is no prince at all, but rich merchants. Leopold rents a hall and advertises. One concert is planned.',
      ],
      quest:
        '**Find Frankfurt**, the free city of merchants and fairs on the river Main.',
      hint: 'It is in the middle of western Germany, about 30 km east of where the Main flows into the Rhine.',
      outcome: [
        'There will be four. The boy, promises the newspaper, will play with a cloth over the keys, as well as if he could see them, and name any note he hears, even from a bell, a glass or a clock.',
        'In the audience sits a boy of fourteen, Johann Wolfgang von Goethe. As an old man he still remembers “the little fellow with his powdered wig and his sword”.',
      ],
      place:
        'Certain: the advertisement of 30 August 1763 is known, and even names the hall.',
    },
    aachen: {
      name: 'Aachen, Germany',
      title: 'Aachen',
      source: 'September 1763',
      summary:
        'A Prussian princess kisses the children, but has no money. Leopold turns down her invitation to Berlin.',
      story: [
        'Down the Rhine they go by boat, past Koblenz and Bonn, to Cologne, where they note only a “dingy cathedral”. It will not be finished for another century.',
        'Then the road turns west, to a town with hot springs, where the great come to bathe. One of the guests is Princess Amalia of Prussia, a sister of Frederick the Great. She loves music, and composes herself.',
      ],
      quest:
        '**Find Aachen**, the old city of Charlemagne, known for its hot springs.',
      hint: 'It is the westernmost city of Germany, where it meets Belgium and the Netherlands, about 60 km west of Cologne.',
      outcome: [
        'The princess is delighted, and wants them to come to Berlin. Leopold says no. “She has no money,” he explains in a letter.',
        'If the kisses she gave the children, Wolfgang above all, had been gold coins, he goes on, they would be well off. But neither the innkeeper nor the postmaster can be paid with kisses.',
      ],
      place:
        'Certain: Leopold’s letter tells of it. People still bathe in the hot springs.',
    },
    brussels: {
      name: 'Brussels, Belgium',
      title: 'Brussels',
      source: 'October and November 1763',
      summary:
        'Weeks of waiting for a prince who would rather hunt. Wolfgang uses the time to compose.',
      story: [
        'On 5 October they reach the capital of the Austrian Netherlands. It is governed by Prince Charles of Lorraine, a brother-in-law of the Empress. Leopold hopes to play before him, and does not dare to leave.',
        'He waits, one week after another. The inn is not cheap. The prince, he complains, does nothing but hunt, eat and drink.',
      ],
      quest:
        '**Find Brussels**, then the seat of the Austrian governor, now the capital of Belgium.',
      hint: 'It is in the middle of Belgium, about 45 km south of Antwerp.',
      outcome: [
        'Wolfgang does not mind. On 14 October he finishes a lively piece for harpsichord, an Allegro in C. It will open the first work he ever has printed.',
        'On 7 November the prince comes at last, and the concert is a grand one. A week later they are on the road to Paris.',
      ],
      place:
        'Certain: Leopold’s letters come from here, and the piece bears its date.',
    },
    versailles: {
      name: 'Versailles, France',
      title: 'Versailles',
      source: 'November 1763 – April 1764',
      summary:
        'Wolfgang stands beside the Queen at dinner on New Year’s Day, and has his first music printed.',
      story: [
        'Paris! They arrive on 18 November with many letters of introduction. Only one is of any use, says Leopold: the one to Melchior Grimm, a German writer who knows everybody. He opens all doors.',
        'On Christmas Eve they go to stay with the court for two weeks. Madame de Pompadour has Wolfgang stand on a table in front of her. He wants to kiss her, and she turns away. “Who is this that will not kiss me?” he asks. “The Empress kissed me!”',
      ],
      quest:
        '**Find Versailles**, the palace of King Louis XV, with its endless gardens, just outside Paris.',
      hint: 'It is about 17 km south-west of the centre of Paris.',
      outcome: [
        'On New Year’s Day the family is led in to the royal dinner. Wolfgang stands beside Queen Marie, who grew up speaking German. She chats with him, feeds him sweets, and translates for the King.',
        'Back in Paris they give two concerts, and four sonatas are printed as the work of a boy of seven. One mistake slips in. Leopold comforts himself: at least it proves that Wolfgang wrote them.',
      ],
      place:
        'Certain: many letters and memories tell of it. We put the stop at Versailles. The family stayed mostly in Paris, so a click there is right as well.',
    },
    calais: {
      name: 'Calais, France',
      title: 'Calais',
      source: 'April 1764',
      summary:
        'The family sees the sea, crosses to England in a small boat, and is very seasick.',
      story: [
        'London had not been part of the plan. But in Paris everybody tells Leopold the same: the English love foreign musicians, and pay them well.',
        'On 10 April they leave. At last they come to the sea. Nannerl writes in her diary “how the sea runs away and comes back again”.',
      ],
      quest:
        '**Find Calais**, the port where the sea between France and England is narrowest.',
      hint: 'It is at the northern tip of France, opposite Dover, about 235 km north of Paris.',
      outcome: [
        'She has seen the tide: Salzburg is far from any sea. The mail boat is overcrowded, so Leopold hires a small one of their own.',
        'It is a poor idea for the stomach. All of them are very seasick. From Dover they go on to London.',
      ],
      place: 'Certain: the diary and Leopold’s letters both tell of it.',
    },
    london: {
      name: 'London, England',
      title: 'London',
      source: 'April 1764 – July 1765',
      summary:
        'Fifteen months with a friendly king, a friend named Bach, a scholar’s test, and Wolfgang’s first symphony.',
      story: [
        'Four days after they arrive, they play for King George III and Queen Charlotte. Some weeks later the royal coach passes them in the park. The King leans out of the window, smiling, and nods to Wolfgang.',
        'The Queen’s music master is Johann Christian Bach, a son of the great Bach. He takes Wolfgang on his knees, and they play a sonata together, a bar each in turn. Anyone not watching, says Nannerl, would have thought that it was one player.',
      ],
      quest:
        '**Find London**, the largest city of Europe at that time, on the river Thames.',
      hint: 'It is in the south-east of England, about 60 km inland from the mouth of the Thames.',
      outcome: [
        'In summer Leopold falls gravely ill. They move to a quiet house in Chelsea, where nobody may touch an instrument. So Wolfgang, aged eight, writes a symphony, with Nannerl beside him. “Remind me to give something really good to the horn,” he says.',
        'A scholar, Daines Barrington, tests whether he is really a child. Wolfgang reads difficult music at sight and invents a song of rage. Then a cat comes in. He leaves the harpsichord at once, and will not return for a long time. Barrington is convinced.',
      ],
      place:
        'Certain: the house where he may have written the symphony still stands at 180 Ebury Street, and a plaque recalls it. The image is taken there. A click anywhere in the inner city is right.',
    },
    hague: {
      name: 'The Hague, Netherlands',
      title: 'The Hague',
      source: 'September 1765 – March 1766',
      summary:
        'Nannerl nearly dies of a fever, then Wolfgang falls ill. He goes on composing in bed.',
      story: [
        'Leopold wants to go home. But an envoy asks him to come to Holland, where a princess, the sister of the young Prince of Orange, longs to hear the children. In Lille, illness holds them up for four weeks.',
        'They arrive on 11 September. Nannerl has a cold, which becomes a dangerous fever. In October she is given the last rites. Her parents sit at her bed and speak to her of death, while Wolfgang plays music in the next room.',
      ],
      quest:
        '**Find The Hague**, where the court of the Princes of Orange is, near the coast of Holland.',
      hint: 'It is in the west of the Netherlands, on the North Sea, about 50 km south-west of Amsterdam.',
      outcome: [
        'A doctor sent by the princess changes the treatment, and Nannerl lives. She is hardly up when Wolfgang falls ill, for weeks. He has a board laid across his bed so that he can write. His fifth symphony dates from these months.',
        'In March 1766 the Prince turns eighteen. For the feast Wolfgang writes a merry jumble of tunes, with horns and bagpipes. It ends with the song that everybody in the country is whistling, the Wilhelmus, today the national anthem.',
      ],
      place:
        'Certain: letters, newspapers and the printed music all name the city.',
    },
    haarlem: {
      name: 'Haarlem, Netherlands',
      title: 'Haarlem',
      source: 'Spring 1766',
      summary:
        'Wolfgang, aged ten, is invited to play one of the greatest organs in the world.',
      story: [
        'It is Lent, and all entertainment is forbidden in Amsterdam. The Mozarts may play even so: the gifts of these children, the authorities decide, serve the glory of God.',
        'Then a printer brings Leopold a present, his own book on playing the violin, in Dutch. The organist who comes with him has an invitation for Wolfgang.',
      ],
      quest:
        '**Find Haarlem**, whose great church has one of the most famous organs in the world, a little west of Amsterdam.',
      hint: 'It is in the west of the Netherlands, about 18 km west of Amsterdam, near the dunes.',
      outcome: [
        'The next day Wolfgang, ten years old since January, plays the organ of Saint Bavo. When it was finished in 1738, it was the largest in the world.',
        'Handel played it before him, and Mendelssohn after him. Melville even has it in “Moby-Dick”: the bones in a whale’s mouth remind him of its thousand pipes. You can still hear it in concerts.',
      ],
      place:
        'Certain: the church stands in the middle of the old town, and the image is centred on it. The tune you hear is the Wilhelmus.',
    },
    dijon: {
      name: 'Dijon, France',
      title: 'Dijon',
      source: 'July 1766',
      summary:
        'On the way home the children play with a local orchestra. Leopold has a word for each of its players.',
      story: [
        'By way of Brussels they return to Paris. Grimm finds that both have made great progress. No one, he writes, plays the harpsichord more brilliantly than Nannerl, save her brother.',
        'But a wonder seen twice is no longer quite a wonder. In July they set out for home, with a detour: the Prince of Condé has invited them to where the nobles of his province are meeting.',
      ],
      quest: '**Find Dijon**, the old capital of the dukes of Burgundy.',
      hint: 'It is in eastern France, about 260 km south-east of Paris and 175 km north of Lyon.',
      outcome: [
        'They give a concert on 19 July with musicians of the town. Leopold notes down what he thinks of them: “very mediocre”, “a miserable Italian, detestable”, “asses all”, “a scratcher”, “rotten”.',
        'In Lyon they stay for a month. A merchant there has a favourite joke: Wolfgang has to sing him an Italian song with spectacles on his nose.',
      ],
      place: 'Certain: Leopold’s notes name the town, the day and the players.',
    },
    geneva: {
      name: 'Geneva, Switzerland',
      title: 'Geneva',
      source: 'August 1766',
      summary:
        'A composer writes a very difficult piece to test Wolfgang, and catches him inventing what he cannot play.',
      story: [
        'Leopold is tempted to go on to Italy, straight away. “Our own interest and our love of travel” say yes. But he has promised to come home, and he keeps his word.',
        'So they take the shorter way through Switzerland, to a city at the end of a large lake. There is unrest in it, and Leopold finds everything in confusion.',
      ],
      quest:
        '**Find Geneva**, where the Rhône flows out of the largest lake of the Alps.',
      hint: 'It is at the south-western tip of Switzerland, almost surrounded by France, about 110 km north-east of Lyon.',
      outcome: [
        'The children give two concerts. A young composer from Liège, André Grétry, writes an Allegro for Wolfgang, as difficult as he can make it. The boy plays it without stopping, and everybody calls it a miracle.',
        'Everybody but Grétry. Many years later he tells why: where it was too hard, Wolfgang had simply played something else that fitted.',
      ],
      place:
        'Certain: Grétry’s memoirs tell of the visit. If you look it up in Jahn’s book, the English translation says “Ghent”. That is a mistake: Geneva is “Genf” in German.',
    },
    zurich: {
      name: 'Zurich, Switzerland',
      title: 'Zurich',
      source: 'September and October 1766',
      summary:
        'Two weeks with the family of a poet, who gives them his books and does not want to let them go.',
      story: [
        'In Lausanne they mean only to pass through. But as they get out of the coach, people of rank ask them to stay, and they stay for five days. In Bern it is a week.',
        'Then they come to a city by another lake, where a painter and poet read all over Europe is waiting for them: Salomon Gessner.',
      ],
      quest: '**Find Zurich**, at the northern end of a long, narrow lake.',
      hint: 'It is in the north of Switzerland, about 95 km north-east of Bern.',
      outcome: [
        'They stay for two weeks, and the farewell is hard for all of them. Gessner gives them his works, and writes in the front: “May they be as happy as their merit is extraordinary!”',
        'He means both children, “an honour to their country and the admiration of the world”.',
      ],
      place:
        'Certain: Gessner’s dedication has come down to us, though the date printed in Jahn’s book, 3 August, cannot be right. They were in Lyon then.',
    },
    donaueschingen: {
      name: 'Donaueschingen, Germany',
      title: 'Donaueschingen',
      source: 'October 1766',
      summary:
        'Twelve days, with music every evening from five to nine, for a prince who weeps when they leave.',
      story: [
        'Autumn has come. By way of Winterthur and Schaffhausen, past the Rhine, they come back to German lands.',
        'Prince Joseph Wenzel of Fürstenberg, who loves music, is expecting them in his small town.',
      ],
      quest:
        '**Find Donaueschingen**, the little town of the Princes of Fürstenberg, where the Danube begins.',
      hint: 'It is in the south-west of Germany, at the edge of the Black Forest, about 30 km north of Schaffhausen.',
      outcome: [
        'They stay for twelve days, and play every evening from five to nine, each time something new. The jumble of tunes from The Hague is among it.',
        'When they leave, the Prince weeps. In Biberach, Wolfgang competes at the organ with another boy, two years older. Neither wins, and both become more famous.',
      ],
      place:
        'Certain: Leopold tells of the twelve days. The Princes of Fürstenberg still own the palace, and live in it.',
    },
    home: {
      name: 'Salzburg, Austria',
      title: 'Home',
      source: '29 November 1766',
      summary:
        'After almost three and a half years the family is back in its small flat, with a trunk full of gifts.',
      story: [
        'One last court, in Munich. Wolfgang sits next to the Elector at dinner, who hums him a few bars. Before the meal is over, he has written a piece on them in pencil. Then he falls ill once more.',
        'He has been homesick for a long time. One morning on the journey he woke up in tears, because he missed his friends, and called each of them by name.',
      ],
      quest: '**Find the way home**, to the city where the journey began.',
      hint: 'You have been there before: at the northern edge of the Alps, just across the Austrian border, about 115 km east of Munich.',
      outcome: [
        'On 29 November 1766 the coach stops in Getreidegasse. Wolfgang was seven when they left, and is almost eleven. Nannerl is fifteen. The presents alone, a monk reckons, are worth 12,000 florins, more than thirty years of Leopold’s pay. He thinks that the journey cost even more.',
        'A few days later one of Wolfgang’s symphonies is played in the cathedral. The Archbishop does not believe that it is his: it is, he says, not nearly bad enough for a child.',
      ],
      place:
        'Certain: it is the same house as at the start. The family lived there until 1773.',
    },
  },
}
