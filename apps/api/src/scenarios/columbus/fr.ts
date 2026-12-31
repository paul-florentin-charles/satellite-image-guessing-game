import type { ScenarioTexts } from '../scenario.ts'
import type { ColumbusStop } from './stops.ts'

export const fr: ScenarioTexts<ColumbusStop> = {
  title: 'Les voyages de Christophe Colomb',
  dates: '1492–1506',
  summary:
    'Mettez le cap à l’ouest pour atteindre l’Asie, et tombez sur un continent dont personne en Europe n’a entendu parler. Quatre traversées, de trois petits navires à une plage de la Jamaïque, et ce qu’elles ont fait à ceux qui vivaient là.',
  intro: [
    'En 1492, Christophe Colomb, un marin de Gênes, veut atteindre les richesses de l’Asie en naviguant vers l’ouest. Il croit la Terre bien plus petite qu’elle n’est. Les savants le lui disent, et ils ont raison. Mais la reine Isabelle de Castille et le roi Ferdinand d’Aragon le laissent essayer.',
    'Suivez-le dans quatre voyages. Lisez chaque partie du récit, trouvez sur la carte où elle vous mène, et regardez les routes grandir, une couleur pour chaque voyage.',
    'Son propre journal est perdu. Il nous en reste un long résumé du frère Bartolomé de las Casas, ainsi que des lettres de Colomb et de gens qui ont navigué avec lui. Tous sont espagnols ou au service de l’Espagne. Les habitants des îles n’ont laissé aucun récit écrit : nous ne les voyons donc que par les yeux de ceux qui ont pris leur terre. Chaque étape vous dit à quel point le lieu est sûr.',
  ],
  ending: [
    'Colomb n’a jamais clairement renoncé à croire qu’il avait atteint l’Asie. Le nouveau continent n’a donc pas pris son nom. En 1507, un cartographe l’appela Amérique, d’après Amerigo Vespucci, qui avait écrit que c’était un monde nouveau.',
    'Pour les habitants des îles, ce fut la fin de leur monde. Les maladies venues d’Europe, le travail forcé, la faim et la guerre les tuèrent si vite qu’au bout de quelques décennies il ne restait que des centaines de Taïnos sur Hispaniola, où ils avaient été des dizaines ou des centaines de milliers. Des navires amenèrent alors des Africains réduits en esclavage pour travailler à leur place.',
    'Les Taïnos n’ont pas entièrement disparu. Beaucoup de gens des Caraïbes descendent d’eux, et certains se disent taïnos aujourd’hui. Vous employez aussi leurs mots : hamac, canoë, ouragan, tabac et barbecue.',
  ],
  travellers: [
    'Premier voyage, 1492–1493',
    'Deuxième voyage, 1493–1496',
    'Troisième voyage, 1498–1500',
    'Quatrième voyage, 1502–1504',
  ],
  stops: {
    palos: {
      name: 'Palos de la Frontera, Espagne',
      title: 'Palos',
      source: '3 août 1492',
      summary:
        'Trois petits navires et environ 90 hommes quittent un modeste port de rivière pour chercher l’Asie à l’ouest.',
      story: [
        'Colomb attend cela depuis des années. Le Portugal l’a repoussé, et l’Espagne aussi, au début. Maintenant, le roi et la reine lui promettent le titre d’amiral, le gouvernement de toutes les terres qu’il trouvera, et un dixième de leurs richesses.',
        'Un petit port doit fournir deux des navires, en punition d’une vieille faute. Les marins se méfient de l’étranger. Martín Alonso Pinzón, un capitaine que tout le monde connaît ici, les convainc de venir.',
      ],
      quest:
        '**Trouvez Palos**, une petite ville sur une rivière du sud-ouest de l’Espagne, près de la frontière du Portugal.',
      hint: 'C’est en Andalousie, en face de Huelva, là où le Tinto et l’Odiel rejoignent l’Atlantique.',
      outcome: [
        'Le vendredi 3 août, à huit heures du matin, la Santa María, la Pinta et la Niña franchissent la barre à l’embouchure de la rivière.',
        'Il ne part pas tout de suite vers l’ouest. Il descend au sud, vers les îles Canaries, la dernière terre que l’Espagne possède dans l’océan.',
      ],
      place:
        'Certain : le journal donne le port et l’heure. La vase a depuis comblé la rivière, et l’ancien port est à sec.',
    },
    gomera: {
      name: 'La Gomera, îles Canaries',
      title: 'La Gomera',
      source: 'Août – 6 septembre 1492',
      summary:
        'Des réparations, de l’eau, du bois et de la viande au bord du monde connu. Ensuite, plus rien que l’océan.',
      story: [
        'Au bout de trois jours, le gouvernail de la Pinta se détache. Colomb soupçonne son propriétaire, qui ne voulait pas partir. Il faut des semaines pour le réparer, aux Canaries. En chemin, les équipages voient du feu sortir de la grande montagne de Tenerife.',
        'Puis les navires se rassemblent devant une île ronde, plus petite, pour charger de l’eau, du bois et de la viande. Des gens y jurent que chaque année ils voient une terre, loin à l’ouest.',
      ],
      quest:
        '**Trouvez La Gomera**, une petite île ronde dans l’ouest des Canaries.',
      hint: 'Elle se trouve juste à l’ouest de Tenerife et mesure environ 25 km de large, avec des vallées profondes qui vont de son centre à la mer.',
      outcome: [
        'Le 6 septembre, ils mettent à la voile. Bientôt, plus aucune terre n’est en vue. Colomb note chaque jour deux distances : la vraie, et une plus courte pour l’équipage, « pour qu’ils ne s’effraient pas ».',
        'Des semaines passent. Les aiguilles des boussoles ne montrent plus où elles devraient. Le 10 octobre, les hommes n’en peuvent plus, et il leur répond qu’il est inutile de se plaindre : il continuera jusqu’à ce qu’il trouve les Indes.',
      ],
      place: 'Certain : le journal nomme l’île et le jour de son départ.',
    },
    guanahani: {
      name: 'San Salvador, Bahamas',
      title: 'Guanahani',
      source: '12 octobre 1492',
      summary:
        'Deux heures après minuit, un marin voit la terre. Le soir même, Colomb pense déjà à des serviteurs.',
      story: [
        'Le 11 octobre passent un bâton sculpté et une branche couverte de baies. Ce soir-là, les marins chantent le Salve Regina, comme tous les jours. À dix heures, Colomb croit voir une lumière, « comme une petite chandelle de cire qui montait et descendait ».',
        'Deux heures après minuit, Rodrigo de Triana, sur la Pinta, voit la terre. Le matin, des gens viennent sur la plage. Ce sont des Lucayens, et ils appellent leur île Guanahani.',
      ],
      quest:
        '**Trouvez Guanahani**, une île basse avec des lacs en son milieu, au bord extérieur des Bahamas.',
      hint: 'C’est très probablement l’île qui fait face à l’Atlantique ouvert à environ 600 km au sud-est de Miami. Elle mesure une vingtaine de kilomètres de long.',
      outcome: [
        'Colomb débarque avec la bannière royale et déclare que l’île appartient à l’Espagne. Il distribue des bonnets rouges et des perles de verre. Des gens nagent jusqu’aux barques avec des perroquets, du coton et des lances. Il nomme l’île San Salvador, et eux « Indiens ».',
        'Ils « doivent être de bons serviteurs », écrit-il dès ce premier jour. Deux jours plus tard, il en prend sept de force pour lui servir d’interprètes, et note qu’avec cinquante hommes il pourrait faire faire aux autres tout ce qu’il voudrait.',
      ],
      place:
        'Incertain : le journal décrit une île plate et verte, avec un grand lac et un récif tout autour. La plupart pensent à celle-ci, qui a reçu le nom de San Salvador en 1925 pour cette raison. Plusieurs autres ont été proposées.',
    },
    bariay: {
      name: 'Bariay, Cuba',
      title: 'Bariay',
      source: '28 octobre 1492',
      summary:
        'Il prend Cuba pour l’Asie, et envoie un homme qui sait l’hébreu et l’arabe chercher son roi.',
      story: [
        'Les gens qu’il a emmenés lui parlent d’une grande île appelée Colba. Ce doit être Cipango, pense-t-il, le Japon de Marco Polo, et au-delà la terre du Grand Khan.',
        'Il entre dans une rivière entre les arbres et les palmiers. C’est « la plus belle terre que des yeux aient vue ». Les pêcheurs ont fui, et il ne reste qu’un chien, qui n’aboie jamais. Une montagne en porte une petite à son sommet, « comme une gracieuse mosquée ».',
      ],
      quest: '**Trouvez la baie de Bariay**, sur la côte nord-est de Cuba.',
      hint: 'Elle est dans la province de Holguín, à quelque 35 km au nord-est de la ville de ce nom, entre Gibara et les plages de Guardalavaca.',
      outcome: [
        'Plus loin sur la côte, il envoie deux hommes à l’intérieur des terres, vers le roi. L’un d’eux est Luis de Torres, qui sait l’hébreu et un peu d’arabe, des langues utiles à la cour du Khan. Ils trouvent un village d’une cinquantaine de maisons, où on les reçoit avec de grands honneurs.',
        'Au retour, ils croisent des gens qui aspirent la fumée d’un rouleau de feuilles allumé. C’est la première fois que des Européens voient du tabac.',
      ],
      place:
        'Presque certain : la montagne qui ressemble à une mosquée se dresse derrière cette baie. Quelques autres sur la côte le revendiquent aussi.',
    },
    navidad: {
      name: 'Caracol, Haïti',
      title: 'La Navidad',
      source: '25 décembre 1492',
      summary:
        'La nuit de Noël, un garçon tient la barre, et la Santa María s’échoue.',
      story: [
        'De Cuba, il passe à une grande île qu’il appelle La Española, Hispaniola. Les Taïnos qui y vivent portent de l’or. L’un de leurs rois, Guacanagarí, l’invite chez lui.',
        'La nuit de Noël, la mer est calme comme l’eau d’un bol. Tout le monde dort, et le marin à la barre la confie à un garçon, ce qui est interdit. Vers minuit, la Santa María glisse sur un banc de sable, si doucement que presque personne ne s’en aperçoit.',
      ],
      quest:
        '**Trouvez La Navidad**, sur une large baie de la côte nord d’Haïti.',
      hint: 'C’est à environ 15 km à l’est de la ville du Cap-Haïtien, près de la frontière avec la République dominicaine.',
      outcome: [
        'Le navire est perdu. Guacanagarí pleure en l’apprenant, et ses gens portent tout à terre. Il ne manque pas même une aiguille. « Ils aiment leur prochain comme eux-mêmes », écrit Colomb.',
        'Il y voit un signe de Dieu : il doit laisser des hommes ici. Avec le bois du navire, ils bâtissent un fort et lui donnent le nom de Noël, Navidad. 39 hommes restent, pour trouver de l’or jusqu’à son retour.',
      ],
      place:
        'Probable : la baie correspond au journal, et des objets qui viennent peut-être du fort y ont été découverts en 1977. Il n’y a pas de preuve définitive, et le navire n’a jamais été retrouvé.',
    },
    samana: {
      name: 'Baie de Samaná, République dominicaine',
      title: 'Le golfe des Flèches',
      source: '13 janvier 1493',
      summary:
        'Des hommes aux longs arcs ne veulent pas vendre toutes leurs armes. C’est le premier combat.',
      story: [
        'En route vers l’est, à la recherche d’un vent pour rentrer, il jette l’ancre dans une grande baie. Les gens y sont différents. Leur visage est noirci au charbon, leurs cheveux sont longs et noués derrière la tête, et ils portent des arcs aussi grands que ceux des Anglais. Ce sont probablement des Ciguayos.',
        'Sept marins vont à terre pour acheter des arcs. Les hommes en vendent deux. Puis plus de cinquante d’entre eux courent chercher leurs armes et des cordes.',
      ],
      quest:
        '**Trouvez le golfe des Flèches**, une baie longue et étroite dans l’est d’Hispaniola.',
      hint: 'Il est sur la côte nord-est de la République dominicaine, au sud d’une péninsule montagneuse. Les baleines à bosse y viennent en hiver.',
      outcome: [
        'Les marins attaquent les premiers. Ils blessent deux hommes, et les autres s’enfuient en laissant leurs flèches. C’est le premier sang entre des Espagnols et les habitants de ces îles que rapporte le journal.',
        'Le lendemain, leur chef vient au navire en paix, et Colomb lui donne des biscuits et du miel. Le 16 janvier, il met le cap sur l’Espagne.',
      ],
      place:
        'Presque certain que ce fut dans cette baie ou juste à côté. Sur quelle plage, personne ne le sait.',
    },
    'santa-maria': {
      name: 'Santa Maria, Açores',
      title: 'Santa Maria',
      source: '14–24 février 1493',
      summary:
        'Ils survivent à une terrible tempête, vont remercier le ciel en chemise, et sont arrêtés.',
      story: [
        'Pinzón est revenu avec la Pinta. À la mi-février, une tempête frappe les deux petits navires, qui se perdent de vue. Sur la Niña, les hommes tirent des pois chiches d’un bonnet pour désigner celui qui partira en pèlerinage. Colomb tire celui qui porte une croix.',
        'Il craint que personne ne sache jamais ce qu’il a trouvé. Il l’écrit sur un parchemin, l’enveloppe dans une toile cirée, l’enferme dans un tonneau et le jette à la mer.',
      ],
      quest:
        '**Trouvez la première île** qu’ils atteignent, dans le sud-est des Açores.',
      hint: 'Elle est petite, environ 15 km de long, et se trouve au sud de São Miguel, loin dans l’Atlantique, à la latitude du sud de l’Espagne.',
      outcome: [
        'La moitié de l’équipage marche en chemise jusqu’à une chapelle, comme promis. Pendant qu’ils prient, les Portugais les arrêtent. Le capitaine veut aussi Colomb.',
        'Il menace et négocie, et le vent rompt ses câbles. Après plusieurs jours, un notaire et deux prêtres lisent ses papiers, et les hommes sont libérés. Le tonneau n’a jamais été retrouvé.',
      ],
      place:
        'Certain : le journal donne son nom. La chapelle serait celle d’Anjos, sur la côte nord.',
    },
    lisbon: {
      name: 'Lisbonne, Portugal',
      title: 'Lisbonne',
      source: '4–13 mars 1493',
      summary:
        'Une autre tempête le pousse vers le roi qui l’avait jadis renvoyé.',
      story: [
        'Il veut atteindre l’Espagne, mais une nouvelle tempête déchire toutes ses voiles et le pousse vers les rochers. Le 4 mars, il se réfugie dans l’embouchure d’un grand fleuve, justement au Portugal.',
        'Près de lui se trouve un grand navire de guerre. Son maître est Bartolomeu Dias, qui a contourné la pointe sud de l’Afrique. Puis des foules viennent en barque regarder les « Indiens », si nombreuses que l’eau en est couverte.',
      ],
      quest:
        '**Trouvez Lisbonne**, le port d’où le Portugal envoie ses navires en Afrique.',
      hint: 'Elle est sur le Tage, près de l’endroit où le fleuve rejoint l’Atlantique.',
      outcome: [
        'Le roi Jean II le reçoit avec honneur. Des années plus tôt, il avait refusé de payer ce voyage. Il fait maintenant remarquer que, selon un vieux traité, les nouvelles terres lui appartiennent.',
        'Les deux royaumes se disputent jusqu’au traité de Tordesillas de 1494, qui coupe l’océan en deux : l’ouest pour l’Espagne, l’est pour le Portugal. Personne ne demande l’avis de ceux qui y vivent.',
      ],
      place:
        'Certain : il a mouillé à Restelo, l’actuel Belém. Il a rencontré le roi dans un monastère à une cinquantaine de kilomètres.',
    },
    barcelona: {
      name: 'Barcelone, Espagne',
      title: 'Barcelone',
      source: 'Avril 1493',
      summary:
        'Avec des perroquets, de l’or et six captifs, il se présente au roi et à la reine, et peut s’asseoir.',
      story: [
        'Le 15 mars, il est de retour dans la rivière quittée sept mois plus tôt. Pinzón est rentré lui aussi, malade, et meurt peu après. La cour est à l’autre bout du pays.',
        'Colomb traverse l’Espagne avec des perroquets, des masques d’or et les gens qu’il a pris dans les îles. Une lettre à la cour l’a précédé. Imprimée ce printemps-là, elle porte bientôt la nouvelle à travers l’Europe.',
      ],
      quest: '**Trouvez Barcelone**, où séjournent le roi et la reine.',
      hint: 'C’est le grand port méditerranéen de la Catalogne, entre deux fleuves et une chaîne de collines.',
      outcome: [
        'Ferdinand et Isabelle se lèvent pour le saluer et le font asseoir à côté d’eux, un rare honneur. Il est désormais amiral de la mer Océane et vice-roi des Indes.',
        'Dans la lettre, il leur promet de l’or, du coton, des épices et des « esclaves, autant » qu’ils « voudront en faire charger ». Ils veulent qu’il reparte aussitôt, avec beaucoup plus de navires.',
      ],
      place:
        'Certain : la cour était ici ce printemps-là. On ignore dans quel bâtiment il fut reçu. Certains disent au palais royal, sur la Plaça del Rei.',
    },
    cadiz: {
      name: 'Cadix, Espagne',
      title: 'Cadix',
      source: '25 septembre 1493',
      summary:
        'Cette fois, il y a 17 navires et plus de mille hommes, qui viennent pour rester.',
      story: [
        'Six mois plus tard, il n’y a plus personne à convaincre. Soldats, paysans, artisans, prêtres et jeunes nobles veulent tous venir. Ils chargent des chevaux, des porcs, du blé, de la canne à sucre et des fusils.',
        'Un médecin de la cour vient aussi. Le docteur Chanca racontera le voyage dans une longue lettre à sa ville, Séville.',
      ],
      quest:
        '**Trouvez Cadix**, un vieux port sur une étroite langue de terre dans le sud de l’Espagne.',
      hint: 'Il est sur l’Atlantique, au nord-ouest du détroit de Gibraltar, presque entièrement entouré d’eau.',
      outcome: [
        'Le 25 septembre, 17 navires partent avec environ 1 200 hommes. Ce n’est plus une exploration. Ils viennent fonder une colonie.',
        'Il prend une route plus au sud que la première fois. Après les Canaries, l’alizé leur fait traverser l’océan en trois semaines seulement.',
      ],
      place: 'Certain : le docteur Chanca nomme le port et le jour.',
    },
    dominica: {
      name: 'Dominique',
      title: 'L’île du Dimanche',
      source: '3 novembre 1493',
      summary:
        'À l’aube d’un dimanche, le pilote pousse un cri, et une montagne verte se dresse devant eux.',
      story: [
        'Les hommes n’en peuvent plus de la mauvaise nourriture, ni de pomper l’eau des navires qui fuient. « Tous soupiraient après la terre », dit le docteur Chanca.',
        'À l’aube du dimanche 3 novembre, un pilote s’écrie : « La récompense, je vois la terre ! » Devant eux se dresse une île haute et montagneuse, verte jusqu’au bord de l’eau. Cinq autres apparaissent le même jour.',
      ],
      quest:
        '**Trouvez l’île qui porte le nom du dimanche**, au milieu de l’arc des Petites Antilles.',
      hint: 'C’est l’une des îles les plus montagneuses des Caraïbes, entre la Guadeloupe et la Martinique, et un pays à elle seule.',
      outcome: [
        'Ils longent sa côte sur plus d’une lieue à la recherche d’un port, sans en trouver, et mouillent donc devant une île plate voisine. Des marins y goûtent un fruit inconnu. Leur visage enfle, et la douleur les rend presque fous.',
        'Son peuple, les Kalinagos, l’appelait Wai’tu kubuli. Ils y vivent encore aujourd’hui, et possèdent leur propre territoire sur la côte est.',
      ],
      place:
        'Presque certain : l’île a gardé ce nom, et se trouve là où le docteur Chanca la situe.',
    },
    guadeloupe: {
      name: 'Guadeloupe, France',
      title: 'Guadeloupe',
      source: '4–10 novembre 1493',
      summary:
        'Une cascade semble tomber du ciel, sept hommes se perdent dans la forêt, et une rumeur devient un prétexte.',
      story: [
        'L’île suivante a une montagne « qui semblait presque atteindre les cieux ». À trois lieues de distance, ils y voient quelque chose de blanc et font des paris : roche ou eau ? C’est une cascade.',
        'Les villages sont vides, car les gens ont fui. Dans les maisons, les Espagnols trouvent de belles étoffes de coton, et des os humains. Ils sont maintenant sûrs que ce sont les Caraïbes, dont on dit qu’ils mangent des hommes.',
      ],
      quest:
        '**Trouvez la Guadeloupe**, deux îles qui se touchent presque, comme les ailes d’un papillon.',
      hint: 'Elle est au nord de la Dominique. Ils ont débarqué sur l’aile ouest, qui est haute et porte un volcan.',
      outcome: [
        'Un capitaine se perd dans la forêt avec six hommes. Elle est si épaisse qu’ils ne voient pas les étoiles, et il leur faut quatre jours pour revenir. Des femmes captives sur l’île viennent aux navires et demandent à être emmenées.',
        'Aujourd’hui, beaucoup d’historiens doutent de ce qui est dit ici des mangeurs d’hommes. Les os étaient peut-être ceux d’ancêtres, gardés avec respect. Pour l’Espagne, le mot « Caraïbe » eut vite son utilité : ceux qu’on appelait ainsi pouvaient être légalement réduits en esclavage.',
      ],
      place:
        'Certain : elle a gardé le nom qu’il lui a donné, celui d’un monastère d’Espagne. La cascade est probablement l’une des chutes du Carbet.',
    },
    'saint-croix': {
      name: 'Sainte-Croix, îles Vierges des États-Unis',
      title: 'Santa Cruz',
      source: '14 novembre 1493',
      summary:
        'Quatre hommes et deux femmes dans une pirogue se défendent contre vingt-cinq Espagnols.',
      story: [
        'À midi, ils atteignent une île cultivée d’un bout à l’autre. Une barque va à terre et prend des femmes et des garçons dans un village.',
        'À son retour, une pirogue passe la pointe : quatre hommes, deux femmes et un garçon. Ils voient la flotte et, pendant une heure, ne bougent plus, tant ils sont stupéfaits.',
      ],
      quest:
        '**Trouvez Santa Cruz**, une longue île isolée au sud des autres îles Vierges.',
      hint: 'Elle est à environ 100 km au sud-est de Porto Rico. La baie se trouve au milieu de sa côte nord.',
      outcome: [
        'Les Espagnols leur coupent la route. Alors les six prennent leurs arcs, les femmes comme les hommes, « avec un très grand courage », écrit le docteur Chanca. Même quand leur pirogue est renversée, ils continuent à tirer dans l’eau. Deux Espagnols sont touchés, et l’un d’eux en meurt.',
        'Tous sont capturés, l’un d’eux blessé à mort. Un noble qui est à bord, Michele da Cuneo, se vantera dans une lettre que Colomb lui a donné l’une des femmes, qu’il l’a battue et violée. C’est l’un des rares récits qui disent ouvertement ce que signifiait la conquête.',
      ],
      place:
        'Presque certain : la baie de Salt River correspond aux récits. C’est le seul endroit des États-Unis actuels où l’on sait que des hommes de Colomb ont débarqué.',
    },
    'navidad-burned': {
      name: 'Caracol, Haïti',
      title: 'La Navidad, onze mois plus tard',
      source: '27–28 novembre 1493',
      summary:
        'Il fait tirer deux coups de canon pour saluer les 39 hommes laissés là. Personne ne répond.',
      story: [
        'Il se hâte de retrouver les hommes du fort. En chemin, au bord d’une rivière, ses gens trouvent quatre corps, dont deux avec une corde. L’un d’eux porte la barbe. Les habitants des îles n’en ont pas.',
        'La nuit, ils mouillent près de l’endroit où la Santa María s’est perdue. Colomb fait tirer deux coups de canon. Aucune réponse ne vient, et il n’y a pas une lumière sur le rivage.',
      ],
      quest:
        '**Retournez à La Navidad**, le fort bâti avec le bois de la Santa María. Cette fois, vous connaissez le chemin.',
      hint: 'C’est sur la côte nord d’Haïti, à l’est du Cap-Haïtien, là où il a passé son premier Noël dans les îles.',
      outcome: [
        'Le fort est entièrement brûlé, et les 39 hommes sont morts. Ils s’étaient battus entre eux pour l’or et les femmes, et certains en avaient pris trois ou quatre chacun. Puis le cacique Caonabo est descendu des montagnes et a tué les autres.',
        'Guacanagarí dit qu’il a combattu à leurs côtés et qu’il a été blessé. Le docteur Chanca examine sa jambe, et ne trouve rien. Colomb laisse passer, mais l’amitié est finie.',
      ],
      place:
        'Probable, comme la première fois : le fort n’a jamais été retrouvé avec certitude.',
    },
    isabela: {
      name: 'La Isabela, République dominicaine',
      title: 'La Isabela',
      source: 'Janvier 1494 – mars 1496',
      summary:
        'La première ville espagnole d’Amérique : la faim, la fièvre, et un tribut d’or que personne ne peut payer.',
      story: [
        'Le vent leur est si contraire que revenir en arrière le long de la côte coûte plus d’efforts que tout l’océan. Épuisés, ils débarquent au premier bon endroit, et Colomb y fonde une ville. Il lui donne le nom de la reine.',
        'Elle a une église, un entrepôt et une maison de pierre pour lui. Mais en quelques jours, un tiers des hommes sont malades, et la nourriture vient à manquer. Beaucoup sont de jeunes nobles qui n’ont jamais eu l’intention de travailler. Maintenant ils le doivent, et ils le haïssent pour cela.',
      ],
      quest:
        '**Trouvez La Isabela**, la première ville fondée par l’Espagne en Amérique, sur la côte nord d’Hispaniola.',
      hint: 'Elle est en République dominicaine, à l’ouest de Puerto Plata, sur une petite pointe près d’une rivière.',
      outcome: [
        'Il y a de l’or dans les collines du Cibao, mais trop peu. En 1495, Colomb envoie environ 500 personnes en Espagne pour être vendues comme esclaves, et fait la guerre avec des chevaux et des chiens à ceux qui résistent.',
        'Puis il exige un tribut. Au pays de l’or, toute personne d’au moins 14 ans doit remplir de poudre d’or un grelot de faucon tous les trois mois. C’est plus que n’en contiennent les rivières. Ceux qui ne peuvent pas payer sont punis. Beaucoup fuient, beaucoup meurent de faim. En 1500, la ville est déserte.',
      ],
      place: 'Certain : ses fondations ont été mises au jour, et se visitent.',
    },
    juventud: {
      name: 'Île de la Jeunesse, Cuba',
      title: 'La Evangelista',
      source: 'Juin 1494',
      summary:
        'Tous les hommes à bord doivent jurer que Cuba n’est pas une île.',
      story: [
        'En avril, il confie la colonie à son frère Diego et part chercher la Chine. Pendant des semaines, il longe la côte sud de Cuba, dans un labyrinthe d’îlots, sur une eau parfois blanche comme du lait.',
        'Ce doit être un continent. Une île ne peut pas être aussi longue. Mais les navires fuient, les vivres pourrissent, et les équipages veulent rentrer.',
      ],
      quest:
        '**Trouvez La Evangelista**, la grande île où il fait demi-tour, au sud de l’ouest de Cuba.',
      hint: 'Elle est presque ronde, d’environ 60 km de large, et a porté bien des noms depuis, dont celui d’île des Pins.',
      outcome: [
        'Le 12 juin, il envoie un notaire de navire en navire. Tous doivent jurer que Cuba est la terre ferme de l’Asie. Quiconque dira ensuite le contraire paiera une amende et aura la langue coupée.',
        'Le bout de l’île n’est plus très loin, mais il ne le sait pas. Il remplit ici ses tonneaux d’eau et fait demi-tour. Il arrive à La Isabela si malade qu’il voit à peine.',
      ],
      place:
        'Presque certain : c’est la seule grande île devant cette côte. Le serment fut prêté juste avant, le long de la côte de Cuba.',
    },
    sanlucar: {
      name: 'Sanlúcar de Barrameda, Espagne',
      title: 'Sanlúcar',
      source: '30 mai 1498',
      summary:
        'Sa gloire a pâli, et il lui faut deux ans pour trouver six navires et assez d’hommes.',
      story: [
        'Il est rentré en 1496, et les plaintes des colons avec lui. L’or n’a pas payé les navires. Plus grand monde ne veut aller aux Indes, si bien qu’on offre leur grâce à des condamnés s’ils partent.',
        'Il faut attendre 1498 pour équiper six navires. Le roi du Portugal, dit-on, croyait qu’il y avait une grande terre au sud. Colomb veut voir s’il avait raison.',
      ],
      quest:
        '**Trouvez Sanlúcar**, à l’embouchure du fleuve qui mène à Séville.',
      hint: 'C’est là que le Guadalquivir rejoint l’Atlantique, à environ 35 km au nord de Cadix, en face des marais de Doñana.',
      outcome: [
        'Il part le 30 mai « au nom de la Très Sainte Trinité ». Des navires de guerre français l’attendent, alors il fait un détour par Madère.',
        'Aux Canaries, il envoie trois navires droit vers Hispaniola avec des vivres. Avec les trois autres, il met le cap au sud, plus loin que jamais.',
      ],
      place: 'Certain : Las Casas nomme le port et le jour.',
    },
    'boa-vista': {
      name: 'Boa Vista, Cap-Vert',
      title: 'Boa Vista',
      source: '27 juin 1498',
      summary:
        'Une île appelée « bonne vue », où rien n’est vert et où les malades mangent des tortues.',
      story: [
        'Au large de l’Afrique se trouvent des îles qui appartiennent au Portugal. Leur nom est faux, remarque-t-il : elles portent celui d’un cap vert, mais sont si sèches qu’il n’y voit rien de vert.',
        'Il jette l’ancre devant la deuxième. Des lépreux viennent ici pour guérir. Ils mangent des tortues et se lavent dans leur sang.',
      ],
      quest:
        '**Trouvez Boa Vista**, une île sèche de dunes dans l’est du Cap-Vert.',
      hint: 'C’est l’île du Cap-Vert la plus proche de l’Afrique, au sud de Sal, et presque ronde.',
      outcome: [
        'Il n’y a ici que six ou sept maisons, et une foule de chèvres. Il embarque du sel et de la viande. Sur l’île suivante, il attend huit jours du bétail pour sa colonie, en vain.',
        'En juillet, le vent tombe tout à fait. Pendant huit jours, les navires sont immobiles dans une telle chaleur que les hommes croient brûler. Les tonneaux de vin éclatent, et la viande pourrit. Quand le vent revient, il file droit vers l’ouest.',
      ],
      place: 'Certain : Las Casas donne le nom qu’elle porte encore.',
    },
    trinidad: {
      name: 'Trinité, Trinité-et-Tobago',
      title: 'Trinité',
      source: '31 juillet 1498',
      summary:
        'Alors que l’eau va manquer, un marin voit trois montagnes. La danse de bienvenue tourne mal.',
      story: [
        'Après des semaines en mer, ils manquent d’eau. Colomb renonce à l’ouest et tourne au nord, vers les îles qu’il connaît. À midi ce jour-là, son serviteur Alonso Pérez grimpe en haut du mât et voit trois montagnes, unies à leur pied.',
        'Il avait décidé de donner à la première terre trouvée le nom du Dieu en trois personnes. Trois en une : cela lui paraît un miracle.',
      ],
      quest:
        '**Trouvez l’île de la Trinité**, une grande île carrée tout près de la côte de l’Amérique du Sud.',
      hint: 'C’est l’île la plus méridionale des Caraïbes, à 11 km seulement du Venezuela au plus près.',
      outcome: [
        'Une pirogue arrive avec 25 jeunes hommes. Pour leur plaire, Colomb fait jouer du tambourin et danser des mousses sur le pont. Ils prennent cela pour une danse de guerre, lâchent leurs pagaies et tirent une nuée de flèches.',
        'Au sud, il voit une autre côte. Il la prend pour une île de plus. C’est l’Amérique du Sud.',
      ],
      place:
        'Certain : elle a gardé son nom. Les trois montagnes sont probablement les Trinity Hills, au sud-est.',
    },
    paria: {
      name: 'Golfe de Paria, Venezuela',
      title: 'Paria',
      source: 'Août 1498',
      summary:
        'Il coule ici tant d’eau douce qu’elle ne peut venir que d’un continent.',
      story: [
        'La nuit, dans le détroit, il entend un terrible grondement. Une vague aussi haute que le navire arrive, le soulève et le laisse retomber. Il écrit qu’il en sent encore la peur dans son corps. Il appelle le détroit la Bouche du Serpent.',
        'Derrière s’étend un golfe calme. Plus il y avance, moins l’eau est salée. À la fin, elle est assez douce pour être bue.',
      ],
      quest:
        '**Trouvez le golfe de Paria**, une mer presque fermée entre la Trinité et le continent.',
      hint: 'Il est à l’extrême nord-est du Venezuela. Une longue péninsule montagneuse le ferme au nord, et le delta de l’Orénoque se trouve au sud.',
      outcome: [
        'Vers le 5 août, ses hommes débarquent sur la péninsule. Pour autant qu’on sache, aucun Européen n’avait encore mis le pied en Amérique du Sud. Les gens sont aimables, vivent dans de belles maisons, et portent de l’or et des perles. Il en emmène six.',
        'Tant d’eau suppose une terre immense. Il écrit au roi et à la reine de « ces terres, si vastes, qui sont un autre monde ». Puis il lui vient une autre idée. La Bible dit qu’un grand fleuve sort du Paradis terrestre, et tout le monde le situe au bout de l’Orient. Peut-être en est-il proche.',
      ],
      place:
        'Certain que ce fut ce golfe. L’endroit exact du premier débarquement sur la péninsule est discuté.',
    },
    'santo-domingo': {
      name: 'Saint-Domingue, République dominicaine',
      title: 'Saint-Domingue',
      source: 'Août 1498 – octobre 1500',
      summary: 'Le vice-roi des Indes est mis aux fers et renvoyé au pays.',
      story: [
        'Son frère Barthélemy a déplacé la colonie sur la côte sud d’Hispaniola. Quand Colomb arrive, à moitié aveugle tant ses yeux lui font mal, une bonne partie des colons sont en révolte.',
        'Il n’arrive pas à rétablir l’ordre. Il donne des terres aux rebelles, avec les Taïnos qui y vivent pour les travailler. Il en fait pendre d’autres. Chaque navire porte des plaintes en Espagne, et la cour envoie un juge, Francisco de Bobadilla.',
      ],
      quest:
        '**Trouvez Saint-Domingue**, la nouvelle capitale de la colonie, à l’embouchure d’un fleuve.',
      hint: 'Elle est sur la côte sud d’Hispaniola, et c’est aujourd’hui la capitale de la République dominicaine.',
      outcome: [
        'Quand Bobadilla entre au port, en août 1500, des corps pendent au gibet. Il s’installe dans la maison de l’amiral et fait mettre aux fers les trois frères. Les témoins ne sont pas difficiles à trouver.',
        'En mer, le capitaine propose de lui ôter ses chaînes. D’après son fils, Colomb refuse : seuls le roi et la reine le peuvent. Ils le font, et en ont honte. Mais il ne gouvernera plus jamais.',
      ],
      place:
        'Certain : la ville ne s’est jamais beaucoup déplacée. Elle se trouvait d’abord sur l’autre rive du fleuve.',
    },
    hurricane: {
      name: 'Saint-Domingue, République dominicaine',
      title: 'Le port fermé',
      source: '29 juin 1502',
      summary:
        'Il annonce un ouragan, et personne ne le croit. Une flotte d’une trentaine de navires prend la mer.',
      story: [
        'Il a plus de 50 ans et il est malade. Avec quatre vieux navires, il peut partir une fois encore, pour chercher un passage vers l’Inde. Son fils Fernand, 13 ans, est à bord. Un ordre est strict : il ne doit pas débarquer dans sa propre colonie.',
        'Mais l’un des navires ne tient presque plus la mer, et il voit les signes d’une grande tempête. Il jette donc l’ancre devant le port même où on l’a mis aux fers, demande un abri, et avertit le gouverneur de ne pas laisser partir sa flotte.',
      ],
      quest: '**Trouvez le port qui lui est fermé**. Vous y êtes déjà venu.',
      hint: 'C’est la capitale fondée par son frère, sur la côte sud d’Hispaniola.',
      outcome: [
        'Le gouverneur Ovando refuse, et l’on se moque du prophète. La flotte part pour l’Espagne, chargée d’or. Deux jours plus tard, l’ouragan frappe. Une vingtaine de navires coulent avec environ 500 personnes. Parmi elles, Bobadilla et un cacique captif, Guarionex.',
        'Colomb s’est abrité près de la côte, et ses quatre navires survivent. De la grande flotte, un seul atteint l’Espagne, dit-on : celui qui porte son or à lui. Ses ennemis disent qu’il a fait venir la tempête par magie.',
      ],
      place:
        'Certain : sa lettre de la Jamaïque le raconte. Il a affronté la tempête un peu plus à l’ouest.',
    },
    guanaja: {
      name: 'Guanaja, Honduras',
      title: 'L’île des Pins',
      source: '30 juillet 1502',
      summary:
        'Passe une pirogue longue comme une galère, pleine de choses que personne n’a dans les îles.',
      story: [
        'Des courants l’emportent à travers la mer jusqu’à une petite île boisée, non loin d’une côte élevée. Il lui donne le nom de ses pins.',
        'Arrive alors une pirogue, taillée dans un seul tronc et longue comme une galère. Vingt-cinq hommes pagaient. Au milieu, sous un toit de palmes, est assis un homme avec ses femmes et ses enfants.',
      ],
      quest:
        '**Trouvez l’île des Pins**, l’une des îles de la Baie, au large de la côte nord du Honduras.',
      hint: 'C’est la plus orientale des trois grandes, au-delà de Roatán, longue d’environ 15 km.',
      outcome: [
        'Elle est chargée d’étoffes de coton colorées, de haches et de clochettes de cuivre, d’épées de bois à tranchant de pierre, de bière de maïs, et de fèves brunes sans doute précieuses, car tous se baissent dès qu’il en tombe une. Ce sont des fèves de cacao, qui servent de monnaie. Pour autant qu’on sache, aucun Européen n’en a vu auparavant.',
        'Les marchands étaient peut-être des Mayas, et parlent d’un riche pays à l’ouest. S’il les avait suivis, il aurait peut-être trouvé les villes du Mexique. Mais il cherche un détroit. Il prend ce qui lui plaît, garde un vieil homme comme guide, et tourne vers l’est.',
      ],
      place:
        'Presque certain : son fils décrit l’île, et les cartes la montrent bientôt ici.',
    },
    gracias: {
      name: 'Cap Gracias a Dios, Nicaragua et Honduras',
      title: 'Le cap Merci-à-Dieu',
      source: '12 septembre 1502',
      summary:
        'Après des semaines de pluie et de tonnerre, la côte tourne enfin au sud, et le vent aussi.',
      story: [
        'Le long du continent, il navigue contre le vent, le courant et la pluie. « Je n’ai vu ni soleil ni étoiles », écrit-il. Les voiles sont déchirées, les hommes se confessent les uns aux autres et attendent la fin du monde.',
        'Il est si malade qu’il commande depuis une petite cabine bâtie sur le pont. Ce qui lui fait le plus de mal, c’est de voir son fils dans tout cela. Mais le garçon redonne courage aux autres, « comme s’il avait passé quatre-vingts ans en mer ».',
      ],
      quest:
        '**Trouvez le cap pour lequel il a remercié Dieu**, là où la côte de l’Amérique centrale tourne brusquement au sud.',
      hint: 'Il est à l’embouchure du fleuve Coco, à la frontière du Honduras et du Nicaragua.',
      outcome: [
        'Le 12 septembre, ils doublent un cap bas, et soudain le vent est avec eux. Il remercie Dieu, et donne ce nom au cap.',
        'Il suit maintenant la côte vers le sud, le long du Nicaragua et du Costa Rica actuels. Les gens portent au cou des disques d’or. Ils lui parlent d’un riche pays au bord de la mer, à neuf jours de marche au-delà des montagnes. De là, calcule-t-il, il n’y a que dix jours jusqu’au Gange. Cette mer était probablement le Pacifique.',
      ],
      place: 'Certain : le cap porte encore ce nom.',
    },
    portobelo: {
      name: 'Portobelo, Panama',
      title: 'Portobelo',
      source: 'Novembre 1502',
      summary: 'Un beau port, à 70 km du Pacifique. Il ne le saura jamais.',
      story: [
        'Le 2 novembre, il entre dans une baie si belle, entourée de champs et de maisons, qu’il l’appelle « beau port ». La pluie l’y retient une semaine.',
        'Il va un peu plus à l’est, puis fait demi-tour. Commence alors la pire tempête de sa vie. « Jamais on ne vit la mer si haute, si effrayante, si couverte d’écume. » Jour et nuit, le ciel brûle comme une fournaise.',
      ],
      quest:
        '**Trouvez Portobelo**, une baie profonde sur la côte caraïbe du Panama.',
      hint: 'Elle est à environ 30 km au nord-est de Colón, où commence aujourd’hui le canal de Panama.',
      outcome: [
        'Pendant un mois, le vent le ballotte le long de cette côte, jusqu’après Noël.',
        'Il n’y a pas de détroit ici. Mais l’autre océan n’est qu’à 70 km. En 1513, Vasco Núñez de Balboa traversera les montagnes et le verra. L’or du Pérou partira plus tard de cette baie.',
      ],
      place: 'Certain : la ville a gardé le nom qu’il a donné à la baie.',
    },
    belen: {
      name: 'Río Belén, Panama',
      title: 'Belén',
      source: 'Janvier – avril 1503',
      summary:
        'Il bâtit un village sur une rivière pleine d’or, et capture le roi à qui est cette terre.',
      story: [
        'Le 6 janvier, jour des Rois, il trouve refuge dans une rivière et l’appelle Belén, Bethléem. C’est le Veragua, le pays de l’or. En deux heures, ses hommes ramassent de l’or entre les racines des arbres.',
        'Il décide de laisser ici son frère avec 80 hommes, et fait construire des maisons. Le roi du pays, que les Espagnols appellent le Quibían, les observe. « Je voyais bien que l’entente ne durerait pas », écrit Colomb. Après tout, il avait pris la terre du roi.',
      ],
      quest:
        '**Trouvez Belén**, une petite rivière sur la côte sauvage des Caraïbes, au Panama.',
      hint: 'Elle se jette dans la mer à l’ouest de Colón, à environ 110 km, là où il n’y a presque pas de routes, même aujourd’hui.',
      outcome: [
        'Son capitaine Diego Méndez découvre que des guerriers se rassemblent. Les Espagnols s’emparent donc du Quibían dans sa propre maison, avec sa famille. Cette nuit-là, il saute de la barque, ligoté comme il est, et s’échappe. Certains des autres captifs se donnent la mort dans la cale d’un navire.',
        'Puis il attaque. Une douzaine d’hommes sont tués dans une barque, et le village ne peut être tenu. Colomb est au large, avec la fièvre, et entend une voix du ciel. À Pâques, il prend les autres à bord et laisse là un navire, mangé par les vers.',
      ],
      place:
        'Presque certain : la rivière a gardé ce nom. Les restes du village n’ont pas été retrouvés.',
    },
    jamaica: {
      name: 'Saint Ann’s Bay, Jamaïque',
      title: 'Santa Gloria',
      source: 'Juin 1503 – juin 1504',
      summary:
        'Échoué pendant un an avec des navires pourris, il se sert d’une éclipse de Lune pour obtenir à manger.',
      story: [
        'Les tarets ont troué les coques jusqu’à en faire des rayons de miel. Les hommes pompent jour et nuit, et vident l’eau avec des marmites et des chaudrons. Le 25 juin 1503, il échoue ses deux derniers navires côte à côte sur la plage d’une baie de la Jamaïque.',
        'Aucun navire ne passe jamais ici. Diego Méndez part pour Hispaniola en pirogue, à travers 200 km de pleine mer. Sur la plage, la moitié des hommes se mutinent. Les Taïnos les nourrissent depuis des mois, et maintenant ils en ont assez.',
      ],
      quest:
        '**Trouvez la baie de Santa Gloria**, au milieu de la côte nord de la Jamaïque.',
      hint: 'Elle est à l’ouest d’Ocho Rios, dans la paroisse qui porte le nom de sainte Anne.',
      outcome: [
        'Colomb a un almanach qui annonce une éclipse de Lune pour le 29 février 1504. Il convoque les chefs : son Dieu est en colère et va leur retirer la Lune. Quand elle devient sombre et rouge, ils accourent avec des vivres et le supplient de prier pour eux.',
        'Méndez a atteint Hispaniola, mais le gouverneur Ovando le fait attendre des mois. Ce n’est qu’au bout d’un an qu’on vient les sauver. Des 147 hommes partis d’Espagne, 110 sont encore en vie.',
      ],
      place:
        'Presque certain : l’Espagne a fondé ici sa première ville de Jamaïque en 1509. On a cherché les deux navires, sans les trouver.',
    },
    valladolid: {
      name: 'Valladolid, Espagne',
      title: 'Valladolid',
      source: '20 mai 1506',
      summary:
        'Il meurt en Espagne, réclamant toujours tout ce qu’on lui avait promis.',
      story: [
        'Il est rentré en novembre 1504. Trois semaines plus tard mourait la reine Isabelle, qui avait cru en lui. Maintenant, il suit le roi Ferdinand de ville en ville sur une mule, perclus de douleurs aux articulations, et réclame les titres qu’on lui avait promis.',
        'Le roi est poli, et ne lui donne rien. L’Espagne n’a plus besoin de lui.',
      ],
      quest:
        '**Trouvez Valladolid**, où séjourne la cour, au cœur de la Vieille-Castille.',
      hint: 'Elle est sur le Pisuerga, à environ 160 km au nord-ouest de Madrid.',
      outcome: [
        'Il meurt ici le 20 mai 1506, à environ 54 ans. Pour autant qu’on sache, il croyait toujours être allé en Asie.',
        'Son corps a continué à voyager : à Séville, à Saint-Domingue, à La Havane, et de nouveau à Séville. Des tests d’ADN appuient l’idée que des os conservés dans la cathédrale y sont les siens. Saint-Domingue dit l’avoir aussi.',
      ],
      place:
        'Certain : son dernier testament a été signé ici la veille. On ignore dans quelle maison il est mort.',
    },
  },
}
