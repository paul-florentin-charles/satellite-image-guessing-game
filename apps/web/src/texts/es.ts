import type { Texts } from './en.ts'

export const es: Texts = {
  title: 'Adivina desde el espacio',
  language: 'Idioma',
  menu: 'Menú',
  loading: 'Cargando…',
  next: 'Siguiente',
  back: 'Atrás',
  cancel: 'Cancelar',
  play: 'Jugar',
  guess: 'Confirmar',
  recenter: 'Centrar',
  retry: 'Reintentar',
  points: (n) => `${n} puntos`,
  away: (distance) => `A ${distance}`,
  colon: ': ',
  onIt: '¡Justo encima!',

  categories: {
    country: 'Países',
    region: 'Estados y regiones',
    city: 'Ciudades',
    monument: 'Monumentos famosos',
    'ancient-city': 'Ciudades antiguas',
    battle: 'Batallas',
    disaster: 'Desastres naturales',
    landmark: 'Lugares históricos',
    sea: 'Mares y golfos',
    lake: 'Lagos',
    river: 'Ríos',
    mountain: 'Cordilleras',
    peak: 'Cumbres',
    volcano: 'Volcanes',
    island: 'Islas',
    peninsula: 'Penínsulas',
    delta: 'Deltas y estuarios',
    desert: 'Desiertos',
    forest: 'Bosques',
  },
  mix: 'Un poco de todo',
  groups: {
    geophysical: 'Geofísico',
    administrative: 'Administrativo',
    geohistorical: 'Geohistórico',
  },
  modes: { guess: 'Por imagen', find: 'Por nombre' },
  difficulties: {
    easy: 'Fácil',
    medium: 'Medio',
    hard: 'Difícil',
    'very-hard': 'Muy difícil',
    extreme: 'Extremo',
  },
  difficultyHelp: {
    places: {
      easy: 'Los lugares más conocidos.',
      medium: 'Lugares bien conocidos.',
      hard: 'Lugares menos conocidos.',
      'very-hard': 'Lugares que poca gente conoce.',
      extreme: 'Lugares que casi nadie conoce.',
    },
    withCountry: 'Los nombres van con su país.',
    withoutCountry: 'Los nombres van sin su país.',
    noSatellite: 'El mapa no tiene vista de satélite.',
    noBorders: 'El mapa no tiene fronteras.',
    seconds: (n) => `${n} segundos por ronda.`,
    noTimer: 'Sin cronómetro.',
  },
  noTimer: 'Sin cronómetro',
  scorings: {
    mixed: 'Puntuación actual',
    'mixed-near': 'Puntuación con combo más estricto',
    'mixed-wide': 'Puntuación con combo más fácil',
    'mixed-low': 'Primera puntuación mixta',
    classic: 'Puntuación clásica',
    precision: 'Puntuación de precisión',
    combo: 'Puntuación con combo',
  },
  comboHelp: {
    guess: (km, percent, from, to) =>
      `Cada respuesta a menos de ${km} km del objetivo, o del ${percent} % del ancho de una imagen grande, aumenta los puntos de la ronda siguiente, de ${from} a ${to}. Cualquier otra vuelve a empezar.`,
    find: (from, to) =>
      `Cada clic en el propio lugar aumenta los puntos de la ronda siguiente, de ${from} a ${to}. Cualquier otro vuelve a empezar.`,
  },

  home: {
    title: '¿En qué lugar de la Tierra está?',
    intro: (n) =>
      `Encuentra ${n} lugares, a partir de imágenes de satélite o de su nombre.`,
    howToPlay: 'Cómo se juega',
    newHere: '¿Primera vez? Mira cómo se juega',
    learn: 'Descubrir lugares',
    learnHelp:
      'Descubre lugares, de la categoría y dificultad elegidas en Jugar',
    signIn: 'Iniciar sesión',
    withGoogle: 'con Google',
    signInHelp: 'Guarda tus partidas, en todos tus dispositivos',
    history: 'Tus partidas',
    progress: 'Tu progreso',
    leaderboards: 'Clasificaciones',
  },
  errors: {
    signIn: 'No se ha iniciado la sesión. Inténtalo de nuevo.',
    signOut: 'La sesión sigue abierta. Inténtalo de nuevo.',
    start: 'No se ha podido empezar. ¿Está en marcha el servidor?',
    round: 'Algo ha ido mal. Inténtalo de nuevo.',
    other: 'No ha funcionado. Inténtalo de nuevo.',
  },

  playDialog: {
    places: '¿Qué lugares?',
    game: '¿Qué juego?',
    step: (n) => `Paso ${n} de 2`,
    start: 'Empezar',
    category: 'Categoría',
    mode: 'Juego',
    difficulty: 'Dificultad',
    all: 'Todas',
    info: 'Bonus',
    modes: {
      guess: {
        label: 'Adivina el lugar por una imagen',
        help: (n) =>
          `${n} imágenes de satélite. Marca cada lugar en el mapa: cuanto más cerca, mejor.`,
      },
      find: {
        label: 'Encuentra el lugar por su nombre',
        help: (n) =>
          `${n} lugares que encontrar en un mapa sin nombres. Un clic en cualquier punto del lugar es perfecto.`,
      },
    },
  },

  game: {
    round: (n, of) => `Ronda ${n} / ${of}`,
    find: (name) => `Encuentra **${name}**`,
    clickMap: 'Haz clic en el mapa donde creas que está el lugar',
    timeUp: '¡Se acabó el tiempo!',
    parts: (accuracy, speed) => `${accuracy} precisión + ${speed} velocidad`,
    nextRound: 'Ronda siguiente',
    seeResults: 'Ver resultados',
    leave: '¿Salir de esta partida?',
    keepPlaying: 'Seguir jugando',
    leaveNow: 'Salir de la partida',
    scoreLost: 'Perderás tu puntuación.',
    clockRuns: 'El cronómetro sigue en marcha.',
    shrink: 'Reducir la imagen',
    enlarge: 'Ampliar la imagen',
    imageAlt: 'Vista de satélite de un lugar misterioso',
  },

  map: {
    yourGuess: 'Tu respuesta',
    correct: 'Lugar correcto',
    closest: 'Punto más cercano',
    zoom: 'Haz doble clic para acercar',
    map: 'Mapa',
    satellite: 'Satélite',
    hideBorders: 'Ocultar fronteras',
    showBorders: 'Mostrar fronteras',
    hideAll: 'Ocultar nombres y fronteras',
    showAll: 'Mostrar nombres y fronteras',
    failed:
      'No se ha podido cargar el mapa. Comprueba tu conexión y recarga la página.',
  },

  results: {
    place: 'Lugar',
    distance: 'Distancia',
    time: 'Tiempo',
    accuracy: 'Precisión',
    speed: 'Velocidad',
    combo: 'Combo',
    score: 'Puntos',
    noGuess: 'Sin respuesta',
    onIt: 'Encima',
    newAchievements: (n) => (n > 1 ? 'Nuevos logros' : 'Nuevo logro'),
    learnThese: 'Descubrir estos lugares',
    playAgain: 'Jugar otra vez',
  },

  learn: {
    known: (n, of) => `Conoces ${n} de ${of} lugares`,
    learnMissed: (n) =>
      n === 1 ? 'Repasar el fallado' : `Repasar los ${n} fallados`,
    more: 'Descubrir más lugares',
    leave: '¿Salir de esta lección?',
    keepLearning: 'Seguir aprendiendo',
    leaveNow: 'Salir de la lección',
    leaveHelp: 'No podrás retomarla donde estás.',
    place: (n, of) => `Lugar ${n} / ${of}`,
    learning: 'Lección',
    backToMenu: 'Volver al menú',
    nextPlace: 'Lugar siguiente',
    test: 'Ponte a prueba',
    imageAlt: (name) => `Vista de satélite: ${name}`,
    imageWidth: (km) => `imagen de ${km} km de ancho`,
    fromWikipedia: 'De Wikipedia, CC BY-SA 4.0',
    noArticle: 'No se ha podido cargar el texto de Wikipedia.',
    question: (n, of) => `Pregunta ${n} / ${of}`,
    whereWas: (name) => `¿Dónde estaba **${name}**?`,
    clickMap: 'Haz clic en el mapa donde creas que estaba',
    check: 'Comprobar',
    seeResult: 'Ver mi resultado',
    nextQuestion: 'Pregunta siguiente',
  },

  tutorial: {
    step: (n, of) => `Paso ${n} de ${of}`,
    image:
      '**Esto es algún lugar de la Tierra, visto desde el espacio.** La cruz rosa marca el punto exacto que hay que encontrar. Haz clic en la imagen para reducirla y dejar más espacio al mapa, y otra vez para ampliarla.',
    imageGuess:
      '**¿Ves la bota?** Arrastra el mapa para moverlo, usa la rueda para acercar y haz clic donde está la cruz rosa. Puedes volver a hacer clic si cambias de idea. Después pulsa Confirmar.',
    result: (distance, score, max) =>
      `**A ${distance}: ${score} de ${max} puntos.**`,
    imageResult: (seconds) =>
      `Era la península itálica. Las respuestas más cercanas dan más puntos y, en la mayoría de las partidas, las más rápidas también: tienes hasta ${seconds} segundos.`,
    combo: (to) => `**Las buenas respuestas seguidas valen hasta ${to}.**`,
    nameGuess:
      '**El otro juego te da un nombre.** Haz clic en cualquier punto de Madagascar, la gran isla al este de África. Los botones del mapa cambian a la vista de satélite y ocultan las fronteras.',
    perfect: '**Justo encima: ¡puntuación perfecta!**',
    nameResult:
      'Toda la zona verde cuenta como el lugar. Fuera de ella, la distancia es hasta su punto más cercano.',
    ready: '¡Ya puedes jugar!',
    levels: (n) =>
      `Una partida tiene ${n} lugares. Elige su dificultad después de pulsar Jugar en el menú:`,
    learnFirst: 'Descubrir antes algunos lugares',
  },

  history: {
    failed: 'No se han podido cargar tus partidas.',
    empty: 'Todavía no hay partidas terminadas.',
  },
  progress: {
    failed: 'No se ha podido cargar tu progreso.',
    statistics: 'Estadísticas',
    game: 'Juego',
    achievements: (n, of) => `Logros: ${n} de ${of}`,
    games: 'Partidas',
    bestScore: 'Mejor puntuación',
    averageTime: 'Tiempo medio',
    category: 'Categoría',
    rounds: 'Rondas',
    averageDistance: 'Distancia media',
    averageScore: 'Puntuación media',
    all: 'Total',
    note: 'Las puntuaciones medias no incluyen lo que suman las buenas respuestas seguidas.',
    earned: (date) => `Conseguido el ${date}`,
  },
  leaderboards: {
    period: 'Periodo',
    week: 'Esta semana',
    allTime: 'Desde siempre',
    failed: 'No se ha podido cargar la clasificación.',
    empty: 'Todavía no hay puntuaciones.',
    note: (points) =>
      `El mejor desafío de cada jugador, sobre ${points} puntos. Las semanas empiezan el lunes, UTC.`,
    signIn: 'Inicia sesión desde el menú para participar.',
    player: 'Jugador',
    date: 'Fecha',
    you: '(tú)',
    join: '¿Unirte a las clasificaciones?',
    joinHelp: 'Todo el mundo puede verlas. Solo apareces si tú quieres.',
    shown: (name) =>
      `Todo el mundo puede ver tus mejores puntuaciones, con el nombre **${name}**.`,
    hidden: 'No apareces: nadie ve tus puntuaciones.',
    nickname: 'Apodo (opcional)',
    googleName: (name) =>
      `Sin apodo, se muestra tu nombre de Google: **${name}**`,
    hide: 'Ocultarme',
    stayHidden: 'No aparecer',
    show: (name) => `Mostrarme como «${name}»`,
  },

  challenge: {
    name: 'Desafío',
    menuHelp: 'Un desafío para las clasificaciones',
    help: (games, rounds, points) =>
      `${games} partidas de ${rounds} lugares, cada vez más difíciles. Con muy pocos puntos en una, el desafío termina. Solo los desafíos cuentan para las clasificaciones, sobre ${points} puntos.`,
    game: (n, of) => `Partida ${n} / ${of}`,
    soFar: (points) => `Desafío hasta ahora: **${points}**`,
    levels: 'Puntos necesarios para continuar',
    next: (level) => `A continuación: **${level}**`,
    failed: (points) =>
      `El desafío termina aquí: esta partida exigía **${points}** puntos.`,
    completed: '¡Todas las partidas completadas!',
    nextGame: 'Siguiente partida',
    leave: '¿Salir de este desafío?',
    leaveHelp:
      'No podrás continuarlo después, y no contará para las clasificaciones.',
    leaveNow: 'Salir del desafío',
  },

  clear: {
    button: 'Borrar historial y progreso',
    title: '¿Borrar todas tus partidas?',
    help: 'Tu historial, tus estadísticas y tus logros se eliminan, y tus puntuaciones salen de las clasificaciones. **Es irreversible.**',
    keep: 'Conservarlas',
    now: 'Borrar para siempre',
  },
  account: {
    profile: 'Tu perfil',
    signOut: 'Cerrar sesión',
    confirmSignOut: '¿Cerrar sesión?',
    staySignedIn: 'Seguir conectado',
    signOutNow: 'Cerrar ahora',
    signOutHelp:
      'Tus partidas siguen guardadas. Vuelve a iniciar sesión para verlas.',
    delete: 'Eliminar cuenta',
    confirmDelete: '¿Eliminar tu cuenta?',
    keep: 'Conservarla',
    deleteNow: 'Eliminar para siempre',
    deleteHelp:
      'Tu nombre, tu correo y todas tus partidas se eliminan para siempre.',
  },
  settings: {
    light: 'Cambiar al tema claro',
    dark: 'Cambiar al tema oscuro',
    mute: 'Silenciar',
    unmute: 'Activar el sonido',
  },
  credits: {
    images: 'Imágenes de satélite:',
    map: 'Mapa:',
    dataFrom: 'datos de',
    elevation: 'Relieve:',
  },

  achievements: {
    'first-game': ['Despegue', 'Termina una partida'],
    'games-10': ['En órbita', 'Termina 10 partidas'],
    'games-50': ['Estación espacial', 'Termina 50 partidas'],
    'both-modes': [
      'Del derecho y del revés',
      'Termina una partida por imagen y otra por nombre',
    ],
    'categories-5': [
      'Curiosidad',
      'Termina una partida en 5 categorías distintas',
    ],
    'categories-13': [
      'Geografía pura',
      'Termina una partida en 13 categorías distintas',
    ],
    'places-100': ['Exploración', 'Descubre 100 lugares distintos'],
    'places-400': ['Trotamundos', 'Descubre 400 lugares distintos'],
    'within-10-km': [
      'En el blanco',
      'Responde a menos de 10 km a partir de una imagen',
    ],
    'within-1-km': [
      'Precisión total',
      'Responde a menos de 1 km a partir de una imagen',
    ],
    'found-1': ['¡Encontrado!', 'Haz clic justo en un lugar por su nombre'],
    'found-50': [
      'Atlas viviente',
      'Haz clic justo en 50 lugares por su nombre',
    ],
    'found-all': [
      'Pleno',
      'Haz clic justo en todos los lugares de una partida',
    ],
    quick: [
      'Estrella fugaz',
      'Responde a menos de 100 km en menos de 5 segundos',
    ],
    'score-500': ['Navegante', 'Consigue 500 puntos en una partida'],
    'score-750': ['Cartografía', 'Consigue 750 puntos en una partida'],
    'score-900': ['Satélite humano', 'Consigue 900 puntos en una partida'],
    'hard-500': [
      'Fuera de ruta',
      'Consigue 500 puntos en una partida difícil o muy difícil',
    ],
    'very-hard-500': [
      'Terra incognita',
      'Consigue 500 puntos en una partida muy difícil',
    ],
    'map-only-500': [
      'A la antigua',
      'Consigue 500 puntos por imagen, sin la vista de satélite',
    ],
    'precision-600': [
      'Ojo de lince',
      'Consigue 600 puntos en una partida de precisión',
    ],
    'all-within-250-km': [
      'Pulso firme',
      'Responde a menos de 250 km en todas las imágenes de una partida',
    ],
    'combo-full': ['En racha', 'Alcanza el multiplicador máximo'],
  },
}
