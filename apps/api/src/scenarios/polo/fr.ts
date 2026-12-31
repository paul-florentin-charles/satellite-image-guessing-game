import type { ScenarioTexts } from '../scenario.ts'
import type { PoloStop } from './stops.ts'

export const fr: ScenarioTexts<PoloStop> = {
  title: 'Les voyages de Marco Polo',
  dates: '1271–1298',
  summary:
    'Quittez Venise à 17 ans et rentrez 24 ans plus tard : par la route de la soie jusqu’à la cour de Kubilai Khan, à travers la Chine comme son envoyé, puis par les mers de l’Inde.',
  intro: [
    'En 1271, trois marchands quittent Venise : Niccolò Polo, son frère Maffeo et son fils Marco, qui a environ 17 ans. Ils vont à l’autre bout du monde connu, à la cour de Kubilai Khan, souverain des Mongols et maître d’une part croissante de la Chine.',
    'Suivez Marco jusque-là, dans deux voyages à travers la Chine, puis chez lui par la mer. Lisez chaque partie du récit, trouvez sur la carte où elle vous mène, et regardez les routes s’allonger, d’une couleur par voyage.',
    'Nous savons tout cela par un seul livre, que Marco dicta à un écrivain, Rustichello de Pise. L’original est perdu, et environ 150 copies diffèrent entre elles. Il mêle ce qu’il a vu et ce qu’il a entendu, et dit rarement lequel des deux. Quelques historiens doutent qu’il soit jamais allé en Chine. La plupart le croient, car il savait des choses qu’aucun autre voyageur n’a notées. Chaque étape vous dit à quel point elle est sûre.',
  ],
  ending: [
    'Marco fut libéré en 1299 et rentra chez lui. Il épousa Donata Badoer, eut trois filles avec elle, et fit du commerce à Venise jusqu’à la fin de sa vie. À sa mort, en janvier 1324, il laissa de l’argent à un serviteur qu’il appelait Pierre le Tartare, et lui rendit la liberté.',
    'Beaucoup ne le croyaient pas. On racontait, peu après sa mort, que ses amis lui avaient demandé, sur son lit de mort, de retirer du livre ce qui n’était pas vrai. Il répondit qu’il n’avait pas dit la moitié de ce qu’il avait réellement vu.',
    'Le livre fut copié dans toute l’Europe. En 1375, ses noms remplissaient l’est de l’Atlas catalan, et Christophe Colomb le lut en écrivant des notes dans les marges. Il cherchait le pays du Grand Khan quand il trouva l’Amérique.',
  ],
  travellers: [
    'Vers le Grand Khan, 1271–1275',
    'Envoyé dans le Sud-Ouest',
    'Le Sud opulent',
    'Le retour, vers 1291–1298',
  ],
  stops: {
    venice: {
      name: 'Venise, Italie',
      title: 'Venise',
      source: '1271',
      summary:
        'Marco, environ 17 ans, part avec un père et un oncle qu’il ne connaît que depuis deux ans.',
      story: [
        'Marco avait 15 ans quand il vit son père pour la première fois. Niccolò et Maffeo Polo étaient partis pour affaires avant sa naissance, et avaient été absents de longues années. Sa mère était morte entre-temps.',
        'Les deux frères revenaient avec une histoire incroyable. Ils étaient allés à la cour du Grand Khan. Il leur avait donné une tablette d’or, qui ouvrait toutes les routes de son empire, et une lettre pour le pape : il demandait cent hommes savants, pour défendre la foi chrétienne.',
      ],
      quest: '**Trouvez Venise**, une ville bâtie sur les îles d’une lagune.',
      hint: 'Elle est à l’extrémité nord de la mer Adriatique, près des embouchures du Pô et de la Piave.',
      outcome: [
        'Il n’y a pas de pape à qui remettre la lettre : le dernier est mort, et depuis plus de deux ans les cardinaux se disputent au sujet du suivant. Les frères ne veulent pas faire attendre le Khan plus longtemps.',
        'Ils prennent donc la mer sans réponse. Cette fois, ils emmènent Marco.',
      ],
      place:
        'Certain : il était citoyen de Venise, comme le montre son testament. La maison de la famille était près du Rialto.',
    },
    acre: {
      name: 'Acre, Israël',
      title: 'Acre',
      source: '1271',
      summary:
        'Dans le dernier grand port des croisés, un ami des Polo va devenir pape sans le savoir.',
      story: [
        'Le premier port d’Orient est la principale ville que tiennent encore les croisés. Un homme d’Église y habite, que les frères connaissent de leur dernier voyage : Thibaud de Plaisance.',
        'Le Khan a aussi demandé de l’huile de la lampe qui brûle au Saint-Sépulcre. Les Polo vont en chercher à Jérusalem, et reviennent. Thibaud écrit des lettres pour expliquer pourquoi ils arrivent sans réponse du pape.',
      ],
      quest:
        '**Trouvez Acre**, un vieux port fortifié sur la côte de la Terre sainte.',
      hint: 'La ville est au bout nord d’une large baie, en face de Haïfa.',
      outcome: [
        'Ils viennent de partir quand les cardinaux font enfin leur choix. Le nouveau pape est Thibaud lui-même, qui prend le nom de Grégoire X.',
        'Vingt ans plus tard, en 1291, les Mamelouks d’Égypte prennent cette ville, et les croisés perdent la Terre sainte.',
      ],
      place:
        'Certain : le livre nomme la ville plusieurs fois, et Thibaud s’y trouvait quand il fut élu.',
    },
    ayas: {
      name: 'Yumurtalık, Turquie',
      title: 'Ayas',
      source: 'Fin 1271',
      summary:
        'Deux moines doivent les accompagner en Chine. Ils ne dépassent pas le premier port.',
      story: [
        'Dans le royaume chrétien de Petite-Arménie, un port reçoit toutes les épices et les soies venues d’Orient. Qui veut voyager vers l’intérieur part d’ici, dit le livre.',
        'C’est ici que les Polo apprennent la nouvelle au sujet de leur ami. Le roi d’Arménie leur prête une galère pour retourner le voir. Le nouveau pape ne peut pas envoyer cent savants. Il envoie deux moines.',
      ],
      quest:
        '**Trouvez Ayas**, aujourd’hui une petite station balnéaire turque avec les ruines d’un château dans l’eau.',
      hint: 'Elle est à l’angle nord-est de la Méditerranée, du côté ouest du golfe d’Alexandrette, à environ 40 km d’Adana.',
      outcome: [
        'Ils sont à peine revenus que le sultan d’Égypte envahit l’Arménie. Les moines ont si peur qu’ils remettent toutes leurs lettres et leurs cadeaux aux Polo, et font demi-tour.',
        'Les trois Vénitiens continuent seuls. Le voyage leur prendra trois ans et demi.',
      ],
      place:
        'Presque certain : Ayas, ou Laiazzo pour les Italiens, est un ancien nom de cette ville.',
    },
    tabriz: {
      name: 'Tabriz, Iran',
      title: 'Tabriz',
      source: 'Vers 1272',
      summary:
        'Au grand marché de Perse, des marchands d’Inde, de Bagdad et de Gênes échangent soie, or et perles.',
      story: [
        'La route mène en Perse par les montagnes d’Arménie. Le pays appartient à l’Ilkhanat, l’empire de la famille du Khan à l’ouest.',
        'Son plus grand marché est une ville entourée de jardins pleins de fruits. On y tisse la soie et l’or, et on y achète des pierres précieuses. Marco remarque qui y vit ensemble : des musulmans, des Arméniens, des Géorgiens, et des chrétiens d’Orient qu’il appelle nestoriens.',
      ],
      quest:
        '**Trouvez la ville de Tauris**, comme on disait en Europe, dans le nord-ouest de la Perse.',
      hint: 'Elle est dans une vallée entre des lignes de montagnes rougeâtres, à l’est du grand lac salé d’Ourmia.',
      outcome: [
        '« C’est une ville où les marchands font de grands profits », dit le livre. Pour un Vénitien, il n’y a pas de plus bel éloge. Les Génois, les grands rivaux de Venise, y sont déjà.',
        'Marco repassera par la Perse plus de vingt ans plus tard, avec une princesse.',
      ],
      place:
        'Presque certain : la ville est bien décrite et facile à reconnaître. On ne sait pas s’il la vit à l’aller, ou seulement au retour.',
    },
    hormuz: {
      name: 'Ancienne Ormuz, près de Minab, Iran',
      title: 'Ormuz',
      source: 'Vers 1272',
      summary:
        'Les Polo atteignent l’océan, regardent les navires, et semblent préférer le désert et les plus hautes montagnes du monde.',
      story: [
        'De Perse, on peut aller en Chine par la mer. Les Polo descendent vers le sud pendant des semaines, à travers des déserts, puis jusqu’à une plaine brûlante pleine de dattiers, d’oiseaux et de brigands.',
        'Sur la côte, ils trouvent un port où les navires de l’Inde déchargent épices, perles et défenses d’éléphants. Le soleil est terrible. Quand un marchand étranger meurt ici, le roi prend tout ce qu’il possède.',
      ],
      quest:
        '**Trouvez l’ancien port du royaume**, sur le continent, là où une rivière atteint la mer.',
      hint: 'Il est à l’entrée étroite du golfe Persique, du côté nord, près de la ville de Minab. L’île célèbre est un peu à l’ouest.',
      outcome: [
        'Les navires sont « de bien mauvaise sorte, et beaucoup se perdent ». Leurs planches sont cousues avec une corde en fibre de noix de coco, car il n’y a pas de clous de fer. Des chevaux sont debout sur la cargaison, en route pour l’Inde.',
        'Le livre ne dit pas pourquoi ils font demi-tour. Peut-être à cause de ces navires. Ils repartent vers le nord, et prennent le chemin de terre.',
      ],
      place:
        'Presque certain pour la ville. Ses ruines sont aujourd’hui à l’intérieur des terres, car la rivière a comblé le chenal. Vers 1300, les habitants partirent pour l’île qui porte maintenant ce nom.',
    },
    balkh: {
      name: 'Balkh, Afghanistan',
      title: 'Balkh',
      source: 'Vers 1273',
      summary:
        'Une noble ville est en ruine, cinquante ans après le passage des Mongols.',
      story: [
        'Pendant des semaines, ils traversent les déserts de l’est de la Perse. Puis ils arrivent dans une ville qui fut parmi les plus grandes d’Asie. Les Grecs l’appelaient Bactres, et l’on dit qu’Alexandre le Grand y épousa la fille de Darius.',
        'En 1220 vint Gengis Khan, le grand-père de l’homme vers qui ils voyagent.',
      ],
      quest:
        '**Trouvez Bactres**, une vieille ville aux remparts ronds dans la plaine du nord de l’Afghanistan.',
      hint: 'Elle est à environ 20 km au nord-ouest de Mazar-e-Charif, là où finissent les montagnes et où commence la plaine de l’Amou-Daria.',
      outcome: [
        'Les palais de marbre sont encore là, en ruine. Au-delà de la ville, ils chevauchent douze jours sans voir une maison : les gens ont fui dans les montagnes à cause des brigands et des armées.',
        'Le livre le raconte sans un mot contre les Mongols. Marco allait travailler pour eux pendant dix-sept ans.',
      ],
      place:
        'Presque certain : le nom, les ruines et la suite du chemin correspondent. Le mariage est une légende : Alexandre épousa Roxane près d’ici, et la fille de Darius à Suse.',
    },
    pamir: {
      name: 'Monts du Pamir, Tadjikistan et Afghanistan',
      title: 'Le toit du monde',
      source: 'Vers 1273–1274',
      summary:
        'Sur la plus haute plaine dont il ait entendu parler, le feu brûle mal et aucun oiseau ne vole.',
      story: [
        'La route monte le long du fleuve Oxus, par l’étroit pays du Wakhan. Puis elle grimpe encore trois jours, « à une telle hauteur qu’on dit que c’est le lieu le plus haut du monde ».',
        'Entre deux montagnes s’étend un lac, et une rivière en sort à travers les meilleurs pâturages qui soient. Une bête maigre y engraisse en dix jours. Des moutons sauvages y vivent, aux cornes longues de six paumes.',
      ],
      quest:
        '**Trouvez le lac sur la haute plaine** où naît une branche du fleuve Oxus.',
      hint: 'Regardez l’extrême nord-est de l’Afghanistan, à la frontière du Tadjikistan. Le lac est à plus de 4 000 m d’altitude.',
      outcome: [
        'Pendant douze jours, ils ne voient ni maison ni verdure. Il fait si froid qu’aucun oiseau ne vole. Le feu est moins vif que d’habitude, dit Marco, et cuit mal les aliments.',
        'Il accuse le froid. En fait, c’est l’altitude : là-haut, l’eau bout à une température plus basse. Les moutons aux longues cornes portent aujourd’hui son nom dans la science, Ovis ammon polii.',
      ],
      place:
        'Presque certain pour la région. On ne sait pas laquelle des deux vallées il prit, ni donc quel lac il vit. Le lac Zorkoul, montré ici, convient bien.',
    },
    kashgar: {
      name: 'Kachgar, Chine',
      title: 'Kachgar',
      source: 'Vers 1274',
      summary:
        'Descendu des montagnes, il atteint la première grande oasis des terres du Grand Khan.',
      story: [
        'De l’autre côté des montagnes s’étend un désert grand comme l’Allemagne. La route de la soie en fait le tour, d’une oasis à l’autre.',
        'La première et la plus belle a des jardins, des vignes et des champs de coton. Ses marchands voyagent dans le monde entier. Marco ne les aime pas : il les dit avares, et trouve qu’ils mangent et boivent mal.',
      ],
      quest:
        '**Trouvez la porte occidentale de la Chine**, une oasis au pied des montagnes.',
      hint: 'C’est la ville la plus à l’ouest de la Chine, là où les montagnes du Kirghizistan et du Tadjikistan rencontrent le désert du Taklamakan.',
      outcome: [
        'À partir d’ici, le pays appartient au Grand Khan. Les gens sont musulmans, dit le livre, et il y a des chrétiens qui ont leurs propres églises.',
        'Les Polo prennent la route du sud. Elle passe par Yarkand et Khotan, où l’on cherche du jade dans les rivières.',
      ],
      place:
        'Presque certain : le nom a à peine changé, et la ville est sur la seule route qui convienne.',
    },
    lop: {
      name: 'Désert de Lop, Chine',
      title: 'Le désert de Lop',
      source: 'Vers 1274',
      summary:
        'Pendant un mois, ils traversent un désert où des esprits appellent les voyageurs par leur nom.',
      story: [
        'Dans la dernière ville avant le désert, chacun se repose une semaine et achète des vivres pour un mois. Là-bas, il n’y a rien à manger, pas même des bêtes sauvages. Il y a de l’eau en 28 endroits environ, pour cinquante ou cent personnes à la fois.',
        'Celui qui reste en arrière la nuit entend des voix. Elles ressemblent à celles de ses amis, l’appellent par son nom et l’entraînent jusqu’à ce que personne ne le retrouve jamais. Même de jour, on entend des tambours et de la musique dans l’air.',
      ],
      quest:
        '**Trouvez le grand désert** entre les oasis de l’ouest et les premières villes de Chine.',
      hint: 'Il est à l’est du Taklamakan. Cherchez le lit sec d’un immense lac salé, dont les anciens rivages dessinent une oreille vue du ciel.',
      outcome: [
        'Les voyageurs restent donc groupés. Ils attachent des clochettes à leurs bêtes, et avant de dormir ils posent un signe qui montre la direction du lendemain.',
        'Après trente jours, ils en sortent. Les bruits, d’ailleurs, sont réels : quand du sable sec glisse sur les dunes, il peut bourdonner, et même gronder comme un tambour.',
      ],
      place:
        'Presque certain pour le désert. Le lac s’est asséché au XXe siècle. On ne connaît pas son chemin exact. Il passait sans doute au sud du lac.',
    },
    dunhuang: {
      name: 'Dunhuang, Chine',
      title: 'La ville du sable',
      source: 'Vers 1274',
      summary:
        'Au bout du désert, il rencontre le bouddhisme, avec plus de temples et de statues qu’il ne peut en compter.',
      story: [
        'Après trente jours de désert vient une île verte. Ici se rejoignent les routes qui contournent le désert, et ici commence la Chine.',
        'La ville est pleine de monastères et d’« idoles de toutes sortes ». Au nouvel an, les parents amènent un mouton devant la statue, pour protéger leurs enfants. Ils le font cuire, le posent devant elle et prient. Puis ils le remportent et le mangent en famille.',
      ],
      quest:
        '**Trouvez Sachiu, la ville du sable**, une oasis au bord de hautes dunes.',
      hint: 'Elle est tout à l’ouest de la province du Gansu. Les dunes commencent juste au sud de la ville.',
      outcome: [
        'Tout près, des moines ont creusé des centaines de grottes dans une falaise, et les ont peintes pendant près de mille ans : les grottes de Mogao. Le livre n’en parle pas.',
        'Marco en dit plus sur les funérailles. Les morts attendent des mois à la maison, jusqu’à ce qu’un astrologue trouve le bon jour. Alors on les brûle avec des figures en papier, serviteurs, chameaux et chevaux, qui seront réelles dans l’autre monde.',
      ],
      place:
        'Presque certain : Sachiu est Shazhou, « district du sable », le nom de la ville à l’époque.',
    },
    zhangye: {
      name: 'Zhangye, Chine',
      title: 'Campichu',
      source: 'Vers 1274',
      summary:
        'Dans une ville aux bouddhas géants dorés, les Polo restent toute une année.',
      story: [
        'La route passe entre des montagnes enneigées et le désert, par un couloir large de quelques dizaines de kilomètres seulement. En son milieu se trouve la capitale de la province.',
        'Les chrétiens y ont trois très belles églises. Les bouddhistes ont de nombreux temples, avec d’immenses statues couvertes d’or. Les plus grandes sont couchées sur le côté, entourées de figures plus petites qui semblent les adorer.',
      ],
      quest:
        '**Trouvez Campichu**, l’ancienne capitale au milieu du couloir du Gansu.',
      hint: 'C’est une oasis verte à environ 500 km au sud-est de la ville du sable, avec les monts Qilian au sud.',
      outcome: [
        'Le livre dit que Maffeo et Marco vécurent ici une année entière, en mission. Il ne dit ni laquelle, ni quand.',
        'Un bouddha couché d’environ l’an 1100 est toujours là. Il mesure plus de 30 mètres, et c’est peut-être l’un de ceux que vit Marco.',
      ],
      place:
        'Presque certain : Campichu est Ganzhou, l’ancien nom de la ville, et la statue couchée est toujours là. L’année passée ici pourrait aussi appartenir à un voyage ultérieur.',
    },
    shangdu: {
      name: 'Shangdu (Xanadu), Mongolie-Intérieure, Chine',
      title: 'Le palais d’été',
      source: 'Été 1275',
      summary:
        'Après trois ans et demi, ils s’agenouillent devant le Grand Khan, qui demande qui est ce jeune homme.',
      story: [
        'Le Khan apprend leur venue, et envoie des gens à leur rencontre à quarante jours de route. Il passe les mois chauds dans la steppe de Mongolie, dans un palais de marbre aux salles dorées.',
        'Tout autour, un mur protège un parc avec des ruisseaux, des prés et des cerfs. Un second palais s’y dresse, fait de bambou et tenu par deux cents cordes de soie. On peut le démonter comme une tente.',
      ],
      quest:
        '**Trouvez la capitale d’été de Kubilai Khan**, des remparts carrés dans la steppe déserte.',
      hint: 'Elle est à environ 270 km au nord de Pékin, en Mongolie-Intérieure. Du ciel, on voit encore les lignes des remparts.',
      outcome: [
        'Ils s’agenouillent et remettent les lettres et l’huile sainte. « Qui est avec vous ? » demande le Khan. « Mon fils, et votre serviteur », dit Niccolò. « Qu’il soit le bienvenu lui aussi. »',
        'Un jour de 1797, le poète anglais Coleridge lut un texte sur ce lieu, s’endormit et rêva un poème : « À Xanadu, Kubla Khan fit bâtir un majestueux palais de plaisir ».',
      ],
      place:
        'Presque certain : les ruines correspondent à sa description, et sont au patrimoine mondial. Le livre appelle Kemenfu le lieu de la première rencontre, un nom plus ancien du même endroit.',
    },
    khanbaliq: {
      name: 'Pékin, Chine',
      title: 'Khanbaliq',
      source: 'À partir de 1275',
      summary:
        'Dans la nouvelle capitale du Khan, tout est plus grand qu’à Venise, et l’on paie avec du papier.',
      story: [
        'L’hiver, le Khan vit dans sa nouvelle capitale, « la ville du Khan ». Les rues sont si droites qu’on voit d’une porte à l’autre, et les quartiers sont disposés comme les cases d’un échiquier.',
        'Ce qui étonne le plus le marchand, c’est la monnaie. Le Khan la fait fabriquer avec l’écorce des mûriers, et la fait marquer d’un sceau rouge. Elle ne lui coûte rien, et il achète avec elle or, argent et perles. Qui la refuse, ou l’imite, risque sa vie.',
      ],
      quest:
        '**Trouvez la capitale d’hiver du Khan**, aujourd’hui la capitale d’un pays bien plus grand.',
      hint: 'Elle est au bord nord de la grande plaine de Chine, avec des montagnes au nord et à l’ouest, à environ 150 km de la mer.',
      outcome: [
        'Marco apprend les coutumes et les langues de la cour. Il remarque autre chose : les autres envoyés, à leur retour, ne parlent que de leur mission, et le Khan les traite de sots. Il préférerait entendre parler de pays étranges.',
        'Alors, à chaque voyage, Marco retient tout ce qui est nouveau ou curieux. Il devient ainsi le conteur préféré du Khan, et plus tard cela remplira son livre.',
      ],
      place:
        'Certain pour la ville : son plan se voit encore dans les rues de Pékin. Le palais était là où fut bâtie plus tard la Cité interdite.',
    },
    xian: {
      name: 'Xi’an, Chine',
      title: 'Kenjanfu',
      source: 'Vers 1277–1280',
      summary:
        'Lors de sa première mission, il franchit un pont célèbre et arrive dans une ville de soie qui régna jadis sur la Chine.',
      story: [
        'Le Khan envoie le jeune homme en mission dans un pays à six mois de route. Au sud de la capitale, il franchit un pont de marbre bordé de lions de pierre, et pense qu’il n’a pas d’égal au monde.',
        'Après des semaines parmi les mûriers et les vers à soie, il atteint une grande ville qui fut le siège de rois puissants. Un fils du Khan, Mangalai, y règne maintenant.',
      ],
      quest:
        '**Trouvez Kenjanfu**, une ancienne capitale d’empereurs dans la vallée de la rivière Wei.',
      hint: 'Elle est dans la province du Shaanxi, juste au nord des monts Qinling. Son rempart forme toujours un rectangle parfait.',
      outcome: [
        'On tisse ici la soie et l’or, et l’on fabrique l’équipement de l’armée. Hors de la ville se trouve le palais du prince, aux salles peintes d’or. Il gouverne bien et est aimé, dit le livre.',
        'Ce qu’il ne dit pas : 1 500 ans plus tôt, le premier empereur de Chine fut enterré près d’ici, avec une armée d’argile. Personne ne connaissait ces soldats. On les découvrit en 1974.',
      ],
      place:
        'Presque certain : Kenjanfu est Jingzhao, le nom de la ville à l’époque, et le prince est connu aussi par des livres chinois. Les dates de ce voyage sont une supposition.',
    },
    chengdu: {
      name: 'Chengdu, Chine',
      title: 'Sindafu',
      source: 'Vers 1277–1280',
      summary:
        'Derrière les montagnes se trouve une ville de canaux, avec un pont couvert plein de boutiques.',
      story: [
        'Pendant vingt jours, il traverse des montagnes boisées. Puis le pays s’ouvre, et une plaine riche s’étend devant lui.',
        'Un roi partagea jadis sa capitale entre ses trois fils, chacun avec son propre rempart. Au milieu coule un fleuve si large, dit le livre, qu’on dirait une mer, avec plus de navires que personne ne le croirait chez lui.',
      ],
      quest:
        '**Trouvez Sindafu**, la capitale du Sichuan, dans une plaine entourée de montagnes.',
      hint: 'Elle est à environ 600 km au sud-ouest de l’étape précédente. À l’ouest, le pays monte tout droit vers le Tibet.',
      outcome: [
        'Sur le fleuve passe un pont au toit peint, sur des colonnes de marbre. Le matin, on y monte des boutiques en bois, et le soir on les démonte. Le péage du Khan rapporte mille pièces d’or par jour.',
        'Plus loin, la guerre a vidé le pays, et des tigres rôdent. La nuit, les voyageurs jettent du bambou vert au feu : il éclate si fort qu’aucune bête n’approche, et qu’il faut couvrir les oreilles des chevaux.',
      ],
      place:
        'Presque certain : le nom et la plaine correspondent. Les rivières de la ville sont bien plus petites aujourd’hui, mais il y existe encore des ponts à boutiques.',
    },
    kunming: {
      name: 'Kunming, Chine',
      title: 'Yachi',
      source: 'Vers 1277–1280',
      summary:
        'Dans une province conquise peu avant, on paie avec des coquillages et l’on mange de la viande crue à l’ail.',
      story: [
        'Il arrive maintenant dans l’extrême sud-ouest, que Kubilai conquit lui-même avant d’être empereur. Un petit-fils du Khan y règne.',
        'Les gens ont de bons chevaux et du sel tiré de puits profonds. Musulmans, bouddhistes et quelques chrétiens vivent dans la capitale. Près d’elle s’étend un grand lac, plein des meilleurs poissons du monde.',
      ],
      quest:
        '**Trouvez Yachi**, une ville à l’extrémité nord d’un long lac, dans les hautes terres du Yunnan.',
      hint: 'C’est aujourd’hui la capitale du Yunnan, à près de 1 900 m d’altitude. Le lac au sud s’appelle Dian.',
      outcome: [
        'Ici, même le papier-monnaie ne sert guère. On paie avec des cauris, de petits coquillages blancs venus de la mer lointaine : quatre-vingts pour un peu d’argent.',
        'C’est l’une des meilleures preuves que Marco fut vraiment en Chine. Des documents et des trouvailles de l’époque lui donnent raison, et aucun autre auteur étranger n’en parle avec autant de précision.',
      ],
      place:
        'Presque certain : les spécialistes s’accordent à reconnaître Yachi dans Kunming, à cause du lac et du chemin qui y mène.',
    },
    dali: {
      name: 'Dali, Chine',
      title: 'Carajan',
      source: 'Vers 1277–1280',
      summary:
        'Dans les rivières d’un ancien royaume, il y a de l’or, et des serpents capables d’avaler un homme.',
      story: [
        'Dix jours plus à l’ouest se trouve une autre capitale, entre un lac et un mur de montagnes. Jusqu’en 1253, des rois y régnèrent. Puis l’armée de Kubilai franchit les montagnes.',
        'Il y a tant d’or dans les rivières qu’on le cède pour six fois son poids en argent seulement.',
      ],
      quest:
        '**Trouvez l’ancienne capitale du royaume**, sur la rive ouest d’un lac en forme d’oreille.',
      hint: 'Elle est dans l’ouest du Yunnan, à environ 250 km de l’étape précédente. Il y a souvent de la neige sur les montagnes derrière elle.',
      outcome: [
        'Puis le livre décrit un monstre : long de dix pas, épais comme un tonneau, avec deux pattes courtes, des griffes de lion, et une gueule capable d’avaler un homme entier. Le jour il fuit la chaleur, la nuit il va boire. Les chasseurs enterrent des lames sur sa trace.',
        'C’était très probablement un crocodile. Il lui donne deux pattes de moins, alors peut-être en a-t-il seulement entendu parler. On le chassait pour son fiel, un remède qui valait cher.',
      ],
      place:
        'Presque certain : Carajan était le nom de toute la province, et ceci son ancienne capitale. Il parle ensuite de la Birmanie, mais il n’est pas clair qu’il y soit allé.',
    },
    yangzhou: {
      name: 'Yangzhou, Chine',
      title: 'Yanju',
      source: 'Vers 1282–1285',
      summary:
        'Marco gouverna cette riche ville pendant trois ans, dit le livre. La plupart des historiens en doutent.',
      story: [
        'En 1279, Kubilai bat la dernière flotte de la dynastie Song, et toute la Chine est à lui. Le Sud est plus riche que tout ce qu’il y a au nord. On y va par le Grand Canal, où des milliers de bateaux portent du riz et du sel.',
        'Près du Yangtsé se trouve une ville qui en a 27 autres sous elle. Les gens y vivent du commerce, et de la fabrication d’armures et de selles pour l’armée.',
      ],
      quest:
        '**Trouvez Yanju**, là où le Grand Canal rejoint le grand fleuve Yangtsé.',
      hint: 'Elle est sur la rive nord du Yangtsé, à environ 70 km au nord-est de Nankin.',
      outcome: [
        '« Messire Marco Polo lui-même gouverna cette ville trois années entières, par ordre du Grand Khan. » C’est la phrase la plus hardie du livre.',
        'Les listes des gouverneurs sont conservées, et il n’y figure pas. Peut-être eut-il une charge plus modeste, ou quelqu’un copia-t-il mal un mot. Il en sait long sur le sel et ses impôts : il a pu travailler pour l’administration du sel.',
      ],
      place:
        'Presque certain pour la ville. Qu’il y ait vécu est possible, qu’il l’ait gouvernée peu probable. On ne connaît aucune source chinoise qui le nomme.',
    },
    hangzhou: {
      name: 'Hangzhou, Chine',
      title: 'Kinsay, la ville du ciel',
      source: 'Vers 1285',
      summary:
        'Entre un lac et un fleuve se trouve « la plus belle ville du monde », avec douze mille ponts.',
      story: [
        'Jusqu’en 1276, les empereurs Song vivaient ici. Quand l’armée du Khan approcha, l’impératrice décrivit la ville dans une lettre à son général, pour qu’il l’épargne. Il le fit.',
        'Les rues et les canaux sont larges, et bateaux et charrettes apportent tout ce qu’on peut désirer. Les jours de marché, 40 000 ou 50 000 personnes viennent sur chacune des dix places.',
      ],
      quest:
        '**Trouvez la ville du ciel**, entre un petit lac et la large embouchure d’un fleuve.',
      hint: 'Elle est à l’extrémité sud du Grand Canal, à environ 170 km au sud-ouest de Shanghai.',
      outcome: [
        'Marco dit y être venu souvent. Il parle de bateaux peints pour les fêtes sur le lac, d’habits de soie et de bains chauds, et d’un garde sur une tour qui frappe une planche quand il y a le feu. Il y a douze mille ponts, dit-il. Même un ami des chiffres a dû sourire.',
        'Pourtant, il n’avait pas si tort : un million de personnes, peut-être, vivaient ici. C’était probablement la plus grande ville du monde, et Venise en comptait environ dix fois moins.',
      ],
      place:
        'Presque certain : Kinsay vient du chinois pour « résidence provisoire » de l’empereur. « Ville du ciel » est une erreur, ou le souvenir d’un vieux dicton qui comparait la ville au paradis.',
    },
    quanzhou: {
      name: 'Quanzhou, Chine',
      title: 'Zayton',
      source: 'Vers 1291',
      summary:
        'Le Khan ne veut pas les laisser partir. Une princesse de 17 ans leur ouvre le chemin du retour.',
      story: [
        'Après dix-sept ans, les Polo veulent rentrer. Ils sont riches, et le Khan est vieux. Et s’il meurt, et que son successeur n’aime pas les étrangers ? Mais à chaque demande, il dit non.',
        'Alors arrivent des envoyés d’Arghoun, qui règne sur la Perse. Sa femme est morte, et il en veut une autre de la même famille. Le Khan choisit Kökötchin, 17 ans. La route est fermée par la guerre, elle doit donc aller par mer. Et qui connaît la mer ? Les trois Vénitiens.',
      ],
      quest:
        '**Trouvez le port de Zayton**, dans la province en face de Taïwan.',
      hint: 'Il est sur la côte du Fujian, entre Fuzhou et Xiamen, à l’embouchure de la rivière Jin.',
      outcome: [
        'Pour un navire de poivre qui va à Alexandrie, il en vient cent ici, dit Marco : c’est l’un des deux plus grands ports du monde. La porcelaine y est si bon marché qu’on a trois belles coupes pour une petite pièce de Venise.',
        'Kubilai leur donne deux tablettes d’or et des lettres pour les rois d’Europe. Avec treize navires à quatre mâts et 600 personnes, sans compter les marins, ils prennent la mer.',
      ],
      place:
        'Presque certain pour Zayton, l’un des grands ports de l’époque. Le livre ne dit pas où ils embarquèrent, mais il fait commencer ici la route de mer.',
    },
    champa: {
      name: 'Vijaya, près de Quy Nhon, Vietnam',
      title: 'Champa',
      source: 'Vers 1285 ou 1291',
      summary:
        'Un vieux roi a sauvé son pays en envoyant des éléphants au Khan.',
      story: [
        'Au-delà de la mer de Chine se trouve le royaume de Champa. Dans les années 1280, le Khan y envoya une armée. Elle détruisit beaucoup, mais ne put garder le pays.',
        'Le livre raconte ceci : le roi était très vieux, et plaignait son peuple. Il offrit au Khan autant d’éléphants par an qu’il voudrait, pourvu que l’armée s’en aille. Le Khan eut pitié et accepta : vingt des plus grands et des plus beaux.',
      ],
      quest:
        '**Trouvez la côte de l’ancien royaume**, au milieu du Vietnam actuel. Sa capitale était près de la ville de Quy Nhon.',
      hint: 'Cherchez au sud de Da Nang et au nord de Nha Trang, là où le pays est étroit et où les montagnes s’approchent de la mer.',
      outcome: [
        'Marco est venu ici lui-même, dit le livre, en l’an 1285 : il avait donc déjà pris la mer pour le Khan. Le roi avait 326 enfants.',
        'Les forêts sont pleines d’éléphants, d’ébène pour les pièces d’échecs, et d’un bois parfumé qu’on brûle comme encens.',
      ],
      place:
        'Presque certain pour le royaume, probable pour le lieu : le livre ne nomme aucune ville. Les tours de brique rouge des Chams se dressent toujours sur les collines autour de Quy Nhon.',
    },
    sumatra: {
      name: 'Pasai, Sumatra, Indonésie',
      title: 'Java la Mineure',
      source: 'Vers 1292',
      summary:
        'Pendant cinq mois, le vent les retient sur une île où Marco voit des licornes, et il est déçu.',
      story: [
        'Par un détroit aux côtes basses, les navires arrivent à une grande île. Ici, ils doivent attendre que le vent tourne. Cela prend cinq mois.',
        'Environ 2 000 personnes débarquent. Elles creusent un fossé autour du camp et bâtissent des tours de bois, car on leur a parlé de mangeurs d’hommes. Mais les habitants de l’île viennent commercer, et leur apportent à manger.',
      ],
      quest:
        '**Trouvez le port de Samara**, sur la côte nord de l’île qu’on appelle aujourd’hui Sumatra.',
      hint: 'Il est dans la province d’Aceh, près de l’extrémité nord de l’île, non loin de la ville de Lhokseumawe.',
      outcome: [
        'Il y a des licornes ! Mais elles sont « fort laides » : presque aussi grosses que des éléphants, avec le poil du buffle et une épaisse corne noire. Elles aiment la boue, et ne poseraient jamais la tête sur les genoux d’une jeune fille. C’est le premier récit européen sur le rhinocéros de Sumatra.',
        'Marco goûte le vin de palme et les noix de coco, et mange du pain tiré d’un arbre. Il rapporte les graines d’un bois de teinture. À Venise, rien ne pousse : trop froid, pense-t-il.',
      ],
      place:
        'Presque certain pour le nord de Sumatra. Samara est probablement Samudra, la ville qui donna plus tard son nom à toute l’île.',
    },
    ceylon: {
      name: 'Sri Lanka',
      title: 'Seilan',
      source: 'Vers 1292–1293',
      summary:
        '« La meilleure île du monde pour sa taille » a le plus grand rubis de la terre, et la tombe du premier homme sur une montagne.',
      story: [
        'Par la haute mer, ils arrivent à une île qui est, dit le livre, la meilleure du monde pour sa taille. Son roi possède un rubis long comme une main et gros comme un bras, « rouge comme le feu ». Le Khan offrit une ville en échange. Le roi refusa : il lui venait de ses ancêtres.',
        'Au milieu se dresse une montagne abrupte. Des chaînes sont fixées au rocher pour qu’on puisse y monter. Les musulmans disent qu’Adam est enterré au sommet. Les bouddhistes disent que c’est le premier de leurs saints.',
      ],
      quest:
        '**Trouvez l’île de Seilan**, en forme de goutte, tout près du sud de l’Inde.',
      hint: 'Colombo est sa plus grande ville. Une chaîne de bancs de sable la relie presque à l’Inde.',
      outcome: [
        'Marco raconte la vie du Bouddha, un prince qui vit pour la première fois un vieillard et un mort, et quitta son palais. Aucun Européen ne l’avait si bien racontée avant lui. « S’il avait été chrétien, il aurait été un grand saint. »',
        'On gravit toujours la montagne, la nuit, pour voir le lever du soleil. On l’appelle le pic d’Adam, et au sommet se voit une empreinte de pied : de Bouddha, de Shiva ou d’Adam.',
      ],
      place:
        'Presque certain : Seilan est Ceylan, le nom du Sri Lanka jusqu’en 1972. L’image montre la montagne. On ne sait pas s’il y monta.',
    },
    mylapore: {
      name: 'Mylapore, Chennai, Inde',
      title: 'La tombe de saint Thomas',
      source: 'Vers 1293',
      summary:
        'Dans une petite ville d’Inde, chrétiens et musulmans prient sur la tombe d’un apôtre.',
      story: [
        'Sur la côte de l’Inde, on plonge pour les perles, et le roi ne porte qu’un pagne, et plus de bijoux que n’en vaut une ville.',
        'Dans une petite ville où les marchands ne viennent guère repose le corps de saint Thomas, l’apôtre qui ne voulait pas croire. Chrétiens et musulmans y vont en pèlerinage. Ils emportent un peu de la terre rouge, et la donnent à ceux qui ont la fièvre.',
      ],
      quest:
        '**Trouvez la tombe de saint Thomas**, au bord de la mer dans le sud-est de l’Inde.',
      hint: 'Elle est dans la plus grande ville du Tamil Nadu, longtemps appelée Madras, à quelques kilomètres au sud de son port.',
      outcome: [
        'Marco entend parler d’un miracle arrivé peu d’années auparavant. Un seigneur avait rempli de son riz les maisons des pèlerins. La nuit, le saint apparut, lui mit une fourche à la gorge et lui ordonna de les vider. Le lendemain matin, les maisons étaient vides.',
        'Et il apprend comment mourut Thomas : il priait dans le bois parmi ses paons quand un chasseur visa l’un des oiseaux, et toucha le saint.',
      ],
      place:
        'Presque certain pour le lieu de la tombe, sur laquelle se dresse aujourd’hui une église. Que Marco y soit allé lui-même est probable, pas sûr. Que Thomas soit mort ici est une ancienne tradition.',
    },
    kollam: {
      name: 'Kollam, Inde',
      title: 'Coilum',
      source: 'Vers 1293',
      summary:
        'Sur la côte du poivre, tout est différent de chez nous, « et plus beau et meilleur ».',
      story: [
        'Après la pointe sud de l’Inde, les navires arrivent à la côte d’où vient le poivre de l’Europe. Peu de gens, chez lui, ont jamais vu comment il pousse.',
        'Il ne pousse pas à l’état sauvage, explique Marco. On le plante et on l’arrose, et on le cueille de mai à juillet. Des navires viennent ici de Chine et d’Arabie. Hindous, chrétiens et juifs vivent dans le royaume.',
      ],
      quest:
        '**Trouvez Coilum**, un vieux port du poivre dans le sud-ouest de l’Inde.',
      hint: 'Il est au Kerala, à environ 60 km au nord-ouest de Thiruvananthapuram, entre la mer et un lac aux bras nombreux.',
      outcome: [
        'Il fait si chaud qu’on pourrait cuire un œuf dans la rivière, dit-il. Il y a des lions noirs, des perroquets blancs, et des paons plus grands que les nôtres. « Tout ce qu’ils ont est différent du nôtre, et plus beau et meilleur. »',
        'Pour un homme de Venise, c’était plus qu’une jolie histoire. Chaque sac de poivre passait par bien des mains avant d’y arriver, et chacune prenait sa part. Deux siècles plus tard, les Portugais vinrent le chercher eux-mêmes.',
      ],
      place:
        'Presque certain : Coilum est Kollam, ou Quilon, l’un des grands ports de l’Inde pendant mille ans.',
    },
    trebizond: {
      name: 'Trabzon, Turquie',
      title: 'Trébizonde',
      source: 'Vers 1294–1295',
      summary:
        'Sur 600 personnes, presque aucune n’est en vie. La princesse l’est, et pleure à leur départ.',
      story: [
        'Le voyage de Chine en Perse dure environ deux ans. Des 600 voyageurs, presque tous meurent, dit le livre, sans dire comment. Les trois Vénitiens et la princesse survivent.',
        'Arghoun, qu’elle devait épouser, est mort lui aussi. Elle épouse donc son fils Ghazan. Quand les Polo lui disent adieu, elle pleure : ils avaient pris soin d’elle comme d’une fille.',
      ],
      quest:
        '**Trouvez le port de la mer Noire** où s’achève leur long chemin par terre.',
      hint: 'Il est dans le nord-est de la Turquie, au pied de montagnes vertes. C’était la capitale d’un petit empire grec.',
      outcome: [
        'Ils voyagent avec des tablettes d’or, qui ordonnent à chacun de leur donner chevaux, vivres et gardes, parfois deux cents cavaliers. En chemin, ils apprennent que Kubilai Khan est mort.',
        'Il n’y a donc plus de retour vers l’Orient. Dans cette ville finissent les terres des Mongols, et avec elles le pouvoir des tablettes. D’ici, les Polo reprennent la mer comme tous les autres marchands d’Italie.',
      ],
      place:
        'Presque certain : le livre nomme la ville, et elle est sur le chemin habituel de Tabriz à Constantinople.',
    },
    homecoming: {
      name: 'Venise, la maison des Polo',
      title: 'Le retour',
      source: '1295',
      summary:
        'Trois étrangers en haillons frappent à leur propre porte, et personne ne les laisse entrer.',
      story: [
        'Par Constantinople et les îles grecques, ils rentrent. Nous sommes en 1295. Ils ont été absents 24 ans, et tout le monde les croit morts depuis longtemps.',
        'Deux cent cinquante ans plus tard, on racontait encore dans la ville comment ils arrivèrent à leur porte : trois hommes en manteaux mongols déchirés, qui avaient presque oublié leur propre langue. Des parents habitaient la maison, et ne voulaient pas les laisser entrer.',
      ],
      quest:
        '**Trouvez la maison des Polo**, près du Rialto, dans la ville où tout a commencé.',
      hint: 'C’est là que partit le premier voyage, tout en haut de l’Adriatique.',
      outcome: [
        'Ils donnèrent donc un grand dîner, dit l’histoire. À la fin, Marco apporta les trois vieux manteaux et en ouvrit les coutures. Il en tomba des rubis, des saphirs, des diamants et des émeraudes. Alors tout le monde les reconnut.',
        'La cour où se dressait la maison s’appelle toujours Corte del Milion, d’après le surnom de Marco, « Milione ». Peut-être le dut-il à tous les millions de ses récits.',
      ],
      place:
        'Certain pour la ville et presque certain pour la maison. Le dîner est une légende, écrite par Ramusio au XVIe siècle.',
    },
    genoa: {
      name: 'Gênes, Italie',
      title: 'La prison',
      source: '1298',
      summary:
        'Un prisonnier de guerre raconte sa vie à un écrivain enfermé avec lui, et l’un des livres les plus célèbres du monde naît.',
      story: [
        'Venise est en guerre contre sa grande rivale. Marco prend la mer contre elle, et est capturé. Le voilà dans la ville de l’ennemi, et il a du temps.',
        'Avec lui se trouve Rustichello de Pise, prisonnier depuis des années, qui écrit des romans sur les chevaliers du roi Arthur. Marco parle. Rustichello écrit, en français, la langue des belles histoires.',
      ],
      quest:
        '**Trouvez la ville de la prison**, la grande rivale de Venise sur l’autre mer d’Italie.',
      hint: 'C’est un port du nord-ouest, entre la mer et des montagnes abruptes, au milieu de la côte de la Ligurie.',
      outcome: [
        '« Empereurs et rois, ducs et marquis, comtes, chevaliers et bourgeois, prenez ce livre et faites-le lire », commence-t-il. Aucun homme, dit-il, n’a vu autant du monde depuis que Dieu créa Adam.',
        'Sans la guerre, Marco serait peut-être resté un marchand aux bonnes histoires de table. En 1299, les deux villes font la paix, et il rentre chez lui.',
      ],
      place:
        'Certain pour la ville : le livre lui-même le dit. Le palais San Giorgio aurait été la prison. On discute dans quelle bataille il fut capturé.',
    },
  },
}
