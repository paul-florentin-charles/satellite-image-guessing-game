import {
  type Me,
  VERSUS_RULES,
  type VersusOptions,
  type VersusStart,
} from '@game/core'
import { useEffect } from 'react'
import { Avatar } from './Avatar.tsx'
import { leaveVersus } from './api.ts'
import { Game } from './Game.tsx'
import { t } from './language.ts'

interface Props {
  game: VersusStart
  options: VersusOptions
  me: Me | undefined
  /** The opponent never came. */
  onCancelled: () => void
  onPlayAgain: () => Promise<void>
  onLearn: (ids: string[]) => void
  onExit: () => void
}

/** Its rounds start and end together with those of the opponent. */
export function Versus({ game, options, me, onCancelled, ...props }: Props) {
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
      versus={{
        opponent,
        picture: <Avatar name={game.opponent} avatar={game.opponentAvatar} />,
        ownPicture: (
          <Avatar name={me?.nickname ?? me?.name} avatar={me?.avatar} />
        ),
        onCancelled,
      }}
      onExit={() => {
        leaveVersus(gameId)
        props.onExit()
      }}
    />
  )
}
