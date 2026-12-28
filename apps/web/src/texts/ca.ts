import type { Texts } from './en.ts'

export const ca: Texts = {
  title: 'Endevina des de l’espai',
  language: 'Llengua',
  menu: 'Menú',
  loading: 'S’està carregant…',
  next: 'Següent',
  back: 'Enrere',
  cancel: 'Cancel·la',
  play: 'Juga',
  guess: 'Confirma',
  recenter: 'Centra',
  retry: 'Torna-ho a provar',
  points: (n) => `${n} punts`,
  away: (distance) => `A ${distance}`,
  colon: ': ',
  onIt: 'Just a sobre!',

  categories: {
    country: 'Països',
    region: 'Estats i regions',
    city: 'Ciutats',
    monument: 'Monuments famosos',
    'ancient-city': 'Ciutats antigues',
    battle: 'Batalles',
    disaster: 'Desastres naturals',
    landmark: 'Llocs històrics',
    sea: 'Mars i golfs',
    lake: 'Llacs',
    river: 'Rius',
    mountain: 'Serralades',
    peak: 'Cims',
    volcano: 'Volcans',
    island: 'Illes',
    peninsula: 'Penínsules',
    delta: 'Deltes i estuaris',
    desert: 'Deserts',
    forest: 'Boscos',
  },
  mix: 'Una mica de tot',
  groups: {
    geophysical: 'Geofísic',
    administrative: 'Administratiu',
    geohistorical: 'Geohistòric',
  },
  modes: { guess: 'Per imatge', find: 'Per nom' },
  difficulties: {
    easy: 'Fàcil',
    medium: 'Mitjà',
    hard: 'Difícil',
    'very-hard': 'Molt difícil',
  },
  difficultyHelp: {
    places: {
      easy: 'Els llocs més coneguts.',
      medium: 'Llocs ben coneguts.',
      hard: 'Llocs menys coneguts.',
      'very-hard': 'Llocs que poca gent coneix.',
    },
    withCountry: 'Els noms van amb el seu país.',
    withoutCountry: 'Els noms van sense el seu país.',
    noSatellite: 'El mapa no té vista de satèl·lit.',
    seconds: (n) => `${n} segons per ronda.`,
    noTimer: 'Sense cronòmetre.',
  },
  noTimer: 'Sense cronòmetre',
  scorings: {
    mixed: 'Puntuació actual',
    'mixed-near': 'Puntuació amb combo més estricte',
    'mixed-wide': 'Puntuació amb combo més fàcil',
    'mixed-low': 'Primera puntuació mixta',
    classic: 'Puntuació clàssica',
    precision: 'Puntuació de precisió',
    combo: 'Puntuació amb combo',
  },
  comboHelp: {
    guess: (km, percent, from, to) =>
      `Cada resposta a menys de ${km} km de l’objectiu, o del ${percent} % de l’amplada d’una imatge gran, augmenta els punts de la ronda següent, de ${from} a ${to}. Qualsevol altra torna a començar.`,
    find: (from, to) =>
      `Cada clic al lloc mateix augmenta els punts de la ronda següent, de ${from} a ${to}. Qualsevol altre torna a començar.`,
  },

  home: {
    title: 'En quin lloc de la Terra és?',
    intro: (n) =>
      `Troba ${n} llocs, a partir d’imatges de satèl·lit o del seu nom.`,
    howToPlay: 'Com s’hi juga',
    newHere: 'Primera vegada? Mira com s’hi juga',
    learn: 'Descobreix llocs',
    learnHelp:
      'Descobreix llocs, de la categoria i la dificultat triades a Juga',
    signIn: 'Inicia la sessió',
    withGoogle: 'amb Google',
    signInHelp: 'Desa les teves partides, a tots els dispositius',
    history: 'Les teves partides',
    progress: 'El teu progrés',
    leaderboards: 'Classificacions',
  },
  errors: {
    signIn: 'No s’ha iniciat la sessió. Torna-ho a provar.',
    signOut: 'La sessió encara és oberta. Torna-ho a provar.',
    start: 'No s’ha pogut començar. El servidor està en marxa?',
    round: 'Alguna cosa ha anat malament. Torna-ho a provar.',
    other: 'No ha funcionat. Torna-ho a provar.',
  },

  playDialog: {
    places: 'Quins llocs?',
    game: 'Quin joc?',
    step: (n) => `Pas ${n} de 2`,
    start: 'Comença',
    category: 'Categoria',
    mode: 'Joc',
    difficulty: 'Dificultat',
    all: 'Totes',
    info: 'Bonus',
    modes: {
      guess: {
        label: 'Endevina el lloc per una imatge',
        help: (n) =>
          `${n} imatges de satèl·lit. Marca cada lloc al mapa: com més a prop, millor.`,
      },
      find: {
        label: 'Troba el lloc pel seu nom',
        help: (n) =>
          `${n} llocs per trobar en un mapa sense noms. Un clic a qualsevol punt del lloc és perfecte.`,
      },
    },
  },

  game: {
    round: (n, of) => `Ronda ${n} / ${of}`,
    find: (name) => `Troba **${name}**`,
    clickMap: 'Fes clic al mapa on creguis que és el lloc',
    timeUp: 'S’ha acabat el temps!',
    parts: (accuracy, speed) => `${accuracy} precisió + ${speed} velocitat`,
    nextRound: 'Ronda següent',
    seeResults: 'Mostra els resultats',
    leave: 'Vols sortir d’aquesta partida?',
    keepPlaying: 'Continua jugant',
    leaveNow: 'Surt de la partida',
    scoreLost: 'Perdràs la teva puntuació.',
    clockRuns: 'El cronòmetre continua en marxa.',
    shrink: 'Redueix la imatge',
    enlarge: 'Amplia la imatge',
    imageAlt: 'Vista de satèl·lit d’un lloc misteriós',
  },

  map: {
    yourGuess: 'La teva resposta',
    correct: 'Lloc correcte',
    closest: 'Punt més proper',
    zoom: 'Fes doble clic per apropar',
    map: 'Mapa',
    satellite: 'Satèl·lit',
    hideBorders: 'Amaga les fronteres',
    showBorders: 'Mostra les fronteres',
    hideAll: 'Amaga els noms i les fronteres',
    showAll: 'Mostra els noms i les fronteres',
    failed:
      'No s’ha pogut carregar el mapa. Comprova la connexió i torna a carregar la pàgina.',
  },

  results: {
    place: 'Lloc',
    distance: 'Distància',
    time: 'Temps',
    accuracy: 'Precisió',
    speed: 'Velocitat',
    combo: 'Combo',
    score: 'Punts',
    noGuess: 'Sense resposta',
    onIt: 'A sobre',
    newAchievements: (n) => (n > 1 ? 'Nous assoliments' : 'Nou assoliment'),
    learnThese: 'Descobreix aquests llocs',
    playAgain: 'Torna a jugar',
  },

  learn: {
    known: (n, of) => `Coneixes ${n} de ${of} llocs`,
    learnMissed: (n) =>
      n === 1 ? 'Repassa el que has fallat' : `Repassa els ${n} que has fallat`,
    more: 'Descobreix més llocs',
    leave: 'Vols sortir d’aquesta lliçó?',
    keepLearning: 'Continua aprenent',
    leaveNow: 'Surt de la lliçó',
    leaveHelp: 'No la podràs reprendre on ets ara.',
    place: (n, of) => `Lloc ${n} / ${of}`,
    learning: 'Lliçó',
    backToMenu: 'Torna al menú',
    nextPlace: 'Lloc següent',
    test: 'Posa’t a prova',
    imageAlt: (name) => `Vista de satèl·lit: ${name}`,
    imageWidth: (km) => `imatge de ${km} km d’amplada`,
    fromWikipedia: 'De la Viquipèdia, CC BY-SA 4.0',
    noArticle: 'No s’ha pogut carregar el text de la Viquipèdia.',
    question: (n, of) => `Pregunta ${n} / ${of}`,
    whereWas: (name) => `On era **${name}**?`,
    clickMap: 'Fes clic al mapa on creguis que era',
    check: 'Comprova',
    seeResult: 'Mostra el meu resultat',
    nextQuestion: 'Pregunta següent',
  },

  tutorial: {
    step: (n, of) => `Pas ${n} de ${of}`,
    image:
      '**Això és algun lloc de la Terra, vist des de l’espai.** La creu rosa marca el punt exacte que cal trobar. Fes clic a la imatge per reduir-la i deixar més espai al mapa, i una altra vegada per ampliar-la.',
    imageGuess:
      '**Veus la bota?** Arrossega el mapa per moure’l, fes servir la roda per apropar-te i fes clic on hi ha la creu rosa. Pots tornar a fer clic si canvies d’idea. Després prem Confirma.',
    result: (distance, score, max) =>
      `**A ${distance}: ${score} de ${max} punts.**`,
    imageResult: (seconds) =>
      `Era la península Itàlica. Les respostes més properes donen més punts i, en la majoria de partides, les més ràpides també: tens ${seconds} segons.`,
    combo: (to) => `**Les bones respostes seguides valen fins a ${to}.**`,
    nameGuess:
      '**L’altre joc et dona un nom.** Fes clic a qualsevol punt de Madagascar, la gran illa a l’est de l’Àfrica. Els botons del mapa canvien a la vista de satèl·lit i amaguen les fronteres.',
    perfect: '**Just a sobre: puntuació perfecta!**',
    nameResult:
      'Tota la zona verda compta com el lloc. A fora, la distància és fins al seu punt més proper.',
    ready: 'Ja pots jugar!',
    levels: (n) =>
      `Una partida té ${n} llocs. Tria’n la dificultat després de prémer Juga al menú:`,
    learnFirst: 'Descobreix abans alguns llocs',
  },

  history: {
    failed: 'No s’han pogut carregar les teves partides.',
    empty: 'Encara no hi ha partides acabades.',
  },
  progress: {
    failed: 'No s’ha pogut carregar el teu progrés.',
    statistics: 'Estadístiques',
    game: 'Joc',
    achievements: (n, of) => `Assoliments: ${n} de ${of}`,
    games: 'Partides',
    bestScore: 'Millor puntuació',
    averageTime: 'Temps mitjà',
    category: 'Categoria',
    rounds: 'Rondes',
    averageDistance: 'Distància mitjana',
    averageScore: 'Puntuació mitjana',
    all: 'Total',
    note: 'Les puntuacions mitjanes no inclouen el que sumen les bones respostes seguides.',
    earned: (date) => `Aconseguit: ${date}`,
  },
  leaderboards: {
    period: 'Període',
    week: 'Aquesta setmana',
    allTime: 'Des de sempre',
    failed: 'No s’ha pogut carregar la classificació.',
    empty: 'Encara no hi ha puntuacions.',
    note: (points) =>
      `El millor repte de cada jugador, sobre ${points} punts. Les setmanes comencen el dilluns, UTC.`,
    signIn: 'Inicia la sessió des del menú per participar-hi.',
    player: 'Jugador',
    date: 'Data',
    you: '(tu)',
    join: 'Vols ser a les classificacions?',
    joinHelp: 'Tothom les pot veure. Només hi surts si tu ho vols.',
    shown: (name) =>
      `Tothom pot veure les teves millors puntuacions, amb el nom **${name}**.`,
    hidden: 'No hi surts: ningú no veu les teves puntuacions.',
    nickname: 'Sobrenom (opcional)',
    googleName: (name) =>
      `Sense sobrenom, es mostra el teu nom de Google: **${name}**`,
    hide: 'Amaga’m',
    stayHidden: 'No hi vull sortir',
    show: (name) => `Mostra’m com a «${name}»`,
  },

  challenge: {
    name: 'Repte',
    menuHelp: 'Un repte per a les classificacions',
    help: (games, rounds, points) =>
      `${games} partides de ${rounds} llocs seguides, sobre ${points} punts. Només els reptes compten per a les classificacions.`,
    game: (n, of) => `Partida ${n} / ${of}`,
    soFar: (points) => `Repte fins ara: **${points}**`,
    nextGame: 'Partida següent',
    leave: 'Vols sortir d’aquest repte?',
    leaveHelp:
      'No el podràs continuar després, i no comptarà per a les classificacions.',
    leaveNow: 'Surt del repte',
  },

  clear: {
    button: 'Esborra l’historial i el progrés',
    title: 'Vols esborrar totes les teves partides?',
    help: 'El teu historial, les estadístiques i els assoliments se suprimeixen, i les teves puntuacions surten de les classificacions. **És irreversible.**',
    keep: 'Conserva-les',
    now: 'Esborra-ho per sempre',
  },
  account: {
    profile: 'El teu perfil',
    signOut: 'Tanca la sessió',
    confirmSignOut: 'Vols tancar la sessió?',
    staySignedIn: 'Mantén-la oberta',
    signOutNow: 'Tanca-la ara',
    signOutHelp:
      'Les teves partides continuen desades. Torna a iniciar la sessió per veure-les.',
    delete: 'Suprimeix el compte',
    confirmDelete: 'Vols suprimir el teu compte?',
    keep: 'Conserva’l',
    deleteNow: 'Suprimeix-lo per sempre',
    deleteHelp:
      'El teu nom, el teu correu i totes les teves partides se suprimeixen per sempre.',
  },
  settings: {
    light: 'Canvia al tema clar',
    dark: 'Canvia al tema fosc',
    mute: 'Silencia',
    unmute: 'Activa el so',
  },
  credits: {
    images: 'Imatges de satèl·lit:',
    map: 'Mapa:',
    dataFrom: 'dades de',
    elevation: 'Relleu:',
  },

  achievements: {
    'first-game': ['Enlairament', 'Acaba una partida'],
    'games-10': ['En òrbita', 'Acaba 10 partides'],
    'games-50': ['Estació espacial', 'Acaba 50 partides'],
    'both-modes': [
      'Del dret i del revés',
      'Acaba una partida per imatge i una altra per nom',
    ],
    'categories-5': [
      'Curiositat',
      'Acaba una partida en 5 categories diferents',
    ],
    'categories-13': [
      'Geografia pura',
      'Acaba una partida en 13 categories diferents',
    ],
    'places-100': ['Exploració', 'Descobreix 100 llocs diferents'],
    'places-400': ['Rodamon', 'Descobreix 400 llocs diferents'],
    'within-10-km': [
      'Al blanc',
      'Respon a menys de 10 km a partir d’una imatge',
    ],
    'within-1-km': [
      'Precisió total',
      'Respon a menys d’1 km a partir d’una imatge',
    ],
    'found-1': ['Trobat!', 'Fes clic just en un lloc pel seu nom'],
    'found-50': ['Atles vivent', 'Fes clic just en 50 llocs pel seu nom'],
    'found-all': ['Ple', 'Fes clic just en tots els llocs d’una partida'],
    quick: ['Estel fugaç', 'Respon a menys de 100 km en menys de 5 segons'],
    'score-500': ['Navegant', 'Fes 500 punts en una partida'],
    'score-750': ['Cartografia', 'Fes 750 punts en una partida'],
    'score-900': ['Satèl·lit humà', 'Fes 900 punts en una partida'],
    'hard-500': [
      'Fora de ruta',
      'Fes 500 punts en una partida difícil o molt difícil',
    ],
    'very-hard-500': [
      'Terra incognita',
      'Fes 500 punts en una partida molt difícil',
    ],
    'map-only-500': [
      'A l’antiga',
      'Fes 500 punts per imatge, sense la vista de satèl·lit',
    ],
    'precision-600': [
      'Ull de linx',
      'Fes 600 punts en una partida de precisió',
    ],
    'all-within-250-km': [
      'Pols ferm',
      'Respon a menys de 250 km en totes les imatges d’una partida',
    ],
    'combo-full': ['En ratxa', 'Arriba al multiplicador màxim'],
  },
}
