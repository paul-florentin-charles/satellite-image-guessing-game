import {
  DEFAULT_DIFFICULTY,
  type GameOptions,
  type GameStart,
  type Me,
} from '@game/core'
import { useEffect, useState } from 'react'
import { createGame, fetchMe, preloadImage, signIn } from './api.ts'
import { Game } from './Game.tsx'
import { History } from './History.tsx'
import { Leaderboards } from './Leaderboards.tsx'
import { Menu } from './Menu.tsx'
import { Profile } from './Profile.tsx'
import { Progress } from './Progress.tsx'
import { playSound } from './sounds.ts'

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

  async function play() {
    setLoading(true)
    setError(undefined)
    try {
      const next = await createGame(options)
      // Load the first image now, so the game never opens on a black screen.
      if (next.imageUrls[0]) await preloadImage(next.imageUrls[0])
      playSound('start')
      setGame(next)
    } catch {
      setGame(undefined)
      setError('Could not start the game. Is the server running?')
    } finally {
      setLoading(false)
    }
  }

  if (game) {
    return (
      <Game
        key={game.gameId}
        game={game}
        options={options}
        onPlayAgain={play}
        onExit={() => setGame(undefined)}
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
        onLeft={() => {
          setMe({ canSignIn: me.canSignIn })
          backToMenu()
        }}
        onBack={backToMenu}
      />
    )
  }
  return (
    <Menu
      options={options}
      onChange={setOptions}
      onPlay={play}
      onShowHistory={() => setScreen('history')}
      onShowProgress={() => setScreen('progress')}
      onShowLeaderboards={() => setScreen('leaderboards')}
      me={me}
      onMeChanged={setMe}
      onShowProfile={() => setScreen('profile')}
      onSignIn={() => signIn().catch(() => setError(SIGN_IN_FAILED))}
      loading={loading}
      error={error}
    />
  )
}
