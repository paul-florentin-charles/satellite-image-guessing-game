import type { GameOptions, GameStart } from '@game/core'
import { useState } from 'react'
import { createGame, preloadImage } from './api.ts'
import { Game } from './Game.tsx'
import { Menu } from './Menu.tsx'
import { playSound } from './sounds.ts'

export function App() {
  const [options, setOptions] = useState<GameOptions>({})
  /** Only changes the guess map, so the server does not need to know. */
  const [satelliteAllowed, setSatelliteAllowed] = useState(true)
  const [game, setGame] = useState<GameStart>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>()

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
        satelliteAllowed={satelliteAllowed}
        onPlayAgain={play}
        onExit={() => setGame(undefined)}
      />
    )
  }
  return (
    <Menu
      options={options}
      onChange={setOptions}
      satelliteAllowed={satelliteAllowed}
      onSatelliteChange={setSatelliteAllowed}
      onPlay={play}
      loading={loading}
      error={error}
    />
  )
}
