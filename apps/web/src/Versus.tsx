import { VERSUS_RULES, type VersusOptions, type VersusStart } from '@game/core'
import { useEffect } from 'react'
import { leaveVersus } from './api.ts'
import { Game } from './Game.tsx'
import { t } from './language.ts'

interface Props {
  game: VersusStart
  options: VersusOptions
  /** The opponent never came. */
  onCancelled: () => void
  onPlayAgain: () => Promise<void>
  onLearn: (ids: string[]) => void
  onExit: () => void
}

/** Its rounds start and end together with those of the opponent. */
export function Versus({ game, options, onCancelled, ...props }: Props) {
  const { gameId, opponent = t.versus.hidden } = game

  // Closing the tab should not keep the opponent waiting.
  useEffect(() => {
    const leave = () => leaveVersus(gameId)
    window.addEventListener('pagehide', leave)
    return () => window.removeEventListener('pagehide', leave)
  }, [gameId])

  return (
    <Game
      {...props}
      game={game}
      options={{ ...options, difficulty: VERSUS_RULES }}
      versus={{ opponent, onCancelled }}
      onExit={() => {
        leaveVersus(gameId)
        props.onExit()
      }}
    />
  )
}
