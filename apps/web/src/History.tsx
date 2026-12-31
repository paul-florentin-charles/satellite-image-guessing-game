import {
  CHALLENGE_LEVELS,
  GAMES_PER_CHALLENGE,
  MAX_CHALLENGE_SCORE,
  MAX_GAME_SCORE,
  type PastGame,
} from '@game/core'
import { ClearButton } from './ClearButton.tsx'
import { historyData, useData } from './data.ts'
import { Loading } from './Loading.tsx'
import { categoryLabel } from './labels.ts'
import { formatDateTime, formatNumber, t } from './language.ts'
import { MenuButton } from './MenuButton.tsx'
import { ResultsTable } from './ResultsTable.tsx'
import { Screen } from './Screen.tsx'
import { Toggles } from './Toggles.tsx'

const outOf = (score: number, max: number) =>
  `${formatNumber(score)} / ${formatNumber(max)}`

/** What a game was played with, except its level. */
const describe = ({ mode, category, timed, scoring }: PastGame) => ({
  what: [t.modes[mode], categoryLabel(category)],
  how: [
    ...(scoring === 'mixed' ? [] : [t.scorings[scoring]]),
    ...(timed ? [] : [t.noTimer]),
  ],
})

const levelLabel = ({ difficulty }: PastGame) =>
  difficulty ? [t.difficulties[difficulty]] : []

/** The latest first, with the games of a challenge together. */
function bundle(games: PastGame[]): PastGame[][] {
  const bundles = new Map<string, PastGame[]>()
  for (const game of games) {
    const key = game.challengeId ?? game.id
    bundles.set(key, [...(bundles.get(key) ?? []), game])
  }
  return [...bundles.values()]
}

/** The player's finished games, the latest first. */
export function History({ onBack }: { onBack: () => void }) {
  const { data: games, failed } = useData(historyData)

  return (
    <Screen className="menu" title={t.home.history}>
      <Toggles withTimeLimits />
      <h1>{t.home.history}</h1>
      {failed && <p role="alert">{t.history.failed}</p>}
      {!games && !failed && <Loading />}
      {games?.length === 0 && <p>{t.history.empty}</p>}
      {games && games.length > 0 && (
        <div className="history">
          {bundle(games).map((together) => {
            const [game] = together
            if (!game) return null
            return game.challengeId ? (
              <PastChallenge key={game.challengeId} games={together} />
            ) : (
              <SingleGame key={game.id} game={game} />
            )
          })}
        </div>
      )}
      {games && games.length > 0 && <ClearButton onCleared={onBack} />}
      <div className="actions page-actions">
        <MenuButton primary onClick={onBack} />
      </div>
    </Screen>
  )
}

const Rounds = ({ game }: { game: PastGame }) =>
  game.rounds.length > 0 && (
    <ResultsTable mode={game.mode} timed={game.timed} results={game.rounds} />
  )

const StartedAt = ({ game }: { game: PastGame }) => (
  <time dateTime={game.startedAt}>{formatDateTime(game.startedAt)}</time>
)

function SingleGame({ game }: { game: PastGame }) {
  const { versus } = game
  const { what, how } = describe(game)
  const opponent = versus && (versus.opponent ?? t.versus.hidden)
  return (
    <details className={versus ? 'versus' : 'classic'}>
      <summary>
        <span className="kind">{versus ? t.versus.name : t.versus.single}</span>
        <StartedAt game={game} />
        <span>
          {[
            ...(opponent ? [t.versus.against(opponent)] : []),
            ...what,
            ...levelLabel(game),
            ...how,
          ].join(' · ')}
        </span>
        <strong>
          {versus
            ? `${t.versus.outcomes[versus.outcome]} · ${formatNumber(game.score)} – ${formatNumber(versus.opponentScore)}`
            : outOf(game.score, MAX_GAME_SCORE)}
        </strong>
      </summary>
      <Rounds game={game} />
    </details>
  )
}

/** Unfolds to its games, each of which unfolds to its rounds. */
function PastChallenge({ games }: { games: PastGame[] }) {
  // They come with the latest first.
  const inOrder = [...games].reverse()
  const [first] = inOrder
  const [last] = games
  if (!first || !last) return null
  const { what } = describe(first)
  const total = games.reduce((sum, g) => sum + g.score, 0)
  return (
    <details className="challenge">
      <summary>
        <span className="kind">{t.challenge.name}</span>
        <StartedAt game={first} />
        <span>
          {[...what, ...levelLabel(last).map(t.history.upTo)].join(' · ')}
        </span>
        <strong>{outOf(total, MAX_CHALLENGE_SCORE)}</strong>
      </summary>
      <div className="challenge-games">
        {inOrder.map((game, i) => {
          const level = CHALLENGE_LEVELS.find(
            (l) => l.difficulty === game.difficulty,
          )
          const failed = game.score < (level?.pass ?? 0)
          return (
            <details key={game.id}>
              <summary>
                <span>
                  {[
                    t.challenge.game(i + 1, GAMES_PER_CHALLENGE),
                    ...levelLabel(game),
                    ...describe(game).how,
                  ].join(' · ')}
                </span>
                <strong className={failed ? 'failed-score' : undefined}>
                  {outOf(game.score, MAX_GAME_SCORE)}
                </strong>
                {failed && level && (
                  <small>{t.challenge.needed(formatNumber(level.pass))}</small>
                )}
              </summary>
              <Rounds game={game} />
            </details>
          )
        })}
      </div>
    </details>
  )
}
