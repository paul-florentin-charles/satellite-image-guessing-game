import type { ScenarioTexts } from '../scenario.ts'
import type { CartierStop } from './stops.ts'

export const fr: ScenarioTexts<CartierStop> = {
  title: 'Les voyages de Jacques Cartier',
  dates: '1534–1542',
  summary:
    'Traversez trois fois l’Atlantique avec le capitaine de Saint-Malo, de 1534 à 1542, et remontez un grand fleuve jusqu’au pays qu’il appelle Canada.',
  intro: [
    'En 1534, le roi François Ier envoie un marin breton, Jacques Cartier, de l’autre côté de l’Atlantique. Les pêcheurs d’Europe connaissent déjà la côte extérieure de Terre-Neuve. Ce qu’il y a derrière, aucune carte ne le montre. Le roi espère de l’or, et un passage vers l’Asie.',
    'Suivez Cartier dans ses trois voyages. Lisez chaque partie du récit, trouvez sur la carte où elle vous mène, et regardez les routes s’allonger, d’une couleur par voyage.',
    'Nous les connaissons par des récits écrits par Cartier lui-même ou par quelqu’un à bord. Les deux premiers sont conservés en français. Le troisième ne l’est que dans l’anglais de Richard Hakluyt, et s’interrompt au milieu. Tous donnent le point de vue des Français : ce qu’en pensaient les habitants, nous ne pouvons que le deviner. Chaque étape vous dit à quel point le lieu est sûr.',
  ],
  ending: [
    'Le trésor ne valait rien. L’or était sans doute de la pyrite et les diamants du quartz, et la France y gagna un dicton : « faux comme un diamant du Canada ». Les colons de Roberval passèrent un hiver dans le fort abandonné par Cartier. Une cinquantaine moururent du scorbut, et en 1543 les autres rentrèrent.',
    'Cartier ne retraversa plus jamais l’océan, à notre connaissance. Il vécut à Saint-Malo et dans sa ferme voisine, et mourut le 1er septembre 1557. On ne connaît aucun portrait fait de son vivant.',
    'Quand les Français revinrent pour rester, en 1608, Stadaconé et Hochelaga avaient disparu, et leurs habitants aussi. La guerre, peut-être aussi les maladies venues d’Europe : personne n’en connaît la raison avec certitude. Leur mot « kanata », un village, est aujourd’hui le nom du deuxième plus grand pays du monde.',
  ],
  travellers: [
    'Premier voyage, 1534',
    'Deuxième voyage, 1535–1536',
    'Troisième voyage, 1541–1542',
  ],
  stops: {
    'saint-malo': {
      name: 'Saint-Malo, France',
      title: 'Saint-Malo',
      source: '20 avril 1534',
      summary:
        'Cartier quitte sa ville natale avec deux navires et 61 hommes, à la recherche de terres nouvelles et d’un chemin vers l’Asie.',
      story: [
        'Jacques Cartier est marin, enfant de ce port, et a environ 42 ans. Il semble déjà connaître la route de Terre-Neuve, et peut-être le Brésil.',
        'L’évêque de la ville l’a recommandé au roi. Il a pour ordre de découvrir des îles et des pays où il y aurait beaucoup d’or.',
      ],
      quest:
        '**Trouvez Saint-Malo**, un port entouré de remparts sur la côte nord de la Bretagne.',
      hint: 'La ville est à l’embouchure de la Rance, face à la Manche, à environ 40 km à l’ouest du Mont-Saint-Michel.',
      outcome: [
        'Le 20 avril, deux navires d’environ 60 tonneaux chacun partent avec 61 hommes. Tous jurent de bien servir le roi.',
        'Le vent est bon. Ils traversent l’océan en vingt jours.',
      ],
      place:
        'Certain : le récit nomme le port, et Cartier y habitait. Les trois voyages y commencent.',
    },
    bonavista: {
      name: 'Cap Bonavista, Terre-Neuve',
      title: 'Bonavista',
      source: '10 mai 1534',
      summary:
        'La première terre en vue est un cap de Terre-Neuve, avec tant de glace qu’il faut attendre dix jours.',
      story: [
        'Le 10 mai, ils voient la terre : un cap rocheux que d’autres marins ont déjà nommé « bonne vue ».',
        'Mais ici l’hiver n’est pas fini. Des glaces flottent tout le long du rivage, et mieux vaut que deux navires de bois ne les touchent pas.',
      ],
      quest:
        '**Trouvez le cap de Bonavista**, à la pointe d’une longue péninsule de la côte est de Terre-Neuve.',
      hint: 'Il est du côté de l’île qui regarde l’Europe, à environ 140 km au nord de Saint-Jean, entre deux grandes baies.',
      outcome: [
        'Ils s’abritent dans un havre à quelque 25 km au sud, et préparent leurs barques pendant que la glace s’éloigne.',
        'Il y faut dix jours. Puis un vent d’ouest leur permet de partir vers le nord.',
      ],
      place:
        'Presque certain : le récit donne ce nom au cap, et une latitude juste à 25 km près.',
    },
    'funk-island': {
      name: 'Île Funk, Terre-Neuve',
      title: 'L’île des Oiseaux',
      source: '21 mai 1534',
      summary:
        'Sur un rocher nu dans l’océan, les équipages tuent des centaines de grands pingouins, des oiseaux qui ne volent pas.',
      story: [
        'Loin de la côte se dresse un rocher entouré d’un anneau de glaces brisées. L’air au-dessus est plein d’oiseaux, et il y en a cent fois plus au sol.',
        'Certains sont gros comme des oies, noirs et blancs, et si gras que c’est une merveille. Leurs ailes sont longues comme une demi-main, et ils ne peuvent pas voler.',
      ],
      quest:
        '**Trouvez l’île des Oiseaux**, un minuscule rocher plat en plein océan, au large de la côte nord-est de Terre-Neuve.',
      hint: 'Elle fait moins d’un kilomètre de long, et se trouve à environ 60 km de la côte, au nord du cap où Cartier a d’abord vu la terre.',
      outcome: [
        'En moins d’une demi-heure, les hommes remplissent deux barques de grands pingouins. Chaque navire en sale quatre ou cinq tonneaux. D’autres oiseaux, blancs, « mordent comme des chiens ».',
        'Un ours polaire est venu manger aussi, à la nage, « grand comme une vache, blanc comme un cygne ». Il se jette à la mer devant eux. Le lendemain ils le prennent dans l’eau, et le mangent. On a tué ces oiseaux ici pendant encore trois siècles, jusqu’à ce qu’il n’en reste pas un.',
      ],
      place:
        'Presque certain : aucune autre île ne correspond à la distance, à la taille et aux oiseaux. Son sol contient encore les os des grands pingouins.',
    },
    'blanc-sablon': {
      name: 'Blanc-Sablon, Québec',
      title: 'Blanc-Sablon',
      source: 'Juin 1534',
      summary:
        'Au-delà d’un détroit plein de glace, Cartier trouve de bons havres et une terre si pauvre qu’il pense que Dieu l’a donnée à Caïn.',
      story: [
        'Entre Terre-Neuve et le continent passe un détroit. Deux semaines durant, la glace et le vent retiennent les navires à son entrée. Le 9 juin, ils y pénètrent.',
        'Les pêcheurs connaissent ces havres : Cartier rencontre même un grand navire de La Rochelle qui s’est perdu. Il explore en barque la côte vers l’ouest. Rien que « pierres et rochers effroyables et mal rabotés ».',
      ],
      quest:
        '**Trouvez Blanc-Sablon**, une baie du côté continental du détroit.',
      hint: 'C’est là où le détroit s’ouvre sur le golfe, juste à la limite actuelle entre la province et le Labrador.',
      outcome: [
        '« Je n’y vis une charretée de terre » sur toute la côte nord, dit le récit, sauf à Blanc-Sablon. « J’estime mieux qu’autrement que c’est la terre que Dieu donna à Caïn. »',
        'Il y rencontre des gens venus de terres plus chaudes pour chasser le phoque, dans des barques en écorce de bouleau. Puis il tourne vers le sud, le long de la côte ouest de Terre-Neuve, inconnue.',
      ],
      place:
        'Certain : la baie porte toujours son nom. Les mots durs parlent de la côte à l’ouest de celle-ci.',
    },
    brion: {
      name: 'Île Brion, Québec',
      title: 'L’île Brion',
      source: '25–26 juin 1534',
      summary:
        'Après des semaines de roche et de brume, une petite île verte vaut mieux que toute Terre-Neuve.',
      story: [
        'Après les tempêtes et la brume, les navires traversent la mer ouverte et arrivent à des falaises rouges, avec encore des oiseaux. Derrière se trouve une petite île.',
        'Elle a de beaux arbres et des prairies, du blé sauvage, des pois en fleur « aussi épais qu’en Bretagne », des fraises et des roses. Un arpent de cette terre, dit le récit, vaut mieux que toute la Terre Neuve.',
      ],
      quest:
        '**Trouvez l’île de l’amiral Brion**, seule juste au nord des îles de la Madeleine, au milieu du golfe du Saint-Laurent.',
      hint: 'Les îles de la Madeleine sont une longue chaîne de dunes entre Terre-Neuve et l’Île-du-Prince-Édouard. Celle-ci est à 15 km au nord, et mesure environ 7 km.',
      outcome: [
        'Autour nagent de grandes bêtes « comme de grands bœufs, avec deux dents comme un éléphant » : des morses. Les marins essaient d’en prendre un, endormi sur la plage, mais il se jette à la mer.',
        'Cartier donne à l’île le nom de Philippe Chabot, seigneur de Brion, l’amiral qui l’a envoyé. Il observe aussi les marées, et soupçonne un second passage vers l’océan, au sud de Terre-Neuve. Il a raison, et le prendra deux ans plus tard.',
      ],
      place:
        'Presque certain : elle a gardé son nom, et correspond à la description.',
    },
    'prince-edward': {
      name: 'Île-du-Prince-Édouard, Canada',
      title: 'La terre sans havre',
      source: '29 juin – 1er juillet 1534',
      summary:
        'Cartier trouve la plus belle terre jusque-là, ne voit pas que c’est une île, et laisse un cadeau à un homme qui s’enfuit.',
      story: [
        'Au sud-ouest, les navires atteignent une côte basse et rouge, « la plus belle terre qu’il soit possible de voir », avec des cèdres, des pins, des ormes et des prairies. Ils débarquent en quatre endroits. Il ne lui manque qu’une chose : un bon havre.',
        'Un homme court le long du rivage et leur fait des signes. Quand ils rament vers lui, il s’enfuit.',
      ],
      quest:
        '**Trouvez la terre sans havre**, une île longue et basse dans le sud du golfe du Saint-Laurent.',
      hint: 'Elle a la forme d’un croissant, tout près du Nouveau-Brunswick et de la Nouvelle-Écosse. C’est la plus petite province du Canada.',
      outcome: [
        'Ils lui laissent un couteau et une ceinture de laine sur un bâton, et retournent à leurs navires.',
        'Cartier n’apprendra jamais qu’il était sur une île. Il prend le détroit qui la sépare du continent pour une baie, et continue vers le nord.',
      ],
      place:
        'Presque certain pour l’île. Il en a longé la côte nord-ouest, mais on ne sait pas où sont les quatre endroits.',
    },
    chaleur: {
      name: 'Baie des Chaleurs, Canada',
      title: 'Baie des Chaleurs',
      source: '3–12 juillet 1534',
      summary:
        'Une baie profonde ressemble au chemin de l’Asie. Ce n’est pas lui, mais sur sa rive les Français commercent avec 300 personnes.',
      story: [
        'Une large ouverture mène vers l’ouest, sans terre au bout. Est-ce le passage ? Cartier appelle sa pointe sud le cap d’Espérance.',
        'Alors qu’il explore avec une seule barque, quarante ou cinquante canots apparaissent, et des gens montrent des peaux sur des bâtons. Sept canots l’entourent. Ils sont amicaux, mais il a peur, et fait tirer deux petits canons au-dessus de leurs têtes.',
      ],
      quest:
        '**Trouvez la Baie des Chaleurs**, du côté ouest du golfe du Saint-Laurent.',
      hint: 'Elle s’enfonce entre le Nouveau-Brunswick et la Gaspésie, sur environ 130 km.',
      outcome: [
        'Le lendemain ils reviennent, et l’on échange : des fourrures contre des couteaux, des perles et un chapeau rouge pour le chef. C’étaient presque certainement des Micmacs. Environ 300 se rassemblent, des femmes dansent et chantent debout dans la mer, et ils vendent tout ce qu’ils portent.',
        'Puis les barques atteignent le fond de la baie. Il n’y a pas de passage, et les hommes sont « dolents et marris ». Mais le pays est plus chaud que l’Espagne, et la baie en reçoit son nom.',
      ],
      place: 'Certain : la baie porte toujours le nom que Cartier lui a donné.',
    },
    gaspe: {
      name: 'Gaspé, Québec',
      title: 'Gaspé',
      source: '24 juillet 1534',
      summary:
        'Cartier dresse une croix pour le roi de France. Un chef proteste, et Cartier emmène deux de ses fils.',
      story: [
        'Le mauvais temps pousse les navires dans une baie. Plus de 200 personnes y sont venues pêcher le maquereau. Elles habitent loin de là, en amont d’un fleuve dont Cartier n’a pas entendu parler.',
        'Le 24 juillet, les Français dressent une croix de bois haute de neuf mètres, avec trois fleurs de lys et les mots « Vive le roi de France ».',
      ],
      quest:
        '**Trouvez Gaspé**, sur une baie profonde à la pointe est d’une grande péninsule, au sud de l’embouchure du Saint-Laurent.',
      hint: 'La ville est à environ 50 km au nord du célèbre rocher Percé, là où finit la terre.',
      outcome: [
        'Leur chef, Donnacona, arrive en canot, vêtu d’une vieille peau d’ours noir. Il montre la croix, puis tout ce qui l’entoure : cette terre est à lui, et personne ne lui a rien demandé. Les Français l’attirent avec une hache, saisissent le canot et le font monter à bord.',
        'Ils lui donnent à manger, et disent que la croix n’est qu’un repère. C’est un mensonge. Deux de ses fils, Domagaya et Taignoagny, reçoivent des chemises et des bonnets rouges, et sont emmenés en France. Cartier promet de les ramener. Ce sont des Iroquoiens du Saint-Laurent, et il lui faut des interprètes.',
      ],
      place:
        'Presque certain pour la baie. L’endroit exact de la croix n’est pas connu.',
    },
    anticosti: {
      name: 'Île d’Anticosti, Québec',
      title: 'Anticosti',
      source: '27 juillet – 5 août 1534',
      summary:
        'Au nord d’une grande île, le courant est si fort que Cartier fait demi-tour, à la porte du fleuve qu’il cherche.',
      story: [
        'La brume cache la mer à l’ouest, et Cartier croit voir la terre d’un bord à l’autre. Il contourne donc par l’est une grande côte boisée, et en remonte le côté nord.',
        'Là, le vent et la marée se tournent contre lui. Treize hommes rament de toutes leurs forces, et n’avancent pas d’un jet de pierre.',
      ],
      quest:
        '**Trouvez Anticosti**, une île immense dans l’embouchure du Saint-Laurent, et avec elle le détroit où Cartier a fait demi-tour.',
      hint: 'Elle est entre la Gaspésie et la Côte-Nord. Elle mesure plus de 200 km, et presque personne n’y habite.',
      outcome: [
        'Cartier réunit ses capitaines, ses pilotes et ses marins. L’été s’achève, les tempêtes approchent, et personne ne sait ce qu’il y a plus loin. Ils décident de rentrer.',
        'Le 5 septembre, ils sont à Saint-Malo. Cartier ne rapporte ni or ni passage, mais deux jeunes hommes qui savent que derrière l’île il y a un fleuve, et où il mène.',
      ],
      place:
        'Certain pour l’île. L’endroit du demi-tour, près de son extrémité ouest, est probable.',
    },
    'saint-laurent': {
      name: 'Baie Sainte-Geneviève, Québec',
      title: 'La baie Saint-Laurent',
      source: '10 août 1535',
      summary:
        'Au deuxième voyage, Cartier donne à une petite baie le nom du saint du jour. Ce nom gagnera un golfe et un fleuve.',
      story: [
        'Le roi paie un deuxième voyage, avec des vivres pour 15 mois. Le 19 mai 1535, trois navires partent : la Grande Hermine, la Petite Hermine et l’Émérillon. Environ 110 hommes sont à bord, et avec eux Domagaya et Taignoagny.',
        'Les tempêtes séparent les navires, qui ne se retrouvent qu’à Blanc-Sablon, fin juillet. Alors qu’ils longent la rive nord vers l’ouest, un vent contraire les pousse dans une baie pleine d’îles. C’est le 10 août, la fête de saint Laurent.',
      ],
      quest:
        '**Trouvez la baie Saint-Laurent**, sur la rive nord du golfe, en face d’Anticosti.',
      hint: 'Cherchez à environ 35 km à l’est du village de Havre-Saint-Pierre, parmi les îles basses de l’archipel de Mingan.',
      outcome: [
        'Plus tard, les cartographes écriront ce nom sur tout le golfe, puis sur le fleuve. La petite baie, elle, le perdra.',
        'Les deux jeunes hommes commencent alors à reconnaître le pays. La terre au sud est une île, disent-ils. À deux journées de là commence le royaume de Saguenay, d’où vient le cuivre rouge. Et au-delà, c’est le « grand fleuve de Hochelaga et chemin de Canada », si long que personne n’en a vu le bout.',
      ],
      place:
        'Probable : les historiens la placent ici d’après les îles et une montagne « comme un tas de blé ». Elle porte aujourd’hui le nom d’une autre sainte, Geneviève.',
    },
    saguenay: {
      name: 'Tadoussac, Québec',
      title: 'L’embouchure du Saguenay',
      source: '1er septembre 1535',
      summary:
        'Une rivière profonde et sombre sort entre des falaises nues. Elle mènerait à un royaume riche en cuivre.',
      story: [
        'Le grand fleuve se resserre. Du nord, un autre cours d’eau le rejoint, profond et rapide, entre de hautes montagnes de pierre nue.',
        'De grands arbres y poussent à même le roc. L’un d’eux ferait le mât d’un navire de 30 tonneaux, « aussi vert qu’il soit possible », sans la moindre terre.',
      ],
      quest:
        '**Trouvez l’embouchure du Saguenay**, là où cette rivière sort de son fjord dans le Saint-Laurent.',
      hint: 'Elle est sur la rive nord, à environ 180 km en aval de la capitale de la province.',
      outcome: [
        'Quatre canots s’approchent, pleins de crainte, jusqu’à ce qu’un des interprètes de Cartier crie son nom. C’est ici, dit-il, le chemin du royaume de Saguenay. Cartier ne le prend pas. Il veut d’abord voir Hochelaga.',
        'Deux jours plus tard, des animaux blancs surgissent autour des navires, gros comme des marsouins, avec une tête de lévrier, « blancs comme neige » : des bélugas. Ils vivent toujours ici.',
      ],
      place:
        'Certain : la rivière a gardé son nom, et la description lui correspond exactement.',
    },
    coudres: {
      name: 'L’Isle-aux-Coudres, Québec',
      title: 'L’île aux noisetiers',
      source: '6 septembre 1535',
      summary:
        'Une courte halte dans une île pleine de noisettes, sur un fleuve où la marée court comme un torrent.',
      story: [
        'Les marées sont ici aussi rapides que devant Bordeaux. Les navires cherchent un abri derrière une île, au milieu du fleuve.',
        'Elle est couverte d’arbres, et parmi eux il y a beaucoup de coudriers, chargés de noisettes.',
      ],
      quest:
        '**Trouvez l’île aux noisetiers**, dans le Saint-Laurent, entre le Saguenay et la capitale de la province.',
      hint: 'Elle mesure environ 11 km et se trouve tout près de la rive nord, en face de Baie-Saint-Paul.',
      outcome: [
        'Les noisettes sont plus grosses et de meilleur goût que celles de France, seulement un peu plus dures. L’île reçoit le nom de ces arbres, les coudres, et le porte encore.',
        'Tout autour, les gens du fleuve pêchent les bélugas. Le lendemain, les navires avancent jusqu’à un groupe de 14 îles. « Là commence la terre de Canada. »',
      ],
      place: 'Certain : elle a gardé le nom que Cartier lui a donné.',
    },
    orleans: {
      name: 'Île d’Orléans, Québec',
      title: 'L’île de Bacchus',
      source: '7 septembre 1535',
      summary:
        'Deux fils rentrent chez eux, la vigne sauvage couvre les arbres, et Donnacona accueille les Français.',
      story: [
        'Dans la plus grande des 14 îles, des gens pêchent. Ils fuient les étrangers, jusqu’à ce que deux voix les appellent : Domagaya et Taignoagny sont de retour.',
        'Alors on danse. On apporte des anguilles, du maïs et de gros melons. La vigne sauvage grimpe sur tous les arbres, et Cartier donne à l’île le nom de Bacchus.',
      ],
      quest:
        '**Trouvez l’île de Bacchus**, une grande île du fleuve, juste avant qu’il se resserre.',
      hint: 'Elle mesure environ 34 km et se trouve juste en aval de la capitale de la province, là où l’eau salée devient douce.',
      outcome: [
        'Le lendemain, Donnacona vient avec douze canots. Il écoute ce que ses fils racontent de la France, puis baise les bras de Cartier et les met autour de son cou. Ils partagent le pain et le vin.',
        'Son village, Stadaconé, est tout proche. Le pays alentour est le « Canada », le mot qui désigne un village. Cartier donne bientôt à l’île un autre nom, celui d’un fils du roi, le duc d’Orléans.',
      ],
      place: 'Certain : le récit la décrit bien, et le second nom est resté.',
    },
    lake: {
      name: 'Lac Saint-Pierre, Québec',
      title: 'Le lac d’Angoulême',
      source: '28 septembre 1535',
      summary:
        'En route vers Hochelaga, le fleuve s’élargit en un lac peu profond, et le navire ne peut aller plus loin.',
      story: [
        'Donnacona ne veut pas que les Français aillent jusqu’à Hochelaga. Trois hommes déguisés en diables, avec de longues cornes, descendent le fleuve : un dieu fait dire que tous mourront de froid. Cartier en rit, et part avec le plus petit navire, sans interprètes.',
        'Pendant neuf jours, ils naviguent entre de beaux arbres, des vignes et des oiseaux. Puis le fleuve s’ouvre en un lac, et aucune sortie ne semble assez profonde.',
      ],
      quest:
        '**Trouvez le lac**, là où le Saint-Laurent s’élargit, à mi-chemin environ entre Stadaconé et Montréal.',
      hint: 'Il mesure environ 30 km et commence juste en amont de Trois-Rivières. Beaucoup d’îles se trouvent à son extrémité ouest.',
      outcome: [
        'Dans l’une des îles, cinq chasseurs les saluent sans aucune crainte. L’un d’eux prend Cartier dans ses bras et le porte à terre, « aussi légèrement que s’il eût été un enfant de cinq ans ». Hochelaga ? Encore trois jours.',
        'Ils laissent le navire, et continuent à la rame dans deux barques. Cartier avait appelé le lac Angoulême. Son nom actuel lui vient de Samuel de Champlain, le jour de la Saint-Pierre 1603.',
      ],
      place:
        'Presque certain : il n’y a qu’un tel lac en chemin, et les îles sont là où le récit les met.',
    },
    hochelaga: {
      name: 'Mont Royal, Montréal',
      title: 'Hochelaga',
      source: '2–3 octobre 1535',
      summary:
        'Un millier de personnes accueillent les Français devant une ville fortifiée, et de la colline Cartier voit jusqu’où va le fleuve.',
      story: [
        'Plus de mille personnes attendent sur la rive. Elles dansent, et jettent tant de pain dans les barques qu’il semble pleuvoir du ciel. Toute la nuit, des feux brûlent au bord de l’eau.',
        'Au matin, Cartier marche à travers des bois de chênes et des champs de maïs jusqu’à Hochelaga, une ville ronde derrière trois murs de troncs, avec une seule porte. À l’intérieur se dressent une cinquantaine de maisons longues, chacune pour plusieurs familles.',
      ],
      quest:
        '**Trouvez Hochelaga**, au pied d’une colline, sur une grande île du Saint-Laurent.',
      hint: 'La colline a donné son nom à la ville qui l’entoure aujourd’hui, la plus grande de la province.',
      outcome: [
        'Le chef ne peut pas marcher. Des hommes le portent sur une peau de cerf, et il demande à Cartier de toucher ses bras et ses jambes. Puis on amène les malades, les aveugles et les vieillards. Cartier leur lit l’Évangile, distribue des cadeaux, et fait sonner les trompettes.',
        'Du sommet de la colline, qu’il nomme le mont Royal, ils voient le fleuve s’étendre vers l’ouest, et des eaux blanches qu’aucune barque ne peut passer. Les habitants montrent une chaîne d’argent et un poignard doré : de tels métaux viennent d’au-delà.',
      ],
      place:
        'Presque certain pour l’île et la colline. L’endroit exact de la ville n’est pas connu.',
    },
    stadacona: {
      name: 'Ville de Québec, Canada',
      title: 'Stadaconé',
      source: 'Octobre 1535 – mai 1536',
      summary:
        'Un hiver terrible : 25 Français meurent du scorbut, jusqu’à ce que Domagaya leur montre un arbre. Cartier remercie mal les siens.',
      story: [
        'Les navires restent dans une petite rivière près de Stadaconé, à côté d’un fort. De la mi-novembre à la mi-avril, ils sont pris dans la glace. La neige est plus haute que leurs bords, et il y a de la glace à l’intérieur.',
        'Puis vient une maladie que personne ne connaît. Les jambes enflent et noircissent, les dents tombent. C’est le scorbut. En février, à peine dix des 110 hommes sont valides. Cartier fait marteler à grand bruit, pour que les gens du dehors ne sachent pas combien les Français sont faibles.',
      ],
      quest:
        '**Trouvez Stadaconé**, au pied d’un haut cap où le Saint-Laurent devient étroit.',
      hint: 'Une ville française a été fondée ici en 1608. C’est la capitale de la province, et elle a toujours ses remparts.',
      outcome: [
        'Domagaya aussi était malade, et il est guéri. Comment ? Avec les feuilles et l’écorce d’un arbre, l’annedda. Il en fait apporter des branches par des femmes, et montre comment les faire bouillir. En six jours, les Français consomment tout un grand arbre, et guérissent. Vingt-cinq sont morts.',
        'Le 3 mai 1536, ils dressent une autre croix. Cartier a appris que Donnacona a un rival, et qu’il connaît des mines d’or. Il le fait saisir, avec ses deux fils et deux autres. Toute la nuit, les leurs hurlent « comme des loups » sur la rive. Ils apportent 24 colliers de wampum, leur bien le plus précieux. Cartier promet de ramener le chef avant un an, et part avec dix d’entre eux.',
      ],
      place:
        'Presque certain : le fort était dans la ville actuelle, là où la rivière Lairet rejoignait la Saint-Charles. Le village n’a jamais été retrouvé.',
    },
    'saint-pierre': {
      name: 'Saint-Pierre, Saint-Pierre-et-Miquelon',
      title: 'Saint-Pierre',
      source: '11–16 juin 1536',
      summary:
        'Le retour se fait par une nouvelle route, devant des îles où mouillent déjà des navires de pêche français.',
      story: [
        'Un navire est abandonné, faute d’hommes pour en mener trois. Les deux autres descendent le fleuve, et passent cette fois au sud d’Anticosti.',
        'Cartier avait raison le premier été : il y a une ouverture entre Terre-Neuve et le cap Breton. Au bout se trouvent quelques îles nues.',
      ],
      quest:
        '**Trouvez Saint-Pierre**, une petite île au large de la côte sud de Terre-Neuve.',
      hint: 'C’est le dernier morceau de France en Amérique du Nord, à environ 20 km de la péninsule de Burin.',
      outcome: [
        'Ils ne sont pas seuls : plusieurs navires de France et de Bretagne y pêchent. En juillet 1536, ils arrivent à Saint-Malo.',
        'Donnacona rencontre le roi, et parle de mines pleines d’or, de girofle et de poivre, et d’hommes qui volent comme des chauves-souris. Peut-être espère-t-il qu’on le ramène chez lui. Mais l’année promise passe, puis quatre autres. Il meurt en France, probablement en 1539. Des dix, personne ne reviendra.',
      ],
      place:
        'Certain : le récit nomme les îles, et elles portent toujours ce nom.',
    },
    quirpon: {
      name: 'Quirpon, Terre-Neuve',
      title: 'Quirpon',
      source: 'Été 1541',
      summary:
        'Au troisième voyage, Cartier ne commande plus, et attend en vain celui qui commande.',
      story: [
        'Le roi veut maintenant une colonie. Mais il place un noble au-dessus de Cartier : Jean-François de La Rocque de Roberval. Les canons de Roberval ne sont pas prêts, et Cartier part sans lui, le 23 mai 1541, avec cinq navires.',
        'La traversée est terrible. Pendant des semaines, les navires se perdent de vue. Il y a à bord des vaches, des chèvres et des cochons pour les futures fermes, et quand l’eau manque, on leur donne du cidre.',
      ],
      quest:
        '**Trouvez Quirpon**, un havre à la pointe nord de Terre-Neuve, où les navires se retrouvent.',
      hint: 'Il est à l’entrée du détroit, juste à l’est de L’Anse aux Meadows, où des Vikings ont vécu 500 ans plus tôt.',
      outcome: [
        'Cartier connaît ce havre : la glace l’y a retenu à son premier voyage. Les navires font provision de bois et d’eau, et attendent. Roberval ne vient pas.',
        'Ils continuent sans lui. C’est la fin d’août quand ils voient Stadaconé, au bout de trois mois.',
      ],
      place:
        'Presque certain : le récit l’appelle Carpont, une forme ancienne du nom.',
    },
    charlesbourg: {
      name: 'Cap-Rouge, Québec',
      title: 'Charlesbourg-Royal',
      source: '23 août – 7 septembre 1541',
      summary:
        'La première colonie de la France en Amérique : deux forts, des choux qui lèvent, et des pierres qui brillent comme des diamants.',
      story: [
        'À Stadaconé, tout le monde demande des nouvelles de Donnacona. Il est mort, dit Cartier, et les autres vivent en France comme de grands seigneurs, et ne veulent pas revenir. C’est un mensonge pour moitié : tous sont morts, sauf une fillette.',
        'Le nouveau chef, Agona, pose sa propre couronne de cuir sur la tête de Cartier. Celui-ci préfère pourtant s’installer plus loin. Il choisit un endroit à 15 km en amont, où une petite rivière débouche sous une falaise.',
      ],
      quest:
        '**Trouvez Charlesbourg-Royal**, près d’un cap rouge sur la rive nord, juste en amont de Stadaconé.',
      hint: 'C’est à l’ouest de la capitale actuelle de la province, près du grand viaduc de chemin de fer et des deux ponts.',
      outcome: [
        'Ils bâtissent un fort au bord de l’eau et un autre sur la falaise. Les choux et les navets lèvent en huit jours. Parmi les rochers, ils trouvent des « diamants » qui luisent comme des étincelles de feu, et des feuilles d’or épaisses comme un ongle.',
        'Le 2 septembre, deux navires portent la nouvelle en France, menés par le beau-frère de Cartier, Macé Jalobert. Le cap est toujours là. Le fort, lui, est resté oublié plus de 450 ans, jusqu’à ce que des archéologues trouvent en 2005 des poutres brûlées et de la vaisselle.',
      ],
      place:
        'Certain : les fouilles ont mis au jour les restes du fort, et des morceaux d’une assiette italienne de l’époque.',
    },
    lachine: {
      name: 'Rapides de Lachine, Montréal',
      title: 'Les grands rapides',
      source: '11 septembre 1541',
      summary:
        'Cartier essaie de passer les eaux blanches sur le chemin du royaume de Saguenay, et ne va pas plus loin.',
      story: [
        'Avant l’hiver, Cartier veut voir les rapides qui barrent le chemin du Saguenay. Le 7 septembre, il part avec deux barques. En route, il laisse deux garçons français à un chef ami, pour qu’ils apprennent la langue.',
        'Aux premières eaux blanches, ils doublent les rameurs d’une barque. Il y a trop de rochers et trop de courant, et ils continuent à pied.',
      ],
      quest:
        '**Trouvez les grands rapides**, là où le Saint-Laurent se précipite au sud de l’île de Montréal.',
      hint: 'Ils sont juste en amont du centre-ville, près de l’arrondissement de LaSalle.',
      outcome: [
        'Des jeunes gens les guident sur un sentier bien battu. Avec de petits bâtons, ils dessinent le fleuve sur le sol : il y a encore un rapide plus loin, et les barques n’iront pas au Saguenay par là.',
        'Cartier fait donc demi-tour. Il n’ira jamais plus à l’ouest. Au siècle suivant, les Français cherchaient toujours la Chine au-delà de ces rapides, et l’on se moqua ici de l’un d’eux, Cavelier de La Salle : de là viendrait le nom de Lachine.',
      ],
      place:
        'Presque certain pour les rapides autour de Montréal. Certains pensent qu’il n’en a atteint qu’un plus petit, au nord ou à l’est.',
    },
    'st-johns': {
      name: 'Saint-Jean, Terre-Neuve',
      title: 'Saint-Jean',
      source: 'Juin 1542',
      summary:
        'Cartier abandonne la colonie, croise Roberval sur le chemin du retour, et lui échappe de nuit.',
      story: [
        'Au fort, la peur s’est installée. Les gens du fleuve ne viennent plus commercer. Ici le récit s’interrompt. On sait par d’autres qu’ils ont attaqué pendant l’hiver, et disaient avoir tué plus de 35 Français.',
        'En juin 1542, Cartier renonce et part avec les survivants et des tonneaux de son or et de ses diamants. Dans un havre plein de navires de pêche, il tombe justement sur Roberval, qui n’arrive que maintenant, avec 200 colons.',
      ],
      quest:
        '**Trouvez Saint-Jean**, un port à l’entrée étroite sur la côte est de Terre-Neuve.',
      hint: 'C’est la capitale de la province, tout près du point le plus à l’est de l’Amérique du Nord.',
      outcome: [
        'Cartier lui montre l’or, qui passe l’épreuve du four. Le Canada, dit-il, est un pays riche, mais avec si peu d’hommes il ne pouvait le tenir. Roberval est son supérieur, et lui ordonne de faire demi-tour.',
        'La nuit suivante, les navires de Cartier partent sans un mot, et font voile vers la Bretagne. Selon le récit de Roberval, lui et ses hommes voulaient toute la gloire pour eux.',
      ],
      place:
        'Certain : le récit du voyage de Roberval nomme le port, et y compte 17 navires de pêche.',
    },
  },
}
