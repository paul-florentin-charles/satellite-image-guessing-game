import type { ScenarioTexts } from '../scenario.ts'
import type { TeachStop } from './stops.ts'

export const fr: ScenarioTexts<TeachStop> = {
  title: 'Barbe Noire, pirate',
  dates: '1716–1718',
  summary:
    'Pendant deux ans, Edward Teach pille des navires des Caraïbes jusqu’à Philadelphie, et rançonne une ville entière pour un coffre de médicaments. Suivez le pirate à travers les documents, et voyez naître la légende.',
  intro: [
    'En 1717, un nom commence à apparaître dans les lettres et les journaux des Caraïbes et de la côte américaine : Teach, Thatch ou Tach, un pirate à la très longue barbe noire. Un peu plus d’un an plus tard, il est mort.',
    'L’essentiel de ce qu’on raconte sur lui vient d’un seul livre, l’Histoire générale des plus fameux pirates, imprimé à Londres en 1724. Il se lit très bien, et n’est pas toujours vrai. Mais il y a aussi des témoins : des capitaines qu’il a dépouillés, des marins qui ont servi sous ses ordres, des gouverneurs qui le craignaient.',
    'Suivez-le d’un lieu à l’autre. Trouvez sur la carte où vous mène chaque partie de l’histoire, et voyez la route s’allonger, une couleur par chapitre. Chaque étape vous dit qui le rapporte, et à quel point c’est sûr. Les dates sont celles du calendrier anglais de l’époque, onze jours en retard sur le nôtre.',
  ],
  ending: [
    'Teach fut pirate pendant environ deux ans. Aucun document ne montre qu’il ait tué quelqu’un avant son dernier combat. Il a bel et bien volé, incendié, menacé et fouetté, et il a pris et vendu des êtres humains comme une part du butin. Sa barbe noire faisait une bonne partie du travail : les équipages se rendaient en la voyant.',
    'Peu après sa mort, Benjamin Franklin, un garçon d’environ treize ans, vendit une chanson sur lui dans les rues de Boston. Puis vint le livre de 1724, avec les mèches allumées sous le chapeau, les quatorze épouses et le trésor que seuls lui et le diable pouvaient trouver. Aucun témoin n’en parle, et personne n’a jamais trouvé de trésor enterré.',
    'Son navire, lui, a été retrouvé. En 1996, des plongeurs découvrirent un amas de canons et d’ancres au large de la Caroline du Nord. Des centaines de milliers d’objets en ont été remontés depuis : des canons encore chargés, des instruments médicaux, des grains d’or, et des bouts d’un livre de voyages en mer qu’on avait bourrés dans un canon.',
  ],
  travellers: [
    'Avec d’autres pirates, 1716–1717',
    'Son propre navire, hiver 1717',
    'La flotte, printemps 1718',
    'Le pardon et la mort, 1718',
  ],
  stops: {
    'port-royal': {
      name: 'Port Royal, Jamaïque',
      title: 'Port Royal',
      source: 'Avant 1716',
      summary:
        'Personne ne sait d’où il vient. La piste commence dans un port de corsaires.',
      story: [
        'Qui était-il ? Le livre de 1724 le dit né à Bristol, en Angleterre. Un journal écrit qu’il naviguait autrefois comme second au départ de Philadelphie. De nos jours, un historien a trouvé parmi les gens aisés de la Jamaïque une famille Thache, avec un fils nommé Edward. Rien de tout cela n’est prouvé. Même son nom s’écrit d’une douzaine de façons.',
        'Le livre dit aussi qu’il servit sur des corsaires de la Jamaïque pendant la guerre de Succession d’Espagne. Ils pillaient les navires espagnols et français avec la bénédiction de la Couronne. En 1713 vint la paix, et des milliers de marins qui savaient prendre un navire se retrouvèrent sans travail.',
      ],
      quest:
        '**Trouvez Port Royal**, l’ancien port des corsaires, au bout d’une longue langue de sable au sud de la Jamaïque.',
      hint: 'La langue de sable ferme le port de Kingston, la capitale. L’aéroport s’y trouve aussi.',
      outcome: [
        'Port Royal avait été la ville la plus riche et la plus débridée des Caraïbes anglaises, jusqu’à ce qu’un tremblement de terre, en 1692, en envoie la plus grande partie au fond de la mer en quelques minutes.',
        'Ce que les marins avaient fait pendant la guerre sous un drapeau, beaucoup continuèrent à le faire sans.',
      ],
      place:
        'Incertain : seul le livre de 1724 dit qu’il partait de la Jamaïque, et il ne nomme pas de port. Port Royal était le port habituel des corsaires.',
    },
    nassau: {
      name: 'Nassau, Bahamas',
      title: 'Nassau',
      source: 'Fin 1716 – printemps 1717',
      summary: 'Un port sans gouverneur devient la capitale des pirates.',
      story: [
        'Les Bahamas appartiennent à l’Angleterre, mais personne ne les gouverne. Le port est trop peu profond pour les grands navires de guerre, et la route la plus fréquentée des Espagnols passe tout près. Des centaines de pirates s’y sont installés dans des tentes et des cabanes.',
        'L’un de leurs chefs est Benjamin Hornigold. Fin 1716, dit le livre, il prend Teach sous son aile et lui donne un sloop capturé.',
      ],
      quest:
        '**Trouvez Nassau**, le nid des pirates, sur la côte nord d’une petite île des Bahamas.',
      hint: 'L’île s’appelle New Providence. Elle se trouve entre la longue Andros à l’ouest et la mince Eleuthera à l’est. La ville est aujourd’hui la capitale du pays.',
      outcome: [
        'En juillet 1717, un capitaine naufragé dans ces îles écrit à Londres que cinq pirates ont fait de ce port leur lieu de rendez-vous. L’un d’eux est « Thatch, un sloop, 6 canons et environ 70 hommes ». C’est la première fois que son nom apparaît par écrit.',
        'Un an plus tard, un gouverneur arrive avec des navires de guerre et un pardon du roi. Il s’appelle Woodes Rogers. Teach est alors parti depuis longtemps.',
      ],
      place:
        'Certain : la lettre de 1717 le nomme, lui et le port. Ce qu’il faisait avant n’est connu que par le livre.',
    },
    'cape-charles': {
      name: 'Cap Charles, Virginie',
      title: 'Cap Charles',
      source: 'Vers le 29 septembre 1717',
      summary: 'Les pirates en veulent au vin. Le reste va au fond.',
      story: [
        'En été, les pirates montent vers le nord, où la mer est plus fraîche et les marchands nombreux. Teach remonte la côte américaine avec son quartier-maître, William Howard. Le quartier-maître est le deuxième homme à bord : il partage les vivres et le butin.',
        'Près de l’entrée de la grande baie de Virginie, ils rencontrent un sloop appelé Betty.',
      ],
      quest:
        '**Trouvez le cap Charles**, à l’entrée d’une grande baie de la côte est des États-Unis.',
      hint: 'C’est la pointe sud de la longue péninsule entre la baie de Chesapeake et l’Atlantique. Norfolk est de l’autre côté de l’eau.',
      outcome: [
        'Ils prennent quelques tonneaux de madère et un peu de marchandise. Puis ils coulent la Betty avec tout ce qu’elle contient encore.',
        'Nous le savons par l’accusation portée contre Howard un an plus tard. Il s’était installé en Virginie comme si de rien n’était, avec deux esclaves pris sur d’autres navires.',
      ],
      place:
        'Presque certain : l’accusation dit « près du cap Charles », le 29 septembre ou aux environs.',
    },
    delaware: {
      name: 'Baie de la Delaware, États-Unis',
      title: 'Baie de la Delaware',
      source: 'Octobre 1717',
      summary:
        'Un gentilhomme en robe de chambre se promène sur le pont, et Teach commande son navire.',
      story: [
        'En octobre, les navires attendus à Philadelphie arrivent l’un après l’autre, et presque tous racontent la même histoire. Devant la baie, un sloop les a arrêtés, le Revenge, avec 12 canons et 150 hommes. Son capitaine s’appelle Teach.',
        'Son propriétaire est à bord lui aussi. Stede Bonnet, riche planteur de la Barbade, s’est acheté un navire pour devenir pirate. Il ne connaît rien à la mer. Gravement blessé dans un combat contre un navire de guerre espagnol, il se promène maintenant en robe de chambre, dit le journal, « puis retourne à ses livres, dont il a une bonne bibliothèque à bord ».',
      ],
      quest:
        '**Trouvez l’entrée de la baie de la Delaware**, le chemin de l’océan à Philadelphie.',
      hint: 'Elle est sur la côte est des États-Unis, entre le cap May, dans le New Jersey, au nord, et le cap Henlopen au sud.',
      outcome: [
        'Un navire a 150 passagers à bord, dont beaucoup de pauvres gens qui ont vendu des années de leur travail pour payer la traversée. À un autre, Teach prend le mât, les ancres, les câbles et l’argent. Le 22 octobre, il pille le Robert et le Good Intent.',
        'Les navires du roi sont loin. Quand il fait froid, les pirates repartent vers le sud.',
      ],
      place:
        'Certain : le journal de Boston imprima les nouvelles de Philadelphie quelques semaines plus tard, et l’accusation contre Howard nomme cette baie.',
    },
    martinique: {
      name: 'Martinique',
      title: 'Martinique',
      source: '17 novembre 1717 (28 novembre en France)',
      summary:
        'Un navire français avec 455 captifs à bord est presque arrivé quand deux sloops apparaissent.',
      story: [
        'La Concorde de Nantes est un navire négrier. À Ouidah, sur la côte de l’Afrique de l’Ouest, son capitaine Pierre Dosset a acheté 516 personnes. Pendant les huit semaines de la traversée, 61 d’entre elles sont mortes, et 16 hommes d’équipage. 36 autres marins sont couchés, malades du scorbut et de la dysenterie.',
        'Le navire est à moins de deux cents kilomètres de l’île française où les captifs doivent être vendus. Alors deux sloops remplis d’hommes armés viennent vers lui.',
      ],
      quest:
        '**Trouvez la Martinique**, l’île française vers laquelle allait La Concorde.',
      hint: 'Elle est dans les Petites Antilles, la chaîne d’îles du bord est des Caraïbes, entre la Dominique au nord et Sainte-Lucie au sud. Elle est toujours française.',
      outcome: [
        'Les pirates tirent deux fois, au canon et au mousquet. Dosset n’a presque plus personne pour se battre, et se rend.',
        'L’administration de l’île écrit à Paris que les deux sloops étaient commandés par « Edouard Titche, Anglais ». Hornigold, que le livre de 1724 place ici, n’est pas mentionné. Teach a maintenant un vrai navire.',
      ],
      place:
        'Presque certain : la lettre française donne la latitude et 60 milles de la Martinique. Cela s’est donc passé au large, à l’est, et la carte montre la terre la plus proche.',
    },
    bequia: {
      name: 'Bequia, Saint-Vincent-et-les-Grenadines',
      title: 'Bequia',
      source: 'Fin novembre 1717',
      summary:
        'Sur une petite île, les pirates échangent les navires, et 455 personnes ne sont qu’une partie de la cargaison.',
      story: [
        'Les pirates emmènent La Concorde vers une petite île à la baie abritée. Ils débarquent l’équipage, et les captifs aussi.',
        'Le mousse, Louis Arot, leur dit que les officiers ont caché de la poudre d’or. Ils fouillent tout le monde et la trouvent. Le mousse et trois marins les rejoignent de leur plein gré. Dix autres doivent les suivre de force, parmi eux les trois chirurgiens, les charpentiers et le cuisinier.',
      ],
      quest: '**Trouvez Bequia**, une petite île au sud-est des Caraïbes.',
      hint: 'C’est la première et la plus grande des Grenadines, à 15 km seulement au sud de Saint-Vincent.',
      outcome: [
        'Teach garde le grand navire et l’appelle Queen Anne’s Revenge, la Vengeance de la reine Anne. Pourquoi, personne ne le sait. La reine Anne était morte depuis trois ans, et des gens qui n’aimaient pas le nouveau roi George buvaient à la santé de sa famille. Aux Français, il laisse son plus petit sloop. Ils l’appellent Mauvaise Rencontre.',
        'En deux voyages, Dosset emmène tout de même les Africains à la Martinique, où ils sont vendus. Certains sont probablement restés avec les pirates. Sept mois plus tard, un témoin compte soixante hommes noirs sur le sloop de Teach. Étaient-ils ses marins ou ses esclaves ? Il ne le dit pas.',
      ],
      place:
        'Certain : Dosset et son lieutenant ont tous deux nommé l’île à leur retour en France.',
    },
    'saint-vincent': {
      name: 'Saint-Vincent, Saint-Vincent-et-les-Grenadines',
      title: 'Saint-Vincent',
      source: 'Fin novembre 1717',
      summary:
        'On fouette un capitaine pour qu’il dise où est son argent. Puis son navire brûle.',
      story: [
        'Le premier à rencontrer le nouveau navire amiral est le Great Allen, un grand navire en route de la Barbade vers la Jamaïque. Son capitaine est Christopher Taylor.',
        'Les pirates sont sûrs qu’il cache de l’argent. Ils le mettent aux fers pendant un jour et le fouettent pour le faire parler.',
      ],
      quest:
        '**Trouvez Saint-Vincent**, une île montagneuse avec un volcan, au sud-est des Caraïbes.',
      hint: 'Elle se trouve entre Sainte-Lucie au nord et les petites Grenadines au sud, à l’ouest de la Barbade.',
      outcome: [
        'Ils prennent l’argenterie, et une très belle coupe qu’ils montreront plus tard à la ronde. Puis ils mettent le feu au navire et débarquent l’équipage.',
        'Le livre de 1724 ajoute qu’un navire de guerre britannique, le Scarborough, l’attaqua quelques jours plus tard et dut abandonner après des heures de combat. On n’a rien trouvé de tel dans les papiers de la marine, et cela n’a probablement jamais eu lieu.',
      ],
      place:
        'Probable : le journal dit « à Sainte-Lucie ou Saint-Vincent, ou tout près », et le livre dit Saint-Vincent.',
    },
    'saint-kitts': {
      name: 'Saint-Christophe, Saint-Christophe-et-Niévès',
      title: 'Saint-Christophe',
      source: 'Vers le 30 novembre 1717',
      summary: 'Un navire plein de sucre coule devant une forteresse anglaise.',
      story: [
        'Les pirates montent vers le nord, d’île en île. Sur la côte de la Guadeloupe, ils s’emparent d’un navire chargé de sucre blanc.',
        'En mer, une chaloupe rame vers deux grands navires pour leur demander des lettres du pays. Juste à temps, les marins voient une tête de mort sur la poupe.',
      ],
      quest:
        '**Trouvez Saint-Christophe**, une île en forme de têtard, au nord-est des Caraïbes.',
      hint: 'En anglais, elle s’appelle Saint Kitts. Elle se trouve au nord-ouest de la ronde Niévès, avec laquelle elle forme aujourd’hui un pays, et à l’ouest d’Antigua.',
      outcome: [
        'Sous Brimstone Hill, la forteresse de l’île, ils coulent le navire chargé de sucre. Le gouverneur des îles anglaises l’apprend peu après. « Un certain capitaine Teatch » commande, écrit-il, et « on dit qu’il a une femme et des enfants à Londres ». Ils ont « commis un grand nombre de barbaries ».',
        'C’est la seule fois qu’un contemporain parle d’une famille. Personne n’en a jamais trouvé trace.',
      ],
      place:
        'Presque certain : le gouverneur écrivit que le navire fut coulé « juste sous Brimstone Hill ».',
    },
    vieques: {
      name: 'Vieques, Porto Rico',
      title: 'L’île aux Crabes',
      source: '5 décembre 1717',
      summary:
        'Un capitaine qui perd son bétail nous donne la seule description faite par quelqu’un qui l’a rencontré.',
      story: [
        'Henry Bostock transporte des bœufs et des porcs sur son sloop, la Margaret, quand un grand navire et un sloop l’arrêtent. Il doit monter à bord.',
        'Pendant environ huit heures, il voit tout : 36 canons, quelque 300 hommes, beaucoup d’argenterie. Les pirates prennent ses bêtes, ses armes, ses livres et ses instruments, mais ils ne lui font pas de mal.',
      ],
      quest:
        '**Trouvez l’île aux Crabes**, comme les Anglais appelaient une île longue et étroite à l’est de Porto Rico.',
      hint: 'Elle fait environ 30 km de long et appartient à Porto Rico. L’île principale est à une quinzaine de kilomètres à l’ouest, et les îles Vierges commencent à l’est.',
      outcome: [
        'Deux semaines plus tard, Bostock raconte son histoire sous serment. Le capitaine, dit-il, est « un homme grand et maigre avec une barbe très noire qu’il portait très longue ». C’est tout. Il n’a vu ni mèches allumées ni rubans.',
        'Il a aussi dit aux pirates qu’on attendait un pardon du roi pour eux. Ils « semblèrent en faire peu de cas ». L’un de ses propres marins, Robert Bibby, resta avec eux de son plein gré.',
      ],
      place:
        'Presque certain : Bostock dit « au large de Crab Island », et que les pirates demandaient quels marchands se trouvaient sur la côte de Porto Rico. C’était le nom anglais de Vieques.',
    },
    samana: {
      name: 'Baie de Samaná, République dominicaine',
      title: 'Baie de Samaná',
      source: 'Hiver 1717–1718',
      summary:
        'Il parle d’un trésor espagnol, et disparaît pendant trois mois.',
      story: [
        'Les pirates ont dit à Bostock ce qu’ils préparaient. Ils veulent d’abord aller à Hispaniola, la grande île espagnole, pour caréner leur navire.',
        'Ensuite, ils comptent guetter les navires espagnols qui viennent de La Havane après Noël, avec la solde de tous les soldats des îles.',
      ],
      quest:
        '**Trouvez la baie de Samaná**, une longue baie abritée à l’est d’Hispaniola.',
      hint: 'Elle est sur la côte nord-est de la République dominicaine, au sud d’une péninsule étroite et montagneuse. En hiver, les baleines à bosse y viennent.',
      outcome: [
        'S’il est venu ici, il n’a laissé aucune trace. Des navires de guerre britanniques le cherchèrent, et apprirent seulement que deux pirates étaient « descendus le long du nord d’Hispaniola ». L’argent espagnol semble être arrivé à bon port.',
        'Aucun document ne parle plus de lui jusqu’à la fin de mars. Est-il passé à la Jamaïque ? A-t-il réparé son navire tout l’hiver ? Personne ne le sait.',
      ],
      place:
        'Incertain : c’est seulement là qu’on disait qu’il allait. Le chemin d’ici à l’étape suivante est lui aussi une supposition.',
    },
    turneffe: {
      name: 'Atoll de Turneffe, Belize',
      title: 'Turneffe',
      source: '4 ou 5 avril 1718',
      summary:
        'Un sloop prend les pirates pour des amis, et rejoint la flotte.',
      story: [
        'David Herriot a quitté la Jamaïque avec son sloop, l’Adventure, pour aller chercher du bois. Près d’un anneau d’îles basses, il voit un navire à l’ancre et croit que c’est un capitaine qu’il connaît. Puis il voit aussi deux sloops, les prend pour des Espagnols, et fait demi-tour.',
        'Trop tard. Un coup de canon part, et le Revenge se lance à sa poursuite, pavillon noir au vent.',
      ],
      quest:
        '**Trouvez Turneffe**, un grand atoll au large de l’Amérique centrale, couvert de mangroves.',
      hint: 'Il est dans la mer des Caraïbes, à une quarantaine de kilomètres à l’est de Belize City, devant la deuxième plus grande barrière de corail du monde.',
      outcome: [
        'Teach garde l’Adventure, et Herriot avec elle. Israel Hands en devient le capitaine.',
        'Sur le grand navire, Herriot rencontre Stede Bonnet, qui ne commande plus rien. Six mois plus tard, il raconte tout cela à un tribunal, dans l’espoir de sauver sa vie. Beaucoup de ce que nous savons de ce printemps vient de lui.',
      ],
      place:
        'Certain : Herriot nomma les îles sous serment, « à environ dix lieues de la baie du Honduras ».',
    },
    honduras: {
      name: 'Côte du Belize',
      title: 'Baie du Honduras',
      source: '8–12 avril 1718',
      summary:
        'Un navire a osé riposter. Teach vient le brûler, et explique pourquoi.',
      story: [
        'En mars, le Revenge avait attaqué de nuit un grand navire de Boston, le Protestant Caesar. Le capitaine William Wyer riposta pendant trois heures, et les pirates durent le laisser partir.',
        'Il est maintenant à l’ancre devant une côte chaude et marécageuse, et ses hommes chargent du bois de campêche. Le matin du 8 avril, cinq navires apparaissent. Deux portent des pavillons noirs avec des têtes de mort, et trois des pavillons rouges.',
      ],
      quest:
        '**Trouvez la côte où les Anglais coupaient le bois de campêche**, à l’ouest de la baie du Honduras.',
      hint: 'Elle est en Amérique centrale, sur la mer des Caraïbes, là où finit la côte du Mexique. Le petit pays qui s’y trouve aujourd’hui est le seul de la région dont la langue officielle est l’anglais.',
      outcome: [
        'Quand les hommes de Wyer apprennent qui arrive, ils rament tous vers la terre. Trois jours plus tard, Teach fait venir le capitaine et promet de ne pas lui faire de mal. Il tient parole. Ils ont bien fait de fuir, dit-il, car ses hommes le leur auraient fait payer cher.',
        'Mais il doit brûler le navire. À Boston, on a pendu six pirates, alors il brûle tout ce qui vient de là. Le lendemain, le Protestant Caesar part en flammes. Il brûle aussi l’un des sloops, et en laisse partir trois.',
      ],
      place:
        'Incertain sur cette côte : Herriot et Wyer nomment la baie, mais pas le mouillage. Les coupeurs de bois travaillaient le long des rivières du Belize actuel.',
    },
    'grand-cayman': {
      name: 'Grand Cayman, îles Caïmans',
      title: 'Grand Cayman',
      source: 'Avril 1718',
      summary: 'Même un bateau de tortues vaut la peine d’être arrêté.',
      story: [
        'Il faut nourrir plus de trois cents hommes. La flotte repart vers l’est, et passe devant une île plate où presque personne n’habite.',
        'Mais ses plages sont célèbres. Des milliers de tortues y viennent pondre. Les navires les embarquent vivantes, retournées sur le dos : une viande qui se garde des semaines.',
      ],
      quest:
        '**Trouvez Grand Cayman**, une île plate au milieu de l’ouest de la mer des Caraïbes.',
      hint: 'Elle est au sud de Cuba, à environ 300 km au nord-ouest de la Jamaïque. Une large lagune peu profonde occupe son côté nord.',
      outcome: [
        'Ici, ils volent « un petit bateau de tortues », dit Herriot. Il n’y consacre pas un mot de plus.',
        'La vie d’un pirate, c’était surtout cela. Peu de navires portaient de l’or. Ce que voulaient les équipages, c’étaient des vivres, des cordages, des voiles, du rhum, des outils et un médecin.',
      ],
      place:
        'Certain : Herriot et le livre de 1724 nomment tous deux l’île. On ne sait pas ce qu’est devenu le bateau de tortues.',
    },
    havana: {
      name: 'La Havane, Cuba',
      title: 'La Havane',
      source: 'Fin avril 1718',
      summary:
        'Près du port le plus fort des Espagnols, il ramasse un petit sloop, son dernier navire.',
      story: [
        'Tout l’argent du Mexique et du Pérou passe par ce port avant de traverser l’océan. Trois châteaux le gardent, et même une flotte de pirates se tient à distance.',
        'Teach passe son chemin. Mais il ne repart pas les mains vides.',
      ],
      quest:
        '**Trouvez La Havane**, le port où se rassemblaient les navires au trésor espagnols.',
      hint: 'C’est la capitale de Cuba, sur la côte nord-ouest de l’île. L’entrée de son port rond est longue et étroite.',
      outcome: [
        'Près de la ville, la flotte gagne un petit sloop espagnol. « Ils le trouvèrent vide », dit Herriot. Ils l’ont pris de force, dit l’accusation contre Howard. Il ne paie pas de mine, et porte environ huit canons.',
        'Teach commande maintenant quatre navires. En huit semaines, il perdra les deux plus grands. C’est sur le petit sloop espagnol qu’il mourra.',
      ],
      place:
        'Presque certain : Herriot dit « près de La Havane », et l’accusation « près de l’île de Cuba ».',
    },
    wrecks: {
      name: 'Vero Beach, Floride',
      title: 'Les épaves espagnoles',
      source: 'Mai 1718',
      summary:
        'Ici, l’argent repose sous peu d’eau. C’est lui qui a attiré les pirates dans ces mers.',
      story: [
        'Une nuit de juillet 1715, un ouragan jeta toute une flotte espagnole chargée d’or et d’argent sur la côte. Onze navires furent perdus, et un millier de personnes se noyèrent. Des coffres pleins de pièces d’argent étaient éparpillés dans les vagues.',
        'Les Espagnols envoyèrent des plongeurs. Puis des aventuriers vinrent de partout, volèrent les plongeurs et plongèrent eux-mêmes. Beaucoup de pirates de Nassau ont commencé ainsi.',
      ],
      quest:
        '**Trouvez les épaves espagnoles**, sur la longue côte droite de l’est de la Floride.',
      hint: 'Elles sont à environ 200 km au nord de Miami, au sud du cap Canaveral. Aujourd’hui encore, ce rivage s’appelle la côte au Trésor.',
      outcome: [
        'Les pirates s’arrêtent ici en route vers le nord. Trouvèrent-ils encore quelque chose après trois ans ? Personne ne le dit.',
        'Des pièces s’échouent encore sur la plage après les tempêtes. Et en chemin vers la Caroline, la flotte prend trois navires de plus.',
      ],
      place:
        'Probable : Herriot parle des « épaves de Bahama ». La plupart des historiens y voient les navires de 1715. Ils sont dispersés sur une cinquantaine de kilomètres de côte.',
    },
    charleston: {
      name: 'Charleston, Caroline du Sud',
      title: 'Charles Town',
      source: 'Fin mai 1718',
      summary:
        'Avec quatre navires, il ferme le port d’une ville entière. Son prix : un coffre de médicaments.',
      story: [
        'La plus grande ville au sud de Philadelphie vient de traverser une guerre terrible contre les Yamasees. Elle n’a pas de navire de guerre. Fin mai, quatre navires pirates jettent l’ancre devant le port. Ils prennent d’abord le bateau du pilote, puis tous les navires qui entrent ou sortent, huit ou neuf en une semaine.',
        'L’un d’eux est le Crowley, en partance pour Londres avec quelques-unes des personnes les plus connues de la ville. Teach envoie un passager à terre avec un message. Si un coffre de médicaments n’arrive pas, il enverra au gouverneur les têtes de ses prisonniers.',
      ],
      quest:
        '**Trouvez Charles Town**, comme on l’appelait alors, un port sur la côte de la Caroline du Sud.',
      hint: 'Elle est sur une pointe de terre où se rejoignent deux rivières, à peu près à mi-chemin entre Savannah et le cap Fear. Plus tard, les premiers coups de feu de la guerre de Sécession furent tirés dans son port.',
      outcome: [
        'Pendant que le conseil délibère, les pirates venus avec le message se promènent dans les rues, et personne n’ose les toucher. Le coffre est envoyé. Teach laisse partir tout le monde, sans argent et « presque nus », comme s’en plaint le gouverneur.',
        'Pas tout le monde. Sur un navire venu d’Angola, il prend quatorze des esclaves qui sont à bord. Et pourquoi des médicaments ? Peut-être contre la syphilis. Dans l’épave de son navire, on a trouvé une seringue avec des traces de mercure, le remède de l’époque.',
      ],
      place:
        'Certain : le gouverneur l’écrivit à Londres en quelques semaines, et d’autres aussi.',
    },
    beaufort: {
      name: 'Passe de Beaufort, Caroline du Nord',
      title: 'Topsail Inlet',
      source: 'Vers le 10 juin 1718',
      summary:
        'Le grand navire s’échoue. Un accident, ou le meilleur tour de sa vie ?',
      story: [
        'Une semaine plus tard, la flotte atteint une passe entre les îles de sable de la Caroline du Nord. Les trois sloops s’y glissent. Le Queen Anne’s Revenge, bien plus profond, s’échoue sur un banc de sable. Hands vient l’en tirer avec l’Adventure, et s’échoue aussi. Les deux navires sont perdus.',
        'Teach dit à Bonnet d’aller voir le gouverneur et de chercher son pardon. Quand Bonnet revient, Teach est parti, avec le petit sloop espagnol, le butin et les hommes qu’il préfère.',
      ],
      quest: '**Trouvez Topsail Inlet**, comme s’appelait cette passe en 1718.',
      hint: 'Elle est sur la côte de la Caroline du Nord, juste à l’ouest du cap Lookout, à côté de la ville de Morehead City.',
      outcome: [
        'Herriot avait demandé qu’on lui rende son sloop. Au lieu de cela, on le débarqua sur un banc de sable nu avec environ seize autres, sans vivres et sans bateau. Ils attendirent la mort deux nuits et un jour, jusqu’à ce que Bonnet les sauve.',
        'Tout le monde croyait qu’il avait échoué le navire exprès, dit Herriot, pour ne pas avoir à partager. Le maître d’équipage le jura aussi. Mais tous deux parlaient pour sauver leur tête. Bonnet redevint pirate, fut pris, et pendu à Charles Town en décembre.',
      ],
      place:
        'Certain : un capitaine de la marine le rapporta en moins d’un mois. L’épave trouvée ici en 1996 est presque certainement ce navire.',
    },
    bath: {
      name: 'Bath, Caroline du Nord',
      title: 'Bath',
      source: 'Juin 1718',
      summary:
        'L’homme le plus recherché de la côte devient un honnête citoyen, pour quelques semaines.',
      story: [
        'Le roi George a promis de pardonner tout pirate qui se rend. À la lettre, cela ne vaut que pour les crimes d’avant le 5 janvier. Charles Town, c’était en mai.',
        'Mais Charles Eden, le gouverneur de la pauvre Caroline du Nord, n’y regarde pas de trop près. Teach arrive avec une vingtaine d’hommes dans la plus vieille ville de la colonie, et obtient son papier.',
      ],
      quest:
        '**Trouvez la petite ville de Bath**, sur une crique derrière la côte de la Caroline du Nord.',
      hint: 'Elle est sur la rive nord du large fleuve Pamlico, à environ 80 km de la longue chaîne d’îles de sable.',
      outcome: [
        'Un tribunal déclare même que le sloop espagnol volé est à lui. Il l’appelle Adventure, comme celui qu’il a perdu, et vend son sucre et ses étoffes moins cher que les marchands.',
        'Le livre de 1724 lui fait épouser ici une fille de seize ans, sa quatorzième femme, mariée par le gouverneur. Il n’en existe aucun acte. Aucun non plus d’une maison, même si l’on vous montre où elle se trouvait.',
      ],
      place:
        'Presque certain : beaucoup de lettres disent qu’il se rendit au gouverneur de la Caroline du Nord, qui habitait près d’ici. Le jour n’est pas connu.',
    },
    bermuda: {
      name: 'Bermudes',
      title: 'Bermudes',
      source: '22 août 1718',
      summary: 'La vie honnête prend fin quand passent deux navires français.',
      story: [
        'Teach obtient la permission d’aller à l’île danoise de Saint-Thomas, pour demander l’autorisation de piller les navires espagnols. Il redeviendrait ainsi un corsaire en règle.',
        'Il n’y arrive jamais. En plein océan, il rencontre deux navires français qui rentrent de la Martinique. L’un est plein de sucre et de cacao, l’autre est presque vide.',
      ],
      quest:
        '**Trouvez les Bermudes**, un minuscule groupe d’îles seul dans l’Atlantique. Les navires français étaient à l’est.',
      hint: 'Elles sont à environ 1 000 km à l’est de la côte de la Caroline du Nord, la terre la plus proche, et ont la forme d’un hameçon.',
      outcome: [
        'Il met les deux équipages sur le navire vide et les laisse partir. Le plein, il l’emmène chez lui. Là, il jure qu’il l’a trouvé à la dérive, sans âme qui vive à bord et sans papiers.',
        'Le tribunal le croit. Le livre de 1724 dit combien cela rapporta : soixante barriques de sucre au gouverneur, et vingt à son secrétaire, Tobias Knight.',
      ],
      place:
        'Certain que c’était à l’est des Bermudes, le 22 août : le procès de son équipage l’a montré. À quelle distance, on ne le dit pas.',
    },
    ocracoke: {
      name: 'Ocracoke, Caroline du Nord',
      title: 'Ocracoke',
      source: 'Septembre – novembre 1718',
      summary:
        'Du sucre sous une tente, un navire en feu, et un vol de nuit. « Je viens de l’enfer. »',
      story: [
        'Derrière une longue île de sable des Outer Banks, il installe son camp. Les navires de guerre ne peuvent pas le suivre dans ces eaux peu profondes. Une tente abrite le sucre et le cacao. Le navire français est brûlé jusqu’à la ligne d’eau, pour que personne ne puisse le reconnaître.',
        'La nuit du 14 septembre, il remonte le fleuve à la rame pour rendre visite à Tobias Knight, avec quatre de ses hommes et des cadeaux : du chocolat, du sucre et des douceurs. Au retour, il voit une barque près de la rive.',
      ],
      quest:
        '**Trouvez Ocracoke**, une île longue et mince devant la côte de la Caroline du Nord.',
      hint: 'Elle fait partie de la chaîne d’îles de sable devant le Pamlico Sound, au sud-ouest du cap Hatteras. Le village entoure un petit port rond à son extrémité sud.',
      outcome: [
        'Dans la barque se trouvent un marchand, William Bell, son fils et un Amérindien. Teach demande à boire, puis réclame son épée et exige l’argent. Qui êtes-vous, demande Bell. Il vient de l’enfer, répond Teach, et va l’y emmener. Il le frappe si fort que l’épée se brise. Puis il s’en va avec l’argent et une coupe d’argent.',
        'En automne, un autre pirate, Charles Vane, vient lui rendre visite, et ils boivent pendant des jours. En Virginie, le gouverneur Alexander Spotswood apprend que des pirates veulent bâtir un fort ici. Il décide d’y mettre fin, bien que ce ne soit pas sa colonie.',
      ],
      place:
        'Certain : ses propres hommes parlèrent du camp au tribunal. Eux et Bell racontèrent le vol, qui eut lieu en amont du fleuve, près de Bath.',
    },
    'last-fight': {
      name: 'Teach’s Hole, île d’Ocracoke',
      title: 'Le dernier combat',
      source: '22 novembre 1718',
      summary:
        'Deux sloops sans canons arrivent à l’aube. La plupart de leurs hommes sont cachés sous le pont.',
      story: [
        'Spotswood paie deux petits sloops, et la marine fournit une soixantaine d’hommes. Le lieutenant Robert Maynard les commande. Le soir, il trouve l’Adventure à l’ancre derrière l’île. Il y a une vingtaine d’hommes à bord ; ils ont des invités et boivent toute la nuit.',
        'Au matin, les sloops approchent à la rame, car il n’y a pas de vent. Teach lève un verre. « Damnation à qui donne ou demande grâce. » Puis il fait tirer tous ses canons à la fois, chargés de plombs et de vieille ferraille. Une vingtaine de marins tombent.',
      ],
      quest:
        '**Trouvez le lieu du dernier combat.** Vous connaissez déjà l’île. C’était dans l’étroit chenal de son côté intérieur, près de la passe de l’extrémité sud.',
      hint: 'L’île est Ocracoke, dans les Outer Banks de Caroline du Nord. Regardez juste au sud-ouest du village.',
      outcome: [
        'Maynard envoie ses hommes sous le pont. Teach voit un pont presque vide et saute à bord avec les siens. Alors les panneaux s’ouvrent. On se bat au corps à corps pendant environ six minutes, jusqu’à ce que Teach tombe, avec cinq balles et une vingtaine d’entailles dans le corps.',
        'Sur l’Adventure, un pirate noir nommé Caesar attend dans la soute à poudre, une mèche allumée à la main, avec l’ordre de faire sauter tout le monde. Deux prisonniers le retiennent. Dix pirates sont morts, et à peu près autant d’hommes du roi. Maynard fait couper la tête de Teach.',
      ],
      place:
        'Certain : des lettres et les papiers de la marine nomment cette passe. Le chenal s’appelle toujours Teach’s Hole, le trou de Teach.',
    },
    hampton: {
      name: 'Hampton, Virginie',
      title: 'Hampton',
      source: 'Janvier – mars 1719',
      summary:
        'Une tête sur un poteau, et un procès où la parole de quatre témoins ne compte pas.',
      story: [
        'Maynard rentre avec la tête pendue au beaupré. Elle vaut une récompense de cent livres. On la plante sur un poteau à l’embouchure d’une rivière, en avertissement pour tous les navires qui passent.',
        'En mars, ses hommes sont jugés dans la capitale, Williamsburg. Quatre d’entre eux, James Blake, Richard Stiles, James White et Thomas Gates, sont noirs. Ils racontent au tribunal le sucre, le chocolat et la visite nocturne à Tobias Knight.',
      ],
      quest: '**Trouvez Hampton**, le port de Virginie où revint Maynard.',
      hint: 'Elle est là où le fleuve James se jette dans la baie de Chesapeake, en face de Norfolk. C’est l’une des plus anciennes villes anglaises d’Amérique ; elle s’appelait d’abord Kecoughtan.',
      outcome: [
        'Knight se défend en Caroline du Nord. Ces quatre-là ne sont « rien d’autre que des esclaves nègres », dit-il, et selon les lois et coutumes de l’Amérique, leur parole ne vaut rien contre un Blanc. Le conseil le déclare innocent. Les quatre hommes ont alors déjà été pendus.',
        'Combien moururent avec eux, on en débat : treize dans le livre de 1724, six selon un historien qui a lu les papiers de la marine. Israel Hands fut gracié. Spotswood ne fut pas remercié non plus. La Caroline du Nord l’accusa d’avoir violé son territoire.',
      ],
      place:
        'Presque certain pour le retour. Que la tête se soit dressée à l’endroit appelé aujourd’hui Blackbeard’s Point est une tradition.',
    },
  },
}
