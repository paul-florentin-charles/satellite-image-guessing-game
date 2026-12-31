import type { ScenarioTexts } from '../scenario.ts'
import type { MozartStop } from './stops.ts'

export const fr: ScenarioTexts<MozartStop> = {
  title: 'Les Mozart en tournée',
  dates: '1763–1766',
  summary:
    'Traversez l’Europe en voiture à chevaux avec Wolfgang, sept ans, et sa sœur Nannerl, onze ans, de cour en cour, jusqu’à Paris, Londres et La Haye.',
  intro: [
    'En juin 1763, un musicien de Salzbourg fait monter sa famille dans une voiture à chevaux. Leopold Mozart veut montrer à l’Europe ses deux enfants : Nannerl, onze ans, qui joue du clavecin comme un maître, et Wolfgang, sept ans, qui compose déjà.',
    'Ils seront absents près de trois ans et demi. Voyagez avec eux de cour en cour : lisez chaque épisode, trouvez sur la carte où il vous mène, et regardez la route s’allonger.',
    'Nous connaissons ce voyage par les lettres de Leopold, les souvenirs de Nannerl et les journaux de l’époque. La musique que vous entendez est de Wolfgang lui-même : de petites pièces du cahier de musique de Nannerl, où furent notées ses premières œuvres, et des passages des symphonies composées en route.',
  ],
  ending: [
    'Ce voyage a rendu Wolfgang célèbre, et il a appris des meilleurs musiciens d’Europe. Il voyagera une grande partie de sa vie, et laissera plus de 800 œuvres à sa mort à Vienne en 1791, à 35 ans seulement.',
    'Pour Nannerl, les voyages s’arrêtent bien plus tôt. Quand Leopold emmène Wolfgang en Italie, en 1769, elle a 18 ans : trop âgée pour une enfant prodige, elle doit rester à la maison. Elle enseignera le piano, et c’est grâce à ses souvenirs que nous connaissons si bien cette histoire.',
    'Elle composait aussi. « Je suis stupéfait que tu saches si bien composer », lui écrit Wolfgang à propos d’un chant aujourd’hui perdu. On a longtemps cru que rien d’elle n’avait survécu. En 2026, une bibliothèque de New York a présenté la fin d’une petite œuvre d’elle, la seule connue, que l’on avait prise pour une œuvre de son frère.',
  ],
  stops: {
    salzburg: {
      name: 'Salzbourg, Autriche',
      title: 'Salzbourg',
      source: '9 juin 1763',
      summary:
        'Leopold Mozart part avec sa femme et ses deux enfants si doués pour les présenter aux cours d’Europe.',
      story: [
        'Nannerl avait sept ans quand son père a commencé à lui donner des leçons. Son petit frère de trois ans s’installait au clavier après elle et cherchait les notes qui sonnent bien ensemble. À cinq ans, il inventait ses propres morceaux.',
        'L’automne dernier, les enfants ont joué à Vienne pour l’impératrice Marie-Thérèse. Wolfgang a sauté sur ses genoux et l’a embrassée. Leopold voit maintenant plus grand : aller jusqu’à Paris, en passant par toutes les cours qui voudront bien écouter.',
      ],
      quest:
        '**Trouvez Salzbourg**, la ville des Mozart, au bord nord des Alpes.',
      hint: 'Elle est en Autriche, tout contre la frontière allemande, à environ 115 km à l’est de Munich.',
      outcome: [
        'La famille habite au troisième étage d’une maison de la Getreidegasse, une rue étroite de la vieille ville. Wolfgang y est né. Le propriétaire, le marchand Lorenz Hagenauer, leur avance de l’argent pour la route ; c’est à lui que Leopold écrira la plupart de ses lettres.',
        'Le 9 juin 1763, ils partent : Leopold, sa femme Anna Maria, Nannerl et Wolfgang. Le cahier de Nannerl est du voyage. Il y reste des pages blanches.',
      ],
      place:
        'Certain : la maison natale de Wolfgang existe toujours, au 9 de la Getreidegasse. C’est un musée depuis 1880.',
    },
    wasserburg: {
      name: 'Wasserburg am Inn, Allemagne',
      title: 'Wasserburg',
      source: 'Juin 1763',
      summary:
        'Une roue de la voiture casse. Pour passer le temps, Wolfgang essaie pour la première fois les pédales d’un orgue d’église.',
      story: [
        'Le grand voyage commence mal. Ils ne sont pas encore loin quand une roue de la voiture se brise. La réparation prend une journée entière.',
        'Que font des musiciens qui s’ennuient ? Ils vont voir l’orgue de l’église. Leopold explique à Wolfgang à quoi servent les pédales.',
      ],
      quest:
        '**Trouvez Wasserburg**, une vieille ville presque entourée par une boucle de l’Inn, sur la route de Munich.',
      hint: 'Elle est en Bavière, à environ 50 km à l’est de Munich, en venant de Salzbourg.',
      outcome: [
        'Wolfgang écarte le tabouret, car assis il a les jambes trop courtes, et joue debout, en se servant des pédales « comme s’il s’y était exercé pendant des mois ». Tout le monde est stupéfait, écrit Leopold.',
        'Désormais, il joue de l’orgue partout où il en trouve un. On l’y admire, dit son père, plus encore qu’au clavecin.',
      ],
      place:
        'Certain : Leopold le raconte dans une lettre. La rivière entoure toujours la vieille ville, on le voit bien sur l’image.',
    },
    nymphenburg: {
      name: 'Château de Nymphenburg, Munich, Allemagne',
      title: 'Nymphenburg',
      source: '12 juin 1763',
      summary:
        'Les enfants jouent pour l’électeur de Bavière dans son palais d’été, et Wolfgang interprète un concerto pour violon.',
      story: [
        'C’est l’été, et les princes ne sont pas dans leurs capitales. Ils chassent et font la fête dans leurs châteaux à la campagne : c’est donc là que vont les Mozart.',
        'Le 12 juin, ils arrivent à Munich et vont aussitôt chez l’électeur de Bavière. Le prince de Deux-Ponts dit un mot en leur faveur.',
      ],
      quest:
        '**Trouvez Nymphenburg**, le palais d’été des souverains de Bavière, avec ses longs canaux, au bord de Munich.',
      hint: 'Il est dans l’ouest de Munich, la plus grande ville du sud de l’Allemagne.',
      outcome: [
        'Ils jouent plusieurs fois pour l’électeur. Wolfgang interprète un concerto au violon et en improvise les passages solistes « de sa propre tête ». Deux soirées rapportent la moitié de ce que Leopold gagne en un an.',
        'À Augsbourg, la ville natale de Leopold, ils donnent trois concerts. Sa propre mère ne vient à aucun : ils sont brouillés.',
      ],
      place:
        'Certain : le palais est toujours là, avec son parc et ses canaux, et les lettres de Leopold racontent la visite.',
    },
    schwetzingen: {
      name: 'Schwetzingen, Allemagne',
      title: 'Schwetzingen',
      source: '18 juillet 1763',
      summary:
        'Quatre heures de musique au palais de l’électeur palatin, avec ce que Leopold appelle le meilleur orchestre d’Allemagne.',
      story: [
        'En voiture, les journées sont longues. Pour passer le temps, Wolfgang invente un pays : le royaume de Rücken, où n’habitent que des enfants, et dont il est le roi. Il lui donne des lois et en fait dessiner la carte par un domestique.',
        'Devant eux se trouve la cour d’été de Karl Theodor, un électeur qui aime la musique plus que tout et entretient un orchestre célèbre.',
      ],
      quest:
        '**Trouvez Schwetzingen**, un château au vaste jardin rond, dans la plaine du Rhin.',
      hint: 'Il est dans le sud-ouest de l’Allemagne, entre Heidelberg et Mannheim, non loin du Rhin.',
      outcome: [
        'Le 18 juillet, la cour écoute de cinq à neuf heures du soir. Les enfants, écrit Leopold, ont mis tout Schwetzingen en émoi.',
        'Lui admire l’orchestre : des jeunes gens bien élevés, « ni ivrognes, ni joueurs ». Il n’a pas besoin de dire à qui il les compare. Non loin de là, à Heidelberg, Wolfgang joue si bien de l’orgue qu’on y inscrit son nom.',
      ],
      place:
        'Certain : le château et son jardin sont toujours là. L’inscription sur l’orgue de Heidelberg, elle, est perdue.',
    },
    frankfurt: {
      name: 'Francfort-sur-le-Main, Allemagne',
      title: 'Francfort',
      source: 'Août 1763',
      summary:
        'Un concert en devient quatre. Dans le public, un garçon de quatorze ans : Goethe.',
      story: [
        'À Mayence, le souverain est malade : rien à gagner à la cour. La famille donne trois concerts en ville, puis prend un bateau qui remonte le Main.',
        'Ici, pas de prince du tout, mais de riches marchands. Leopold loue une salle et fait passer une annonce. Un seul concert est prévu.',
      ],
      quest:
        '**Trouvez Francfort**, la ville libre des marchands et des foires, au bord du Main.',
      hint: 'Elle est au milieu de l’ouest de l’Allemagne, à environ 30 km à l’est de l’endroit où le Main se jette dans le Rhin.',
      outcome: [
        'Il y en aura quatre. Le garçon, promet le journal, jouera avec un drap sur les touches aussi bien que s’il les voyait, et nommera toute note qu’il entend, même celle d’une cloche, d’un verre ou d’une horloge.',
        'Dans le public est assis un garçon de quatorze ans, Johann Wolfgang von Goethe. Vieil homme, il se souvient encore du « petit bonhomme avec sa perruque poudrée et son épée ».',
      ],
      place:
        'Certain : on connaît l’annonce du 30 août 1763, qui donne même le nom de la salle.',
    },
    aachen: {
      name: 'Aix-la-Chapelle, Allemagne',
      title: 'Aix-la-Chapelle',
      source: 'Septembre 1763',
      summary:
        'Une princesse de Prusse embrasse les enfants, mais n’a pas d’argent. Leopold refuse son invitation à Berlin.',
      story: [
        'Ils descendent le Rhin en bateau, par Coblence et Bonn, jusqu’à Cologne, dont ils ne notent que la « cathédrale crasseuse ». Il faudra encore plus d’un siècle pour la finir.',
        'Puis la route tourne vers l’ouest, vers une ville aux sources chaudes, où les grands viennent prendre les eaux. L’une des curistes est la princesse Amélie de Prusse, sœur de Frédéric le Grand. Elle aime la musique, et compose elle-même.',
      ],
      quest:
        '**Trouvez Aix-la-Chapelle**, l’ancienne ville de Charlemagne, connue pour ses sources chaudes.',
      hint: 'C’est la ville la plus à l’ouest de l’Allemagne, là où elle touche la Belgique et les Pays-Bas, à environ 60 km à l’ouest de Cologne.',
      outcome: [
        'La princesse est ravie et veut les faire venir à Berlin. Leopold refuse. « Elle n’a pas d’argent », explique-t-il dans une lettre.',
        'Si les baisers qu’elle a donnés aux enfants, surtout à Wolfgang, avaient été des pièces d’or, poursuit-il, ils seraient à l’aise. Mais ni l’aubergiste ni le maître de poste ne se paient en baisers.',
      ],
      place:
        'Certain : la lettre de Leopold le raconte. On se baigne toujours dans les sources chaudes.',
    },
    brussels: {
      name: 'Bruxelles, Belgique',
      title: 'Bruxelles',
      source: 'Octobre et novembre 1763',
      summary:
        'Des semaines à attendre un prince qui préfère la chasse. Wolfgang en profite pour composer.',
      story: [
        'Le 5 octobre, ils atteignent la capitale des Pays-Bas autrichiens. Le gouverneur en est le prince Charles de Lorraine, beau-frère de l’impératrice. Leopold espère jouer devant lui et n’ose pas repartir.',
        'Il attend, semaine après semaine. L’auberge n’est pas donnée. Le prince, se plaint-il, ne fait que chasser, manger et boire.',
      ],
      quest:
        '**Trouvez Bruxelles**, alors siège du gouverneur autrichien, aujourd’hui capitale de la Belgique.',
      hint: 'Elle est au milieu de la Belgique, à environ 45 km au sud d’Anvers.',
      outcome: [
        'Wolfgang ne s’en plaint pas. Le 14 octobre, il termine une pièce pleine d’entrain pour clavecin, un Allegro en do. Elle ouvrira la première œuvre qu’il fera imprimer.',
        'Le 7 novembre, le prince vient enfin, et c’est un grand concert. Une semaine plus tard, ils sont sur la route de Paris.',
      ],
      place:
        'Certain : des lettres de Leopold viennent d’ici, et la pièce porte sa date.',
    },
    versailles: {
      name: 'Versailles, France',
      title: 'Versailles',
      source: 'Novembre 1763 – avril 1764',
      summary:
        'Au dîner du Nouvel An, Wolfgang se tient aux côtés de la reine, et sa première musique est imprimée.',
      story: [
        'Paris ! Ils y arrivent le 18 novembre avec quantité de lettres de recommandation. Une seule sert à quelque chose, dit Leopold : celle pour Melchior Grimm, un écrivain allemand qui connaît tout le monde. Il leur ouvre toutes les portes.',
        'La veille de Noël, ils partent pour deux semaines à la cour. Madame de Pompadour fait mettre Wolfgang debout sur une table devant elle. Il veut l’embrasser, elle se détourne. « Qui est donc celle-ci qui ne veut pas m’embrasser ? demande-t-il. L’impératrice m’a bien embrassé ! »',
      ],
      quest:
        '**Trouvez Versailles**, le palais du roi Louis XV et ses jardins sans fin, tout près de Paris.',
      hint: 'Il est à environ 17 km au sud-ouest du centre de Paris.',
      outcome: [
        'Le jour de l’An, la famille est introduite au souper royal. Wolfgang se tient à côté de la reine Marie, qui a grandi en parlant allemand. Elle bavarde avec lui, lui donne des friandises et traduit pour le roi.',
        'De retour à Paris, ils donnent deux concerts, et quatre sonates sont imprimées comme l’œuvre d’un garçon de sept ans. Une faute s’y glisse. Leopold se console : au moins, elle prouve que Wolfgang les a écrites.',
      ],
      place:
        'Certain : beaucoup de lettres et de souvenirs en parlent. Nous plaçons l’étape à Versailles. La famille a surtout logé à Paris, un clic là-bas est donc bon aussi.',
    },
    calais: {
      name: 'Calais, France',
      title: 'Calais',
      source: 'Avril 1764',
      summary:
        'La famille découvre la mer, passe en Angleterre sur un petit bateau et souffre du mal de mer.',
      story: [
        'Londres n’était pas prévue. Mais à Paris, tout le monde dit la même chose à Leopold : les Anglais adorent les musiciens étrangers, et les paient bien.',
        'Le 10 avril, ils partent. Enfin, les voilà au bord de la mer. Nannerl note dans son journal « comment la mer s’enfuit et revient ».',
      ],
      quest:
        '**Trouvez Calais**, le port où la mer est la plus étroite entre la France et l’Angleterre.',
      hint: 'Il est à la pointe nord de la France, en face de Douvres, à environ 235 km au nord de Paris.',
      outcome: [
        'Elle a vu la marée : Salzbourg est loin de toute mer. Le bateau de la poste est bondé, alors Leopold en loue un petit rien que pour eux.',
        'Pour l’estomac, ce n’est pas une bonne idée. Tous ont un terrible mal de mer. De Douvres, ils continuent vers Londres.',
      ],
      place:
        'Certain : le journal de Nannerl et les lettres de Leopold en parlent tous deux.',
    },
    london: {
      name: 'Londres, Angleterre',
      title: 'Londres',
      source: 'Avril 1764 – juillet 1765',
      summary:
        'Quinze mois avec un roi aimable, un ami nommé Bach, l’examen d’un savant et la première symphonie de Wolfgang.',
      story: [
        'Quatre jours après leur arrivée, ils jouent pour le roi George III et la reine Charlotte. Quelques semaines plus tard, la voiture royale les croise dans le parc. Le roi se penche à la fenêtre en souriant et salue Wolfgang de la tête.',
        'Le maître de musique de la reine est Johann Christian Bach, un fils du grand Bach. Il prend Wolfgang sur ses genoux, et ils jouent une sonate à deux, une mesure chacun à tour de rôle. Sans les regarder, dit Nannerl, on aurait cru entendre une seule personne.',
      ],
      quest:
        '**Trouvez Londres**, la plus grande ville d’Europe à cette époque, au bord de la Tamise.',
      hint: 'Elle est dans le sud-est de l’Angleterre, à environ 60 km de l’embouchure de la Tamise.',
      outcome: [
        'L’été, Leopold tombe gravement malade. Ils s’installent au calme, à Chelsea, dans une maison où personne ne doit toucher à un instrument. Alors Wolfgang, huit ans, écrit une symphonie, Nannerl à ses côtés. « Rappelle-moi de donner quelque chose de vraiment bien au cor », lui dit-il.',
        'Un savant, Daines Barrington, vérifie s’il est vraiment un enfant. Wolfgang déchiffre une musique difficile et invente un air de fureur. Puis un chat entre. Il quitte aussitôt le clavecin et n’y revient pas avant longtemps. Barrington est convaincu.',
      ],
      place:
        'Certain : la maison où il a peut-être écrit la symphonie est toujours debout, au 180 Ebury Street, et une plaque le rappelle. L’image est prise là. Un clic n’importe où dans le centre est bon.',
    },
    hague: {
      name: 'La Haye, Pays-Bas',
      title: 'La Haye',
      source: 'Septembre 1765 – mars 1766',
      summary:
        'Nannerl manque de mourir d’une fièvre, puis Wolfgang tombe malade. Il continue de composer au lit.',
      story: [
        'Leopold veut rentrer. Mais un envoyé le prie de venir en Hollande, où une princesse, la sœur du jeune prince d’Orange, rêve d’entendre les enfants. À Lille, la maladie les retient quatre semaines.',
        'Ils arrivent le 11 septembre. Nannerl a un rhume, qui devient une fièvre dangereuse. En octobre, elle reçoit les derniers sacrements. Assis à son chevet, ses parents lui parlent de la mort, tandis que Wolfgang fait de la musique dans la pièce voisine.',
      ],
      quest:
        '**Trouvez La Haye**, où se tient la cour des princes d’Orange, près de la côte de Hollande.',
      hint: 'Elle est dans l’ouest des Pays-Bas, au bord de la mer du Nord, à environ 50 km au sud-ouest d’Amsterdam.',
      outcome: [
        'Un médecin envoyé par la princesse change le traitement, et Nannerl survit. À peine est-elle debout que Wolfgang tombe malade à son tour, pour des semaines. Il se fait poser une planche en travers du lit pour pouvoir écrire. Sa cinquième symphonie date de ces mois-là.',
        'En mars 1766, le prince a dix-huit ans. Pour la fête, Wolfgang écrit un joyeux méli-mélo d’airs, avec des cors et une cornemuse imitée. Il finit par le chant que tout le pays siffle, le Wilhelmus, aujourd’hui l’hymne national.',
      ],
      place:
        'Certain : les lettres, les journaux et la musique imprimée nomment tous la ville.',
    },
    haarlem: {
      name: 'Haarlem, Pays-Bas',
      title: 'Haarlem',
      source: 'Printemps 1766',
      summary:
        'Wolfgang, dix ans, est invité à jouer l’un des plus grands orgues du monde.',
      story: [
        'C’est le carême, et tout divertissement est interdit à Amsterdam. Les Mozart peuvent jouer quand même : les dons de ces enfants, décident les autorités, servent la gloire de Dieu.',
        'Puis un imprimeur apporte un cadeau à Leopold : son propre livre sur l’art du violon, en néerlandais. L’organiste qui l’accompagne a une invitation pour Wolfgang.',
      ],
      quest:
        '**Trouvez Haarlem**, dont la grande église abrite l’un des orgues les plus célèbres du monde, un peu à l’ouest d’Amsterdam.',
      hint: 'Elle est dans l’ouest des Pays-Bas, à environ 18 km à l’ouest d’Amsterdam, près des dunes.',
      outcome: [
        'Le lendemain, Wolfgang, dix ans depuis janvier, joue l’orgue de Saint-Bavon. Quand on l’acheva, en 1738, c’était le plus grand du monde.',
        'Haendel l’a joué avant lui, Mendelssohn après lui. Melville le cite même dans « Moby Dick » : les os dans la gueule d’une baleine lui rappellent ses mille tuyaux. On l’entend toujours en concert.',
      ],
      place:
        'Certain : l’église se dresse au milieu de la vieille ville, au centre de l’image. L’air que vous entendez est le Wilhelmus.',
    },
    dijon: {
      name: 'Dijon, France',
      title: 'Dijon',
      source: 'Juillet 1766',
      summary:
        'Sur le chemin du retour, les enfants jouent avec un orchestre local. Leopold a un mot pour chacun des musiciens.',
      story: [
        'Par Bruxelles, ils reviennent à Paris. Grimm trouve que tous deux ont fait de grands progrès. Personne, écrit-il, ne joue du clavecin avec plus de brillant que Nannerl, sauf son frère.',
        'Mais un prodige vu deux fois n’en est plus tout à fait un. En juillet, ils prennent le chemin du retour, avec un détour : le prince de Condé les a invités là où se réunissent les états de sa province.',
      ],
      quest: '**Trouvez Dijon**, l’ancienne capitale des ducs de Bourgogne.',
      hint: 'Elle est dans l’est de la France, à environ 260 km au sud-est de Paris et 175 km au nord de Lyon.',
      outcome: [
        'Le 19 juillet, ils donnent un concert avec des musiciens de la ville. Leopold note ce qu’il pense d’eux : « très médiocre », « un misérable Italien, détestable », « tous des ânes », « un racleur », « pourri ».',
        'À Lyon, ils restent un mois. Un marchand y a une plaisanterie favorite : Wolfgang doit lui chanter un air italien avec des lunettes sur le nez.',
      ],
      place:
        'Certain : les notes de Leopold donnent la ville, le jour et les musiciens.',
    },
    geneva: {
      name: 'Genève, Suisse',
      title: 'Genève',
      source: 'Août 1766',
      summary:
        'Pour éprouver Wolfgang, un compositeur écrit une pièce très difficile, et le surprend à inventer ce qu’il ne peut pas jouer.',
      story: [
        'Leopold est tenté de continuer tout droit vers l’Italie. « Notre propre intérêt et l’amour du voyage » l’y poussent. Mais il a promis de rentrer, et il tient parole.',
        'Ils prennent donc le chemin le plus court, par la Suisse, vers une ville au bout d’un grand lac. Elle est agitée, et Leopold y trouve tout en désordre.',
      ],
      quest:
        '**Trouvez Genève**, là où le Rhône sort du plus grand lac des Alpes.',
      hint: 'Elle est à la pointe sud-ouest de la Suisse, presque entourée par la France, à environ 110 km au nord-est de Lyon.',
      outcome: [
        'Les enfants donnent deux concerts. Un jeune compositeur de Liège, André Grétry, écrit pour Wolfgang un Allegro aussi difficile que possible. Le garçon le joue sans s’arrêter, et tout le monde crie au miracle.',
        'Tout le monde, sauf Grétry. Bien des années plus tard, il explique pourquoi : là où c’était trop difficile, Wolfgang avait simplement joué autre chose qui convenait.',
      ],
      place:
        'Certain : Grétry raconte la visite dans ses mémoires. Si vous la cherchez dans le livre de Jahn, la traduction anglaise dit « Ghent », Gand. C’est une erreur : en allemand, Genève s’appelle « Genf ».',
    },
    zurich: {
      name: 'Zurich, Suisse',
      title: 'Zurich',
      source: 'Septembre et octobre 1766',
      summary:
        'Deux semaines dans la famille d’un poète, qui leur offre ses livres et les laisse partir à regret.',
      story: [
        'À Lausanne, ils ne veulent que passer. Mais des gens de haut rang les prient de rester, et ils restent cinq jours. À Berne, c’est une semaine.',
        'Puis ils arrivent dans une ville au bord d’un autre lac, où les attend un peintre et poète lu dans toute l’Europe : Salomon Gessner.',
      ],
      quest: '**Trouvez Zurich**, au bout nord d’un lac long et étroit.',
      hint: 'Elle est dans le nord de la Suisse, à environ 95 km au nord-est de Berne.',
      outcome: [
        'Ils restent deux semaines, et l’adieu est dur pour tous. Gessner leur offre ses œuvres et écrit en tête : « Puissent-ils être aussi heureux que leur mérite est extraordinaire ! »',
        'Il parle des deux enfants, « l’honneur de leur pays et l’admiration du monde ».',
      ],
      place:
        'Certain : la dédicace de Gessner nous est parvenue, mais la date imprimée dans le livre de Jahn, le 3 août, ne peut pas être juste. Ils étaient alors à Lyon.',
    },
    donaueschingen: {
      name: 'Donaueschingen, Allemagne',
      title: 'Donaueschingen',
      source: 'Octobre 1766',
      summary:
        'Douze jours de musique, chaque soir de cinq à neuf heures, pour un prince qui pleure à leur départ.',
      story: [
        'L’automne est là. Par Winterthour et Schaffhouse, au-delà du Rhin, ils retrouvent les pays allemands.',
        'Le prince Joseph Wenzel de Fürstenberg, qui aime la musique, les attend dans sa petite ville.',
      ],
      quest:
        '**Trouvez Donaueschingen**, la petite ville des princes de Fürstenberg, là où commence le Danube.',
      hint: 'Elle est dans le sud-ouest de l’Allemagne, au bord de la Forêt-Noire, à environ 30 km au nord de Schaffhouse.',
      outcome: [
        'Ils restent douze jours et jouent chaque soir de cinq à neuf heures, toujours du nouveau. Le méli-mélo de La Haye en fait partie.',
        'À leur départ, le prince pleure. À Biberach, Wolfgang se mesure à l’orgue avec un autre garçon, de deux ans son aîné. Aucun ne l’emporte, et tous deux en sortent plus célèbres.',
      ],
      place:
        'Certain : Leopold parle des douze jours. Le château appartient toujours aux princes de Fürstenberg, qui y habitent.',
    },
    home: {
      name: 'Salzbourg, Autriche',
      title: 'Le retour',
      source: '29 novembre 1766',
      summary:
        'Après presque trois ans et demi, la famille retrouve son petit appartement, avec une malle pleine de cadeaux.',
      story: [
        'Une dernière cour, à Munich. Au dîner, Wolfgang est assis à côté de l’électeur, qui lui fredonne quelques mesures. Avant la fin du repas, il en a tiré un morceau, écrit au crayon. Puis il tombe encore malade.',
        'Il a le mal du pays depuis longtemps. Un matin, pendant le voyage, il s’est réveillé en larmes : ses amis lui manquaient, et il les a nommés un par un.',
      ],
      quest:
        '**Trouvez le chemin de la maison**, jusqu’à la ville où le voyage a commencé.',
      hint: 'Vous connaissez déjà cette ville : au bord nord des Alpes, juste après la frontière autrichienne, à environ 115 km à l’est de Munich.',
      outcome: [
        'Le 29 novembre 1766, la voiture s’arrête dans la Getreidegasse. Wolfgang avait sept ans au départ, il en a presque onze. Nannerl en a quinze. Les cadeaux à eux seuls, estime un moine, valent 12 000 florins, plus de trente ans du salaire de Leopold. Il pense que le voyage a coûté encore plus.',
        'Quelques jours plus tard, on joue une symphonie de Wolfgang à la cathédrale. L’archevêque ne croit pas qu’elle soit de lui : elle n’est, dit-il, pas assez mauvaise pour un enfant.',
      ],
      place:
        'Certain : c’est la même maison qu’au départ. La famille y a vécu jusqu’en 1773.',
    },
  },
}
