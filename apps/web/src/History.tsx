import { MAX_GAME_SCORE, type PastGame } from '@game/core'
import { ClearButton } from './ClearButton.tsx'
import { historyData, useData } from './data.ts'
import { Loading } from './Loading.tsx'
import { categoryLabel } from './labels.ts'
import { formatDateTime, formatNumber, t } from './language.ts'
import { ResultsTable } from './ResultsTable.tsx'
import { Screen } from './Screen.tsx'
import { Toggles } from './Toggles.tsx'

const kindOf = ({ inChallenge, versus }: PastGame) =>
  versus ? 'versus' : inChallenge ? 'challenge' : 'classic'

const KIND_LABELS = {
  classic: () => t.versus.single,
  challenge: () => t.challenge.name,
  versus: () => t.versus.name,
}

function describe(game: PastGame) {
  const { mode, category, difficulty, timed, scoring, versus } = game
  return [
    ...(versus ? [t.versus.against(versus.opponent ?? t.versus.hidden)] : []),
    t.modes[mode],
    categoryLabel(category),
    ...(difficulty ? [t.difficulties[difficulty]] : []),
    ...(scoring === 'mixed' ? [] : [t.scorings[scoring]]),
    ...(timed ? [] : [t.noTimer]),
  ].join(' · ')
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
          {games.map((game) => (
            <details key={game.id} className={kindOf(game)}>
              <summary>
                <span className="kind">{KIND_LABELS[kindOf(game)]()}</span>
                <time dateTime={game.startedAt}>
                  {formatDateTime(game.startedAt)}
                </time>
                <span>{describe(game)}</span>
                <strong>
                  {game.versus
                    ? `${t.versus.outcomes[game.versus.outcome]} · ${formatNumber(game.score)} – ${formatNumber(game.versus.opponentScore)}`
                    : `${formatNumber(game.score)} / ${formatNumber(MAX_GAME_SCORE)}`}
                </strong>
              </summary>
              {game.rounds.length > 0 && (
                <ResultsTable
                  mode={game.mode}
                  timed={game.timed}
                  results={game.rounds}
                />
              )}
            </details>
          ))}
        </div>
      )}
      {games && games.length > 0 && <ClearButton onCleared={onBack} />}
      <div className="actions page-actions">
        <button type="button" className="primary" onClick={onBack}>
          {t.menu}
        </button>
      </div>
    </Screen>
  )
}
