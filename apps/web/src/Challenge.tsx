import type { ChallengeOptions, GameStart } from '@game/core'
import { useState } from 'react'
import { preloadImage } from './api.ts'
import { Game } from './Game.tsx'

interface Props {
  games: GameStart[]
  options: ChallengeOptions
  onPlayAgain: () => Promise<void>
  onLearn: (ids: string[]) => void
  onExit: () => void
}

/** Its games one after the other, adding up their scores. */
export function Challenge({ games, ...props }: Props) {
  const [current, setCurrent] = useState(0)
  /** Of the finished games. */
  const [scores, setScores] = useState<number[]>([])
  const game = games[current]
  if (!game) return null
  const next = games[current + 1]
  return (
    <Game
      key={game.gameId}
      {...props}
      game={game}
      challenge={{
        number: current + 1,
        games: games.length,
        scores,
        onFinished: (score) => {
          setScores([...scores, score])
          // A failure shows up when the game opens, where it can be retried.
          if (next?.imageUrls[0])
            preloadImage(next.imageUrls[0]).catch(() => {})
        },
        onNext: next && (() => setCurrent(current + 1)),
      }}
    />
  )
}
