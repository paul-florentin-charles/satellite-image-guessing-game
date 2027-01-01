import type {
  AchievementId,
  Category,
  CategoryGroup,
  Difficulty,
  GameMode,
  Outcome,
  Period,
  Scoring,
} from '@game/core'

/** All that players read. Text between "**" is shown in bold. */
export const en = {
  title: 'Satellite guessing game',
  language: 'Language',
  menu: 'Menu',
  loading: 'Loading…',
  next: 'Next',
  back: 'Back',
  cancel: 'Cancel',
  play: 'Play',
  guess: 'Guess',
  recenter: 'Recenter',
  retry: 'Retry',
  points: (n: string) => `${n} points`,
  away: (distance: string) => `${distance} away`,
  colon: ': ',
  onIt: 'Right on it!',

  categories: {
    country: 'Countries',
    region: 'States and regions',
    city: 'Cities',
    monument: 'Famous monuments',
    'ancient-city': 'Ancient cities',
    battle: 'Battles',
    disaster: 'Natural disasters',
    landmark: 'Historical landmarks',
    sea: 'Seas and gulfs',
    lake: 'Lakes',
    river: 'Rivers',
    mountain: 'Mountain ranges',
    peak: 'Mountain peaks',
    volcano: 'Volcanoes',
    plateau: 'Plateaus',
    plain: 'Plains',
    island: 'Islands',
    peninsula: 'Peninsulas',
    delta: 'Deltas and estuaries',
    desert: 'Deserts',
    forest: 'Forests',
  } as Record<Category, string>,
  mix: 'Mix of everything',
  groups: {
    geophysical: 'Geophysical',
    administrative: 'Administrative',
    geohistorical: 'Geohistorical',
  } as Record<CategoryGroup, string>,
  modes: {
    guess: 'From images',
    find: 'From names',
  } as Record<GameMode, string>,
  difficulties: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    'very-hard': 'Very hard',
    extreme: 'Extreme',
  } as Record<Difficulty, string>,
  difficultyHelp: {
    places: {
      easy: 'The best known places.',
      medium: 'Well known places.',
      hard: 'Less known places.',
      'very-hard': 'Places few people know.',
      extreme: 'Places hardly anyone knows.',
    } as Record<Difficulty, string>,
    withCountry: 'Names come with their country.',
    withoutCountry: 'Names come without their country.',
    noSatellite: 'The map has no satellite view.',
    noBorders: 'The map has no borders.',
    seconds: (n: number) => `${n} seconds per round.`,
    noTimer: 'No timer.',
  },
  noTimer: 'No timer',
  scorings: {
    mixed: 'Current scoring',
    'mixed-near': 'Stricter combo scoring',
    'mixed-wide': 'Easier combo scoring',
    'mixed-low': 'First mixed scoring',
    classic: 'Classic scoring',
    precision: 'Precision scoring',
    combo: 'Combo scoring',
  } as Record<Scoring, string>,
  comboHelp: {
    guess: (km: number, percent: number, from: string, to: string) =>
      `Every guess within ${km} km of the target, or ${percent}% of the width of a large image, raises the points of the next round, from ${from} to ${to}. Any other starts over.`,
    find: (from: string, to: string) =>
      `Every click on the place itself raises the points of the next round, from ${from} to ${to}. Any other starts over.`,
  },

  home: {
    title: 'Where on Earth is it?',
    intro: (n: number) =>
      `Find ${n} places, from satellite images or their names.`,
    playHelp: 'Find places seen from space',
    howToPlay: 'How to play',
    newHere: 'New here? See how to play',
    learn: 'Learn places',
    learnHelp:
      'Discover places, of the category and difficulty chosen under Play',
    signIn: 'Sign in',
    /** Follows it, where there is room. */
    withGoogle: 'with Google',
    signInHelp: 'Keeps your games, on every device',
    history: 'Your games',
    progress: 'Your progress',
    leaderboards: 'Leaderboards',
  },
  errors: {
    search: 'The search search. Please try again.',
    cancelled: 'Your opponent did not come. Please search again.',
    signIn: 'You were not signed in. Please try again.',
    signOut: 'You are still signed in. Please try again.',
    start: 'Could not start. Is the server running?',
    round: 'Something went wrong. Please try again.',
    other: 'That did not work. Please try again.',
  },

  playDialog: {
    places: 'Which places?',
    game: 'Which game?',
    step: (n: number) => `Step ${n} of 2`,
    start: 'Start',
    category: 'Category',
    mode: 'Game',
    difficulty: 'Difficulty',
    /** Categories of a group. */
    all: 'All',
    info: 'Bonus',
    modes: {
      guess: {
        label: 'Guess the place from an image',
        help: (n: number) =>
          `${n} satellite images. Pin each place on the map: the closer, the better.`,
      },
      find: {
        label: 'Find the place from its name',
        help: (n: number) =>
          `${n} places to find on a map without names. A click anywhere on the place is perfect.`,
      },
    },
  },

  game: {
    about: 'About this place',
    round: (n: number, of: number) => `Round ${n} / ${of}`,
    find: (name: string) => `Find **${name}**`,
    clickMap: 'Click the map where you think the place is',
    timeUp: "Time's up!",
    parts: (accuracy: string, speed: string) =>
      `${accuracy} accuracy + ${speed} speed`,
    nextRound: 'Next round',
    seeResults: 'See results',
    leave: 'Leave this game?',
    keepPlaying: 'Keep playing',
    leaveNow: 'Leave game',
    scoreLost: 'Your score will be lost.',
    clockRuns: 'The clock keeps running.',
    shrink: 'Shrink image',
    enlarge: 'Enlarge image',
    results: 'Results',
    secondsLeft: (n: number) => `${n} seconds left`,
    imageAlt: 'Satellite view of a mystery place',
  },

  map: {
    label: 'Map',
    credits: 'Map credits',
    keyboard:
      'Arrow keys move the map, + and − zoom, and the space bar puts your pin on the cross.',
    position: (lat: string, north: boolean, lon: string, east: boolean) =>
      `${lat}° ${north ? 'north' : 'south'}, ${lon}° ${east ? 'east' : 'west'}`,
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    yourGuess: 'Your guess',
    correct: 'Correct place',
    closest: 'Closest point',
    zoom: 'Double-click to zoom in',
    map: 'Map',
    satellite: 'Satellite',
    hideBorders: 'Hide borders',
    north: 'Turn north up',
    showBorders: 'Show borders',
    hideAll: 'Hide place names and borders',
    showAll: 'Show place names and borders',
    failed:
      'The map could not be loaded. Check your connection, then reload the page.',
  },

  results: {
    place: 'Place',
    distance: 'Distance',
    time: 'Time',
    accuracy: 'Accuracy',
    speed: 'Speed',
    combo: 'Combo',
    score: 'Score',
    noGuess: 'No guess',
    best: 'Best round',
    onIt: 'On it',
    newAchievements: (n: number): string =>
      n > 1 ? 'New achievements' : 'New achievement',
    learnThese: 'Learn these places',
    playAgain: 'Play again',
  },

  learn: {
    known: (n: number, of: number) => `You know ${n} of ${of} places`,
    learnMissed: (n: number): string =>
      n === 1
        ? 'Learn the missed one again'
        : `Learn the ${n} missed ones again`,
    more: 'Learn more places',
    leave: 'Leave this lesson?',
    stay: 'Keep learning',
    leaveNow: 'Leave lesson',
    leaveHelp: 'You cannot come back to where you are in it.',
    place: (n: number, of: number) => `Place ${n} / ${of}`,
    learning: 'Learning',
    backToMenu: 'Back to menu',
    nextPlace: 'Next place',
    test: 'Test yourself',
    imageAlt: (name: string) => `Satellite view of ${name}`,
    imageWidth: (km: string) => `image ${km} km wide`,
    fromWikipedia: 'From Wikipedia, CC BY-SA 4.0',
    noArticle: 'Could not load the text from Wikipedia.',
    question: (n: number, of: number) => `Question ${n} / ${of}`,
    whereWas: (name: string) => `Where was **${name}**?`,
    clickMap: 'Click the map where you think it was',
    check: 'Check',
    seeResult: 'See how I did',
    nextQuestion: 'Next question',
  },

  tutorial: {
    step: (n: number, of: number) => `Step ${n} of ${of}`,
    image:
      '**This is somewhere on Earth, seen from space.** The pink cross marks the exact spot to find. Click the image to shrink it and give the map more room, and again to enlarge it.',
    imageGuess:
      '**Do you see the boot?** Drag the map to move it, scroll to zoom, and click where the pink cross is. You can click again to change your mind. Then press Guess.',
    result: (distance: string, score: string, max: string) =>
      `**${distance} away: ${score} of ${max} points.**`,
    imageResult: (seconds: number) =>
      `It was the Italian Peninsula. Closer guesses earn more, and in most games, quicker ones too: you have up to ${seconds} seconds.`,
    combo: (to: string) => `**Good guesses in a row are worth up to ${to}.**`,
    nameGuess:
      '**The other game gives you a name.** Click anywhere on Madagascar, the large island east of Africa. The buttons on the map switch to the satellite view, and hide the borders.',
    perfect: '**Right on it: that is a perfect score!**',
    nameResult:
      'The green area is all that counts as the place. Outside, the distance is to its closest point.',
    ready: 'You are ready!',
    levels: (n: number) =>
      `A game has ${n} places. Choose how hard it is after pressing Play in the menu:`,
    learnFirst: 'Learn some places first',
  },

  history: {
    failed: 'Could not load your games.',
    empty: 'No finished games yet.',
    upTo: (level: string) => `up to ${level}`,
  },
  progress: {
    failed: 'Could not load your progress.',
    alone:
      'Your progress only counts the games you play alone. Versus games are in your history and have their own leaderboard.',
    statistics: 'Statistics',
    game: 'Game',
    achievements: (n: number, of: number) => `Achievements: ${n} of ${of}`,
    games: 'Games',
    bestScore: 'Best score',
    averageTime: 'Average time',
    category: 'Category',
    rounds: 'Rounds',
    averageDistance: 'Average distance',
    averageScore: 'Average score',
    allLevels: 'All levels',
    all: 'All',
    notPlayed: (categories: string) => `Not played yet: ${categories}`,
    note: 'Average scores leave out what guesses in a row add.',
    earned: (date: string) => `Earned on ${date}`,
  },
  leaderboards: {
    period: 'Period',
    week: 'This week',
    allTime: 'All time',
    failed: 'Could not load the leaderboard.',
    empty: 'No scores yet.',
    note: (points: string) =>
      `The 10 best challenges of each kind, one per player, out of ${points} points. Your own is always shown. Weeks start on Monday, UTC.`,
    signIn: 'Sign in from the menu to join.',
    player: 'Player',
    date: 'Date',
    you: '(you)',
    join: 'Join the leaderboards?',
    joinHelp:
      'Everyone can see them, with your name and picture. You are not on them unless you choose to be.',
    shown: (name: string) =>
      `Everyone can see your best scores and your picture, under the name **${name}**.`,
    hidden: 'You are hidden: nobody sees your scores or your picture.',
    nickname: 'Nickname (optional)',
    googleName: (name: string) =>
      `Without a nickname, your Google name is shown: **${name}**`,
    hide: 'Hide me',
    stayHidden: 'Stay hidden',
    show: (name: string) => `Show me as “${name}”`,
  },

  scenario: {
    periods: {
      antiquity: 'Antiquity',
      'middle-ages': 'Middle Ages',
      'early-modern': 'Early modern period',
      modern: 'Modern period',
    } as Record<Period, string>,
    aboutStory: (title: string) => `About this story: ${title}`,
    aboutPicture: 'About this picture',
    player: 'Music player',
    music: 'Music:',
    menu: 'Scenarios',
    choose: 'Which story?',
    help: 'Follow a story across the map',
    stops: (n: number) => `${n} places to find`,
    inProgress: (n: number, of: number) => `In progress: stop ${n} / ${of}`,
    fold: 'Shrink the text',
    unfold: 'Enlarge the text',
    completed: 'Completed',
    sources: 'Sources:',
    picture: 'Picture:',
    sourcesLater:
      'The sources appear with the answer: they would give it away.',
    routes: 'Routes',
    howItWorks: (km: number) =>
      `Read the story, then find each place on the map. You have **two tries**, with a hint after the first. A guess within **${km} km** counts.`,
    begin: 'Begin the journey',
    stop: (n: number, of: number) => `Stop ${n} / ${of}`,
    tryAgain: 'Try again.',
    itWasHere: 'It was here.',
    goOn: 'Continue the journey',
    end: 'End of the journey',
    journeyDone: '**The whole journey.** Zoom in on any stop.',
    found: (n: number, of: number) => `You found ${n} of ${of} places`,
    firstTry: 'First try',
    secondTry: 'Second try',
    shown: 'Shown',
    leave: 'Leave this story?',
    stay: 'Keep going',
    leaveNow: 'Leave story',
    leaveHelp: 'You can go on from this stop later, in this browser.',
    resume: (n: number) => `Continue at stop ${n}`,
    resumeHelp: '**Welcome back.** You can go on where you left the story.',
    startAgain: 'Start again',
  },

  challenge: {
    name: 'Challenge',
    steps: (n: number) => `${n} games, one after the other`,
    toGoOn: (points: string) => `${points} points to go on`,
    lastGame: 'The last game',
    needed: (points: string) => `${points} needed`,
    notReached: 'Not reached',
    rule: (points: string, max: string, next: string) =>
      `Score at least **${points}** of ${max} points to reach **${next}**. With fewer, the challenge ends here.`,
    lastRule: 'Nothing more to reach: **every point counts** for your total.',
    notRanked:
      'Without time limits, a challenge does not count for the leaderboards.',
    menuHelp: 'Five games, harder each time',
    help: (games: number, rounds: number, points: string) =>
      `${games} games of ${rounds} places, each harder than the one before. With too few points in one, the challenge ends. Only challenges count for the leaderboards, out of ${points} points.`,
    game: (n: number, of: number) => `Game ${n} / ${of}`,
    soFar: (points: string) => `Challenge so far: **${points}**`,
    levels: 'Points it takes to go on',
    next: (level: string) => `Next: **${level}**`,
    failed: (points: string) =>
      `The challenge ends here: this game took **${points}** points.`,
    completed: 'All games completed!',
    nextGame: 'Next game',
    leave: 'Leave this challenge?',
    leaveHelp:
      'It cannot be continued later, and will not count for the leaderboards.',
    leaveNow: 'Leave challenge',
  },

  versus: {
    name: 'Versus',
    menuHelp: 'Same places, one winner',
    hidden: 'Your opponent',
    help: (seconds: number) =>
      `10 places of any difficulty, the same for you and a random player, at the same time. You have ${seconds} seconds for each. Good guesses earn the same points as anywhere else, and whoever has the most at the end wins.`,
    rules:
      'The map has a satellite view and borders. The time limit always applies.',
    rulesFind: 'Names come with their country.',
    shown:
      'Your opponent sees the name and picture you have on the leaderboards. If you are not on them, you stay anonymous.',
    signIn: 'Sign in to play against others',
    signInHelp:
      'Your wins are kept with your account. Playing alone never needs one.',
    noSignIn:
      'Playing against others needs accounts, which this server does not have.',
    search: 'Find an opponent',
    searching: 'Looking for an opponent…',
    searchHelp:
      'It has to be someone who chose the same places and the same game. Keep this page open: a sound tells you when the game starts.',
    quiet:
      'Nobody else is looking for this game right now. You can keep waiting, or try another choice.',
    waiting: (name: string) => `Waiting for ${name}…`,
    wait: 'Waiting…',
    you: 'You',
    score: (name: string, points: string) => `${name}: **${points}**`,
    leave: 'Leave this game?',
    leaveHelp: 'Your opponent wins if you leave.',
    won: 'You won!',
    lost: 'You lost',
    drawn: 'It is a draw',
    theyLeft: (name: string) => `${name} left the game.`,
    youLeft: 'You were away for too long.',
    again: 'Find another opponent',
    outcomes: { won: 'Won', lost: 'Lost', drawn: 'Draw' } as Record<
      Outcome,
      string
    >,
    against: (name: string) => `against ${name}`,
    kind: 'Ranking',
    challenges: 'Challenges',
    note: 'The number of games won against others. Of equals, whoever played fewer ranks higher. Weeks start on Monday, UTC.',
    empty: 'No wins yet.',
    wins: 'Wins',
    ofGames: (games: string) => `of ${games} games`,
    games: 'Games played',
    single: 'Classic',
  },

  clear: {
    button: 'Clear history and progress',
    title: 'Clear all your games?',
    help: 'Your history, statistics and achievements are deleted, and your scores leave the leaderboards. **This cannot be undone.**',
    keep: 'Keep them',
    now: 'Clear for good',
  },
  account: {
    google: 'Signed in with Google',
    account: 'Account',
    accountHelp:
      'Your games and progress are saved with your account, on all your devices.',
    profile: 'Your profile',
    picture: 'Your picture',
    pictureShown:
      'Everyone sees it on the leaderboards, and so do your opponents in Versus.',
    pictureHidden:
      'Only you see it, unless you choose to appear on the leaderboards.',
    initial: 'First letter of your name',
    ownPhoto: 'Your own photo',
    choosePhoto: 'Choose a photo',
    badPhoto: 'This file could not be read. Try a JPEG or PNG picture.',
    signOut: 'Sign out',
    confirmSignOut: 'Sign out?',
    staySignedIn: 'Stay signed in',
    signOutNow: 'Sign out now',
    signOutHelp: 'Your games stay saved. Sign in again to see them.',
    delete: 'Delete account',
    confirmDelete: 'Delete your account?',
    keep: 'Keep it',
    deleteNow: 'Delete for good',
    deleteHelp:
      'Your name, email, picture and all your games are deleted for good.',
  },
  settings: {
    light: 'Switch to light theme',
    dark: 'Switch to dark theme',
    mute: 'Mute sounds',
    unmute: 'Unmute sounds',
    timeLimitsOff: 'Turn time limits off',
    timeLimitsOn: 'Turn time limits on',
  },
  credits: {
    images: 'Satellite images:',
    map: 'Map:',
    dataFrom: 'data from',
    elevation: 'Elevation:',
  },

  achievements: {
    'first-game': ['Lift-off', 'Finish a game'],
    'games-10': ['In orbit', 'Finish 10 games'],
    'games-50': ['Space station', 'Finish 50 games'],
    'both-modes': [
      'Both ways round',
      'Finish a game from images and one from names',
    ],
    'categories-5': ['Curious', 'Finish a game in 5 different categories'],
    'categories-13': ['Geographer', 'Finish a game in 13 different categories'],
    'places-100': ['Explorer', 'Discover 100 different places'],
    'places-400': ['Globetrotter', 'Discover 400 different places'],
    'within-10-km': ['Bullseye', 'Guess within 10 km from an image'],
    'within-1-km': ['Pinpoint', 'Guess within 1 km from an image'],
    'found-1': ['Found it', 'Click right on a place from its name'],
    'found-50': ['Living atlas', 'Click right on 50 places from their names'],
    'found-all': ['Clean sweep', 'Click right on every place of a game'],
    quick: ['Shooting star', 'Guess within 100 km in less than 5 seconds'],
    'score-500': ['Navigator', 'Score 500 points in a game'],
    'score-750': ['Cartographer', 'Score 750 points in a game'],
    'score-900': ['Human satellite', 'Score 900 points in a game'],
    'hard-500': [
      'Off the beaten track',
      'Score 500 points in a hard or very hard game',
    ],
    'very-hard-500': [
      'Terra incognita',
      'Score 500 points in a very hard game',
    ],
    'map-only-500': [
      'Old school',
      'Score 500 points from images, without the satellite view',
    ],
    'precision-600': ['Eagle eye', 'Score 600 points in a precision game'],
    'all-within-250-km': [
      'Steady hand',
      'Guess within 250 km of every image of a game',
    ],
    'combo-full': ['On fire', 'Reach the highest multiplier'],
  } as Record<AchievementId, [name: string, description: string]>,
}

/** What every language has to have. */
export type Texts = typeof en
