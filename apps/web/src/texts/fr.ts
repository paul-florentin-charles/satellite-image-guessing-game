import type { Texts } from './en.ts'

export const fr: Texts = {
  title: 'Devinez depuis l’espace',
  language: 'Langue',
  menu: 'Menu',
  loading: 'Chargement…',
  next: 'Suivant',
  back: 'Retour',
  cancel: 'Annuler',
  play: 'Jouer',
  guess: 'Valider',
  recenter: 'Recentrer',
  retry: 'Réessayer',
  points: (n) => `${n} points`,
  away: (distance) => `À ${distance}`,
  colon: ' : ',
  onIt: 'En plein dessus !',

  categories: {
    country: 'Pays',
    region: 'États et régions',
    city: 'Villes',
    monument: 'Monuments célèbres',
    'ancient-city': 'Cités antiques',
    battle: 'Batailles',
    disaster: 'Catastrophes naturelles',
    landmark: 'Lieux historiques',
    sea: 'Mers et golfes',
    lake: 'Lacs',
    river: 'Fleuves et rivières',
    mountain: 'Chaînes de montagnes',
    peak: 'Sommets',
    volcano: 'Volcans',
    island: 'Îles',
    peninsula: 'Péninsules',
    delta: 'Deltas et estuaires',
    desert: 'Déserts',
    forest: 'Forêts',
  },
  mix: 'Un peu de tout',
  groups: {
    geophysical: 'Géophysique',
    administrative: 'Administratif',
    geohistorical: 'Géohistorique',
  },
  modes: { guess: 'Par image', find: 'Par nom' },
  difficulties: {
    easy: 'Facile',
    medium: 'Moyen',
    hard: 'Difficile',
    'very-hard': 'Très difficile',
    extreme: 'Extrême',
  },
  difficultyHelp: {
    places: {
      easy: 'Les lieux les plus connus.',
      medium: 'Des lieux bien connus.',
      hard: 'Des lieux moins connus.',
      'very-hard': 'Des lieux que peu de gens connaissent.',
      extreme: 'Des lieux que presque personne ne connaît.',
    },
    withCountry: 'Les noms sont donnés avec leur pays.',
    withoutCountry: 'Les noms sont donnés sans leur pays.',
    noSatellite: 'La carte n’a pas de vue satellite.',
    noBorders: 'La carte n’a pas de frontières.',
    seconds: (n) => `${n} secondes par manche.`,
    noTimer: 'Sans chronomètre.',
  },
  noTimer: 'Sans chronomètre',
  scorings: {
    mixed: 'Barème actuel',
    'mixed-near': 'Barème à combo plus strict',
    'mixed-wide': 'Barème à combo plus facile',
    'mixed-low': 'Premier barème mixte',
    classic: 'Barème classique',
    precision: 'Barème de précision',
    combo: 'Barème à combo',
  },
  comboHelp: {
    guess: (km, percent, from, to) =>
      `Chaque réponse à moins de ${km} km de la cible, ou de ${percent} % de la largeur d’une grande image, augmente les points de la manche suivante, de ${from} à ${to}. Toute autre réponse remet à zéro.`,
    find: (from, to) =>
      `Chaque clic sur le lieu lui-même augmente les points de la manche suivante, de ${from} à ${to}. Toute autre réponse remet à zéro.`,
  },

  home: {
    title: 'Où est-ce sur Terre ?',
    intro: (n) =>
      `Trouvez ${n} lieux, d’après des images satellite ou leur nom.`,
    playHelp: 'Trouvez des lieux vus de l’espace',
    howToPlay: 'Comment jouer',
    newHere: 'Première visite ? Voir comment jouer',
    learn: 'Découvrir des lieux',
    learnHelp:
      'Découvrez des lieux, de la catégorie et de la difficulté choisies sous Jouer',
    signIn: 'Se connecter',
    withGoogle: 'avec Google',
    signInHelp: 'Conserve vos parties, sur tous vos appareils',
    history: 'Vos parties',
    progress: 'Votre progression',
    leaderboards: 'Classements',
  },
  errors: {
    search: 'La recherche s’est arrêtée. Veuillez réessayer.',
    cancelled: 'Votre adversaire n’est pas venu. Relancez une recherche.',
    signIn: 'La connexion a échoué. Veuillez réessayer.',
    signOut: 'Vous êtes toujours connecté. Veuillez réessayer.',
    start: 'Impossible de démarrer. Le serveur est-il lancé ?',
    round: 'Un problème est survenu. Veuillez réessayer.',
    other: 'Cela n’a pas fonctionné. Veuillez réessayer.',
  },

  playDialog: {
    places: 'Quels lieux ?',
    game: 'Quel jeu ?',
    step: (n) => `Étape ${n} sur 2`,
    start: 'Commencer',
    category: 'Catégorie',
    mode: 'Jeu',
    difficulty: 'Difficulté',
    all: 'Toutes',
    info: 'Bonus',
    modes: {
      guess: {
        label: 'Deviner le lieu d’après une image',
        help: (n) =>
          `${n} images satellite. Placez chaque lieu sur la carte : plus c’est près, mieux c’est.`,
      },
      find: {
        label: 'Trouver le lieu d’après son nom',
        help: (n) =>
          `${n} lieux à trouver sur une carte sans noms. Un clic n’importe où sur le lieu est parfait.`,
      },
    },
  },

  game: {
    round: (n, of) => `Manche ${n} / ${of}`,
    find: (name) => `Trouvez **${name}**`,
    clickMap: 'Cliquez sur la carte là où vous pensez que se trouve le lieu',
    timeUp: 'Temps écoulé !',
    parts: (accuracy, speed) => `${accuracy} précision + ${speed} vitesse`,
    nextRound: 'Manche suivante',
    seeResults: 'Voir les résultats',
    leave: 'Quitter cette partie ?',
    keepPlaying: 'Continuer à jouer',
    leaveNow: 'Quitter la partie',
    scoreLost: 'Votre score sera perdu.',
    clockRuns: 'Le chronomètre continue de tourner.',
    shrink: 'Réduire l’image',
    enlarge: 'Agrandir l’image',
    results: 'Résultats',
    secondsLeft: (n) => `Plus que ${n} secondes`,
    imageAlt: 'Vue satellite d’un lieu mystère',
  },

  map: {
    label: 'Carte',
    credits: 'Crédits de la carte',
    keyboard:
      'Les flèches déplacent la carte, + et − zooment, et la barre d’espace place votre repère sur la croix.',
    position: (lat, north, lon, east) =>
      `${lat}° ${north ? 'nord' : 'sud'}, ${lon}° ${east ? 'est' : 'ouest'}`,
    zoomIn: 'Zoomer',
    zoomOut: 'Dézoomer',
    yourGuess: 'Votre réponse',
    correct: 'Bon endroit',
    closest: 'Point le plus proche',
    zoom: 'Double-cliquez pour zoomer',
    map: 'Carte',
    satellite: 'Satellite',
    hideBorders: 'Masquer les frontières',
    north: 'Remettre le nord en haut',
    showBorders: 'Afficher les frontières',
    hideAll: 'Masquer les noms et les frontières',
    showAll: 'Afficher les noms et les frontières',
    failed:
      'La carte n’a pas pu être chargée. Vérifiez votre connexion, puis rechargez la page.',
  },

  results: {
    place: 'Lieu',
    distance: 'Distance',
    time: 'Temps',
    accuracy: 'Précision',
    speed: 'Vitesse',
    combo: 'Combo',
    score: 'Score',
    noGuess: 'Sans réponse',
    onIt: 'Dessus',
    newAchievements: (n) => (n > 1 ? 'Nouveaux succès' : 'Nouveau succès'),
    learnThese: 'Découvrir ces lieux',
    playAgain: 'Rejouer',
  },

  learn: {
    known: (n, of) => `Vous connaissez ${n} lieux sur ${of}`,
    learnMissed: (n) =>
      n === 1 ? 'Revoir le lieu manqué' : `Revoir les ${n} lieux manqués`,
    more: 'Découvrir d’autres lieux',
    leave: 'Quitter cette leçon ?',
    stay: 'Continuer la leçon',
    leaveNow: 'Quitter la leçon',
    leaveHelp: 'Vous ne pourrez pas la reprendre là où vous en êtes.',
    place: (n, of) => `Lieu ${n} / ${of}`,
    learning: 'Leçon',
    backToMenu: 'Retour au menu',
    nextPlace: 'Lieu suivant',
    test: 'Se tester',
    imageAlt: (name) => `Vue satellite : ${name}`,
    imageWidth: (km) => `image de ${km} km de large`,
    fromWikipedia: 'Tiré de Wikipédia, CC BY-SA 4.0',
    noArticle: 'Impossible de charger le texte de Wikipédia.',
    question: (n, of) => `Question ${n} / ${of}`,
    whereWas: (name) => `Où était **${name}** ?`,
    clickMap: 'Cliquez sur la carte là où vous pensez que c’était',
    check: 'Vérifier',
    seeResult: 'Voir mon résultat',
    nextQuestion: 'Question suivante',
  },

  tutorial: {
    step: (n, of) => `Étape ${n} sur ${of}`,
    image:
      '**Voici un endroit sur Terre, vu de l’espace.** La croix rose marque le point exact à trouver. Cliquez sur l’image pour la réduire et laisser plus de place à la carte, et encore une fois pour l’agrandir.',
    imageGuess:
      '**Voyez-vous la botte ?** Faites glisser la carte pour la déplacer, utilisez la molette pour zoomer, et cliquez là où se trouve la croix rose. Vous pouvez cliquer à nouveau pour changer d’avis. Puis appuyez sur Valider.',
    result: (distance, score, max) =>
      `**À ${distance} : ${score} points sur ${max}.**`,
    imageResult: (seconds) =>
      `C’était la péninsule italienne. Les réponses plus proches rapportent plus et, dans la plupart des parties, les plus rapides aussi : vous avez jusqu’à ${seconds} secondes.`,
    combo: (to) => `**De bonnes réponses d’affilée rapportent jusqu’à ${to}.**`,
    nameGuess:
      '**L’autre jeu vous donne un nom.** Cliquez n’importe où sur Madagascar, la grande île à l’est de l’Afrique. Les boutons sur la carte passent en vue satellite et masquent les frontières.',
    perfect: '**En plein dessus : c’est un score parfait !**',
    nameResult:
      'Toute la zone verte compte comme le lieu. En dehors, la distance est mesurée jusqu’à son point le plus proche.',
    ready: 'Vous êtes prêt !',
    levels: (n) =>
      `Une partie compte ${n} lieux. Choisissez sa difficulté après avoir appuyé sur Jouer dans le menu :`,
    learnFirst: 'Découvrir d’abord des lieux',
  },

  history: {
    failed: 'Impossible de charger vos parties.',
    empty: 'Aucune partie terminée pour l’instant.',
  },
  progress: {
    failed: 'Impossible de charger votre progression.',
    alone:
      'Votre progression ne compte que les parties jouées seul. Les duels sont dans votre historique et ont leur propre classement.',
    statistics: 'Statistiques',
    game: 'Jeu',
    achievements: (n, of) => `Succès : ${n} sur ${of}`,
    games: 'Parties',
    bestScore: 'Meilleur score',
    averageTime: 'Temps moyen',
    category: 'Catégorie',
    rounds: 'Manches',
    averageDistance: 'Distance moyenne',
    averageScore: 'Score moyen',
    allLevels: 'Tous les niveaux',
    all: 'Total',
    note: 'Les scores moyens ne comptent pas ce qu’ajoutent les bonnes réponses d’affilée.',
    earned: (date) => `Obtenu le ${date}`,
  },
  leaderboards: {
    period: 'Période',
    week: 'Cette semaine',
    allTime: 'Depuis toujours',
    failed: 'Impossible de charger le classement.',
    empty: 'Aucun score pour l’instant.',
    note: (points) =>
      `Les 10 meilleurs défis de chaque type, un par joueur, sur ${points} points. Le vôtre est toujours affiché. Les semaines commencent le lundi, UTC.`,
    signIn: 'Connectez-vous depuis le menu pour participer.',
    player: 'Joueur',
    date: 'Date',
    you: '(vous)',
    join: 'Rejoindre les classements ?',
    joinHelp:
      'Tout le monde peut les voir. Vous n’y figurez que si vous le choisissez.',
    shown: (name) =>
      `Tout le monde peut voir vos meilleurs scores, sous le nom **${name}**.`,
    hidden: 'Vous êtes masqué : personne ne voit vos scores.',
    nickname: 'Pseudo (facultatif)',
    googleName: (name) =>
      `Sans pseudo, votre nom Google est affiché : **${name}**`,
    hide: 'Me masquer',
    stayHidden: 'Rester masqué',
    show: (name) => `M’afficher sous « ${name} »`,
  },

  scenario: {
    music: 'Musique :',
    menu: 'Scénarios',
    choose: 'Quelle histoire ?',
    help: 'Suivez une histoire sur la carte',
    stops: (n) => `${n} lieux à trouver`,
    inProgress: (n, of) => `En cours : étape ${n} / ${of}`,
    fold: 'Réduire le texte',
    unfold: 'Agrandir le texte',
    completed: 'Terminé',
    sources: 'Sources :',
    sourcesLater:
      'Les sources apparaissent avec la réponse : elles la dévoileraient.',
    routes: 'Trajets',
    howItWorks: (km) =>
      `Lisez l’histoire, puis trouvez chaque lieu sur la carte. Vous avez **deux essais**, avec un indice après le premier. Une réponse à moins de **${km} km** compte.`,
    begin: 'Commencer le voyage',
    stop: (n, of) => `Étape ${n} / ${of}`,
    tryAgain: 'Essayez encore.',
    itWasHere: 'C’était ici.',
    goOn: 'Poursuivre le voyage',
    end: 'Fin du voyage',
    journeyDone: '**Tout le voyage.** Zoomez sur l’étape de votre choix.',
    found: (n, of) => `Vous avez trouvé ${n} lieux sur ${of}`,
    firstTry: 'Premier essai',
    secondTry: 'Deuxième essai',
    shown: 'Montré',
    leave: 'Quitter cette histoire ?',
    stay: 'Continuer',
    leaveNow: 'Quitter l’histoire',
    leaveHelp:
      'Vous pourrez reprendre à cette étape plus tard, dans ce navigateur.',
    resume: (n: number) => `Reprendre à l’étape ${n}`,
    resumeHelp:
      '**Vous revoilà !** Vous pouvez reprendre l’histoire où vous l’aviez laissée.',
    startAgain: 'Recommencer',
  },

  challenge: {
    name: 'Défi',
    steps: (n) => `${n} parties, l’une après l’autre`,
    toGoOn: (points) => `${points} points pour continuer`,
    lastGame: 'La dernière partie',
    needed: (points) => `${points} requis`,
    notReached: 'Non atteint',
    rule: (points, max, next) =>
      `Il faut au moins **${points}** points sur ${max} pour passer à **${next}**. Avec moins, le défi s’arrête ici.`,
    lastRule:
      'Plus de minimum à atteindre : **chaque point compte** pour votre total.',
    notRanked:
      'Sans limites de temps, un défi ne compte pas pour les classements.',
    menuHelp: 'Cinq parties, à chaque fois plus dur',
    help: (games, rounds, points) =>
      `${games} parties de ${rounds} lieux, de plus en plus difficiles. Trop peu de points dans l’une, et le défi s’arrête. Seuls les défis comptent pour les classements, sur ${points} points.`,
    game: (n, of) => `Partie ${n} / ${of}`,
    soFar: (points) => `Défi en cours : **${points}**`,
    levels: 'Points nécessaires pour continuer',
    next: (level) => `Ensuite : **${level}**`,
    failed: (points) =>
      `Le défi s’arrête ici : il fallait **${points}** points dans cette partie.`,
    completed: 'Toutes les parties sont terminées !',
    nextGame: 'Partie suivante',
    leave: 'Quitter ce défi ?',
    leaveHelp:
      'Il ne pourra pas être repris, et ne comptera pas pour les classements.',
    leaveNow: 'Quitter le défi',
  },

  versus: {
    name: 'Duel',
    menuHelp: 'Mêmes lieux, un seul gagnant',
    hidden: 'Votre adversaire',
    help: (seconds) =>
      `10 lieux de toute difficulté, les mêmes pour vous et un joueur au hasard, en même temps. Vous avez ${seconds} secondes pour chacun. Les réponses rapportent autant de points qu’ailleurs, et le meilleur total gagne.`,
    rules:
      'La carte a une vue satellite et des frontières. La limite de temps s’applique toujours.',
    rulesFind: 'Les noms sont donnés avec leur pays.',
    shown:
      'Votre adversaire voit votre nom des classements. Si vous n’y figurez pas, vous restez anonyme.',
    signIn: 'Connectez-vous pour jouer contre les autres',
    signInHelp:
      'Vos victoires sont liées à votre compte. Jouer seul n’en demande jamais.',
    noSignIn:
      'Jouer contre les autres demande un compte, et ce serveur n’en propose pas.',
    search: 'Trouver un adversaire',
    searching: 'Recherche d’un adversaire…',
    searchHelp:
      'Il faut quelqu’un qui a choisi les mêmes lieux et le même jeu. Gardez cette page ouverte : un son annonce le début de la partie.',
    quiet:
      'Personne d’autre ne cherche cette partie pour le moment. Vous pouvez attendre, ou essayer un autre choix.',
    waiting: (name) => `En attente de ${name}…`,
    wait: 'En attente…',
    you: 'Vous',
    score: (name, points) => `${name} : **${points}**`,
    leave: 'Quitter cette partie ?',
    leaveHelp: 'Votre adversaire gagne si vous partez.',
    won: 'Vous avez gagné !',
    lost: 'Vous avez perdu',
    drawn: 'Égalité',
    theyLeft: (name) => `${name} a quitté la partie.`,
    youLeft: 'Vous vous êtes absenté trop longtemps.',
    again: 'Trouver un autre adversaire',
    outcomes: { won: 'Gagné', lost: 'Perdu', drawn: 'Égalité' },
    against: (name) => `contre ${name}`,
    kind: 'Classement',
    challenges: 'Défis',
    note: 'Le nombre de duels gagnés. À égalité, qui en a joué le moins passe devant. Les semaines commencent le lundi, UTC.',
    empty: 'Aucune victoire pour l’instant.',
    wins: 'Victoires',
    ofGames: (games) => `sur ${games} parties`,
    games: 'Parties jouées',
    single: 'Classique',
  },

  clear: {
    button: 'Effacer historique et progression',
    title: 'Effacer toutes vos parties ?',
    help: 'Votre historique, vos statistiques et vos succès sont supprimés, et vos scores quittent les classements. **C’est irréversible.**',
    keep: 'Les garder',
    now: 'Effacer définitivement',
  },
  account: {
    profile: 'Votre profil',
    signOut: 'Se déconnecter',
    confirmSignOut: 'Se déconnecter ?',
    staySignedIn: 'Rester connecté',
    signOutNow: 'Me déconnecter',
    signOutHelp:
      'Vos parties restent enregistrées. Reconnectez-vous pour les voir.',
    delete: 'Supprimer le compte',
    confirmDelete: 'Supprimer votre compte ?',
    keep: 'Le garder',
    deleteNow: 'Supprimer définitivement',
    deleteHelp:
      'Votre nom, votre e-mail et toutes vos parties sont supprimés définitivement.',
  },
  settings: {
    light: 'Passer au thème clair',
    dark: 'Passer au thème sombre',
    mute: 'Couper le son',
    unmute: 'Activer le son',
    timeLimitsOff: 'Désactiver les limites de temps',
    timeLimitsOn: 'Activer les limites de temps',
  },
  credits: {
    images: 'Images satellite :',
    map: 'Carte :',
    dataFrom: 'données de',
    elevation: 'Relief :',
  },

  achievements: {
    'first-game': ['Décollage', 'Terminer une partie'],
    'games-10': ['En orbite', 'Terminer 10 parties'],
    'games-50': ['Station spatiale', 'Terminer 50 parties'],
    'both-modes': [
      'Dans les deux sens',
      'Terminer une partie par image et une par nom',
    ],
    'categories-5': [
      'Curiosité',
      'Terminer une partie dans 5 catégories différentes',
    ],
    'categories-13': [
      'Géographe',
      'Terminer une partie dans 13 catégories différentes',
    ],
    'places-100': ['Exploration', 'Découvrir 100 lieux différents'],
    'places-400': ['Globe-trotter', 'Découvrir 400 lieux différents'],
    'within-10-km': [
      'Dans le mille',
      'Répondre à moins de 10 km d’après une image',
    ],
    'within-1-km': [
      'Au point près',
      'Répondre à moins de 1 km d’après une image',
    ],
    'found-1': ['Trouvé !', 'Cliquer en plein sur un lieu d’après son nom'],
    'found-50': [
      'Atlas vivant',
      'Cliquer en plein sur 50 lieux d’après leur nom',
    ],
    'found-all': [
      'Sans faute',
      'Cliquer en plein sur tous les lieux d’une partie',
    ],
    quick: [
      'Étoile filante',
      'Répondre à moins de 100 km en moins de 5 secondes',
    ],
    'score-500': ['Navigation', 'Marquer 500 points en une partie'],
    'score-750': ['Cartographe', 'Marquer 750 points en une partie'],
    'score-900': ['Satellite humain', 'Marquer 900 points en une partie'],
    'hard-500': [
      'Hors des sentiers battus',
      'Marquer 500 points en une partie difficile ou très difficile',
    ],
    'very-hard-500': [
      'Terra incognita',
      'Marquer 500 points en une partie très difficile',
    ],
    'map-only-500': [
      'À l’ancienne',
      'Marquer 500 points par image, sans la vue satellite',
    ],
    'precision-600': [
      'Œil de lynx',
      'Marquer 600 points en une partie de précision',
    ],
    'all-within-250-km': [
      'Main sûre',
      'Répondre à moins de 250 km pour toutes les images d’une partie',
    ],
    'combo-full': ['En feu', 'Atteindre le multiplicateur maximal'],
  },
}
