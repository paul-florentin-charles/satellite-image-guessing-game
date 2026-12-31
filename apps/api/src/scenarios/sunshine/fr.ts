import type { ScenarioTexts } from '../scenario.ts'
import type { SunshineStop } from './stops.ts'

export const fr: ScenarioTexts<SunshineStop> = {
  title: 'The Eternal Sunshine Tour',
  dates: '6 juin – 1er septembre 2026',
  summary:
    'Suivez Ariana Grande dans sa première tournée depuis sept ans : 41 concerts dans dix villes, de la Californie à la Tamise.',
  intro: [
    'En juin 2026, Ariana Grande repart en tournée, pour la première fois depuis sept ans. Entre-temps, elle a sorti deux albums et joué Glinda dans les deux films « Wicked ».',
    'La tournée porte le nom de son album « Eternal Sunshine », qui doit le sien au film « Eternal Sunshine of the Spotless Mind ». On y fait effacer ses souvenirs douloureux. Sur scène aussi, une histoire se raconte entre les chansons : une femme s’apprête à tout oublier, et doit décider si elle le veut vraiment.',
    'Trouvez les dix villes, l’une après l’autre. La couleur de la route change selon le pays où elle mène. Les villes, les salles et les dates sont connues. Comment tout le monde a voyagé entre elles, on ne le raconte pas : les lignes relient donc simplement les villes dans l’ordre.',
  ],
  ending: [
    'Après 41 concerts, 638 000 billets ont été vendus, pour presque 108 millions de dollars. À elles seules, les dix soirées de Londres ont réuni 179 000 personnes.',
    'Elle avait annoncé cette tournée comme un dernier tour de piste : pour longtemps, elle veut jouer la comédie plutôt que chanter en tournée. En décembre 2026 sont sortis un film du concert et un autre sur sa préparation.',
    'Et la femme de l’histoire ? Dans le dernier film entre les chansons, elle détruit la machine. Elle garde ses souvenirs, même les mauvais.',
  ],
  travellers: ['États-Unis', 'Canada', 'Angleterre'],
  stops: {
    oakland: {
      name: 'Oakland, États-Unis',
      title: 'Oakland',
      source: '6, 9 et 10 juin · Oakland Arena',
      summary:
        'Le premier concert depuis sept ans : elle demande le silence et bâtit un chœur avec sa propre voix.',
      story: [
        'Tout commence dans le nord de la Californie. Personne ne chante avant elle : sur les écrans, une horloge décompte les quinze dernières minutes.',
        'Beaucoup de spectateurs portent des oreilles de lapin, comme elle autrefois sur une pochette d’album, ou la baguette d’une bonne sorcière.',
      ],
      quest: '**Trouvez Oakland**, un grand port de Californie.',
      hint: 'La ville est sur la rive est de la baie de San Francisco, juste en face de San Francisco.',
      outcome: [
        'Elle ouvre avec « Yes, And? ». Une vingtaine de minutes plus tard, elle demande à des milliers de personnes qui hurlent de se taire, et elles se taisent. Avec une station de boucles, elle enregistre une ligne sur l’autre, jusqu’à ce que commence « Eternal Sunshine ».',
        'Une chanson n’a qu’une semaine : « Hate That I Made You Love Me ». Sa mère est dans la salle, accueillie elle aussi comme une star.',
      ],
      place: 'Certain : les trois concerts ont eu lieu à l’Oakland Arena.',
    },
    'los-angeles': {
      name: 'Los Angeles, États-Unis',
      title: 'Los Angeles',
      source: '13–20 juin · Crypto.com Arena et Kia Forum',
      summary:
        'Cinq concerts dans deux salles. Dans la seconde, elle dévoile les chansons de son prochain album.',
      story: [
        'La tournée descend vers le sud, dans la ville des studios de cinéma. Cinq concerts y sont prévus, dans deux salles différentes.',
        'Un million de personnes avaient tenté d’acheter des billets pour cette ville et la précédente.',
      ],
      quest: '**Trouvez Los Angeles**, la plus grande ville de Californie.',
      hint: 'La ville est sur la côte pacifique, dans le sud de l’État, à environ 200 km de la frontière mexicaine.',
      outcome: [
        'Les deux premières soirées ont lieu dans le centre, à la Crypto.com Arena. Pour les trois autres, le spectacle passe au Kia Forum d’Inglewood, une petite ville à part, juste à côté.',
        '« Thank U, Next » devient une soirée pyjama avec ses danseurs sur un canapé. Au Forum, elle montre aussi les titres de toutes les chansons de « Petal », son prochain album.',
      ],
      place:
        'Certain. Les affiches annonçaient Los Angeles pour les deux salles, qui forment donc ici une seule étape.',
    },
    austin: {
      name: 'Austin, États-Unis',
      title: 'Austin',
      source: '24, 26 et 27 juin · Moody Center',
      summary:
        'Les seuls concerts au Texas. Le jour du deuxième, elle fête ses 33 ans.',
      story: [
        'Depuis le Pacifique, la route s’enfonce loin dans les terres, jusqu’à la seule ville du Texas au programme.',
        'Elle chante les 24, 26 et 27 juin. Celui du milieu est son anniversaire : elle a 33 ans. Les fans commencent à le fêter deux jours plus tôt.',
      ],
      quest: '**Trouvez Austin**, la capitale du Texas.',
      hint: 'La ville est au milieu de l’État, sur le fleuve Colorado du Texas, entre Dallas et San Antonio.',
      outcome: [
        'Une maison en ruine se dresse sur la scène, et des flammes courent sur le sol et les écrans. Pour « The Boy Is Mine », elle apparaît avec un masque de chat et fait claquer un fouet.',
        'Puis elle demande de nouveau le silence. « Des milliers de personnes ont aussitôt obéi », écrit le journal local.',
      ],
      place: 'Certain : les trois concerts ont eu lieu au Moody Center.',
    },
    sunrise: {
      name: 'Sunrise, États-Unis',
      title: 'Sunrise',
      source: '30 juin, 2 et 3 juillet · Amerant Bank Arena',
      summary:
        'Presque à la maison : à huit ans, c’est ici qu’elle a chanté pour la première fois dans une grande salle.',
      story: [
        'En Floride, elle est chez elle : elle a grandi à Boca Raton, à une trentaine de kilomètres d’ici seulement.',
        'La salle n’est pas dans la célèbre ville du bord de mer, mais dans une banlieue au nom bien choisi, au bord d’un immense marais, les Everglades.',
      ],
      quest: '**Trouvez Sunrise**, une petite ville du sud de la Floride.',
      hint: 'La ville est au nord de Miami, dans les terres derrière Fort Lauderdale, là où finissent les maisons et commencent les Everglades.',
      outcome: [
        '« La première fois que j’ai chanté dans une aréna, c’était ici », dit-elle au public. Elle avait huit ans, et c’était l’hymne national avant un match des Panthers.',
        'À la fin, pendant « Supernatural », un rayon de lumière la soulève jusqu’au toit. Puis les noms de tous ceux qui ont travaillé au spectacle défilent sur les écrans, comme après un film.',
      ],
      place:
        'Certain : les trois concerts ont eu lieu dans cette salle, qui portait un autre nom quand elle était enfant.',
    },
    atlanta: {
      name: 'Atlanta, États-Unis',
      title: 'Atlanta',
      source: '6, 8 et 9 juillet · State Farm Arena',
      summary:
        'Ses premiers concerts ici depuis 2019, et une chanson absente depuis onze ans.',
      story: [
        'La route tourne vers le nord, vers la plus grande ville de Géorgie. Elle y a chanté pour la dernière fois en novembre 2019.',
        'Chaque soirée commence à l’heure et dure environ deux heures, avec 23 chansons tirées de presque tous ses albums.',
      ],
      quest: '**Trouvez Atlanta**, la capitale de l’État de Géorgie.',
      hint: 'La ville est loin de la mer, au sud des Appalaches, à environ 230 km à l’est de Birmingham, en Alabama.',
      outcome: [
        'Les cris les plus forts sont peut-être pour « Honeymoon Avenue », de son premier album. La chanson n’avait plus fait partie d’une tournée depuis 2015.',
        'Dans plusieurs chansons, elle monte dans le registre de sifflet, plus haut que la plupart des voix.',
      ],
      place: 'Certain : les trois concerts ont eu lieu à la State Farm Arena.',
    },
    'new-york': {
      name: 'New York, États-Unis',
      title: 'New York',
      source: '13–19 juillet · Barclays Center',
      summary:
        'Cinq soirées à Brooklyn, un invité qui sort de la maison et une chanson sans musiciens.',
      story: [
        'La route suit maintenant la côte atlantique vers le nord. Cinq concerts sont prévus dans la même salle, à Brooklyn.',
        'Ils commencent avec un jour de retard : la production rencontre des problèmes, et la soirée du 12 juillet doit attendre le 14.',
      ],
      quest: '**Trouvez New York**, la plus grande ville des États-Unis.',
      hint: 'La ville est à l’endroit où l’Hudson se jette dans l’Atlantique, en partie sur des îles, entre Philadelphie et Boston.',
      outcome: [
        'Le troisième soir, la porte de la maison s’ouvre sur la scène, et Ty Dolla $ign en sort. Ils chantent « Safety Net », enregistrée ensemble en 2020.',
        'Le dernier soir, la technique tombe en panne. Elle chante « Be Alright » sans aucun instrument.',
      ],
      place:
        'Certain : les cinq concerts ont eu lieu au Barclays Center de Brooklyn, l’un des cinq arrondissements de la ville.',
    },
    boston: {
      name: 'Boston, États-Unis',
      title: 'Boston',
      source: '23, 25 et 26 juillet · TD Garden',
      summary:
        'Sur la scène, la maison en ruine se couvre de fleurs, et une ancienne chanson revient pour un soir.',
      story: [
        'De nouveau, deux concerts sont décalés d’un jour ou deux à cause de la production.',
        'La scène est compliquée : une maison entière, avec un escalier et une chambre à l’étage, qui se transforme au fil de la soirée.',
      ],
      quest: '**Trouvez Boston**, la plus grande ville de Nouvelle-Angleterre.',
      hint: 'La ville est sur la côte du Massachusetts, sur une baie à environ 300 km au nord-est de New York.',
      outcome: [
        'La ruine se couvre peu à peu de fleurs et de feuilles. Pour « Imperfect for You », elle chante depuis la chambre. C’est très beau, écrit une critique, mais loin du public.',
        'Le 25, une surprise : « Sweetener », la chanson qui a donné son nom à sa tournée précédente, avec sa voix pour seul instrument.',
      ],
      place: 'Certain : les trois concerts ont eu lieu au TD Garden.',
    },
    montreal: {
      name: 'Montréal, Canada',
      title: 'Montréal',
      source: '28, 30 et 31 juillet · Centre Bell',
      summary:
        'La seule ville du Canada, et la première à entendre le nouvel album, quelques heures avant le reste du monde.',
      story: [
        'Pour la première fois, la tournée quitte les États-Unis. C’est la seule ville du Canada où elle chante.',
        'Et la date est particulière : son huitième album, « Petal », sort à minuit après le deuxième concert.',
      ],
      quest: '**Trouvez Montréal**, la plus grande ville du Québec.',
      hint: 'La ville est sur une île du Saint-Laurent, à environ 60 km au nord de la frontière des États-Unis.',
      outcome: [
        'Quelques heures avant, elle en chante « Like I Do », que personne n’a encore entendue. « Il n’y a aucun endroit ni personne d’autre où je préférerais être », dit-elle en substance.',
        'Elle laisse aussi choisir les fans, en regardant les titres sur leurs téléphones. Ce sera « Sometimes », de 2016. Elle rit de ne plus savoir comment elle va, et le public l’aide.',
      ],
      place: 'Certain : les trois concerts ont eu lieu au Centre Bell.',
    },
    chicago: {
      name: 'Chicago, États-Unis',
      title: 'Chicago',
      source: '3, 5 et 6 août · United Center',
      summary:
        'La dernière ville d’Amérique, où le public connaît déjà un album sorti trois jours plus tôt.',
      story: [
        'Retour aux États-Unis, pour les trois derniers concerts de ce côté de l’océan.',
        'Le nouvel album est sorti depuis trois jours. Le spectacle compte maintenant 26 chansons.',
      ],
      quest: '**Trouvez Chicago**, la plus grande ville du Midwest.',
      hint: 'La ville est au bord d’un des Grands Lacs, à l’extrémité sud-ouest du lac Michigan.',
      outcome: [
        'Les fans décomptent les dix dernières secondes comme à la Saint-Sylvestre. Elle chante quatre chansons de « Petal », et la plupart des spectateurs en connaissent déjà chaque mot.',
        'L’Amérique est terminée : 31 concerts et 459 000 billets. Aucune partie de ses tournées précédentes n’avait autant rapporté.',
      ],
      place: 'Certain : les trois concerts ont eu lieu au United Center.',
    },
    london: {
      name: 'Londres, Royaume-Uni',
      title: 'Londres',
      source: '15 août – 1er septembre · The O2 Arena',
      summary:
        'Dix soirées dans une même salle, avec l’autre sorcière de « Wicked » pour invitée.',
      story: [
        'La dernière partie traverse l’Atlantique. Dans une seule ville, elle donne dix concerts, presque un quart de toute la tournée.',
        'Deux millions de personnes avaient voulu des billets, partis en 15 minutes. Elle connaît bien la ville : elle y a vécu pendant le tournage de « Wicked ».',
      ],
      quest: '**Trouvez Londres**, où s’achève la tournée.',
      hint: 'La ville est dans le sud-est de l’Angleterre, sur la Tamise, à environ 60 km de l’endroit où le fleuve rejoint la mer.',
      outcome: [
        'Le deuxième soir, Cynthia Erivo, l’autre sorcière, monte sur scène. Elles chantent « For Good », tirée de la comédie musicale, puis deux vieilles chansons ensemble, comme Judy Garland et Barbra Streisand à la télévision en 1963.',
        'Le 1er septembre, la lumière la soulève jusqu’au toit pour la dernière fois.',
      ],
      place:
        'Certain : les dix concerts ont eu lieu à The O2, un immense dôme blanc dans une boucle de la Tamise.',
    },
  },
}
