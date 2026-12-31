import type { VersusOptions, VersusStart } from '@game/core'
import { useEffect, useEffectEvent, useState } from 'react'
import { leaveVersus, searchOpponent } from './api.ts'
import { Loading } from './Loading.tsx'
import { categoryLabel } from './labels.ts'
import { t } from './language.ts'
import { Screen } from './Screen.tsx'
import { Toggles } from './Toggles.tsx'

/** Then it helps to know that nobody else is there. */
const QUIET_SECONDS = 30

interface Props {
  options: VersusOptions
  onFound: (game: VersusStart) => void
  onFailed: () => void
  onCancel: () => void
}

/** Waits for an opponent, for as long as it is open. */
export function Search({ options, onFound, onFailed, onCancel }: Props) {
  const { mode, category } = options
  const [seconds, setSeconds] = useState(0)
  const found = useEffectEvent(onFound)
  const failed = useEffectEvent(onFailed)

  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const closed = new AbortController()
    const { signal } = closed
    async function search() {
      try {
        let game: VersusStart | undefined
        while (!game && !signal.aborted) {
          game = await searchOpponent({ mode, category }, signal)
        }
        if (!game) return
        if (signal.aborted) leaveVersus(game.gameId)
        else found(game)
      } catch {
        if (!signal.aborted) failed()
      }
    }
    search()
    return () => closed.abort()
  }, [mode, category])

  return (
    <Screen className="menu searching" title={t.versus.searching}>
      <Toggles />
      <h1>{t.versus.name}</h1>
      <p>{`${categoryLabel(category)} · ${t.modes[mode]}`}</p>
      <Loading label={t.versus.searching} />
      <span className="search-time" aria-hidden="true">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
      </span>
      <p className="search-help">{t.versus.searchHelp}</p>
      <p className="search-help" role="status">
        {seconds >= QUIET_SECONDS && t.versus.quiet}
      </p>
      <div className="actions page-actions">
        <button type="button" onClick={onCancel}>
          {t.cancel}
        </button>
      </div>
    </Screen>
  )
}
