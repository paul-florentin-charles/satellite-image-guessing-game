import {
  DEFAULT_DIFFICULTY,
  type GameOptions,
  type GameStart,
  type Me,
  type RevealedPlace,
  TUTORIAL_PLACES,
} from '@game/core'
import { useEffect, useState } from 'react'
import {
  createGame,
  fetchLesson,
  fetchMe,
  fetchPlaces,
  preloadImage,
  signIn,
  signOut,
} from './api.ts'
import { Game } from './Game.tsx'
import { History } from './History.tsx'
import { Leaderboards } from './Leaderboards.tsx'
import { Learn } from './Learn.tsx'
import { Menu } from './Menu.tsx'
import { learnedPlaces, rememberLearned, rememberTutorial } from './memory.ts'
import { Profile } from './Profile.tsx'
import { Progress } from './Progress.tsx'
import { playSound } from './sounds.ts'
import { Tutorial } from './Tutorial.tsx'

const SIGN_IN_FAILED = 'You were not signed in. Please try again.'

/** The server adds this to the address when signing in did not work. */
const signInFailed = () =>
  new URLSearchParams(window.location.search).get('sign-in') === 'failed'

export function App() {
  const [options, setOptions] = useState<GameOptions>({
    difficulty: DEFAULT_DIFFICULTY,
  })
  const [screen, setScreen] = useState<
    'menu' | 'history' | 'progress' | 'leaderboards' | 'profile'
  >('menu')
  const [me, setMe] = useState<Me>()
  const [game, setGame] = useState<GameStart>()
  const [lesson, setLesson] = useState<{
    places: RevealedPlace[]
    /** Those of a game, rather than new ones. */
    fromGame: boolean
  }>()
  const [tutorial, setTutorial] =
    useState<Record<keyof typeof TUTORIAL_PLACES, RevealedPlace>>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(() =>
    signInFailed() ? SIGN_IN_FAILED : undefined,
  )

  useEffect(() => {
    // Playing works without knowing who it is.
    fetchMe().then(setMe, () => {})
    // Otherwise reloading the page would show the error again.
    if (signInFailed()) window.history.replaceState(null, '', '/')
  }, [])

  const backToMenu = () => setScreen('menu')

  /** Signed out, or the account no longer exists. */
  function becomeGuest() {
    setMe({ canSignIn: me?.canSignIn ?? false })
    backToMenu()
  }

  /** Leaves whatever is open. */
  function closeAll() {
    setGame(undefined)
    setLesson(undefined)
    setTutorial(undefined)
  }

  /** Opens something once it is loaded. */
  async function open(load: () => Promise<void>) {
    setLoading(true)
    setError(undefined)
    try {
      await load()
      playSound('start')
    } catch {
      closeAll()
      setError('Could not start. Is the server running?')
    } finally {
      setLoading(false)
    }
  }

  const play = () =>
    open(async () => {
      const next = await createGame(options)
      // Load the first image now, so the game never opens on a black screen.
      if (next.imageUrls[0]) await preloadImage(next.imageUrls[0])
      closeAll()
      setGame(next)
    })

  const learn = () =>
    open(async () => {
      const places = await fetchLesson({ ...options, seen: learnedPlaces() })
      rememberLearned(places.map((p) => p.id))
      closeAll()
      setLesson({ places, fromGame: false })
    })

  const learnAgain = (ids: string[]) =>
    open(async () => {
      const places = await fetchPlaces(ids)
      closeAll()
      setLesson({ places, fromGame: true })
    })

  const startTutorial = () =>
    open(async () => {
      const [guess, find] = await fetchPlaces([
        TUTORIAL_PLACES.guess,
        TUTORIAL_PLACES.find,
      ])
      if (!guess || !find) throw new Error('The tutorial has no places')
      rememberTutorial()
      closeAll()
      setTutorial({ guess, find })
    })

  if (game) {
    return (
      <Game
        key={game.gameId}
        game={game}
        options={options}
        onPlayAgain={play}
        onLearn={learnAgain}
        onExit={closeAll}
      />
    )
  }
  if (lesson) {
    return (
      <Learn
        // Starts over with other places.
        key={lesson.places.map((p) => p.id).join()}
        places={lesson.places}
        onMore={lesson.fromGame ? undefined : learn}
        loading={loading}
        onExit={closeAll}
      />
    )
  }
  if (tutorial) {
    return (
      <Tutorial
        imagePlace={tutorial.guess}
        namedPlace={tutorial.find}
        onPlay={play}
        onLearn={learn}
        onExit={closeAll}
      />
    )
  }
  if (screen === 'history') return <History onBack={backToMenu} />
  if (screen === 'progress') return <Progress onBack={backToMenu} />
  if (screen === 'leaderboards') {
    return <Leaderboards me={me} onMeChanged={setMe} onBack={backToMenu} />
  }
  if (screen === 'profile' && me?.name !== undefined) {
    return (
      <Profile
        me={me}
        onChanged={setMe}
        onLeft={becomeGuest}
        onBack={backToMenu}
      />
    )
  }
  return (
    <Menu
      options={options}
      onChange={setOptions}
      onPlay={play}
      onLearn={learn}
      onTutorial={startTutorial}
      onShowHistory={() => setScreen('history')}
      onShowProgress={() => setScreen('progress')}
      onShowLeaderboards={() => setScreen('leaderboards')}
      me={me}
      onMeChanged={setMe}
      onShowProfile={() => setScreen('profile')}
      onSignOut={() => {
        setError(undefined)
        signOut().then(becomeGuest, () =>
          setError('You are still signed in. Please try again.'),
        )
      }}
      onSignIn={() => signIn().catch(() => setError(SIGN_IN_FAILED))}
      loading={loading}
      error={error}
    />
  )
}
