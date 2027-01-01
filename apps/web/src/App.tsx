import {
  type ChallengeOptions,
  DEFAULT_DIFFICULTY,
  type GameOptions,
  type GameStart,
  type Me,
  type RevealedPlace,
  type Scenario,
  TUTORIAL_PLACES,
  type VersusOptions,
  type VersusStart,
} from '@game/core'
import { useEffect, useState } from 'react'
import {
  createChallenge,
  createGame,
  fetchLesson,
  fetchMe,
  fetchPlaces,
  fetchScenario,
  leaveVersus,
  preloadImage,
  signIn,
  signOut,
} from './api.ts'
import { forgetData, outdateData } from './data.ts'
import { History } from './History.tsx'
import { Leaderboards } from './Leaderboards.tsx'
import { Loading } from './Loading.tsx'
import { t, useLanguage } from './language.ts'
import { Menu } from './Menu.tsx'
import { learnedPlaces, rememberLearned, rememberTutorial } from './memory.ts'
import { Profile } from './Profile.tsx'
import { Progress } from './Progress.tsx'
import { Search } from './Search.tsx'
import { playBackground, playSound } from './sounds.ts'
import { withTimeLimits } from './time-limits.ts'
import { keepSame, useNewLanguage } from './useNewLanguage.ts'

const loadMapScreens = () => import('./map-screens.ts')

/** The server adds this to the address when signing in did not work. */
const signInFailed = () =>
  new URLSearchParams(window.location.search).get('sign-in') === 'failed'

export function App() {
  // All screens change with it.
  useLanguage()
  const [options, setOptions] = useState<GameOptions>({
    mode: 'guess',
    difficulty: DEFAULT_DIFFICULTY,
  })
  const [challengeOptions, setChallengeOptions] = useState<ChallengeOptions>({
    mode: 'guess',
    category: 'geophysical',
  })
  const [versusOptions, setVersusOptions] = useState<VersusOptions>({
    mode: 'guess',
    category: 'geophysical',
  })
  const [screen, setScreen] = useState<
    'menu' | 'history' | 'progress' | 'leaderboards' | 'profile'
  >('menu')
  const [me, setMe] = useState<Me>()
  const [game, setGame] = useState<GameStart>()
  const [challenge, setChallenge] = useState<GameStart[]>()
  /** Of the search that is running, if any. */
  const [searching, setSearching] = useState(false)
  const [versus, setVersus] = useState<VersusStart>()
  const [lesson, setLesson] = useState<{
    places: RevealedPlace[]
    /** Those of a game, rather than new ones. */
    fromGame: boolean
  }>()
  const [tutorial, setTutorial] =
    useState<Record<keyof typeof TUTORIAL_PLACES, RevealedPlace>>()
  const [scenario, setScenario] = useState<Scenario>()
  const [mapScreens, setMapScreens] =
    useState<Awaited<ReturnType<typeof loadMapScreens>>>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<keyof typeof t.errors | undefined>(() =>
    signInFailed() ? 'signIn' : undefined,
  )

  useEffect(() => {
    // Ahead of the first game. If it fails, starting one tries again.
    loadMapScreens().catch(() => {})
    // Otherwise reloading the page would show the error again.
    if (signInFailed()) window.history.replaceState(null, '', '/')
  }, [])

  // Playing works without knowing who it is. But the page can be there before
  // the server, so keep asking, or there would be no way to sign in.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    let stopped = false
    const ask = (wait: number) =>
      fetchMe().then(
        (found) => !stopped && setMe(found),
        () => {
          if (stopped) return
          timer = setTimeout(() => ask(Math.min(wait * 2, 10_000)), wait)
        },
      )
    ask(500)
    return () => {
      stopped = true
      clearTimeout(timer)
    }
  }, [])

  const backToMenu = () => setScreen('menu')

  /** Signed out, or the account no longer exists. */
  function becomeGuest() {
    setMe({ canSignIn: me?.canSignIn ?? false })
    forgetData()
    backToMenu()
  }

  /** Leaves whatever is open. */
  function closeAll() {
    setGame(undefined)
    setChallenge(undefined)
    setSearching(false)
    setVersus(undefined)
    setLesson(undefined)
    setTutorial(undefined)
    setScenario(undefined)
  }

  /** Opens something once all it needs is loaded. */
  async function open(load: () => Promise<() => void>) {
    setLoading(true)
    setError(undefined)
    try {
      const [show, loaded] = await Promise.all([load(), loadMapScreens()])
      setMapScreens(loaded)
      closeAll()
      show()
      playSound('start')
    } catch {
      closeAll()
      // The music of a story that could not be opened.
      playBackground(undefined)
      setError('start')
    } finally {
      setLoading(false)
    }
  }

  const play = () =>
    open(async () => {
      const next = await createGame(withTimeLimits(options))
      // Load the first image now, so the game never opens on a black screen.
      if (next.imageUrls[0]) await preloadImage(next.imageUrls[0])
      return () => setGame(next)
    })

  const playChallenge = () =>
    open(async () => {
      const games = await createChallenge(withTimeLimits(challengeOptions))
      const firstImage = games[0]?.imageUrls[0]
      if (firstImage) await preloadImage(firstImage)
      return () => setChallenge(games)
    })

  async function searchVersus() {
    setError(undefined)
    closeAll()
    setSearching(true)
  }

  function endSearch(reason: 'search' | 'cancelled') {
    closeAll()
    setError(reason)
  }

  async function startVersus(found: VersusStart) {
    try {
      setMapScreens(await loadMapScreens())
      closeAll()
      setVersus(found)
      playSound('start')
    } catch {
      leaveVersus(found.gameId)
      endSearch('search')
    }
  }

  const learn = () =>
    open(async () => {
      const places = await fetchLesson({ ...options, seen: learnedPlaces() })
      rememberLearned(places.map((p) => p.id))
      return () => setLesson({ places, fromGame: false })
    })

  const learnAgain = (ids: string[]) =>
    open(async () => {
      const places = await fetchPlaces(ids)
      return () => setLesson({ places, fromGame: true })
    })

  const startTutorial = () =>
    open(async () => {
      const [guess, find] = await fetchPlaces([
        TUTORIAL_PLACES.guess,
        TUTORIAL_PLACES.find,
      ])
      if (!guess || !find) throw new Error('The tutorial has no places')
      rememberTutorial()
      return () => setTutorial({ guess, find })
    })

  const startScenario = (id: string) =>
    open(async () => {
      const loaded = await fetchScenario(id)
      return () => setScenario(loaded)
    })

  useNewLanguage(async () => {
    if (scenario) {
      const loaded = await fetchScenario(scenario.id)
      // Unless it was closed in the meantime.
      return () => setScenario((open) => open && keepSame(open, loaded))
    }
    if (lesson) {
      const places = await fetchPlaces(lesson.places.map((p) => p.id))
      return () =>
        setLesson((open) => open && keepSame(open, { ...open, places }))
    }
    if (tutorial) {
      const [guess, find] = await fetchPlaces([
        TUTORIAL_PLACES.guess,
        TUTORIAL_PLACES.find,
      ])
      if (!guess || !find) throw new Error('The tutorial has no places')
      return () =>
        setTutorial((open) => open && keepSame(open, { guess, find }))
    }
    // The others do it themselves.
    return () => {}
  })

  function changeMe(changed: Me) {
    setMe(changed)
    // The leaderboards may have a new name, or one less.
    outdateData()
  }

  function content() {
    if (mapScreens && game) {
      return (
        <mapScreens.Game
          key={game.gameId}
          game={game}
          options={options}
          onPlayAgain={play}
          onLearn={learnAgain}
          onExit={closeAll}
        />
      )
    }
    if (mapScreens && challenge) {
      return (
        <mapScreens.Challenge
          key={challenge[0]?.gameId}
          games={challenge}
          options={challengeOptions}
          onPlayAgain={playChallenge}
          onLearn={learnAgain}
          onExit={closeAll}
        />
      )
    }
    if (searching) {
      return (
        <Search
          options={versusOptions}
          onFound={startVersus}
          onFailed={() => endSearch('search')}
          onCancel={closeAll}
        />
      )
    }
    if (mapScreens && versus) {
      return (
        <mapScreens.Versus
          me={me}
          key={versus.gameId}
          game={versus}
          options={versusOptions}
          onCancelled={() => endSearch('cancelled')}
          onPlayAgain={searchVersus}
          onLearn={learnAgain}
          onExit={closeAll}
        />
      )
    }
    if (mapScreens && lesson) {
      return (
        <mapScreens.Learn
          // Starts over with other places.
          key={lesson.places.map((p) => p.id).join()}
          places={lesson.places}
          onMore={lesson.fromGame ? undefined : learn}
          loading={loading}
          onExit={closeAll}
        />
      )
    }
    if (mapScreens && tutorial) {
      return (
        <mapScreens.Tutorial
          imagePlace={tutorial.guess}
          namedPlace={tutorial.find}
          onLearn={learn}
          onExit={closeAll}
        />
      )
    }
    if (mapScreens && scenario) {
      return <mapScreens.Scenario scenario={scenario} onExit={closeAll} />
    }
    if (screen === 'history') return <History onBack={backToMenu} />
    if (screen === 'progress') return <Progress onBack={backToMenu} />
    if (screen === 'leaderboards') {
      return <Leaderboards me={me} onMeChanged={changeMe} onBack={backToMenu} />
    }
    if (screen === 'profile' && me?.name !== undefined) {
      return (
        <Profile
          me={me}
          onChanged={changeMe}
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
        challengeOptions={challengeOptions}
        onChallengeChange={setChallengeOptions}
        onChallenge={playChallenge}
        versusOptions={versusOptions}
        onVersusChange={setVersusOptions}
        onVersus={searchVersus}
        onScenario={startScenario}
        onLearn={learn}
        onTutorial={startTutorial}
        onShowHistory={() => setScreen('history')}
        onShowProgress={() => setScreen('progress')}
        onShowLeaderboards={() => setScreen('leaderboards')}
        me={me}
        onMeChanged={changeMe}
        onShowProfile={() => setScreen('profile')}
        onSignOut={() => {
          setError(undefined)
          signOut().then(becomeGuest, () => setError('signOut'))
        }}
        onSignIn={() => signIn().catch(() => setError('signIn'))}
        loading={loading}
        error={error && t.errors[error]}
      />
    )
  }

  return (
    <>
      {content()}
      {loading && <Loading over="screen" />}
    </>
  )
}
