import type { ScenarioTexts } from '../scenario.ts'
import type { VinlandStop } from './stops.ts'

export const fr: ScenarioTexts<VinlandStop> = {
  title: 'La route du Vinland',
  dates: 'Vers 960–1000',
  summary:
    'Naviguez vers l’ouest avec Erik le Rouge, Bjarni Herjólfsson et Leif Erikson, de la Norvège au Groenland et à l’Amérique, 500 ans avant Christophe Colomb.',
  intro: [
    'Vers l’an 1000, des gens d’Islande et du Groenland atteignent l’Amérique, sur des bateaux ouverts, avec une seule voile et sans boussole. Trois marins ouvrent la voie : un hors-la-loi, un marchand qui se perd, et le fils du hors-la-loi.',
    'Suivez Erik le Rouge, Bjarni Herjólfsson et Leif Erikson à travers l’Atlantique Nord. Lisez chaque épisode, trouvez sur la carte où il vous mène, et regardez la route s’allonger.',
    'Deux sagas islandaises racontent ces voyages, la Saga des Groenlandais et la Saga d’Érik le Rouge. Elles ont été écrites au XIIIe siècle, au moins 200 ans après les faits, et se contredisent : dans la seconde, Leif trouve l’Amérique par hasard, et Bjarni n’apparaît pas. Nous suivons surtout la première. Chaque étape vous dit si son lieu est sûr.',
  ],
  ending: [
    'Le souvenir ne s’est pas tout à fait perdu. Vers 1340, un dominicain de Milan, Galvano Fiamma, parle d’une terre à l’ouest du Groenland, avec des géants, des arbres et des animaux. Il l’appelle Marckalada : le Markland. Un siècle et demi plus tard, Christophe Colomb prend la mer.',
    'Longtemps, on n’a eu que les sagas, et beaucoup prenaient le Vinland pour une légende. Puis, en 1960, un villageois, George Decker, montre les buttes herbeuses près de chez lui à l’explorateur norvégien Helge Ingstad. Avec sa femme, l’archéologue Anne Stine Ingstad, il met au jour les maisons que vous avez trouvées.',
    'Ce sont toujours les seules traces certaines de maisons vikings en Amérique, hors du Groenland. Tout le reste, des raisins aux tombes, on le cherche encore.',
  ],
  travellers: [
    'Erik le Rouge',
    'Bjarni Herjólfsson',
    'Leif Erikson',
    'Ceux qui suivirent',
  ],
  stops: {
    jaeren: {
      name: 'Jæren, Norvège',
      title: 'Jæren',
      source: 'Vers 960',
      summary:
        'Erik le Rouge grandit ici, jusqu’à ce que son père soit banni pour des meurtres et que la famille parte pour l’Islande.',
      story: [
        'Erik Thorvaldsson est encore un enfant, surnommé « le Rouge » sans doute pour ses cheveux. Son père Thorvald a une ferme sur la côte norvégienne.',
        'Puis Thorvald est mêlé à des meurtres. Les sagas ne disent ni qui est mort, ni pourquoi, mais la famille doit quitter le pays.',
      ],
      quest:
        '**Trouvez le Jæren**, une côte plate aux longues plages, dans le sud-ouest d’une Norvège montagneuse.',
      hint: 'Il s’étend juste au sud de la ville de Stavanger, au coin sud-ouest de la Norvège.',
      outcome: [
        'Ils chargent un bateau et partent vers l’ouest, en Islande. Des Norvégiens s’y installent depuis environ un siècle, et les bonnes terres sont prises. La famille doit se contenter de la côte froide et abrupte de l’extrême nord-ouest.',
        'Thorvald y meurt. Erik épouse Thjodhild, et part avec elle plus au sud, dans la vallée de sa famille.',
      ],
      place:
        'Certain pour la région : les deux sagas nomment le Jæren. Personne ne sait quelle ferme c’était.',
    },
    haukadalur: {
      name: 'Eiríksstaðir, Islande',
      title: 'Haukadalur',
      source: 'Vers 970–982',
      summary:
        'Erik bâtit une ferme et Leif naît sans doute ici, mais deux querelles finissent dans le sang, et Erik est mis hors la loi pour trois ans.',
      story: [
        'À Haukadalur, la « vallée des faucons », Erik défriche une terre et construit une maison de tourbe. C’est sans doute là que naît Leif.',
        'Un jour, les esclaves d’Erik provoquent un éboulement qui touche la ferme d’un voisin. Un parent de ce voisin les tue. Erik le tue à son tour, ainsi qu’un autre homme, un duelliste célèbre.',
      ],
      quest:
        '**Trouvez Haukadalur**, une vallée verte de l’ouest de l’Islande, en retrait de la vaste baie de Breiðafjörður.',
      hint: 'Elle est à environ 100 km au nord de Reykjavík, près du fond de la baie, juste au sud des fjords de l’Ouest.',
      outcome: [
        'Banni de la vallée, Erik s’installe dans les îles de la baie. Il y prête des planches sculptées de sa maison à un certain Thorgest, qui refuse de les rendre. Erik les reprend, Thorgest le poursuit, et deux fils de Thorgest meurent.',
        'L’assemblée met Erik hors la loi pour trois ans : n’importe qui peut le tuer. Des amis le cachent parmi les îles pendant que ses ennemis le cherchent.',
      ],
      place:
        'Presque certain : là où les sagas situent la ferme, des archéologues ont dégagé une maison de tourbe de cette époque, avec un long foyer au milieu. Une copie se dresse à côté.',
    },
    snaefellsjokull: {
      name: 'Snæfellsjökull, Islande',
      title: 'Snæfellsjökull',
      source: '982',
      summary:
        'Erik quitte l’Islande au pied de ce glacier, à la recherche d’une terre qu’un marin a jadis vue à l’ouest.',
      story: [
        'Où peut aller un hors-la-loi ? Erik se souvient d’une histoire. Des dizaines d’années plus tôt, un marin nommé Gunnbjörn a été emporté loin vers l’ouest, et y a vu des rochers, et une terre.',
        'Erik dit à ses amis qu’il va la chercher, et qu’il reviendra s’il la trouve. Ils l’accompagnent en mer au-delà des dernières îles, et se quittent en amis.',
      ],
      quest:
        '**Trouvez le Snæfellsjökull**, le glacier posé sur un volcan, dernière image de l’Islande pour les marins qui partent vers l’ouest.',
      hint: 'Il est tout au bout de la longue péninsule de l’ouest de l’Islande, au nord-ouest de Reykjavík, de l’autre côté de la baie.',
      outcome: [
        'Le glacier dans le dos, Erik met le cap à l’ouest. Par temps clair, on le voit de très loin en mer, ce qui aide à garder un cap droit.',
        'Des siècles plus tard, Jules Verne fera descendre ses héros dans ce volcan, en route vers le centre de la Terre.',
      ],
      place:
        'Certain : les deux sagas disent qu’il est parti de ce glacier, qui a gardé son nom.',
    },
    gunnbjorn: {
      name: 'Tasiilaq, Groenland',
      title: 'Le mur de glace',
      source: '982',
      summary:
        'Erik atteint la côte est du Groenland, toute de montagnes et de glace, et tourne au sud en quête d’une meilleure terre.',
      story: [
        'Après des jours en mer, des montagnes sortent de l’eau, de la roche noire avec de la glace derrière. C’est la terre dont parlait Gunnbjörn.',
        'On ne peut pas y vivre. La glace dérive le long de la côte, et les glaciers descendent jusqu’à la mer. Les sagas appellent « Chemise noire » la première montagne qu’Erik aperçoit.',
      ],
      quest:
        '**Trouvez la côte où Erik a vu le Groenland pour la première fois**, de l’autre côté de la mer depuis l’Islande, un peu au nord du plein ouest.',
      hint: 'Cherchez sur la côte est du Groenland, à peu près à la hauteur du nord de l’Islande, juste au sud du cercle polaire.',
      outcome: [
        'Erik ne s’arrête pas pour rester. Il longe la côte vers le sud, cherche un endroit où des gens pourraient vivre, et contourne la pointe sud du Groenland.',
        'D’autres avaient essayé avant lui : quelques années plus tôt, un groupe mené par Snæbjörn galti avait passé un hiver terrible dans ce pays, et échoué.',
      ],
      place:
        'Inconnu : personne ne peut dire quelle montagne c’était. Les rochers de Gunnbjörn étaient peut-être près de l’actuelle Tasiilaq, où cette image a été prise. C’était peut-être même un mirage. Un clic à moins de 180 km de là est juste.',
    },
    brattahlid: {
      name: 'Qassiarsuk, Groenland',
      title: 'Brattahlíð',
      source: '982–985',
      summary:
        'Erik explore pendant trois ans, choisit la meilleure terre au fond d’un fjord, et nomme le pays Groenland, « terre verte ».',
      story: [
        'À l’ouest de la pointe, tout change. De longs fjords entrent loin dans les terres, et tout au fond, à l’abri de la mer, il y a de l’herbe.',
        'Erik passe trois hivers à explorer, et donne des noms aux lieux. Il garde le meilleur pour lui : Brattahlíð, « la pente raide », sur le fjord qu’il appelle Eriksfjord.',
      ],
      quest:
        '**Trouvez Brattahlíð**, la ferme d’Erik, à près de 100 km de la pleine mer, au fond d’un fjord du sud du Groenland.',
      hint: 'Elle est dans l’extrême sud-ouest du Groenland, à environ 180 km au nord-ouest de sa pointe sud. Suivez le long fjord derrière Qaqortoq.',
      outcome: [
        'Ses trois ans passés, Erik rentre pour raconter ce qu’il a vu. Il appelle le pays Groenland, « terre verte », parce que, dit-il, les gens auront envie d’y aller s’il a un beau nom.',
        'Il régnera ici jusqu’à la fin de sa vie. Quand sa femme devient chrétienne, elle fait bâtir une église, mais pas trop près de la maison : Erik reste fidèle aux anciens dieux. Elle refuse de vivre encore avec lui et cela, dit la saga, le contrarie beaucoup.',
      ],
      place:
        'Presque certain : les ruines d’une grande ferme viking sont ici, et on a trouvé en 1961 une minuscule église de tourbe, très semblable à celle de la saga.',
    },
    eyrarbakki: {
      name: 'Eyrarbakki, Islande',
      title: 'Eyrar',
      source: '985 ou 986',
      summary:
        'Bjarni rentre de Norvège pour passer l’hiver avec son père, et apprend qu’il est parti pour le Groenland.',
      story: [
        'Le beau nom d’Erik fait effet. Environ 25 bateaux quittent l’Islande avec lui, pleins de familles, de bétail et d’outils. Seuls 14 arrivent ; les autres font demi-tour, ou se perdent.',
        'Ce même été, Bjarni Herjólfsson, un jeune marchand, arrive de Norvège, le bateau plein. Il passe un hiver sur deux chez son père. Cette fois, la maison est vide : son père est parti avec Erik.',
      ],
      quest:
        '**Trouvez Eyrar**, le port où Bjarni accoste, sur la côte sud de l’Islande, toute plate.',
      hint: 'Il est à environ 50 km au sud-est de Reykjavík, près de l’embouchure de la rivière Ölfusá.',
      outcome: [
        'Bjarni ne décharge même pas. Il compte passer l’hiver avec son père, comme toujours, et demande à son équipage s’il veut l’accompagner au Groenland.',
        '« On nous prendra pour des fous, dit-il, car aucun de nous n’a jamais navigué dans la mer du Groenland. » Tous acceptent.',
      ],
      place:
        'Presque certain : Eyrar est l’ancien nom de ce port. Pendant des siècles, il a été le plus important du sud.',
    },
    newfoundland: {
      name: 'Terre-Neuve, Canada',
      title: 'La côte inconnue',
      source: '985 ou 986',
      summary:
        'Perdu dans le brouillard, Bjarni voit une côte de forêts et de collines basses : le premier Européen, peut-être, à voir l’Amérique. Il n’y descend pas.',
      story: [
        'Pendant trois jours, tout va bien. Puis le vent tourne au nord et le brouillard tombe. Ils dérivent pendant bien des jours, sans savoir où.',
        'Enfin le soleil revient, et ils naviguent encore un jour. Une terre apparaît : ni montagnes ni glace, mais des collines basses, couvertes de forêts. « Cela ne peut pas être le Groenland », dit Bjarni.',
      ],
      quest:
        '**Trouvez la terre que Bjarni a sans doute vue la première**, une grande île boisée au large de la côte est du Canada.',
      hint: 'C’est la grande île triangulaire à l’entrée du golfe du Saint-Laurent.',
      outcome: [
        'L’équipage veut débarquer pour du bois et de l’eau. « Vous ne manquez ni de l’un ni de l’autre », dit Bjarni, et il met le cap au nord. Il longe une deuxième terre, plate et boisée, puis une troisième, avec des montagnes et des glaciers. Celle-là n’a rien à offrir, trouve-t-il, et il ne s’y arrête pas non plus.',
        'Il est donc peut-être le premier Européen à avoir vu l’Amérique, et il n’y a jamais mis le pied. On lui reprochera d’avoir été si peu curieux.',
      ],
      place:
        'Seulement probable : la saga ne donne que des jours de navigation et l’aspect des côtes. Beaucoup d’historiens pensent à Terre-Neuve, puis au Labrador et à l’île de Baffin ; d’autres placent ces trois terres ailleurs. Un clic n’importe où sur l’île est juste.',
    },
    herjolfsnes: {
      name: 'Ikigaat, Groenland',
      title: 'Herjolfsnes',
      source: '985 ou 986',
      summary:
        'Après quatre autres jours de mer, Bjarni accoste juste au pied de la nouvelle ferme de son père.',
      story: [
        'Poussés par un vent fort, ils quittent la troisième terre et gagnent le large. Bjarni fait réduire la voile, pour que rien ne casse.',
        'Quatre jours plus tard, une quatrième côte apparaît. « Voilà qui ressemble le plus à ce qu’on m’a dit du Groenland, dit Bjarni. C’est ici que nous débarquerons. »',
      ],
      quest:
        '**Trouvez Herjolfsnes**, « le cap de Herjólf », une ferme viking proche de la pointe sud du Groenland.',
      hint: 'Elle est sur la côte sud-ouest, à environ 50 km seulement au nord-ouest du cap Farvel.',
      outcome: [
        'Le soir, ils accostent au pied d’un cap où un bateau est amarré. Là vit Herjólf, le père de Bjarni. Sans carte, après des semaines d’errance, il a trouvé la bonne maison.',
        'Bjarni renonce à la mer et reste. Plus tard, Herjolfsnes sera un port connu, et ses tombes ont conservé les vêtements de ceux qu’on y a enterrés : des capuchons et des robes que l’on montre encore dans les musées.',
      ],
      place:
        'Presque certain : une église, des fermes et de nombreuses tombes ont été fouillées ici, même si la mer en a emporté une partie.',
    },
    nidaros: {
      name: 'Trondheim, Norvège',
      title: 'Nidaros',
      source: 'Vers 1000',
      summary:
        'Leif passe un hiver auprès du roi Olaf et se fait baptiser. En Norvège, on parle des terres que Bjarni a vues.',
      story: [
        'Les années passent. Leif, le fils d’Erik, est maintenant un homme : grand, fort et sage, dit la saga. Il part pour la Norvège, à la cour du roi Olaf Tryggvason.',
        'En chemin, les tempêtes le retiennent aux Hébrides presque tout un été, et il y tombe amoureux d’une femme noble, Thorgunna. Elle aura un fils de lui.',
      ],
      quest:
        '**Trouvez Nidaros**, la ville que le roi Olaf vient de fonder, au bord d’un fjord du milieu de la Norvège.',
      hint: 'C’est aujourd’hui la troisième ville de Norvège, sur la rive sud d’un large fjord, à environ 390 km au nord d’Oslo.',
      outcome: [
        'Le roi parle de sa foi à Leif, qui se fait baptiser avec son équipage. Selon l’une des sagas, Olaf le renvoie ensuite chez lui pour convertir le Groenland. Certains historiens en doutent.',
        'Bjarni aussi est allé en Norvège, et a parlé des terres qu’il a vues. On trouve qu’il a manqué de curiosité.',
      ],
      place:
        'Certain : Nidaros est l’ancien nom de Trondheim. Sa grande cathédrale a été bâtie plus tard, sur la tombe d’un autre roi Olaf.',
    },
    homecoming: {
      name: 'Qassiarsuk, Groenland',
      title: 'Retour chez son père',
      source: 'Vers 1000',
      summary:
        'Leif rentre, achète le bateau de Bjarni et demande à son père de diriger le voyage. Une chute de cheval retient Erik chez lui.',
      story: [
        'Leif rentre chez son père, et apporte la nouvelle foi. Selon l’une des sagas, beaucoup l’adoptent, sa mère Thjodhild parmi les premiers. Erik, lui, n’est pas pressé d’abandonner ses anciens dieux.',
        'Au Groenland, tout le monde parle maintenant d’explorer. Leif va voir Bjarni, lui achète son bateau et réunit un équipage de 35 hommes.',
      ],
      quest:
        '**Retrouvez la ferme de son père au Groenland** : vous y êtes déjà passé, avec Erik.',
      hint: 'C’est l’étape 5, au fond d’un long fjord du sud-ouest du Groenland.',
      outcome: [
        'Leif demande à son père de diriger le voyage. Erik se trouve trop vieux, mais finit par céder. Tout près du bateau, son cheval trébuche ; il tombe et se blesse au pied. « Je ne suis pas fait pour découvrir d’autres terres que celle-ci », dit-il, et il rentre chez lui.',
        'L’autre saga place la chute avant un voyage plus tardif. Erik vient de cacher un coffret d’or et d’argent quand il tombe de cheval et se casse des côtes. Il accuse le trésor caché, et fait dire à sa femme d’aller le chercher.',
      ],
      place:
        'Presque certain, comme avant : c’est la même ferme, vue de plus haut. D’ici, le fjord mène à la haute mer, et aux terres de l’ouest.',
    },
    helluland: {
      name: 'Île de Baffin, Canada',
      title: 'Helluland',
      source: 'Vers 1000',
      summary:
        'Leif suit la route de Bjarni à l’envers. Sa première terre n’est que roche et glaciers : il la nomme « terre des pierres plates ».',
      story: [
        'Leif quitte la ferme de son père avec 35 hommes, sur le bateau même qui a mené Bjarni le long des côtes inconnues.',
        'Il prend la route de Bjarni dans l’autre sens, et arrive d’abord à la terre que Bjarni a vue en dernier.',
      ],
      quest:
        '**Trouvez le Helluland**, une immense île de roche et de glace, de l’autre côté de la mer, à l’ouest du Groenland.',
      hint: 'C’est la plus grande île du Canada, entre le Groenland et la baie d’Hudson.',
      outcome: [
        'Ils gagnent la rive en canot. Pas un brin d’herbe : des glaciers à l’intérieur, et de là jusqu’à la mer, rien que de la roche plate. « Au moins, nous avons fait mieux que Bjarni : nous sommes descendus à terre », dit Leif.',
        'Il la nomme Helluland, « terre des pierres plates », et repart. L’autre saga ajoute qu’elle était pleine de renards arctiques.',
      ],
      place:
        'Probable : la plupart des spécialistes pensent à l’île de Baffin, certains au nord du Labrador. On discute encore pour savoir si les Vikings y ont séjourné. Le lieu de l’image n’est qu’un exemple, et un clic n’importe où sur l’île est juste.',
    },
    markland: {
      name: 'Cape Porcupine, Canada',
      title: 'Markland',
      source: 'Vers 1000',
      summary:
        'Des forêts et de longues plages blanches : Leif la nomme « terre des forêts ». Les Groenlandais y viendront chercher du bois pendant des siècles.',
      story: [
        'Leif descend vers le sud, et trouve une deuxième terre. Celle-ci est plate et couverte de forêts, avec de vastes plages de sable blanc qui descendent doucement vers la mer.',
        'Pour des gens du Groenland, où presque aucun arbre ne pousse, c’est un trésor. Il faut du bois pour les bateaux, les toits et les cercueils.',
      ],
      quest:
        '**Trouvez le Markland**, la « terre des forêts », sur la côte du Labrador, là où une plage de sable blanc s’étire sur des dizaines de kilomètres.',
      hint: 'Cherchez sur la côte est du Canada, à environ 280 km au nord de la pointe de Terre-Neuve, près d’une grande baie.',
      outcome: [
        '« Cette terre sera nommée d’après ce qu’elle offre », dit Leif. Ils ne restent pas longtemps : le vent souffle du nord-est, et ils repartent.',
        'L’autre saga parle de plages si longues qu’on les a nommées Furðustrandir, « les plages merveilleuses ». Et en 1347 encore, un bateau qui rentrait du Markland a dérivé jusqu’en Islande.',
      ],
      place:
        'Probable pour la région : le Markland faisait presque certainement partie du Labrador. Le cap Porcupine, avec les plus longues plages de cette côte, est une hypothèse appréciée, mais on n’y a rien trouvé de viking.',
    },
    'leifs-houses': {
      name: 'L’Anse aux Meadows, Canada',
      title: 'Les maisons de Leif',
      source: 'Vers 1000',
      summary:
        'Leif passe l’hiver au Vinland. On a trouvé ici huit bâtiments vikings, et du bois coupé en l’an 1021.',
      story: [
        'Après deux jours de mer, ils atteignent une île, et goûtent la rosée sur l’herbe : jamais rien n’a été si doux. Derrière, un cap pointe vers le nord. Le bateau s’échoue à marée basse, mais ils n’ont pas la patience d’attendre, et courent à terre.',
        'Il y a une rivière, un lac, et des saumons plus gros que tous ceux qu’ils ont vus. Ils décident de passer l’hiver ici, et bâtissent de grandes maisons.',
      ],
      quest:
        '**Trouvez les seules maisons vikings jamais découvertes en Amérique**, hors du Groenland, dans une baie herbeuse de Terre-Neuve.',
      hint: 'Elles sont à la pointe nord de l’île de Terre-Neuve, au bord du détroit qui la sépare du Labrador.',
      outcome: [
        'Huit bâtiments de tourbe s’élevaient ici, avec de la place pour des dizaines de personnes. Les Vikings y travaillaient le fer, réparaient leurs bateaux, et ont laissé une épingle de bronze et un fuseau, signe que des femmes vivaient ici aussi.',
        'Du bois trouvé ici a été coupé avec des lames de métal. Une tempête solaire avait marqué les cernes des arbres en 993 ; en comptant les cernes à partir de là, des chercheurs ont trouvé l’année où ces arbres ont été abattus : 1021, exactement.',
      ],
      place:
        'Il est certain que des Vikings ont vécu ici. Que ce soient les maisons mêmes de Leif, personne ne peut le prouver : le bois a une vingtaine d’années de moins que son voyage, et la vigne ne pousse pas si loin au nord.',
    },
    grapes: {
      name: 'Baie de Miramichi, Canada',
      title: 'Le pays des raisins',
      source: 'Vers 1000',
      summary:
        'Tyrkir trouve des raisins, et Leif nomme le pays Vinland. Des noix retrouvées près des maisons venaient des environs.',
      story: [
        'Chaque jour, Leif envoie la moitié de ses hommes explorer. Un soir, il en manque un : le vieux Tyrkir, un Allemand, qui a aidé à élever Leif. Leif part le chercher avec douze hommes.',
        'Tyrkir vient à leur rencontre, tout joyeux, roulant les yeux et parlant allemand. Enfin, il le dit en norrois : « J’ai trouvé des vignes et des raisins ! » En est-il sûr ? « Je suis né là où il ne manque ni des unes ni des autres. »',
      ],
      quest:
        '**Trouvez la région où ils ont peut-être cueilli du raisin**, sur la côte canadienne, dans le sud-ouest du golfe du Saint-Laurent.',
      hint: 'C’est une baie de la côte est du Nouveau-Brunswick, au nord-ouest de l’Île-du-Prince-Édouard.',
      outcome: [
        'Tout l’hiver, ils cueillent du raisin et abattent des arbres. Au printemps, ils rentrent, le bateau plein, et Leif nomme le pays d’après ce qu’il donne : Vinland, « le pays du vin ».',
        'Près du Groenland, il aperçoit des gens sur un rocher en pleine mer, et sauve ces quinze naufragés. Depuis, on l’appelle Leif le Chanceux.',
      ],
      place:
        'Une simple hypothèse, mais avec un indice : on a trouvé des noix cendrées près des maisons vikings de Terre-Neuve. Le noyer cendré ne pousse pas plus au nord qu’ici, la vigne sauvage non plus. Mais ils poussent aussi plus au sud, et le Vinland allait peut-être plus loin. Un clic à moins de 170 km est juste.',
    },
    hvalsey: {
      name: 'Hvalsey, Groenland',
      title: 'Hvalsey',
      source: 'Vers 1000–1408',
      summary:
        'Ceux qui partent ensuite au Vinland n’y restent pas. Au Groenland, les Vikings vivent encore quatre siècles, jusqu’à un dernier mariage.',
      story: [
        'Erik meurt l’hiver qui suit le retour de Leif, et Leif ne repart jamais. Son frère Thorvald, si. Il surprend neuf personnes sous des canots de peau, et en fait tuer huit. Beaucoup d’autres arrivent, et une flèche tue Thorvald.',
        'Puis Gudrid et Thorfinn Karlsefni essaient de s’installer là-bas avec une soixantaine de personnes. Leur fils Snorri naît au Vinland. Ils échangent des fourrures avec les gens du pays, puis se battent, et comprennent qu’ils ne vivront jamais en paix sur une terre déjà habitée. Ils rentrent.',
      ],
      quest:
        '**Trouvez Hvalsey**, « l’île aux baleines », l’église viking la mieux conservée du Groenland, au bord d’un fjord proche de la ferme d’Erik.',
      hint: 'Elle est dans le sud du Groenland, à environ 18 km au nord-est de la ville de Qaqortoq, et 40 km au sud de Brattahlíð.',
      outcome: [
        'Les fermes vikings du Groenland durent plus de 400 ans. Un jour de septembre 1408, Thorstein Olafsson et Sigrid Björnsdóttir se marient dans cette église. Ils partent vivre en Islande, et les lettres qui parlent de leur mariage sont les dernières nouvelles écrites des Vikings du Groenland.',
        'Personne ne sait au juste ce qui s’est passé ensuite. Un climat plus froid, moins de commerce et le départ des jeunes ont sans doute tous joué un rôle. Quand un missionnaire vient les chercher en 1721, il ne reste que des ruines. Les Inuits, eux, étaient toujours là.',
      ],
      place:
        'Certain : les murs de l’église sont encore presque aussi hauts qu’autrefois, et le mariage est connu par plusieurs lettres.',
    },
  },
}
