import {
  COMBO_MULTIPLIERS,
  type Coordinates,
  comboMultiplier,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  distanceMeters,
  maxScore,
  nearestInShape,
  type RevealedPlace,
  ROUND_SECONDS,
  ROUNDS_PER_GAME,
  scoreGuess,
} from '@game/core'
import { useState } from 'react'
import { GuessMap } from './GuessMap.tsx'
import { comboHelp, difficultyHelp } from './labels.ts'
import {
  formatDistance,
  formatMultiplier,
  formatNumber,
  t,
} from './language.ts'
import { Puzzle } from './Puzzle.tsx'
import { placeImageUrl } from './places.ts'
import { RichText } from './RichText.tsx'
import { Screen } from './Screen.tsx'
import { playSound } from './sounds.ts'
import { Toggles } from './Toggles.tsx'
import { useMainButton } from './useMainButton.ts'

/** In order. Those ending with "guess" wait for a pin on the map. */
const STEPS = [
  'image',
  'image-guess',
  'image-result',
  'combo',
  'name-guess',
  'name-result',
] as const

interface Props {
  /** One for each game mode. */
  imagePlace: RevealedPlace
  namedPlace: RevealedPlace
  onLearn: () => void
  onExit: () => void
}

/** A game of two rounds that explains itself. Nothing is saved. */
export function Tutorial({ imagePlace, namedPlace, onLearn, onExit }: Props) {
  const [index, setIndex] = useState(0)
  const [guess, setGuess] = useState<Coordinates>()
  const mainButton = useMainButton()
  const [small, setSmall] = useState(false)
  /** After the first round, as in a real game. */
  const [multiplier, setMultiplier] = useState(comboMultiplier([], 'guess'))

  const step = STEPS[index]
  if (!step) return <Ending onLearn={onLearn} onExit={onExit} />

  const named = step.startsWith('name')
  const guessing = step.endsWith('guess')
  const place = named ? namedPlace : imagePlace
  const revealed = !guessing && step !== 'image'
  const nearest =
    guess && named && place.shape
      ? nearestInShape(guess, place.shape)
      : {
          nearest: place,
          distanceMeters: guess && distanceMeters(guess, place),
        }
  const meters = nearest.distanceMeters ?? 0
  const scored = t.tutorial.result(
    formatDistance(meters),
    formatNumber(scoreGuess(meters).score),
    formatNumber(maxScore()),
  )

  const texts: Record<(typeof STEPS)[number], string> = {
    image: t.tutorial.image,
    'image-guess': t.tutorial.imageGuess,
    'image-result': `${scored} ${t.tutorial.imageResult(ROUND_SECONDS[DEFAULT_DIFFICULTY] ?? 0)}`,
    combo: `${t.tutorial.combo(formatMultiplier(COMBO_MULTIPLIERS.at(-1) ?? 1))} ${comboHelp('guess')}`,
    'name-guess': t.tutorial.nameGuess,
    'name-result': `${meters === 0 ? t.tutorial.perfect : scored} ${t.tutorial.nameResult}`,
  }

  function goOn() {
    if (guessing) {
      playSound(meters < 300_000 ? 'bullseye' : 'near')
    } else {
      playSound('click')
    }
    if (step === 'image-result') {
      const { widthKm } = place
      setMultiplier(
        comboMultiplier([{ distanceMeters: meters, widthKm }], 'guess'),
      )
    }
    // The next step has its own place.
    if (step === 'combo') setGuess(undefined)
    setIndex(index + 1)
  }

  return (
    <Screen
      title={t.home.howToPlay}
      titleHidden
      className={`game tutorial ${named ? 'find' : ''} ${small && !named ? 'small' : ''}`}
      step={step}
    >
      <header>
        <button type="button" onClick={onExit}>
          {t.menu}
        </button>
        <span>{t.home.howToPlay}</span>
        <strong key={multiplier} className="combo">
          {formatMultiplier(multiplier)}
        </strong>
        {named && (
          <h2 className="prompt">
            <RichText>{t.game.find(place.name)}</RichText>
          </h2>
        )}
        <span className="total" />
        <Toggles />
      </header>
      {!named && (
        <Puzzle
          image={placeImageUrl(place.id, 'full')}
          small={small}
          onToggle={() => setSmall(!small)}
        />
      )}
      <section className="guess">
        <GuessMap
          round={named ? 1 : 0}
          satelliteAllowed
          thumbnailShown={small}
          guess={guess}
          answer={revealed ? nearest.nearest : undefined}
          shape={revealed && named ? place.shape : undefined}
          widthKm={place.widthKm}
          namesAllowed={!named || revealed}
          onGuess={guessing ? setGuess : undefined}
        />
        <footer className="coach">
          {/* Appears again for each step. */}
          <div role="status">
            <div key={step} className="appear">
              <small className="coach-step">
                {t.tutorial.step(index + 1, STEPS.length)}
              </small>
              <p>
                <RichText>{texts[step]}</RichText>
              </p>
            </div>
          </div>
          <button
            type="button"
            ref={mainButton}
            className="primary"
            onClick={goOn}
            disabled={guessing && !guess}
          >
            {guessing ? t.guess : t.next}
          </button>
        </footer>
      </section>
    </Screen>
  )
}

function Ending({ onLearn, onExit }: Pick<Props, 'onLearn' | 'onExit'>) {
  return (
    <Screen className="menu" title={t.tutorial.ready}>
      <Toggles />
      <h1>{t.tutorial.ready}</h1>
      <p>{t.tutorial.levels(ROUNDS_PER_GAME)}</p>
      <dl className="levels">
        {DIFFICULTIES.map((level) => (
          <div key={level}>
            <dt>{t.difficulties[level]}</dt>
            <dd>{difficultyHelp(level)}</dd>
          </div>
        ))}
      </dl>
      <div className="actions">
        <button type="button" onClick={onLearn}>
          {t.tutorial.learnFirst}
        </button>
        <button type="button" className="primary" onClick={onExit}>
          {t.learn.backToMenu}
        </button>
      </div>
    </Screen>
  )
}
