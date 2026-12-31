import type { ScenarioTexts } from '../scenario.ts'
import type { SunshineStop } from './stops.ts'

export const en: ScenarioTexts<SunshineStop> = {
  title: 'The Eternal Sunshine Tour',
  dates: '6 June – 1 September 2026',
  summary:
    'Follow Ariana Grande on her first tour in seven years: 41 concerts in ten cities, from California to the Thames.',
  intro: [
    'In June 2026 Ariana Grande goes on tour again, for the first time in seven years. In between she has released two albums, and played Glinda in the two “Wicked” films.',
    'The tour is named after her album “Eternal Sunshine”, which owes its name to the film “Eternal Sunshine of the Spotless Mind”. There, people have their painful memories erased. On stage, too, a story is told between the songs: a woman is about to forget everything, and has to decide whether she really wants to.',
    'Find the ten cities, one after the other. The colour of the route changes with the country it leads to. The cities, the halls and the dates are known. How everybody travelled in between is not told, so the lines simply join the cities in order.',
  ],
  ending: [
    'After 41 concerts, 638,000 tickets have been sold, for almost 108 million dollars. The ten evenings in London alone had 179,000 people.',
    'She had called this tour “one last hurrah”: for a long time she wants to act rather than sing on tour. In December 2026 a film of the concert and another about how it was made came out.',
    'And the woman in the story? In the last film between the songs she smashes the machine. She keeps her memories, the bad ones too.',
  ],
  travellers: ['United States', 'Canada', 'England'],
  stops: {
    oakland: {
      name: 'Oakland, United States',
      title: 'Oakland',
      source: '6, 9 and 10 June · Oakland Arena',
      summary:
        'The first concert in seven years: she asks for silence, and builds a choir out of her own voice.',
      story: [
        'It begins in northern California. Nobody else sings before her: a clock on the screens counts down the last fifteen minutes.',
        'Many in the crowd wear bunny ears, as she once did on an album cover, or carry the wand of a good witch.',
      ],
      quest: '**Find Oakland**, a large port in California.',
      hint: 'It is on the east side of San Francisco Bay, straight across the water from San Francisco.',
      outcome: [
        'She opens with “Yes, And?”. About twenty minutes later she asks thousands of screaming people to be quiet, and they are. With a loop station she records one line on top of another, until “Eternal Sunshine” begins.',
        'One song is only a week old: “Hate That I Made You Love Me”. Her mother is in the audience, and is greeted like a star herself.',
      ],
      place: 'Certain: all three concerts were in Oakland Arena.',
    },
    'los-angeles': {
      name: 'Los Angeles, United States',
      title: 'Los Angeles',
      source: '13–20 June · Crypto.com Arena and Kia Forum',
      summary:
        'Five concerts in two halls. In the second one she reveals the songs of her next album.',
      story: [
        'The tour goes south, to the city of the film studios. There are five concerts here, in two different halls.',
        'A million people had tried to buy tickets for this city and the one before.',
      ],
      quest: '**Find Los Angeles**, the largest city of California.',
      hint: 'It is on the Pacific coast in the south of the state, about 200 km from the border with Mexico.',
      outcome: [
        'The first two evenings are in the centre, in Crypto.com Arena. For the other three the show moves to the Kia Forum in Inglewood, a small city of its own next door.',
        '“Thank U, Next” becomes a pyjama party with her dancers on a sofa. At the Forum she also shows the titles of all the songs on “Petal”, her next album.',
      ],
      place:
        'Certain. The posters said Los Angeles for both halls, so they are one stop here.',
    },
    austin: {
      name: 'Austin, United States',
      title: 'Austin',
      source: '24, 26 and 27 June · Moody Center',
      summary:
        'The only concerts in Texas. On the day of the second one she turns 33.',
      story: [
        'From the Pacific the route leads far inland, to the only city in Texas on the list.',
        'She sings on 24, 26 and 27 June. The one in the middle is her birthday: she turns 33. The fans start celebrating two days early.',
      ],
      quest: '**Find Austin**, the capital of Texas.',
      hint: 'It is in the middle of the state, on the Colorado River of Texas, between Dallas and San Antonio.',
      outcome: [
        'A ruined house stands on the stage, and flames run along the floor and up the screens. For “The Boy Is Mine” she comes out in a cat mask and cracks a whip.',
        'Then she asks for silence again. “Thousands of people immediately obeyed”, writes the local newspaper.',
      ],
      place: 'Certain: all three concerts were in the Moody Center.',
    },
    sunrise: {
      name: 'Sunrise, United States',
      title: 'Sunrise',
      source: '30 June, 2 and 3 July · Amerant Bank Arena',
      summary:
        'Almost home: in this hall she sang in an arena for the first time, when she was eight.',
      story: [
        'Florida is home: she grew up in Boca Raton, only about 30 km from here.',
        'The hall is not in the famous city by the sea, but in a suburb with a fitting name, at the edge of a huge swamp, the Everglades.',
      ],
      quest: '**Find Sunrise**, a small city in the south of Florida.',
      hint: 'It is north of Miami and inland from Fort Lauderdale, where the houses end and the Everglades begin.',
      outcome: [
        '“The first time I sang at an arena was here”, she tells the audience. She was eight, and it was the national anthem before a game of the Panthers.',
        'At the end, during “Supernatural”, a beam of light lifts her up to the roof. Then the names of all who worked on the show run over the screens, as after a film.',
      ],
      place:
        'Certain: all three concerts were in this hall, which had another name when she was a child.',
    },
    atlanta: {
      name: 'Atlanta, United States',
      title: 'Atlanta',
      source: '6, 8 and 9 July · State Farm Arena',
      summary:
        'Her first concerts here since 2019, and a song that had been missing for eleven years.',
      story: [
        'The route turns north, to the largest city of Georgia. She last sang here in November 2019.',
        'Every evening starts on time and lasts about two hours, with 23 songs from almost all of her albums.',
      ],
      quest: '**Find Atlanta**, the capital of the state of Georgia.',
      hint: 'It is far from the sea, south of the Appalachian Mountains, about 230 km east of Birmingham in Alabama.',
      outcome: [
        'The loudest cheers may be for “Honeymoon Avenue”, from her first album. It had not been part of a tour since 2015.',
        'In several songs she goes up into the whistle register, higher than most voices can reach.',
      ],
      place: 'Certain: all three concerts were in State Farm Arena.',
    },
    'new-york': {
      name: 'New York, United States',
      title: 'New York',
      source: '13–19 July · Barclays Center',
      summary:
        'Five evenings in Brooklyn, a guest who comes out of the house, and a song without a band.',
      story: [
        'Now the route follows the Atlantic coast to the north. Five concerts are planned in the same hall, in Brooklyn.',
        'It starts a day late: there are problems with the production, and the evening of 12 July has to wait until the 14th.',
      ],
      quest: '**Find New York**, the largest city of the United States.',
      hint: 'It is where the Hudson River flows into the Atlantic, partly on islands, between Philadelphia and Boston.',
      outcome: [
        'On the third evening the door of the house on the stage opens, and Ty Dolla $ign comes out. They sing “Safety Net”, which they recorded together in 2020.',
        'On the last evening the technology fails. She sings “Be Alright” without any instruments.',
      ],
      place:
        'Certain: all five concerts were in the Barclays Center in Brooklyn, one of the five parts of the city.',
    },
    boston: {
      name: 'Boston, United States',
      title: 'Boston',
      source: '23, 25 and 26 July · TD Garden',
      summary:
        'The ruined house on the stage grows over with flowers, and an old song returns for one evening.',
      story: [
        'Again two concerts have to be moved by a day or two, because of the production.',
        'The stage is a complicated one: a whole house, with stairs and a bedroom upstairs, which changes during the evening.',
      ],
      quest: '**Find Boston**, the largest city of New England.',
      hint: 'It is on the coast of Massachusetts, on a bay about 300 km north-east of New York.',
      outcome: [
        'The ruin is slowly covered by flowers and leaves. For “Imperfect for You” she sings from the bedroom upstairs. It looks beautiful, writes a critic, but is far from the audience.',
        'On the 25th there is a surprise: “Sweetener”, the song that gave her last tour its name, with nothing but her voice.',
      ],
      place: 'Certain: all three concerts were in TD Garden.',
    },
    montreal: {
      name: 'Montreal, Canada',
      title: 'Montreal',
      source: '28, 30 and 31 July · Bell Centre',
      summary:
        'The only city in Canada, and the first to hear the new album, hours before the rest of the world.',
      story: [
        'For the first time the tour leaves the United States. It is the only city in Canada where she sings.',
        'And the days are special: her eighth album, “Petal”, comes out at midnight after the second concert.',
      ],
      quest: '**Find Montreal**, the largest city of Quebec.',
      hint: 'It is on an island in the Saint Lawrence River, about 60 km north of the border with the United States.',
      outcome: [
        'A few hours before that, she sings “Like I Do” from it, which nobody has heard before. “There’s nowhere and nobody else that I’d rather be”, she says.',
        'She also lets the fans choose, by looking at the titles on their phones. It is “Sometimes”, from 2016. She laughs that she does not know how it goes, and the audience helps.',
      ],
      place: 'Certain: all three concerts were in the Bell Centre.',
    },
    chicago: {
      name: 'Chicago, United States',
      title: 'Chicago',
      source: '3, 5 and 6 August · United Center',
      summary:
        'The last city in America, where the crowd already knows an album that is three days old.',
      story: [
        'Back to the United States, for the last three concerts on this side of the ocean.',
        'The new album has been out for three days. The show has grown to 26 songs.',
      ],
      quest: '**Find Chicago**, the largest city of the Midwest.',
      hint: 'It is on one of the Great Lakes, at the south-western end of Lake Michigan.',
      outcome: [
        'The fans count down the last ten seconds as if it were New Year’s Eve. She sings four songs from “Petal”, and most of the audience already know every word.',
        'With that, America is done: 31 concerts and 459,000 tickets. No part of her earlier tours earned as much.',
      ],
      place: 'Certain: all three concerts were in the United Center.',
    },
    london: {
      name: 'London, United Kingdom',
      title: 'London',
      source: '15 August – 1 September · The O2 Arena',
      summary:
        'Ten evenings in one hall, with the other witch of “Wicked” as a guest.',
      story: [
        'The last leg crosses the Atlantic. In one city she gives ten concerts, almost a quarter of the whole tour.',
        'Two million people had tried to get tickets, which were gone in 15 minutes. She knows the city well: she lived here while “Wicked” was filmed.',
      ],
      quest: '**Find London**, where the tour ends.',
      hint: 'It is in the south-east of England, on the Thames, about 60 km before the river reaches the sea.',
      outcome: [
        'On the second evening Cynthia Erivo, the other witch, comes on stage. They sing “For Good” from the musical, and then two old songs together, as Judy Garland and Barbra Streisand did on television in 1963.',
        'On 1 September the light lifts her to the roof for the last time.',
      ],
      place:
        'Certain: all ten concerts were in The O2, a huge white dome on a bend of the Thames.',
    },
  },
}
