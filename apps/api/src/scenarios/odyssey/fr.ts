import type { ScenarioTexts } from '../scenario.ts'
import type { OdysseyStop } from './stops.ts'

export const fr: ScenarioTexts<OdysseyStop> = {
  title: 'L’Odyssée',
  summary:
    'Suivez Ulysse des ruines de Troie jusqu’à chez lui, à Ithaque, parmi les géants, les magiciennes et les monstres.',
  intro: [
    'Troie est tombée. Après dix ans de guerre, les rois grecs chargent leurs navires et rentrent chez eux. Pour Ulysse, roi de la petite île d’Ithaque, le voyage devrait durer quelques semaines. Il lui faudra encore dix ans.',
    'Son voyage est raconté dans l’Odyssée, un poème attribué à Homère et composé vers le VIIIe siècle av. J.-C. Lisez chaque partie de l’histoire, trouvez sur la carte où elle vous mène, et regardez sa route s’allonger.',
    'L’Odyssée est un mythe. Troie et Ithaque sont sur la carte, mais depuis l’Antiquité on se demande où le reste s’est passé, et même si cela s’est passé quelque part. Cette route suit des lieux que la tradition a associés au récit, et vous dit à quel point chacun est sûr.',
  ],
  ending: [
    'Vingt ans après son départ pour la guerre, Ulysse est chez lui. Des douze navires partis de Troie avec lui, aucun n’est revenu, et de leurs équipages, lui seul.',
    'Le savant grec Ératosthène ne croyait pas aux cartes comme celle-ci. On trouvera où Ulysse a erré, disait-il, quand on trouvera le cordonnier qui a cousu l’outre des vents.',
  ],
  stops: {
    troy: {
      name: 'Troie, Turquie',
      title: 'Troie',
      source: 'Odyssée, chant VIII',
      summary:
        'Grâce au cheval de bois, les Grecs prennent la ville. Ulysse repart avec douze navires.',
      story: [
        'Depuis dix ans, les Grecs assiègent Troie, et ses murailles tiennent toujours. Ulysse a alors une idée. Les Grecs construisent un immense cheval de bois, y cachent leurs meilleurs guerriers et font semblant de repartir.',
        'Les Troyens tirent le cheval dans leur ville et font la fête. La nuit, les guerriers en sortent et ouvrent les portes.',
      ],
      quest:
        '**Trouvez Troie**, la ville proche du détroit qui mène de la mer Égée vers la mer Noire.',
      hint: 'Elle se trouve au nord-ouest de la Turquie, à l’entrée des Dardanelles.',
      outcome: [
        'La ville brûle, la guerre est finie. Ulysse part pour Ithaque avec douze navires, pleins d’hommes qui n’ont pas vu leur famille depuis dix ans.',
      ],
      place:
        'Un lieu largement accepté. Les ruines de la colline d’Hisarlık sont fouillées depuis le XIXe siècle et inscrites au patrimoine mondial. Savoir si la guerre des poèmes a eu lieu est une autre question.',
    },
    ismaros: {
      name: 'Marónia, Grèce',
      title: 'Les Cicones',
      source: 'Odyssée, chant IX',
      summary:
        'Les Grecs pillent Ismaros et s’attardent. Six hommes par navire meurent, mais Ulysse repart avec un vin très fort.',
      story: [
        'Le vent pousse d’abord les navires vers Ismaros, la ville des Cicones, qui étaient alliés de Troie. Ulysse et ses hommes la prennent d’assaut et se partagent le butin.',
        'Il veut repartir aussitôt. Ses hommes préfèrent rester sur la plage, avec le vin et les moutons.',
      ],
      quest:
        '**Trouvez Ismaros**, sur la côte de Thrace, à une courte traversée de Troie par le nord de la mer Égée.',
      hint: 'Cherchez sur la côte du nord-est de la Grèce, au nord de l’île de Samothrace.',
      outcome: [
        'À l’aube, les Cicones reviennent avec leurs voisins. Six hommes de chaque navire sont morts avant que les Grecs ne parviennent à fuir.',
        'Une bonne chose en ressort : Maron, un prêtre qu’Ulysse a épargné, lui a donné un vin très fort. Ce vin lui sauvera la vie.',
      ],
      place:
        'Vraisemblable : Strabon cite Ismaros comme une ville des Cicones, près de Maronée, qui devrait son nom à Maron. L’emplacement exact est inconnu.',
    },
    'lotus-eaters': {
      name: 'Djerba, Tunisie',
      title: 'Les Lotophages',
      source: 'Odyssée, chant IX',
      summary:
        'Qui goûte au lotos oublie son pays. Ulysse doit ramener de force ses éclaireurs aux navires.',
      story: [
        'Les navires vont doubler le cap Malée, à la pointe sud de la Grèce. Ithaque n’est plus qu’à quelques jours. Mais un vent du nord les emporte au large pendant neuf jours.',
        'Le dixième, ils atteignent une terre inconnue. Ses habitants sont accueillants et offrent aux éclaireurs ce qu’ils mangent : le doux fruit du lotos.',
      ],
      quest:
        '**Trouvez le pays des Lotophages**, une grande île plate au large de l’Afrique du Nord.',
      hint: 'Elle se trouve dans le golfe de Gabès, au sud de la Tunisie, et touche presque le continent.',
      outcome: [
        'Qui goûte au lotos oublie son pays et ne veut plus que rester et en manger encore. Ulysse ramène de force ses éclaireurs en larmes et les attache sous les bancs des rameurs.',
      ],
      place:
        'Une tradition antique : l’historien Polybe a choisi Djerba au IIe siècle av. J.-C. Avant lui, Hérodote avait placé les Lotophages sur un cap de la même côte. À partir d’ici, personne ne peut être sûr.',
    },
    cyclops: {
      name: 'Îles des Cyclopes, Italie',
      title: 'Le Cyclope',
      source: 'Odyssée, chant IX',
      summary:
        'Prisonnier de Polyphème, le géant à l’œil unique, Ulysse l’aveugle et s’enfuit sous ses moutons. Poséidon vengera son fils.',
      story: [
        'Ulysse et douze hommes explorent une grotte pleine de fromages et d’agneaux. Le soir, son maître rentre : Polyphème, un géant à l’œil unique, fils de Poséidon, le dieu de la mer. Il roule un rocher devant l’entrée et dévore deux des hommes.',
        'Le lendemain soir, il en manque six. Ulysse lui sert le vin très fort de Maron et lui dit qu’il s’appelle « Personne ».',
      ],
      quest:
        '**Trouvez le rivage des Cyclopes**, au pied du plus haut volcan d’Italie.',
      hint: 'Ce volcan est l’Etna. Cherchez sur la côte en contrebas, à l’est de la Sicile, près de Catane.',
      outcome: [
        'Quand le géant s’endort, les Grecs lui crèvent l’œil avec un pieu brûlant. « Personne me fait du mal ! » hurle-t-il, et ses voisins retournent se coucher. Au matin, les hommes s’échappent, accrochés sous le ventre de ses moutons.',
        'Depuis son navire, Ulysse ne peut s’empêcher de crier son vrai nom. Polyphème lui lance des rochers et demande vengeance à son père, Poséidon.',
      ],
      place:
        'Une tradition antique : Thucydide et Strabon rapportent que les Cyclopes vivaient en Sicile, mais Homère ne le dit jamais. Les rochers noirs au large d’Aci Trezza seraient ceux que Polyphème a lancés.',
    },
    aeolus: {
      name: 'Lipari, Italie',
      title: 'Le maître des vents',
      source: 'Odyssée, chant X',
      summary:
        'Éole enferme les vents dans une outre. En vue d’Ithaque, l’équipage l’ouvre, et la tempête les ramène au point de départ.',
      story: [
        'Éole, le maître des vents, vit sur une île flottante avec ses six fils et ses six filles. Pendant un mois, il régale ses hôtes et les interroge sur la guerre.',
        'En cadeau d’adieu, il enferme tous les vents dangereux dans une outre de cuir. Seul le doux vent d’ouest reste libre : venu de l’ouest, il pousse les navires vers l’est, jusqu’à Ithaque.',
      ],
      quest:
        '**Trouvez l’île d’Éole**, dans un groupe d’îles volcaniques qui porte son nom.',
      hint: 'Les îles Éoliennes se trouvent juste au nord de la Sicile. Cherchez la plus grande.',
      outcome: [
        'Le dixième jour, ils voient les feux d’Ithaque. Ulysse, qui a tenu la barre tout du long, s’endort. Ses hommes croient l’outre pleine d’or et d’argent, et l’ouvrent.',
        'La tempête les ramène au point de départ. Cette fois, Éole les chasse : les dieux doivent haïr un tel homme.',
      ],
      place:
        'Une tradition antique : Strabon écrit qu’Éole était roi des îles autour de Lipari, qu’on appelle encore Éoliennes. Certains disaient qu’il vivait sur une île voisine, le Stromboli.',
    },
    laestrygonians: {
      name: 'Bonifacio, France',
      title: 'Les Lestrygons',
      source: 'Odyssée, chant X',
      summary:
        'Dans un port parfait, des géants mangeurs d’hommes brisent les navires à coups de rochers. Sur douze, il en reste un.',
      story: [
        'Sans vent, les hommes rament pendant six jours. Le septième, ils trouvent un port parfait : une entrée étroite entre deux caps, de hautes falaises tout autour, une eau sans une vague.',
        'Onze navires s’y amarrent, côte à côte. Ulysse attache le sien à un rocher, à l’extérieur.',
      ],
      quest:
        '**Trouvez le port des Lestrygons**, sous des falaises blanches, sur le détroit qui sépare deux grandes îles.',
      hint: 'Ces îles sont la Corse et la Sardaigne. Le port est à la pointe sud de la Corse.',
      outcome: [
        'Les habitants de ce pays sont des géants, et ils mangent les hommes. Du haut des falaises, ils jettent des rochers, brisent les navires et harponnent les marins comme des poissons.',
        'Ulysse coupe son amarre et s’enfuit. Sur douze navires, il en reste un.',
      ],
      place:
        'Une idée moderne. Thucydide et Strabon plaçaient ces géants en Sicile, mais au XXe siècle, le marin et écrivain Ernle Bradford a reconnu à Bonifacio le port que décrit Homère.',
    },
    circe: {
      name: 'Mont Circé, Italie',
      title: 'Circé',
      source: 'Odyssée, chant X',
      summary:
        'Circé change les éclaireurs en porcs. Avec l’aide d’Hermès, Ulysse les délivre, puis reste un an.',
      story: [
        'Le dernier navire aborde à Ééa, où vit la déesse Circé. Des loups et des lions apprivoisés rôdent autour de sa maison. Elle fait entrer les éclaireurs, leur sert du fromage, du miel et du vin, et les touche de sa baguette.',
        'Les voilà changés en porcs. Un seul homme, resté dehors, revient le raconter.',
      ],
      quest:
        '**Trouvez la demeure de Circé**, une montagne isolée qui se dresse au bord de la mer, sur la côte ouest de l’Italie.',
      hint: 'Elle est à peu près à mi-chemin entre Rome et Naples.',
      outcome: [
        'Le dieu Hermès donne à Ulysse une herbe, le moly, qui le protège de la magie. Circé s’avoue vaincue, rend aux porcs leur forme humaine et devient son amante.',
        'Ils restent un an. Puis ses hommes lui rappellent Ithaque. Circé le laisse partir, mais il doit d’abord, dit-elle, demander son chemin aux morts.',
      ],
      place:
        'Une tradition antique, qui survit dans le nom de la montagne. Homère parle d’une île, et Strabon explique que la montagne en a l’air, entre la mer et les marais. De son temps, Circé y avait un temple.',
    },
    underworld: {
      name: 'Lac Averne, Italie',
      title: 'Le pays des morts',
      source: 'Odyssée, chant XI',
      summary:
        'Le devin mort Tirésias met Ulysse en garde : personne ne doit toucher aux vaches du dieu du soleil.',
      story: [
        'Aucun vivant n’a encore navigué jusque-là. Au bord du monde, Ulysse creuse une fosse et la remplit du sang d’un bélier et d’une brebis noire.',
        'Les morts accourent en foule, attirés par le sang. Il les tient à distance avec son épée et n’en attend qu’un : Tirésias, le devin aveugle.',
      ],
      quest:
        '**Trouvez l’entrée des Enfers**, un lac dans un ancien cratère, près d’une grande ville du sud de l’Italie.',
      hint: 'Cette ville est Naples. Le lac est juste à l’ouest, tout près de la côte.',
      outcome: [
        'Tirésias le met en garde : il peut encore rentrer, mais seulement si personne ne touche aux vaches du dieu du soleil. Ulysse rencontre aussi Achille, et sa propre mère, morte de chagrin en l’attendant. Trois fois il veut la serrer dans ses bras, trois fois elle lui échappe comme une ombre.',
      ],
      place:
        'Une tradition antique. Homère place le pays des morts au bout de l’océan, mais Strabon rapporte qu’avant lui on situait la scène à ce lac de cratère, où les morts, disait-on, rendaient des oracles.',
    },
    sirens: {
      name: 'Îles Galli, Italie',
      title: 'Les Sirènes',
      source: 'Odyssée, chant XII',
      summary:
        'Attaché au mât, Ulysse écoute le chant mortel des Sirènes, pendant que ses hommes rament, de la cire dans les oreilles.',
      story: [
        'Après une halte chez Circé, le navire met cap au sud. Elle a prévenu Ulysse : qui entend chanter les Sirènes va vers elles et ne repart jamais. Autour d’elles gisent les os de ceux qui les ont écoutées.',
        'Il bouche avec de la cire les oreilles de ses hommes. Mais lui veut entendre leur chant.',
      ],
      quest:
        '**Trouvez les rochers des Sirènes**, de minuscules îles devant une célèbre côte escarpée, au sud de Naples.',
      hint: 'Ils se trouvent au large de la côte amalfitaine, entre Capri et Positano.',
      outcome: [
        'Ses hommes l’attachent au mât. Les Sirènes lui promettent tout le savoir du monde, et il supplie qu’on le détache. Comme il l’a ordonné, ses hommes ne font que serrer ses liens, et rament jusqu’à ce que le chant s’éteigne.',
      ],
      place:
        'Une tradition antique : Strabon appelle déjà « les Sirènes » ces îlots déserts et rocheux, mais il sait que d’autres les situent près du détroit de Messine. Leur nom actuel, « les coqs », rappelle que les Grecs représentaient les Sirènes en oiseaux à tête de femme.',
    },
    'scylla-charybdis': {
      name: 'Détroit de Messine, Italie',
      title: 'Charybde et Scylla',
      source: 'Odyssée, chant XII',
      summary:
        'Scylla emporte six hommes. Puis les autres mangent les vaches sacrées, et Zeus détruit le dernier navire.',
      story: [
        'Vient ensuite un détroit, avec un monstre de chaque côté. Charybde avale la mer et la recrache, trois fois par jour. En face, dans une grotte en haut de la falaise, vit Scylla, avec six têtes sur six longs cous.',
        'Passer près de Charybde, c’est perdre le navire. Passer près de Scylla, c’est perdre six hommes. Le conseil de Circé est clair : choisir Scylla.',
      ],
      quest:
        '**Trouvez le détroit de Charybde et Scylla**, large d’environ 3 km seulement à l’endroit le plus étroit.',
      hint: 'Il sépare la Sicile de la pointe de la botte italienne.',
      outcome: [
        'Tandis que tous fixent le tourbillon, Scylla emporte six hommes. Ulysse n’a jamais rien vu de plus pitoyable en mer.',
        'Puis, sur l’île du dieu du soleil, ses hommes affamés finissent par tuer les vaches sacrées. Zeus foudroie le navire. Seul Ulysse survit, et dérive neuf jours sur l’épave.',
      ],
      place:
        'Une tradition antique, parmi les plus populaires : Thucydide la mentionne déjà et l’explique par les forts courants du détroit. Côté continent, la ville de Scilla porte le nom du monstre.',
    },
    calypso: {
      name: 'Gozo, Malte',
      title: 'Calypso',
      source: 'Odyssée, chants V et XII',
      summary:
        'La nymphe Calypso retient Ulysse sept ans sur son île, jusqu’à ce que les dieux lui ordonnent de le laisser partir.',
      story: [
        'Les vagues le portent à Ogygie, une île loin de tout, où la nymphe Calypso vit dans une grotte, parmi les vignes et les sources. Elle le sauve, tombe amoureuse et ne le laisse plus partir.',
        'Elle lui propose l’immortalité. Chaque jour, il s’assied sur le rivage et regarde la mer.',
      ],
      quest:
        '**Trouvez l’île de Calypso**, la petite voisine de l’île principale d’un pays situé au sud de la Sicile.',
      hint: 'Ce pays est Malte. L’île est juste au nord-ouest de la principale.',
      outcome: [
        'Il reste sept ans. Enfin, les dieux ont pitié et envoient Hermès dire à Calypso de le laisser partir. Elle lui donne des outils, du pain et du vin, et il se construit un radeau.',
      ],
      place:
        'Une tradition antique : le poète Callimaque nommait déjà cette île, et Strabon raconte qu’on le lui a reproché. On montre la grotte de Calypso au-dessus de la baie de Ramla. D’autres placent Ogygie loin dans l’Atlantique.',
    },
    phaeacians: {
      name: 'Corfou, Grèce',
      title: 'Les Phéaciens',
      source: 'Odyssée, chants V à VIII',
      summary:
        'De nouveau naufragé, Ulysse est recueilli par Nausicaa. Il raconte toute son histoire à ses parents.',
      story: [
        'Au dix-huitième jour sur son radeau, Ulysse aperçoit des montagnes. Poséidon l’aperçoit aussi, et il n’a pas oublié son fils, le Cyclope. Une tempête met le radeau en pièces.',
        'Il nage deux jours et deux nuits et se traîne sur le rivage de Schérie. Nausicaa, la fille du roi, y joue à la balle avec ses amies pendant que le linge sèche.',
      ],
      quest:
        '**Trouvez l’île des Phéaciens**, une île verdoyante où l’Adriatique rejoint la mer Ionienne.',
      hint: 'C’est une île grecque, tout près de la côte albanaise.',
      outcome: [
        'Nausicaa envoie l’étranger au palais de ses parents. Au dîner, un aède chante le cheval de bois, et Ulysse pleure. Le roi lui demande qui il est, et il raconte toute l’histoire que vous venez de suivre.',
      ],
      place:
        'Une tradition antique : au Ve siècle av. J.-C., Thucydide écrivait déjà que les Phéaciens avaient habité Corfou. Homère les place loin des autres hommes.',
    },
    ithaca: {
      name: 'Ithaque, Grèce',
      title: 'Ithaque',
      source: 'Odyssée, chants XIII à XXIII',
      summary:
        'Déguisé en mendiant, Ulysse vient à bout des 108 prétendants de Pénélope. Seul leur lit la convainc que c’est lui.',
      story: [
        'Les Phéaciens le ramènent en une nuit, endormi sur le pont d’un navire rapide. À son réveil sur la plage, il ne reconnaît pas sa propre île.',
        'Elle va mal. Depuis des années, 108 hommes occupent son palais, mangent ses troupeaux et pressent sa femme, Pénélope, d’épouser l’un d’eux. La déesse Athéna lui donne l’apparence d’un vieux mendiant.',
      ],
      quest:
        '**Trouvez Ithaque**, une petite île rocheuse au large de la côte ouest de la Grèce.',
      hint: 'C’est l’une des îles Ioniennes, juste à côté de Céphalonie, bien plus grande.',
      outcome: [
        'Seul son vieux chien, Argos, le reconnaît, et il meurt. Pénélope promet d’épouser celui qui saura tendre l’arc d’Ulysse et tirer à travers douze haches. Le mendiant y parvient, puis tourne l’arc contre les prétendants.',
        'Pénélope le met encore à l’épreuve : qu’on déplace notre lit, dit-elle. C’est impossible, répond-il. Il l’a construit lui-même, autour d’un olivier vivant. Maintenant, elle sait.',
      ],
      place:
        'Largement accepté : l’île porte ce nom depuis longtemps. Mais la description d’Homère lui va mal, et certains cherchent son Ithaque à Leucade, toute proche, ou dans l’ouest de Céphalonie.',
    },
  },
}
