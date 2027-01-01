import { PERIODS, type ScenarioSummary } from '@game/core'
import { useEffect, useRef, useState } from 'react'
import { fetchScenarios } from './api.ts'
import { ButtonIcon } from './ButtonIcon.tsx'
import { Loading } from './Loading.tsx'
import { t } from './language.ts'
import { completedScenarios, scenarioAnswers } from './memory.ts'
import { articleUrl } from './places.ts'
import { SoundButton } from './SoundButton.tsx'
import { paintingUrl, soundUrl } from './scenario-files.ts'
import { playBackground } from './sounds.ts'

interface Props {
  onStart: (scenarioId: string) => void
  onClose: () => void
}

/** Asks which story to follow. */
export function ScenarioDialog({ onStart, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [scenarios, setScenarios] = useState<ScenarioSummary[]>()
  const [failed, setFailed] = useState(false)
  const [selected, setSelected] = useState<string>()
  const starting = useRef(false)
  const completed = completedScenarios()
  const chosen = selected ?? scenarios?.[0]?.id

  useEffect(() => {
    // Opening an open dialog is an error, and effects can run twice.
    if (!dialog.current?.open) dialog.current?.showModal()
    fetchScenarios().then(setScenarios, () => setFailed(true))
  }, [])

  // So that Enter starts.
  useEffect(() => {
    if (scenarios) {
      dialog.current?.querySelector<HTMLInputElement>(':checked')?.focus()
    }
  }, [scenarios])

  // Each story has its music, which goes on when it starts.
  useEffect(() => {
    if (chosen) playBackground(soundUrl(`${chosen}-intro`))
  }, [chosen])
  useEffect(
    () => () => {
      if (!starting.current) playBackground(undefined)
    },
    [],
  )

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the Escape key already closes it
    <dialog
      ref={dialog}
      className="play-dialog"
      aria-labelledby="scenario-title"
      onClose={onClose}
      onClick={(event) => {
        // The dialog itself is only hit around its content.
        if (event.target === dialog.current) onClose()
      }}
    >
      <div className="play-step">
        <header className="play-header">
          <h2 id="scenario-title" className="play-title">
            {t.scenario.choose}
          </h2>
          <small>{t.scenario.help}</small>
        </header>
        {/* Those of the page are out of reach behind the dialog. */}
        <div className="dialog-sound">
          <SoundButton />
        </div>
        <form
          className="play-form"
          onSubmit={(event) => {
            event.preventDefault()
            if (!chosen) return
            starting.current = true
            onStart(chosen)
          }}
        >
          {failed ? (
            <p role="alert">{t.errors.other}</p>
          ) : scenarios ? (
            <div
              className="scenarios"
              role="radiogroup"
              aria-labelledby="scenario-title"
            >
              {PERIODS.map((period) => {
                const ofPeriod = scenarios.filter((s) => s.period === period)
                if (ofPeriod.length === 0) return null
                return (
                  <fieldset key={period} className="scenario-period">
                    <legend>{t.scenario.periods[period]}</legend>
                    {ofPeriod.map((scenario) => {
                      const { id, painting, title, dates, summary, stopCount } =
                        scenario
                      const reached = scenarioAnswers(id).length
                      return (
                        <div key={id} className="scenario-item">
                          <label className="mode scenario-choice">
                            <input
                              type="radio"
                              name="Scenario"
                              checked={chosen === id}
                              onChange={() => setSelected(id)}
                            />
                            <img
                              className="scenario-painting"
                              src={paintingUrl(id)}
                              alt=""
                            />
                            <strong>{title}</strong>
                            {dates && (
                              <small className="scenario-dates">{dates}</small>
                            )}
                            <span>{summary}</span>
                            <small className="scenario-facts">
                              {t.scenario.stops(stopCount)}
                              {reached > 0 && (
                                <span className="in-progress">
                                  <ButtonIcon name="route" />
                                  {t.scenario.inProgress(
                                    Math.min(reached + 1, stopCount),
                                    stopCount,
                                  )}
                                </span>
                              )}
                              {completed.includes(id) && (
                                <span className="completed">
                                  <ButtonIcon name="check" />
                                  {t.scenario.completed}
                                </span>
                              )}
                            </small>
                          </label>
                          {/* Beside the label, or a click would also choose. */}
                          <a
                            className="card-link"
                            href={articleUrl(scenario)}
                            hrefLang={scenario.articleLanguage}
                            target="_blank"
                            rel="noreferrer"
                            title={t.scenario.aboutStory(title)}
                            aria-label={`${t.scenario.aboutStory(title)} (Wikipedia)`}
                          >
                            W
                          </a>
                          <a
                            className="card-link painting-link"
                            href={
                              'url' in painting
                                ? painting.url
                                : articleUrl(painting)
                            }
                            hrefLang={
                              'url' in painting
                                ? undefined
                                : painting.articleLanguage
                            }
                            target="_blank"
                            rel="noreferrer"
                            title={t.scenario.aboutPicture}
                            aria-label={`${t.scenario.aboutPicture} (${title})`}
                          >
                            <ButtonIcon name="palette" />
                          </a>
                        </div>
                      )
                    })}
                  </fieldset>
                )
              })}
            </div>
          ) : (
            <Loading />
          )}
          <div className="actions">
            <button type="button" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="primary" disabled={!chosen}>
              {t.playDialog.start}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  )
}
