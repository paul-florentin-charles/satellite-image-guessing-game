import type { ScenarioTexts } from '../scenario.ts'
import type { AlexanderStop } from './stops.ts'

export const fr: ScenarioTexts<AlexanderStop> = {
  title: 'Alexandre le Grand',
  dates: '356–323 av. J.-C.',
  summary:
    'Chevauchez avec Alexandre, de ses premiers combats d’adolescent aux confins de l’Inde, puis jusqu’à sa mort à Babylone, à 32 ans.',
  intro: [
    'En 356 av. J.-C., un prince naît en Macédoine, un royaume du nord de la Grèce. Quand il meurt, avant ses 33 ans, il règne de l’Adriatique à l’Indus, et n’a jamais perdu une bataille.',
    'Suivez Alexandre tout au long de son voyage, plus de 20 000 km. Lisez chaque épisode, trouvez sur la carte où il vous mène, et regardez la route s’allonger.',
    'C’est de l’histoire, mais racontée tard. Les meilleurs récits qui nous restent, ceux d’Arrien et de Plutarque, datent de plus de 400 ans après, et s’appuient sur des livres de témoins, aujourd’hui perdus. Ils admirent Alexandre, et ne sont pas toujours d’accord. Chaque étape vous dit si son lieu est sûr.',
  ],
  ending: [
    'Son fils n’était pas encore né. En quelques années, ses généraux se disputent l’empire, qui éclate en royaumes où l’on parle grec de l’Égypte à l’Afghanistan. Sa mère, sa femme Roxane et son fils sont tous assassinés.',
    'Son corps est emmené en Égypte, et des empereurs romains viennent le voir à Alexandrie. Depuis, le tombeau a disparu. Plus de cent expéditions l’ont cherché.',
    'Certains se souviennent d’un génie, d’autres des villes qu’il a brûlées et des gens qu’il a vendus. Les auteurs antiques en discutaient déjà.',
  ],
  stops: {
    pella: {
      name: 'Pella, Grèce',
      title: 'Pella',
      source: '356–340 av. J.-C.',
      summary:
        'Alexandre grandit à la cour de son père Philippe, dompte le cheval Bucéphale et a pour maître Aristote.',
      story: [
        'Le roi Philippe II a fait de la Macédoine la première puissance de Grèce. Un jour, un marchand lui propose un splendide cheval noir, Bucéphale, que personne n’arrive à monter. Philippe le renvoie.',
        'Son jeune fils Alexandre a remarqué quelque chose : le cheval a peur de son ombre. Il le tourne vers le soleil, le caresse, et saute sur son dos.',
      ],
      quest:
        '**Trouvez Pella**, la capitale de la Macédoine, dans la plaine à l’ouest de l’actuelle Thessalonique.',
      hint: 'Elle est dans le nord de la Grèce, à environ 40 km au nord-ouest du fond du golfe Thermaïque.',
      outcome: [
        '« Mon fils, cherche un royaume à ta taille, dit Philippe. La Macédoine est trop petite pour toi. » Bucéphale portera Alexandre jusqu’en Inde.',
        'À 13 ans, il reçoit un maître : Aristote, le plus grand philosophe de son temps. Les leçons ont lieu à Miéza, non loin d’ici.',
      ],
      place:
        'Certain : les ruines de la ville, avec son palais et ses mosaïques, se visitent. Elle était alors proche de la mer ; depuis, les rivières ont comblé le golfe.',
    },
    maedi: {
      name: 'Sandanski, Bulgarie',
      title: 'La première campagne',
      source: '340 av. J.-C., 16 ans',
      summary:
        'Régent à 16 ans, Alexandre bat les Maides de Thrace et fonde la première ville à son nom.',
      story: [
        'Philippe part assiéger Byzance et confie le sceau royal à son fils. Alexandre a 16 ans, et gouverne la Macédoine en son absence.',
        'Les Maides, un peuple thrace des montagnes du nord, en profitent pour se révolter. Alexandre n’attend pas son père.',
      ],
      quest:
        '**Trouvez le pays des Maides**, le long du cours moyen du Strymon, qui descend des montagnes de Thrace vers la mer Égée.',
      hint: 'Le fleuve s’appelle aujourd’hui Strouma. Cherchez dans le coin sud-ouest de la Bulgarie, près de la frontière grecque.',
      outcome: [
        'Il les bat, prend leur ville et les en chasse. Il y installe d’autres habitants, et la nomme Alexandropolis, « la ville d’Alexandre ». C’est la première d’une longue série.',
      ],
      place:
        'La région est connue, pas la ville : on ne l’a jamais retrouvée. Certains archéologues la cherchent entre Petrich et Sandanski, où cette image a été prise.',
    },
    chaeronea: {
      name: 'Chéronée, Grèce',
      title: 'Chéronée',
      source: '338 av. J.-C., 18 ans',
      summary:
        'Philippe bat Athènes et Thèbes. Alexandre aurait été le premier à enfoncer le Bataillon sacré.',
      story: [
        'Athènes et Thèbes s’unissent contre Philippe. Leur meilleure troupe est le Bataillon sacré de Thèbes, 300 hommes d’élite qui passent pour invincibles.',
        'Philippe commande lui-même une aile des Macédoniens. Son fils, 18 ans, combat à l’autre, face aux Thébains.',
      ],
      quest:
        '**Trouvez Chéronée**, une petite ville dans la plaine entre Delphes et Thèbes, sur la route de la Grèce centrale.',
      hint: 'Elle est en Béotie, à environ 100 km au nord-ouest d’Athènes, non loin du pied du mont Parnasse.',
      outcome: [
        'On dit qu’Alexandre est le premier à percer les rangs du Bataillon sacré. Ses hommes meurent sur place. Philippe est désormais maître de la Grèce, et veut attaquer l’Empire perse.',
        'Deux ans plus tard, il est assassiné au mariage de sa fille. Alexandre devient roi à 20 ans.',
      ],
      place:
        'Certain : un lion de pierre se dresse toujours sur le champ de bataille, près d’une tombe de 254 squelettes. On y voit souvent les hommes du Bataillon sacré.',
    },
    danube: {
      name: 'Zimnicea, Roumanie',
      title: 'Au-delà du Danube',
      source: '335 av. J.-C., 20 ans',
      summary:
        'Alexandre traverse le Danube en une nuit. Puis il détruit Thèbes, qui s’est révoltée.',
      story: [
        'Les peuples du nord n’ont guère de respect pour le jeune roi. Il franchit le mont Balkan et marche jusqu’au Danube, le plus grand fleuve qu’il connaisse. Sur l’autre rive l’attendent 14 000 guerriers gètes.',
        'Alexandre est pris du désir de passer de l’autre côté. Ses hommes remplissent de foin le cuir de leurs tentes pour en faire des flotteurs, et rassemblent les barques des pêcheurs.',
      ],
      quest:
        '**Trouvez le Danube** là où il coule au nord du mont Balkan, entre la Bulgarie et la Roumanie actuelles.',
      hint: 'Suivez la frontière entre les deux pays, et cherchez près de sa courbe la plus au sud, à mi-chemin environ.',
      outcome: [
        'Plus de 5 000 hommes traversent en une seule nuit et débarquent dans un champ de hauts blés. Les Gètes n’en croient pas leurs yeux, et s’enfuient.',
        'Pendant ce temps, le bruit court en Grèce qu’Alexandre est mort. Thèbes se révolte. Quelques semaines plus tard il est là, et détruit la ville : 6 000 morts, et 30 000 habitants vendus comme esclaves. Aucune autre cité n’ose bouger.',
      ],
      place:
        'Le fleuve est certain, l’endroit est une supposition. Voici un tronçon possible : il y avait près de Zimnicea une forteresse des Gètes et des Daces.',
    },
    granicus: {
      name: 'Rivière Biga, Turquie',
      title: 'Le Granique',
      source: '334 av. J.-C., 21 ans',
      summary:
        'Première victoire sur les Perses. Au bord de la rivière, Cleitos sauve la vie d’Alexandre.',
      story: [
        'Alexandre passe en Asie avec quelque 40 000 hommes. Il va d’abord à Troie, où il honore Achille, son héros, et prend un bouclier sacré dans le temple.',
        'Les gouverneurs perses l’attendent derrière une rivière aux berges escarpées. Il est tard, et son général Parménion lui conseille de camper. Alexandre répond qu’après avoir passé l’Hellespont, il aurait honte de s’arrêter devant un ruisseau.',
      ],
      quest:
        '**Trouvez le Granique**, une rivière qui se jette dans la mer de Marmara, à quelques jours de marche à l’est de Troie.',
      hint: 'Il est dans le nord-ouest de la Turquie, entre les Dardanelles et la presqu’île de Kapıdağ.',
      outcome: [
        'Il entre dans l’eau à cheval, ses plumes blanches bien visibles. Un Perse lève son sabre derrière lui, mais Cleitos, un officier, lui tranche le bras. Retenez ce nom.',
        'La route de l’Asie Mineure est ouverte. Sardes se rend ; Milet et Halicarnasse sont prises après un siège.',
      ],
      place:
        'Presque certain : le Granique est l’actuelle rivière Biga. L’endroit exact du combat est discuté, car son cours a pu changer.',
    },
    gordion: {
      name: 'Yassıhüyük, Turquie',
      title: 'Le nœud gordien',
      source: '333 av. J.-C., 22 ans',
      summary:
        'Qui défera le nœud régnera sur l’Asie. Alexandre y arrive, par l’épée ou par la ruse.',
      story: [
        'Dans la citadelle de Gordion, l’ancienne capitale de la Phrygie, se trouve un très vieux chariot. Son joug est attaché par un nœud d’écorce dont on ne voit ni le début ni la fin.',
        'Celui qui le défera, dit-on, régnera sur l’Asie. Tout le monde regarde Alexandre chercher un bout, et ne pas en trouver.',
      ],
      quest:
        '**Trouvez Gordion**, sur le haut plateau au centre de l’Asie Mineure, là où la route franchit le fleuve Sakarya.',
      hint: 'Elle est à environ 80 km au sud-ouest d’Ankara.',
      outcome: [
        'Selon la plupart des auteurs, il tire son épée et tranche le nœud. D’après Aristobule, qui était avec lui, il a simplement retiré la cheville qui le tenait. La nuit, il y a du tonnerre et des éclairs, et tous y voient l’accord des dieux.',
      ],
      place:
        'Certain : on fouille la citadelle depuis 1900 près du village de Yassıhüyük, au milieu de plus de cent tumulus.',
    },
    issus: {
      name: 'Payas, Turquie',
      title: 'Issos',
      source: '333 av. J.-C., 23 ans',
      summary:
        'Dans une plaine étroite au bord de la mer, Alexandre bat Darius III, qui fuit en abandonnant sa famille.',
      story: [
        'Darius III, le Grand Roi de Perse, vient cette fois en personne, avec une immense armée. Les deux rois se manquent dans les montagnes, et soudain Darius est derrière Alexandre, sur la côte.',
        'Alexandre fait demi-tour. Entre les montagnes et la mer, la plaine est étroite : les Perses ne pourront pas profiter de leur nombre.',
      ],
      quest:
        '**Trouvez le champ de bataille d’Issos**, sur la côte, là où l’Asie Mineure tourne vers la Syrie.',
      hint: 'Il est à l’angle nord-est de la Méditerranée, au fond du golfe d’Alexandrette (İskenderun).',
      outcome: [
        'Alexandre charge droit sur Darius, qui fait tourner son char et s’enfuit. Il laisse son bouclier, son manteau, son arc, et au camp sa mère, sa femme et ses enfants. Alexandre les fait traiter comme des princes.',
        'Plus tard, Darius lui offre des terres et de l’argent contre la paix. Alexandre refuse.',
      ],
      place:
        'La plaine est presque certaine, pas la rivière : les armées se tenaient de part et d’autre du Pinaros, qui est soit l’actuel Deli, soit le Payas, à une dizaine de kilomètres l’un de l’autre.',
    },
    tyre: {
      name: 'Tyr, Liban',
      title: 'Tyr',
      source: '332 av. J.-C., 23 ans',
      summary:
        'La ville-île résiste sept mois, le temps qu’Alexandre construise une chaussée à travers la mer.',
      story: [
        'Les villes de Phénicie ouvrent leurs portes, et les Perses perdent ainsi leur flotte. Une seule refuse de le laisser entrer : Tyr, sur une île aux hautes murailles, à près d’un kilomètre de la côte.',
        'Alexandre n’a pas de flotte pour la prendre. Il décide donc d’y aller à pied, et fait construire une route à travers la mer.',
      ],
      quest:
        '**Trouvez Tyr**, autrefois une île au large de la Phénicie, dans l’actuel Liban.',
      hint: 'Elle est tout au sud du Liban, à environ 20 km de la frontière avec Israël.',
      outcome: [
        'Les Tyriens brûlent ses tours avec un navire en feu. Il élargit la route, fait venir des bateaux de Sidon et de Chypre, et perce la muraille au bout de sept mois. Environ 8 000 Tyriens sont tués, et 30 000 vendus comme esclaves.',
        'Tyr n’est jamais redevenue une île. Le sable s’est accumulé le long de la route, et la ville est maintenant sur une presqu’île.',
      ],
      place:
        'Certain, et visible de l’espace : la langue de terre de l’image s’est formée autour de la chaussée d’Alexandre.',
    },
    alexandria: {
      name: 'Alexandrie, Égypte',
      title: 'Alexandrie',
      source: '331 av. J.-C., 24 ans',
      summary:
        'L’Égypte accueille Alexandre. Il choisit l’emplacement de la plus célèbre des villes à son nom.',
      story: [
        'L’Égypte en a assez des Perses, et se rend sans combat. Alexandre veut fonder une ville grecque au bord de la mer.',
        'En rêve, raconte Plutarque, un vieil homme lui récite un vers d’Homère sur une île nommée Pharos, au large de l’Égypte. Au matin, il s’y rend, et voit une bande de terre entre la mer et une lagune.',
      ],
      quest:
        '**Trouvez Alexandrie**, sur la côte méditerranéenne, au bord ouest du delta du Nil.',
      hint: 'Elle est à environ 180 km au nord-ouest du Caire.',
      outcome: [
        'Il n’y a pas de craie pour tracer les rues, alors on prend de la farine d’orge. Des nuées d’oiseaux viennent tout manger. Mauvais signe ? Non, disent les devins : cette ville nourrira beaucoup de monde.',
        'Ils ont raison. Elle devient l’une des plus grandes villes de l’Antiquité, avec sa bibliothèque et son phare. Alexandre n’en verra jamais une seule maison.',
      ],
      place:
        'Certain : la ville n’a jamais été abandonnée. Pharos est aujourd’hui reliée à la côte.',
    },
    siwa: {
      name: 'Oasis de Siwa, Égypte',
      title: 'L’oracle d’Ammon',
      source: '331 av. J.-C., 24 ans',
      summary:
        'Après une marche dans le désert, le prêtre salue Alexandre comme le fils d’un dieu.',
      story: [
        'Loin dans le désert, une oasis abrite un oracle du dieu Ammon, que les Grecs prennent pour Zeus. Alexandre veut lui poser une question.',
        'Il suit d’abord la côte vers l’ouest, puis s’enfonce dans le désert. Le sable recouvre les traces, et même les guides sont perdus. Deux corbeaux, disent certains, ont montré le chemin.',
      ],
      quest:
        '**Trouvez l’oasis d’Ammon**, au fond du désert, dans l’ouest de l’Égypte.',
      hint: 'Elle est à environ 50 km de la frontière libyenne et 300 km au sud de la Méditerranée, près de grands lacs salés.',
      outcome: [
        'Le prêtre le salue comme le fils de Zeus. Selon une anecdote, c’est un lapsus : il voulait dire « mon garçon » en grec, et s’est trompé de terminaison. L’erreur a plu à Alexandre.',
        'Il n’a jamais raconté ce qu’il avait demandé. Il a seulement dit avoir entendu ce qu’il souhaitait entendre.',
      ],
      place:
        'Certain : les ruines du temple de l’oracle se dressent sur un rocher de l’oasis.',
    },
    gaugamela: {
      name: 'Tel Gomel, Irak',
      title: 'Gaugamèles',
      source: '331 av. J.-C., 25 ans',
      summary:
        'Alexandre trouve une brèche dans l’immense armée de Darius. L’Empire perse est à lui.',
      story: [
        'Darius a rassemblé une nouvelle armée venue de tout son empire, avec des chars aux roues armées de faux, et 15 éléphants. Cette fois, il choisit une vaste plaine, et la fait aplanir pour les chars.',
        'Les auteurs antiques parlent d’un million d’hommes. C’est presque certainement bien trop, mais les 47 000 d’Alexandre sont nettement moins nombreux.',
      ],
      quest:
        '**Trouvez la plaine de Gaugamèles**, au-delà du Tigre, près des ruines de Ninive.',
      hint: 'Elle est dans le nord de l’Irak, entre Mossoul et les premières montagnes du Kurdistan.',
      outcome: [
        'Alexandre part loin sur la droite, et les Perses le suivent, jusqu’à ce qu’une brèche s’ouvre dans leur ligne. Il forme un coin de cavaliers et s’y engouffre, droit sur Darius, qui s’enfuit encore.',
        'Babylone et Suse ouvrent leurs portes. On appelle maintenant Alexandre roi d’Asie.',
      ],
      place:
        'Probable : Tel Gomel est la plus souvent citée de plusieurs collines dans la plaine à l’est de Mossoul. Le nom aurait un rapport avec un chameau.',
    },
    persepolis: {
      name: 'Persépolis, Iran',
      title: 'Persépolis',
      source: '330 av. J.-C., 25 ans',
      summary:
        'Alexandre brûle le palais des rois de Perse. Peu après, Darius est assassiné par les siens.',
      story: [
        'Au cœur de la Perse, les Grands Rois ont bâti une ville de colonnes et d’escaliers, et l’ont remplie de trésors. Il faut des milliers de mulets et de chameaux pour tout emporter.',
        'Les Macédoniens y passent l’hiver. Un soir de beuverie, Thaïs d’Athènes prend la parole : elle aimerait mettre le feu à la maison de Xerxès, qui a jadis brûlé sa ville.',
      ],
      quest:
        '**Trouvez Persépolis**, la ville des rois de Perse, sur une haute plaine des monts Zagros.',
      hint: 'Elle est dans le sud de l’Iran, à environ 60 km au nord-est de Chiraz.',
      outcome: [
        'Alexandre prend une torche et ouvre la marche. C’est ce que dit Plutarque. Pour Arrien, ce n’était pas un caprice mais une vengeance au nom de la Grèce, et peu sage : il brûlait ce qui était déjà à lui.',
        'Il poursuit ensuite Darius vers le nord-est, et le trouve mourant, poignardé par son propre gouverneur, Bessos. Il renvoie le corps pour qu’il soit enterré avec les rois.',
      ],
      place:
        'Certain : la terrasse, les reliefs et quelques colonnes sont toujours là. On a trouvé des traces de l’incendie dans les palais.',
    },
    'hindu-kush': {
      name: 'Col de Khawak, Afghanistan',
      title: 'L’Hindou Kouch',
      source: '329 av. J.-C., 26 ans',
      summary:
        'L’armée franchit les neiges de l’Hindou Kouch pour rattraper Bessos, le meurtrier de Darius.',
      story: [
        'Bessos s’est enfui en Bactriane, au-delà des montagnes, et se fait appeler Grand Roi. Il a dévasté les terres à leur pied, pour que personne ne puisse le suivre.',
        'Alexandre fonde encore une Alexandrie, au nord de l’actuelle Kaboul. Au printemps, dans la neige profonde, il commence l’ascension.',
      ],
      quest:
        '**Trouvez le col de l’Hindou Kouch**, les hautes montagnes entre Kaboul et les plaines d’Asie centrale.',
      hint: 'Il est en haut de la vallée du Panchir, à environ 140 km au nord-est de Kaboul.',
      outcome: [
        'L’armée n’a presque rien à manger, mais elle passe. Bessos brûle ses bateaux sur l’Oxus et fuit plus loin. Bientôt ses propres hommes le livrent, et Alexandre le fait exécuter.',
      ],
      place:
        'Une tradition : on pense le plus souvent au col de Khawak, à 3 848 m. Il y en a d’autres, et aucune preuve.',
    },
    jaxartes: {
      name: 'Khodjent, Tadjikistan',
      title: 'Alexandrie la plus lointaine',
      source: '329 av. J.-C., 27 ans',
      summary:
        'Au bord du Iaxarte, Alexandre bâtit une ville en vingt jours et affronte les cavaliers scythes.',
      story: [
        'Alexandre atteint le Iaxarte, à la limite de l’Empire perse. Au-delà vivent les Scythes, un peuple de cavaliers.',
        'Il veut ici une ville pour garder la frontière : Alexandrie Eschaté, « la plus lointaine ». Mais toute la région se révolte dans son dos.',
      ],
      quest:
        '**Trouvez Alexandrie la plus lointaine**, là où le Iaxarte quitte la vallée de Ferghana.',
      hint: 'Le fleuve est l’actuel Syr-Daria. Cherchez dans le nord du Tadjikistan, à environ 120 km au sud de Tachkent.',
      outcome: [
        'Les murs sont debout en vingt jours. Les Scythes tirent par-dessus le fleuve et se moquent de lui, alors il traverse sur des flotteurs bourrés de foin, comme autrefois sur le Danube, couvert par ses catapultes.',
        'Il gagne, mais l’eau de la région le rend malade. La révolte va le retenir ici deux ans.',
      ],
      place:
        'Presque certain : elle était à Khodjent ou tout près, sur la rive sud du fleuve.',
    },
    maracanda: {
      name: 'Samarcande, Ouzbékistan',
      title: 'La mort de Cleitos',
      source: '328 av. J.-C., 28 ans',
      summary:
        'Dans une querelle d’ivrognes, Alexandre tue Cleitos, qui lui avait sauvé la vie. L’année suivante, il épouse Roxane.',
      story: [
        'Alexandre porte maintenant des habits perses et veut être salué comme un roi perse. Ses vieux soldats n’aiment pas cela.',
        'Lors d’un banquet bien arrosé, des flatteurs le placent au-dessus des héros, et un chanteur se moque d’officiers macédoniens battus au combat. Cleitos, qui lui a sauvé la vie au Granique, se lève : c’est le sang des Macédoniens qui a fait la grandeur d’Alexandre.',
      ],
      quest:
        '**Trouvez Maracanda**, la capitale de la Sogdiane, plus tard une ville célèbre de la route de la soie.',
      hint: 'Elle est dans l’est de l’Ouzbékistan, dans la vallée du Zeravchan.',
      outcome: [
        'Des amis emmènent Cleitos dehors, mais il revient. Alexandre saisit une lance et le transperce. Aussitôt, l’horreur le prend. Il reste des jours couché dans sa tente, sans manger.',
        'En 327, il attaque une forteresse sur un rocher, dont les défenseurs lui conseillent de trouver des soldats ailés. Trois cents hommes grimpent de nuit avec des cordes et des piquets de tente. Parmi les prisonniers se trouve Roxane, et il l’épouse.',
      ],
      place:
        'Certain : l’antique Maracanda est la colline d’Afrasiab, au bord de la ville actuelle. Où se dressait le rocher de Roxane, personne ne le sait.',
    },
    hydaspes: {
      name: 'Rivière Jhelum, Pakistan',
      title: 'Les éléphants de Poros',
      source: '326 av. J.-C., 29 ans',
      summary:
        'Alexandre bat le roi Poros et ses éléphants, puis lui rend son royaume. Bucéphale meurt.',
      story: [
        'Alexandre entre en Inde. Sur l’autre rive de l’Hydaspe, gonflé par la fonte des neiges, se tient le roi Poros, un géant, avec une rangée d’éléphants de guerre. Les chevaux en ont peur : impossible de débarquer.',
        'Nuit après nuit, Alexandre fait faire du bruit à ses hommes le long de la rive, jusqu’à ce que Poros n’y prête plus attention.',
      ],
      quest:
        '**Trouvez l’Hydaspe**, la première des cinq rivières du Pendjab quand on vient de l’ouest.',
      hint: 'Il est dans le nord du Pakistan, à environ 120 km au sud-est d’Islamabad, là où la rivière sort des montagnes.',
      outcome: [
        'Par une nuit d’orage, il traverse en amont, caché par une île. Dans la bataille, les éléphants blessés piétinent amis et ennemis. Poros se bat jusqu’au bout. Comment veut-il être traité ? « En roi. » Alexandre lui rend son royaume, et l’agrandit.',
        'Le vieux Bucéphale meurt ici. Alexandre donne son nom à une ville.',
      ],
      place:
        'La rivière est certaine : c’est l’actuel Jhelum. Le lieu de la traversée est discuté, sur une cinquantaine de kilomètres de rive.',
    },
    hyphasis: {
      name: 'Rivière Beas, Inde',
      title: 'Pas plus loin',
      source: '326 av. J.-C., 30 ans',
      summary:
        'Après huit ans, les soldats refusent d’avancer. Alexandre fait demi-tour.',
      story: [
        'Au-delà de la prochaine rivière, dit-on, s’étendent de riches pays, dont les rois ont des milliers d’éléphants. Alexandre veut continuer, jusqu’au bout du monde.',
        'Ses soldats sont partis depuis huit ans. Il pleut depuis des semaines. Ils se rassemblent dans le camp, et disent qu’ils ne feront plus un pas.',
      ],
      quest:
        '**Trouvez l’Hyphase**, l’une des cinq rivières du Pendjab, le point le plus à l’est qu’Alexandre ait atteint.',
      hint: 'Il est dans le nord-ouest de l’Inde, à l’est de la ville d’Amritsar.',
      outcome: [
        'Alexandre fait un discours. Silence. Il s’enferme trois jours dans sa tente, mais personne ne cède. Il fait enfin consulter les dieux : les signes sont contre la traversée. Les soldats pleurent de joie.',
        'Il fait bâtir douze autels, hauts comme des tours, pour marquer jusqu’où il est venu. Puis il fait demi-tour.',
      ],
      place:
        'La rivière est certaine : c’est le Beas. On n’a jamais retrouvé les autels, et ceci n’est donc qu’un tronçon possible.',
    },
    malli: {
      name: 'Multan, Pakistan',
      title: 'Seul dans la forteresse',
      source: '325 av. J.-C., 30 ans',
      summary:
        'Alexandre saute seul dans une forteresse des Malliens, et une flèche lui perce la poitrine.',
      story: [
        'L’armée descend les rivières vers l’océan, sur une flotte construite pour cela. En chemin, elle attaque les Malliens, qui refusent de se soumettre. Ils sont tués par milliers.',
        'À leur citadelle, l’assaut est trop lent pour Alexandre. Il saisit une échelle et monte le premier. Derrière lui, les échelles cassent. Le voilà sur le mur avec trois hommes, une cible facile.',
      ],
      quest:
        '**Trouvez la ville des Malliens**, dans la plaine où se rejoignent les rivières du Pendjab.',
      hint: 'Elle est au centre du Pakistan, à l’est du Chenab, à environ 300 km au sud-ouest de Lahore.',
      outcome: [
        'Il saute, mais à l’intérieur. Dos au mur, il se bat, jusqu’à ce qu’une flèche traverse sa cuirasse et sa poitrine. Peucestas le couvre avec le bouclier de Troie. Les soldats font irruption, et n’épargnent personne.',
        'L’armée le croit mort. Dès qu’il le peut, il se fait conduire en bateau devant le camp, et lève la main.',
      ],
      place:
        'Vraisemblable, pas certain : on reconnaît le plus souvent la ville dans Multan, l’une des plus anciennes du Pakistan.',
    },
    indus: {
      name: 'Delta de l’Indus, Pakistan',
      title: 'L’océan',
      source: '325 av. J.-C., 31 ans',
      summary:
        'Alexandre atteint l’océan, dont les marées effraient ses hommes, et envoie une flotte vers le golfe Persique.',
      story: [
        'À Patala, le grand fleuve se divise en deux. Alexandre y fait construire un port, et descend l’un des bras.',
        'Soudain, l’eau disparaît, et les navires se retrouvent à sec. Les Macédoniens ne connaissent que la Méditerranée, qui n’a presque pas de marées. Ils ont encore plus peur quand la mer revient.',
      ],
      quest:
        '**Trouvez les bouches de l’Indus**, là où il se jette dans la mer d’Arabie.',
      hint: 'Elles sont dans le sud du Pakistan, juste au sud-est de Karachi.',
      outcome: [
        'Alexandre prend la mer, pour pouvoir dire qu’il l’a fait. Il sacrifie des taureaux à Poséidon, et jette des coupes d’or dans les vagues.',
        'Son ami Néarque longera la côte inconnue jusqu’au golfe Persique. Lui-même ira par la terre.',
      ],
      place:
        'Le delta est certain, mais le fleuve a souvent changé de cours depuis, et la côte s’est déplacée. On ne sait pas où était Patala.',
    },
    gedrosia: {
      name: 'Makran, Pakistan',
      title: 'Le désert de Gédrosie',
      source: '325 av. J.-C., 31 ans',
      summary:
        'Soixante jours de chaleur, de sable et de soif détruisent une grande partie de l’armée.',
      story: [
        'Alexandre choisit le pire chemin du retour : le désert de Gédrosie. Aucune armée, dit-on, n’en est sortie vivante, à part une poignée d’hommes de la reine Sémiramis et de Cyrus. Il veut faire mieux, et ravitailler la flotte.',
        'On marche la nuit à cause de la chaleur. Le sable est profond comme de la neige. Celui qui s’endort est laissé en arrière.',
      ],
      quest:
        '**Trouvez le désert de Gédrosie**, le long de la côte entre l’Indus et l’entrée du golfe Persique.',
      hint: 'Regardez la côte du sud-ouest du Pakistan, près de la frontière iranienne.',
      outcome: [
        'Quand il n’y a presque plus d’eau, des soldats lui en apportent un peu dans un casque. Il la verse par terre devant tous : il ne boira pas s’ils ne peuvent pas boire.',
        'Une nuit, une crue soudaine emporte les femmes et les enfants du camp. Au bout de soixante jours, on atteint Pura. Ce fut pire, écrit Arrien, que tout ce qu’ils avaient enduré en Asie.',
      ],
      place:
        'La région est certaine, pas la route exacte : elle suivait en partie la côte, en partie l’intérieur, jusqu’à Pura, sans doute près de Bampur en Iran.',
    },
    susa: {
      name: 'Suse, Iran',
      title: 'Suse',
      source: '324 av. J.-C., 31 ans',
      summary:
        'Alexandre et quatre-vingts des siens épousent des femmes perses. Quelques mois plus tard, son ami Héphestion meurt.',
      story: [
        'De retour en Perse, Alexandre punit des gouverneurs qui ne s’attendaient pas à le revoir. Puis il donne la plus grande noce de son temps.',
        'Il épouse lui-même une fille de Darius, bien qu’il ait déjà une femme. Son ami le plus proche, Héphestion, épouse la sœur : leurs enfants seront cousins.',
      ],
      quest:
        '**Trouvez Suse**, la capitale d’hiver des rois de Perse, dans la plaine à l’est du Tigre.',
      hint: 'Elle est dans le sud-ouest de l’Iran, à environ 100 km au nord d’Ahvaz.',
      outcome: [
        'Quatre-vingts officiers épousent le même jour de nobles Perses, à la manière perse. Dix mille soldats qui vivent déjà avec des femmes d’Asie reçoivent des cadeaux. Macédoniens et Perses doivent régner ensemble, mais l’idée plaît à peu de gens.',
        'À l’automne, à Ecbatane, Héphestion tombe malade et meurt. Alexandre est fou de douleur.',
      ],
      place:
        'Certain : les ruines sont à côté de la ville de Shush. On y vit depuis plus de 6 000 ans.',
    },
    babylon: {
      name: 'Babylone, Irak',
      title: 'Babylone',
      source: '323 av. J.-C., 32 ans',
      summary:
        'Alexandre prépare la conquête de l’Arabie, mais tombe malade après un banquet, et meurt à 32 ans.',
      story: [
        'Des prêtres de Babylone conseillent à Alexandre de ne pas entrer dans leur ville. Il entre. Des corbeaux tombent morts à ses pieds, et un inconnu s’assoit sur son trône. On voit partout de mauvais présages.',
        'Il fait déjà d’autres projets : une flotte, un port, une campagne en Arabie. Puis il passe deux nuits à boire chez un ami, Médios, et se sent fiévreux.',
      ],
      quest:
        '**Trouvez Babylone**, la grande ville de l’Euphrate où le voyage prend fin.',
      hint: 'Elle est en Irak, à environ 85 km au sud de Bagdad.',
      outcome: [
        'La fièvre ne passe pas. Quand il ne peut plus parler, les soldats exigent de le voir. Ils défilent un par un devant son lit, et il salue chacun d’un mouvement de la tête ou des yeux.',
        'À qui laisse-t-il son empire ? « Au plus fort », aurait-il répondu. Il meurt en juin 323, avant ses 33 ans.',
      ],
      place:
        'Certain : une tablette d’argile babylonienne note même la mort du roi. On n’en connaît pas la cause : on a proposé le paludisme, la typhoïde, le vin ou le poison.',
    },
  },
}
