import {
  CHALLENGE_LEVELS,
  type ChallengeOptions,
  type GameStart,
} from '@game/core'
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

/** Its games one after the other, as long as each gives enough points. */
export function Challenge({ games, options, ...props }: Props) {
  const [current, setCurrent] = useState(0)
  /** Of the finished games. */
  const [scores, setScores] = useState<number[]>([])
  const game = games[current]
  const level = CHALLENGE_LEVELS[current]
  if (!game || !level) return null
  const next = games[current + 1]
  const hasFailed = (scores[current] ?? level.pass) < level.pass
  return (
    <Game
      key={game.gameId}
      {...props}
      game={game}
      options={{ ...options, difficulty: level.difficulty }}
      challenge={{
        number: current + 1,
        games: games.length,
        pass: level.pass,
        scores,
        onFinished: (score) => {
          setScores([...scores, score])
          const image = next?.imageUrls[0]
          // A failure shows up when the game opens, where it can be retried.
          if (image && score >= level.pass) preloadImage(image).catch(() => {})
        },
        onNext: next && !hasFailed ? () => setCurrent(current + 1) : undefined,
      }}
    />
  )
}
