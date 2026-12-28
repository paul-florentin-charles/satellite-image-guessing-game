import {
  COMBO_MULTIPLIERS,
  type Coordinates,
  comboMultiplier,
  DIFFICULTIES,
  distanceMeters,
  formatDistance,
  MAX_ROUND_SCORE,
  nearestInShape,
  type RevealedPlace,
  ROUND_SECONDS,
  ROUNDS_PER_GAME,
  scoreGuess,
} from '@game/core'
import { type ReactNode, useState } from 'react'
import { GuessMap } from './GuessMap.tsx'
import { COMBO_HELP, DIFFICULTY_HELP, DIFFICULTY_LABELS } from './labels.ts'
import { Puzzle } from './Puzzle.tsx'
import { placeImageUrl } from './places.ts'
import { playSound } from './sounds.ts'
import { Toggles } from './Toggles.tsx'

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
  onPlay: () => void
  onLearn: () => void
  onExit: () => void
}

/** A game of two rounds that explains itself. Nothing is saved. */
export function Tutorial({
  imagePlace,
  namedPlace,
  onPlay,
  onLearn,
  onExit,
}: Props) {
  const [index, setIndex] = useState(0)
  const [guess, setGuess] = useState<Coordinates>()
  const [small, setSmall] = useState(false)
  /** After the first round, as in a real game. */
  const [multiplier, setMultiplier] = useState(comboMultiplier([], 'guess'))

  const step = STEPS[index]
  if (!step) return <Ending onPlay={onPlay} onLearn={onLearn} onExit={onExit} />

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
  const score = scoreGuess(meters).score.toLocaleString('en')
  const max = MAX_ROUND_SCORE.toLocaleString('en')

  const texts: Record<(typeof STEPS)[number], ReactNode> = {
    image: (
      <>
        <strong>This is somewhere on Earth, seen from space.</strong> The pink
        cross marks the exact spot to find. Click the image to shrink it and
        give the map more room, and again to enlarge it.
      </>
    ),
    'image-guess': (
      <>
        <strong>Do you see the boot?</strong> Drag the map to move it, scroll to
        zoom, and click where the pink cross is. You can click again to change
        your mind. Then press Guess.
      </>
    ),
    'image-result': (
      <>
        <strong>
          {formatDistance(meters)} away: {score} of {max} points.
        </strong>{' '}
        It was the {place.name.replace(/,.*/, '')}. Closer guesses earn more,
        and in most games, quicker ones too: you have {ROUND_SECONDS} seconds.
      </>
    ),
    combo: (
      <>
        <strong>
          Good guesses in a row are worth up to ×{COMBO_MULTIPLIERS.at(-1)}.
        </strong>{' '}
        {COMBO_HELP.guess}
      </>
    ),
    'name-guess': (
      <>
        <strong>The other game gives you a name.</strong> Click anywhere on{' '}
        {place.name}, the large island east of Africa. The buttons on the map
        switch to the satellite view, and hide the borders.
      </>
    ),
    'name-result': (
      <>
        <strong>
          {meters === 0
            ? 'Right on it: that is a perfect score!'
            : `${formatDistance(meters)} away: ${score} of ${max} points.`}
        </strong>{' '}
        The green area is all that counts as the place. Outside, the distance is
        to its closest point.
      </>
    ),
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
    <main
      className={`game tutorial ${named ? 'find' : ''} ${small && !named ? 'small' : ''}`}
      data-step={step}
    >
      <header>
        <button type="button" onClick={onExit}>
          Menu
        </button>
        <span>How to play</span>
        <strong key={multiplier} className="combo">
          ×{multiplier}
        </strong>
        {named && (
          <h2 className="prompt">
            Find <strong>{place.name}</strong>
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
          <div key={step} role="status" className="appear">
            <small className="coach-step">
              Step {index + 1} of {STEPS.length}
            </small>
            <p>{texts[step]}</p>
          </div>
          <button
            type="button"
            className="primary"
            onClick={goOn}
            disabled={guessing && !guess}
          >
            {guessing ? 'Guess' : 'Next'}
          </button>
        </footer>
      </section>
    </main>
  )
}

function Ending({
  onPlay,
  onLearn,
  onExit,
}: Pick<Props, 'onPlay' | 'onLearn' | 'onExit'>) {
  return (
    <main className="menu">
      <Toggles />
      <h1>You are ready!</h1>
      <p>
        A game has {ROUNDS_PER_GAME} places. Choose how hard it is after
        pressing Play in the menu:
      </p>
      <dl className="levels">
        {DIFFICULTIES.map((level) => (
          <div key={level}>
            <dt>{DIFFICULTY_LABELS[level]}</dt>
            <dd>{DIFFICULTY_HELP[level]}</dd>
          </div>
        ))}
      </dl>
      <div className="actions">
        <button type="button" onClick={onExit}>
          Menu
        </button>
        <button type="button" onClick={onLearn}>
          Learn some places first
        </button>
        <button type="button" className="primary" onClick={onPlay}>
          Play
        </button>
      </div>
    </main>
  )
}
