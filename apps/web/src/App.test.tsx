// @vitest-environment jsdom
import {
  type Coordinates,
  GAME_MODES,
  GROUPS,
  IMAGERY,
  isTimed,
  type Leaderboard,
  type LeaderboardEntry,
  type Me,
  type PlayedGame,
  progress,
  type RevealedPlace,
  type RoundResult,
  type VersusStart,
} from '@game/core'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from './App.tsx'
import * as api from './api.ts'
import { forgetData, outdateData } from './data.ts'
import { readPhoto } from './photo.ts'
import * as sounds from './sounds.ts'

// jsdom cannot draw.
vi.mock('./photo.ts', () => ({ readPhoto: vi.fn() }))
vi.mock('./api.ts')
// jsdom cannot play sound.
vi.mock('./sounds.ts')

// jsdom does not know the system's theme. This one is dark.
vi.hoisted(() => {
  window.matchMedia = () =>
    ({
      matches: true,
      addEventListener() {},
      removeEventListener() {},
    }) as unknown as MediaQueryList
})

// The real map needs WebGL. This one guesses the same point on every click.
vi.mock('./GuessMap.tsx', () => ({
  GuessMap: ({
    onGuess,
    satelliteAllowed,
    namesAllowed,
    locked = false,
  }: {
    onGuess?: (guess: Coordinates) => void
    satelliteAllowed: boolean
    namesAllowed: boolean
    locked?: boolean
  }) => (
    <button
      type="button"
      data-satellite={satelliteAllowed}
      data-names={namesAllowed}
      data-locked={locked}
      disabled={!onGuess}
      onClick={() => onGuess?.({ lat: 1, lon: 2 })}
    >
      map
    </button>
  ),
}))

const result = (round: number): RoundResult => ({
  distanceMeters: 1234,
  seconds: 7,
  accuracyPoints: 90,
  timeBonus: 10,
  score: 100,
  answer: {
    id: `place-${round + 1}`,
    lat: 0,
    lon: 0,
    name: `Place ${round + 1}, Country`,
    article: `Article ${round + 1}`,
    articleLanguage: 'en',
    category: 'city',
    widthKm: 10,
  },
})

beforeEach(() => {
  vi.resetAllMocks()
  forgetData()
  localStorage.removeItem('about-folded')
  let games = 0
  vi.mocked(api.createGame).mockImplementation(async (options) => ({
    gameId: `game-${++games}`,
    mode: options.mode ?? 'guess',
    timed: isTimed(options.difficulty ?? 'medium') && options.timed !== false,
    rounds: 2,
    imageUrls: options.mode === 'find' ? [] : ['/image-1', '/image-2'],
  }))
  vi.mocked(api.preloadImage).mockResolvedValue(new ArrayBuffer())
  vi.mocked(api.openImage).mockImplementation(async (url) => `${url}-open`)
  vi.mocked(api.fetchMe).mockResolvedValue({ canSignIn: true })
  vi.mocked(api.fetchProgress).mockResolvedValue(progress([]))
  vi.mocked(api.startRound).mockResolvedValue({ imageKey: 'key' })
  vi.mocked(api.sendGuess).mockImplementation(async (_id, round) =>
    result(round),
  )
  vi.mocked(api.fetchPreview).mockRejectedValue(new Error('offline'))
  // Not every jsdom version can open dialogs.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const user = userEvent.setup()
const click = async (name: string) =>
  user.click(await screen.findByRole('button', { name }))
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>('button', { name })
const image = () => screen.getByRole<HTMLImageElement>('img')

const choose = (label: string) => user.click(screen.getByLabelText(label))

interface Choices {
  category?: string
  mode?: string
  difficulty?: string
}

/** Through both steps, with labels for what to change. */
async function startGame({ category, mode, difficulty }: Choices = {}) {
  await click('Play')
  if (category) await choose(category)
  await click('Next')
  if (mode) await choose(mode)
  if (difficulty) await choose(difficulty)
  await click('Start')
}

async function openGame() {
  render(<App />)
  await startGame()
  await screen.findByText('Round 1 / 2')
}

/** Its clock starts together with the fake time. */
async function openGameWithFakeTime() {
  let start = () => {}
  vi.mocked(api.startRound).mockReturnValueOnce(
    new Promise((resolve) => {
      start = () => resolve({ imageKey: 'key' })
    }),
  )
  await openGame()
  vi.useFakeTimers()
  await act(async () => start())
}

async function playRound() {
  await click('map')
  await waitFor(() => expect(button('Guess').disabled).toBe(false))
  await click('Guess')
}

test('starts a game with the chosen category and difficulty', async () => {
  render(<App />)
  await startGame({ category: 'Volcanoes', difficulty: 'Hard' })
  expect(api.createGame).toHaveBeenCalledWith({
    mode: 'guess',
    category: 'volcano',
    difficulty: 'hard',
  })
})

test('the choices come with an explanation, and are kept', async () => {
  render(<App />)
  expect(screen.queryByLabelText('Medium')).toBeNull()
  await click('Play')
  screen.getByRole('group', { name: 'Geophysical' })
  await choose('Cities')
  await click('Next')
  screen.getByText('Step 2 of 2 · Cities')
  screen.getByText(/within 5 km of the target, or 10% of the width/)
  // Names only matter when looking for them.
  screen.getByText('Well known places. 60 seconds per round.')
  await choose('Find the place from its name')
  screen.getByText(/^Well known places. Names come with their country/)
  await choose('Very hard')
  screen.getByText(/no satellite view/)
  await click('Start')
  // Still there after a game.
  await click('Menu')
  await click('Leave game')
  await click('Play')
  expect(screen.getByLabelText<HTMLInputElement>('Cities').checked).toBe(true)
  await click('Next')
  expect(screen.getByLabelText<HTMLInputElement>('Very hard').checked).toBe(
    true,
  )
  await click('Back')
  await click('Cancel')
  expect(screen.queryByLabelText('Medium')).toBeNull()
})

test('stays on the menu until the first image is ready', async () => {
  let ready = () => {}
  vi.mocked(api.preloadImage).mockReturnValueOnce(
    new Promise((resolve) => {
      ready = () => resolve(new ArrayBuffer())
    }),
  )
  render(<App />)
  await startGame()
  expect(button('Loading…').disabled).toBe(true)
  expect(screen.queryByRole('img')).toBeNull()
  ready()
  await screen.findByText('Round 1 / 2')
})

test('explains when the server cannot be reached', async () => {
  vi.mocked(api.createGame).mockRejectedValue(new Error('offline'))
  render(<App />)
  await startGame()
  expect((await screen.findByRole('alert')).textContent).toMatch(/server/)
  expect(button('Play').disabled).toBe(false)
})

test('shows the image as the clock starts, once it is loaded', async () => {
  let loaded = () => {}
  vi.mocked(api.preloadImage)
    // For the menu.
    .mockResolvedValueOnce(new ArrayBuffer())
    .mockReturnValue(
      new Promise((resolve) => {
        loaded = () => resolve(new ArrayBuffer())
      }),
    )
  await openGame()
  await click('map')
  expect(api.startRound).not.toHaveBeenCalled()
  expect(screen.queryByRole('img')).toBeNull()
  expect(button('Guess').disabled).toBe(true)
  loaded()
  await waitFor(() => expect(button('Guess').disabled).toBe(false))
  expect(api.startRound).toHaveBeenCalledWith('game-1', 0)
  expect(api.openImage).toHaveBeenCalledWith('/image-1', 'key')
  image()
})

test('a round that does not start can be tried again', async () => {
  vi.mocked(api.startRound).mockRejectedValueOnce(new Error('offline'))
  await openGame()
  await click('Retry')
  await playRound()
  vi.mocked(api.startRound).mockRejectedValueOnce(new Error('offline'))
  await click('Next round')
  await screen.findByText(/went wrong/)
  screen.getByText('Round 1 / 2')
  await click('Next round')
  await screen.findByText('Round 2 / 2')
})

test('credits the imagery in use', async () => {
  const { credit, licence } = IMAGERY
  const link = (name: string) =>
    screen.getByRole<HTMLAnchorElement>('link', { name }).href
  render(<App />)
  expect(link(credit.name)).toContain(credit.url)
  expect(link(licence.name)).toBe(licence.url)
  // Required here because the map starts with its credits folded.
  expect(link('OpenStreetMap')).toContain('openstreetmap.org/copyright')
  cleanup()
  await openGame()
  expect(link(`© ${credit.shortName}`)).toContain(credit.url)
})

test('preloads the next image during the current round', async () => {
  await openGame()
  await waitFor(() => expect(api.preloadImage).toHaveBeenCalledWith('/image-2'))
})

test('plays a whole game, adding up the score', async () => {
  await openGame()
  await playRound()
  await screen.findByText('Place 1')
  screen.getByText('100 points')
  expect(api.sendGuess).toHaveBeenCalledWith('game-1', 0, { lat: 1, lon: 2 })
  expect(button('map').disabled).toBe(true)

  await click('Next round')
  await screen.findByText('Round 2 / 2')
  expect(image().getAttribute('src')).toBe('/image-2-open')
  expect(screen.queryByText('Place 1')).toBeNull()
  expect(button('Guess').disabled).toBe(true)

  await playRound()
  await click('See results')
  await screen.findByText('200 / 1,000 points')
  screen.getByText('Place 1')
  screen.getByText('Place 2')

  await click('Play again')
  await screen.findByText('Round 1 / 2')
  screen.getByText('0 points')
})

test('links to Wikipedia, with a preview on hover', async () => {
  vi.mocked(api.fetchPreview).mockResolvedValue({
    text: 'A nice place.',
    imageUrl: undefined,
  })
  await openGame()
  await playRound()
  const link = await screen.findByRole<HTMLAnchorElement>('link', {
    name: 'Place 1',
  })
  screen.getByText(/, Country/)
  expect(link.href).toBe('https://en.wikipedia.org/wiki/Article%201')
  // Shown below the image as well.
  await click('Cities')
  await user.hover(link)
  await screen.findByText('A nice place.')
  expect(api.fetchPreview).toHaveBeenCalledWith(
    expect.objectContaining({ article: 'Article 1', articleLanguage: 'en' }),
  )
  await user.unhover(link)
  expect(screen.queryByText('A nice place.')).toBeNull()
})

test('tells a little about each place once it is revealed', async () => {
  vi.mocked(api.fetchPreview).mockImplementation(async ({ article }) => ({
    text: `About ${article}.`,
    description: 'A town',
    imageUrl: undefined,
  }))
  await openGame()
  await click('map')
  // Asking Wikipedia earlier would tell which place it is.
  expect(api.fetchPreview).not.toHaveBeenCalled()
  await click('Guess')
  await screen.findByText('About Article 1.')
  await click('A town')
  expect(screen.queryByText('About Article 1.')).toBeNull()
  await click('Next round')
  await screen.findByText('Round 2 / 2')
  expect(screen.queryByText('A town')).toBeNull()
  await playRound()
  // It stays folded.
  await screen.findByText('A town')
  expect(screen.queryByText('About Article 2.')).toBeNull()
  await click('A town')
  screen.getByText('About Article 2.')
})

test('the map can be recentered once the answer is there', async () => {
  await openGame()
  expect(screen.queryByText('Recenter')).toBeNull()
  await playRound()
  await click('Recenter')
  expect(button('Next round').disabled).toBe(false)
  await click('Next round')
  await screen.findByText('Round 2 / 2')
  expect(screen.queryByText('Recenter')).toBeNull()
})

test('a screen opened before shows its last data while it loads', async () => {
  vi.mocked(api.fetchLeaderboards).mockResolvedValue(boards([entry]))
  render(<App />)
  await click('Leaderboards')
  await screen.findByText('1. Grace')
  await click('Menu')
  // As if some time had passed.
  outdateData()
  vi.mocked(api.fetchLeaderboards).mockReturnValue(new Promise(() => {}))
  await click('Leaderboards')
  screen.getByText('1. Grace')
  expect(api.fetchLeaderboards).toHaveBeenCalledTimes(2)
  // Another list has nothing to do with it.
  await click('Menu')
  forgetData()
  await click('Leaderboards')
  expect(screen.queryByText('1. Grace')).toBeNull()
  screen.getByText('Loading…')
})

test('Enter sends the guess and opens the next round', async () => {
  await openGame()
  await click('map')
  await waitFor(() => expect(button('Guess').disabled).toBe(false))
  act(() => (document.activeElement as HTMLElement).blur())
  await user.keyboard('{Enter}')
  await screen.findByText('Place 1')
  expect(api.sendGuess).toHaveBeenCalledTimes(1)
  await user.keyboard('{Enter}')
  await screen.findByText('Round 2 / 2')
})

test('a failed guess can be sent again', async () => {
  vi.mocked(api.sendGuess).mockRejectedValueOnce(new Error('offline'))
  await openGame()
  await playRound()
  await screen.findByText(/went wrong/)
  await click('Guess')
  await screen.findByText('Place 1')
})

test('without a timer there is no clock or speed bonus', async () => {
  render(<App />)
  await startGame({ difficulty: 'Easy' })
  await screen.findByText('Round 1 / 2')
  expect(api.createGame).toHaveBeenCalledWith({
    mode: 'guess',
    difficulty: 'easy',
  })
  expect(screen.queryByRole('timer')).toBeNull()
  await playRound()
  await screen.findByText('Place 1')
  expect(screen.queryByText(/speed/)).toBeNull()
})

test.each([
  ['Hard', 'true'],
  ['Very hard', 'false'],
  ['Extreme', 'false'],
])('satellite view in "%s" games: %s', async (label, allowed) => {
  render(<App />)
  await startGame({ difficulty: label })
  await screen.findByText('Round 1 / 2')
  expect(button('map').dataset.satellite).toBe(allowed)
})

test.each([
  ['the placed pin', true, { lat: 1, lon: 2 }],
  ['no guess', false, undefined],
])('sends %s when time runs out', async (_name, placePin, expected) => {
  await openGameWithFakeTime()
  if (placePin) fireEvent.click(button('map'))
  await act(async () => vi.advanceTimersByTime(59_000))
  expect(screen.getByRole('timer').textContent).toBe('0:01')
  expect(api.sendGuess).not.toHaveBeenCalled()
  await act(async () => vi.advanceTimersByTime(1_000))
  expect(api.sendGuess).toHaveBeenCalledExactlyOnceWith('game-1', 0, expected)
  screen.getByText('Place 1')
})

test.each([
  ['Hard', '0:45'],
  ['Very hard', '0:30'],
  ['Extreme', '0:20'],
])('rounds of %s games start at %s', async (difficulty, time) => {
  render(<App />)
  await startGame({ difficulty })
  expect((await screen.findByRole('timer')).textContent).toBe(time)
})

test('ticks during the last 5 seconds, then signals the end', async () => {
  await openGameWithFakeTime()
  const played = (name: string) =>
    vi.mocked(sounds.playSound).mock.calls.filter(([n]) => n === name).length
  await act(async () => vi.advanceTimersByTime(54_900))
  expect(played('tick')).toBe(0)
  await act(async () => vi.advanceTimersByTime(200))
  expect(played('tick')).toBe(1)
  await act(async () => vi.advanceTimersByTime(4_800))
  expect(played('tick')).toBe(5)
  expect(played('timeUp')).toBe(0)
  await act(async () => vi.advanceTimersByTime(100))
  expect(played('timeUp')).toBe(1)
})

test('stops ticking once the guess is sent', async () => {
  await openGameWithFakeTime()
  fireEvent.click(button('map'))
  await act(async () => fireEvent.click(button('Guess')))
  await act(async () => vi.advanceTimersByTime(60_000))
  expect(sounds.playSound).not.toHaveBeenCalledWith('tick')
  expect(sounds.playSound).not.toHaveBeenCalledWith('timeUp')
})

test('time limits can be turned off, and that is remembered', async () => {
  render(<App />)
  await click('Turn time limits off')
  cleanup()
  render(<App />)
  await startGame({ difficulty: 'Extreme' })
  await screen.findByText(/Extreme · No timer/)
  expect(api.createGame).toHaveBeenCalledWith({
    mode: 'guess',
    difficulty: 'extreme',
    timed: false,
  })
  expect(screen.queryByRole('timer')).toBeNull()
  cleanup()
  render(<App />)
  await click('Challenge')
  await click('Next')
  screen.getByText(/does not count for the leaderboards/)
  cleanup()
  render(<App />)
  await click('Turn time limits on')
  button('Turn time limits off')
})

test('a screen names the tab, and takes the focus when it opens', async () => {
  vi.mocked(api.fetchHistory).mockResolvedValue([])
  render(<App />)
  expect(document.title).toBe('Satellite guessing game')
  await click('Your games')
  expect(document.title).toBe('Your games · Satellite guessing game')
  expect(document.activeElement).toBe(screen.getByRole('main'))
})

test('says once that the time is running out', async () => {
  await openGameWithFakeTime()
  act(() => vi.advanceTimersByTime(49_000))
  expect(screen.queryByText('10 seconds left')).toBeNull()
  act(() => vi.advanceTimersByTime(4_000))
  screen.getByText('10 seconds left')
})

/** What axe finds without drawing the page, which jsdom cannot. */
async function audit() {
  const { violations } = await axe.run(document.body, {
    rules: { 'color-contrast': { enabled: false } },
  })
  return violations.map(({ id, nodes }) => [id, nodes.map((n) => n.html)])
}

test('every screen passes an accessibility audit', async () => {
  vi.mocked(api.fetchHistory).mockResolvedValue([])
  vi.mocked(api.fetchLeaderboards).mockResolvedValue([])
  vi.mocked(api.fetchVersusLeaderboards).mockResolvedValue([])
  render(<App />)
  expect(await audit()).toEqual([])
  for (const name of ['Your games', 'Your progress', 'Leaderboards']) {
    await click(name)
    await waitFor(() => expect(screen.queryByText('Loading…')).toBeNull())
    expect(await audit()).toEqual([])
    await click('Menu')
  }
  await click('Challenge')
  expect(await audit()).toEqual([])
  await click('Next')
  expect(await audit()).toEqual([])
  await click('Back')
  await click('Cancel')
  await startGame()
  await screen.findByText('Round 1 / 2')
  expect(await audit()).toEqual([])
  await playRound()
  await click('Next round')
  await playRound()
  await click('See results')
  expect(await audit()).toEqual([])
})

test('sounds can be muted from the menu and the game', async () => {
  render(<App />)
  await click('Mute sounds')
  expect(sounds.setMuted).toHaveBeenLastCalledWith(true)
  await click('Unmute sounds')
  expect(sounds.setMuted).toHaveBeenLastCalledWith(false)
  await startGame()
  await screen.findByText('Round 1 / 2')
  button('Mute sounds')
})

test('the theme follows the system until the player chooses one', async () => {
  localStorage.clear()
  render(<App />)
  await click('Switch to light theme')
  expect(document.documentElement.dataset.theme).toBe('light')
  expect(localStorage.getItem('theme')).toBe('light')
  await click('Switch to dark theme')
  expect(document.documentElement.dataset.theme).toBe('dark')
})

test('the image shrinks and enlarges on click, and each round starts large', async () => {
  await openGame()
  const original = image()
  await click('Shrink image')
  await click('Enlarge image')
  await click('Shrink image')
  // The same element: loading it again would restart the round.
  expect(image()).toBe(original)
  await playRound()
  await click('Next round')
  await screen.findByRole('button', { name: 'Shrink image' })
})

test('finds named places on a map without names', async () => {
  vi.mocked(api.startRound).mockImplementation(async (_id, round) => ({
    placeName: `Place ${round + 1}, Country`,
  }))
  vi.mocked(api.sendGuess).mockImplementation(async (_id, round) => {
    const plain = result(round)
    const shape = { type: 'area' as const, polygons: [] }
    return {
      ...plain,
      distanceMeters: 0,
      nearest: { lat: 1, lon: 2 },
      answer: { ...plain.answer, shape },
    }
  })
  render(<App />)
  await startGame({ mode: 'Find the place from its name' })
  await screen.findByText('Round 1 / 2')
  expect(api.createGame).toHaveBeenCalledWith({
    difficulty: 'medium',
    mode: 'find',
  })
  await screen.findByText('Place 1, Country')
  expect(screen.queryByRole('img')).toBeNull()
  expect(button('map').dataset.names).toBe('false')

  await click('map')
  await click('Guess')
  await screen.findByText(/Right on it!/)
  expect(button('map').dataset.names).toBe('true')
  await click('Next round')
  await screen.findByText('Round 2 / 2')
  screen.getByText('Place 2, Country')
  expect(button('map').dataset.names).toBe('false')
  await click('map')
  await click('Guess')
  await click('See results')
  expect((await screen.findAllByText('On it')).length).toBe(2)
})

test('signs in, or explains why it did not work', async () => {
  window.history.replaceState(null, '', '/?sign-in=failed')
  vi.mocked(api.signIn).mockResolvedValue()
  render(<App />)
  screen.getByText('You were not signed in. Please try again.')
  expect(window.location.search).toBe('')
  await click('Sign in with Google')
  expect(api.signIn).toHaveBeenCalledOnce()
})

test('offers no sign-in when the server has none', async () => {
  vi.mocked(api.fetchMe).mockResolvedValue({ canSignIn: false })
  render(<App />)
  await act(async () => {})
  expect(screen.queryByRole('button', { name: /Sign in/ })).toBeNull()
})

test('offers to sign in even if the server was not ready at first', async () => {
  vi.mocked(api.fetchMe)
    .mockRejectedValueOnce(new Error('Request failed (500)'))
    .mockResolvedValue({ canSignIn: true })
  render(<App />)
  await screen.findByRole('button', { name: /Sign in/ }, { timeout: 3000 })
})

const ada: Me = { name: 'Ada Lovelace', canSignIn: true }
const entry: LeaderboardEntry = {
  rank: 1,
  name: 'Grace',
  score: 870,
  finishedAt: '2026-12-28T10:00:00.000Z',
  isMe: false,
}

test('after signing in, asks how to appear on the leaderboards', async () => {
  vi.mocked(api.fetchMe).mockResolvedValue(ada)
  vi.mocked(api.saveProfile).mockResolvedValue({ ...ada, listed: true })
  render(<App />)
  await screen.findByText('Join the leaderboards?')
  // It must be clear which name everyone will see.
  screen.getByText(/your Google name is shown/)
  const input = screen.getByRole('textbox')
  await user.type(input, 'Countess')
  button('Show me as “Countess”')
  await user.clear(input)
  await click('Show me as “Ada Lovelace”')
  expect(api.saveProfile).toHaveBeenCalledWith({ nickname: '', listed: true })
  await waitFor(() =>
    expect(screen.queryByText('Join the leaderboards?')).toBeNull(),
  )
})

test('does not ask again after choosing to stay hidden', async () => {
  vi.mocked(api.fetchMe).mockResolvedValue({ ...ada, listed: false })
  render(<App />)
  await screen.findByRole('button', { name: 'Ada Lovelace' })
  expect(screen.queryByText('Join the leaderboards?')).toBeNull()
})

/** The first one with these entries, the others without any. */
const boards = <Entry,>(entries: Entry[]): Leaderboard<Entry>[] =>
  GAME_MODES.flatMap((mode) =>
    GROUPS.map((category, i) => ({
      mode,
      category,
      entries: mode === 'guess' && i === 0 ? entries : [],
    })),
  )

test('shows the leaderboards of all groups and modes, per period', async () => {
  vi.mocked(api.fetchMe).mockResolvedValue({ ...ada, listed: true })
  vi.mocked(api.fetchLeaderboards).mockResolvedValue(
    boards([
      entry,
      { ...entry, rank: 31, name: 'Ada', score: 900, isMe: true },
    ]),
  )
  render(<App />)
  await click('Leaderboards')
  await screen.findByText('1. Grace')
  screen.getByText('870')
  screen.getByText('31. Ada (you)')
  screen.getByRole('heading', { name: 'Administrative' })
  expect(screen.getAllByRole('heading', { name: 'From names' })).toHaveLength(3)
  expect(screen.getAllByText('No scores yet.')).toHaveLength(5)
  expect(screen.queryByRole('radio', { name: 'Administrative' })).toBeNull()
  expect(await audit()).toEqual([])
  vi.mocked(api.fetchLeaderboards).mockResolvedValue(boards([]))
  await user.click(screen.getByRole('radio', { name: 'All time' }))
  await waitFor(() =>
    expect(screen.getAllByText('No scores yet.')).toHaveLength(6),
  )
  expect(api.fetchLeaderboards).toHaveBeenLastCalledWith('all')
})

test('guests can read the leaderboards, and learn how to join', async () => {
  vi.mocked(api.fetchLeaderboards).mockResolvedValue(boards([entry]))
  render(<App />)
  await click('Leaderboards')
  await screen.findByText('1. Grace')
  screen.getByText('Sign in from the menu to join.')
})

test('the profile has drawings and a photo to choose from', async () => {
  let me: Me = { ...ada, listed: true }
  vi.mocked(api.fetchMe).mockResolvedValue(me)
  vi.mocked(api.saveProfile).mockImplementation(async (changes) => {
    me = { ...me, ...changes }
    return me
  })
  render(<App />)
  await click('Ada Lovelace')
  await click('Your profile')
  const chosen = () =>
    screen
      .getAllByRole('button', { pressed: true })
      .map((b) => b.getAttribute('aria-label'))
  expect(chosen()).toEqual(['First letter of your name'])
  await click('Volcanoes')
  expect(api.saveProfile).toHaveBeenCalledWith({ avatar: 'volcano' })
  await waitFor(() => expect(chosen()).toEqual(['Volcanoes']))

  const input = screen.getByTestId('photo')
  vi.mocked(readPhoto).mockRejectedValueOnce(new Error('Not a picture'))
  await user.upload(input, new File(['?'], 'broken.png', { type: 'image/png' }))
  await screen.findByText(/This file could not be read/)
  vi.mocked(readPhoto).mockResolvedValueOnce('data:image/jpeg;base64,/9j/AA')
  await user.upload(input, new File(['!'], 'me.png', { type: 'image/png' }))
  await waitFor(() => expect(chosen()).toEqual(['Your own photo']))
})

test('the profile sets a nickname, and is deleted only after confirming', async () => {
  vi.mocked(api.fetchMe).mockResolvedValue({ ...ada, listed: true })
  vi.mocked(api.saveProfile).mockImplementation(async (changes) => ({
    ...ada,
    ...changes,
  }))
  vi.mocked(api.deleteAccount).mockResolvedValue()
  render(<App />)
  await click('Ada Lovelace')
  await click('Your profile')
  button('Turn time limits off')
  expect(button('Show me as “Ada Lovelace”').disabled).toBe(true)
  await user.type(screen.getByRole('textbox'), 'Grace')
  await click('Show me as “Grace”')
  await click('Hide me')
  await screen.findByText(
    'You are hidden: nobody sees your scores or your picture.',
  )
  await click('Menu')
  await click('Grace')
  await click('Your profile')
  await click('Delete account')
  expect(api.deleteAccount).not.toHaveBeenCalled()
  await click('Delete for good')
  await screen.findByRole('button', { name: 'Sign in with Google' })
  expect(api.deleteAccount).toHaveBeenCalledOnce()
})

test('the account menu closes by itself, and signs out', async () => {
  vi.mocked(api.fetchMe).mockResolvedValue({ ...ada, listed: false })
  vi.mocked(api.signOut).mockRejectedValueOnce(new Error('offline'))
  render(<App />)
  await click('Ada Lovelace')
  await user.keyboard('{Escape}')
  expect(screen.queryByText('Sign out')).toBeNull()
  await click('Ada Lovelace')
  await user.click(screen.getByText('Where on Earth is it?'))
  expect(screen.queryByText('Sign out')).toBeNull()

  await click('Ada Lovelace')
  await click('Sign out')
  expect(api.signOut).not.toHaveBeenCalled()
  await click('Sign out now')
  await screen.findByText('You are still signed in. Please try again.')
  vi.mocked(api.signOut).mockResolvedValue()
  await click('Ada Lovelace')
  await click('Sign out')
  await click('Sign out now')
  await screen.findByRole('button', { name: 'Sign in with Google' })
})

const played: PlayedGame = {
  id: 'game-1',
  mode: 'guess',
  timed: true,
  scoring: 'mixed',
  mapOnly: false,
  finishedAt: '2026-12-27T20:00:00.000Z',
  score: 456,
  rounds: [
    {
      placeId: 'a',
      widthKm: 100,
      category: 'sea',
      distanceMeters: 2_000_000,
      seconds: 7,
    },
  ],
}

test('shows statistics per mode and level, and achievements', async () => {
  const easy = { ...played, id: 'game-0', difficulty: 'easy' as const }
  vi.mocked(api.fetchProgress).mockResolvedValue(
    progress([played, { ...easy, score: 321 }]),
  )
  render(<App />)
  await click('Your progress')
  await screen.findByText('456')
  // The categories of a group only show on demand.
  expect(screen.queryByText('Seas and gulfs')).toBeNull()
  await click('Geophysical')
  screen.getByText('Seas and gulfs')
  expect(screen.queryByText(/^Not played yet: Countries/)).toBeNull()
  await click('Administrative')
  // Each group has its total, and what is still to play.
  screen.getByRole('row', { name: /^Geophysical 2 2,000/ })
  screen.getByText('Not played yet: Countries · States and regions · Cities')
  expect(await audit()).toEqual([])
  screen.getByText('Achievements: 1 of 22')
  screen.getByText('Earned on Dec 27, 2026')
  // The level is in a table next to the others, or alone.
  screen.getByRole('cell', { name: '321' })
  await user.click(screen.getByRole('radio', { name: 'Easy' }))
  screen.getByText('321')
  expect(screen.queryByText('456')).toBeNull()
  await user.click(screen.getByRole('radio', { name: 'Hard' }))
  screen.getByText('No finished games yet.')
  await user.click(screen.getByRole('radio', { name: 'All levels' }))
  screen.getByText('456')
  // Still open.
  screen.getByText('Seas and gulfs')
  await click('Geophysical')
  expect(screen.queryByText('Seas and gulfs')).toBeNull()
  await user.click(screen.getByRole('radio', { name: 'From names' }))
  screen.getByText('No finished games yet.')
})

test('the results show achievements earned in that game only', async () => {
  const later = { ...played, id: 'game-2', mode: 'find' as const }
  vi.mocked(api.fetchProgress).mockResolvedValue(progress([played, later]))
  await openGame()
  for (const next of ['Next round', 'See results']) {
    await click('map')
    await click('Guess')
    await click(next)
  }
  await screen.findByText('New achievement')
  screen.getByText('Lift-off')
  expect(screen.queryByText('Both ways round')).toBeNull()
})

test('the results show the points of each place, and the best round', async () => {
  vi.mocked(api.sendGuess).mockImplementation(async (_id, round) => ({
    ...result(round),
    score: round === 0 ? 40 : 100,
  }))
  await openGame()
  for (const next of ['Next round', 'See results']) {
    await click('map')
    await click('Guess')
    await click(next)
  }
  await screen.findByText('Best round')
  const [first, second] = screen.getAllByRole('listitem')
  expect(first?.textContent).toContain('40 / 167')
  expect(first?.textContent).not.toContain('Best round')
  expect(second?.textContent).toContain('100 / 167Best round')
  expect(second?.textContent).toContain('Distance1.2 km')
  expect(await audit()).toEqual([])
})

test('the images of the results get larger on a click, one at a time', async () => {
  await openGame()
  for (const next of ['Next round', 'See results']) {
    await click('map')
    await click('Guess')
    await click(next)
  }
  const large = () => document.querySelectorAll('.large-image')
  const [first, second] = await screen.findAllByRole('button', {
    name: 'Enlarge image',
  })
  if (!first || !second) throw new Error('missing')
  expect(large()).toHaveLength(0)
  fireEvent.click(first)
  expect(first.contains(large()[0] ?? null)).toBe(true)
  fireEvent.pointerDown(second)
  fireEvent.click(second)
  expect(large()).toHaveLength(1)
  expect(second.contains(large()[0] ?? null)).toBe(true)
  fireEvent.click(second)
  expect(large()).toHaveLength(0)
})

test('a game shows what each round counts for', async () => {
  vi.mocked(api.sendGuess).mockImplementation(async (_id, round) => ({
    ...result(round),
    distanceMeters: 1000,
    multiplier: round === 0 ? 1 : 1.1,
  }))
  render(<App />)
  await startGame()
  await screen.findByText('×1')
  await click('map')
  await click('Guess')
  await screen.findByText('100 / 167')
  // It belongs to the round on screen until the next one starts.
  screen.getByText('×1')
  await click('Next round')
  await screen.findByText('×1.1')
})

test('lists the finished games', async () => {
  vi.mocked(api.fetchHistory).mockResolvedValue([
    {
      id: 'game-1',
      mode: 'find',
      category: 'lake',
      timed: false,
      scoring: 'precision',
      startedAt: '2026-12-27T20:00:00.000Z',
      score: 640,
      rounds: [{ ...result(0), distanceMeters: 0 }],
    },
  ])
  render(<App />)
  await click('Your games')
  await screen.findByText('From names · Lakes · Precision scoring · No timer')
  screen.getByText('640 / 1,000')
  screen.getByText('On it')
  await click('Menu')
  await screen.findByRole('button', { name: 'Play' })
})

test('the history explains when it is empty or cannot be loaded', async () => {
  vi.mocked(api.fetchHistory).mockResolvedValueOnce([])
  render(<App />)
  await click('Your games')
  await screen.findByText('No finished games yet.')
  await click('Menu')
  forgetData()
  vi.mocked(api.fetchHistory).mockRejectedValue(new Error('offline'))
  await click('Your games')
  await screen.findByRole('alert')
})

test('asks before leaving a game', async () => {
  await openGame()
  const dialog = document.querySelector('dialog')
  expect(dialog?.open).toBe(false)
  await click('Menu')
  expect(dialog?.open).toBe(true)
  screen.getByText('Round 1 / 2')
  await click('Leave game')
  await screen.findByRole('button', { name: 'Play' })
})

/** The map of the tests always guesses latitude 1, longitude 2. */
const revealed = (id: string, lat: number): RevealedPlace => ({
  id,
  name: `${id}, Country`,
  article: id,
  articleLanguage: 'en',
  category: 'city',
  lat,
  lon: 2,
  widthKm: 10,
  shape: { type: 'line', lines: [[[2, lat]]], marginKm: 5 },
})

test('a lesson shows each place, then asks where they were', async () => {
  vi.mocked(api.fetchPreview).mockImplementation(async ({ article }) => ({
    text: `About ${article}.`,
    description: 'A town',
    imageUrl: undefined,
  }))
  vi.mocked(api.fetchLesson).mockResolvedValue([
    revealed('Near', 1),
    revealed('Far', 40),
  ])
  localStorage.removeItem('learned-places')
  render(<App />)
  await click('Learn places')
  await screen.findByText('About Near.')
  expect(screen.queryByText('Back to menu')).toBeNull()
  await click('Shrink the text')
  await click('Next place')
  await screen.findByText('About Far.')
  // It stays small at the next places.
  button('Enlarge the text')
  expect(button('Back to menu')).toBeDefined()
  await click('Test yourself')
  await screen.findByText('Question 1 / 2')
  expect(button('map').dataset.names).toBe('false')
  await click('map')
  await click('Check')
  screen.getByText('Right on it!')
  await click('Next question')
  await click('map')
  await click('Check')
  await click('See how I did')
  screen.getByText('You know 1 of 2 places')
  // Only the missed one comes back.
  await click('Learn the missed one again')
  await screen.findByText('About Far.')
  screen.getByText('Place 1 / 1')

  // The next lesson brings others.
  await click('Menu')
  screen.getByText('Leave this lesson?')
  await click('Leave lesson')
  await click('Learn places')
  expect(api.fetchLesson).toHaveBeenLastCalledWith({
    mode: 'guess',
    difficulty: 'medium',
    seen: ['Near', 'Far'],
  })
})

test('a game can be followed by a lesson about its places', async () => {
  vi.mocked(api.fetchPreview).mockRejectedValue(new Error('offline'))
  vi.mocked(api.fetchPlaces).mockResolvedValue([revealed('Near', 1)])
  await openGame()
  await playRound()
  await click('Next round')
  await playRound()
  await click('See results')
  await click('Learn these places')
  expect(api.fetchPlaces).toHaveBeenCalledWith(['place-1', 'place-2'])
  // The place is still there to see without its text.
  await screen.findByText('Could not load the text from Wikipedia.')
  await click('Test yourself')
  await click('map')
  await click('Check')
  await click('See how I did')
  expect(screen.queryByText(/more places/)).toBeNull()
})

test('a scenario gives a hint after a miss, then shows the place', async () => {
  const stop = (title: string, lat: number) => ({
    id: title,
    name: `${title} today, Greece`,
    article: title,
    articleLanguage: 'en' as const,
    lat,
    lon: 2,
    widthKm: 20,
    shape: { type: 'line' as const, lines: [[[2, lat]]] as never, marginKm: 5 },
    title,
    source: 'Book 1',
    summary: `${title} in short`,
    sources: [
      {
        label: `Source of ${title}`,
        url: 'https://example.org',
        language: 'en' as const,
      },
    ],
    story: [`Story of ${title}`],
    quest: `Find ${title}`,
    hint: `Hint for ${title}`,
    outcome: [`End of ${title}`],
    place: 'Nobody is sure',
    picture: { credit: `Painter of ${title}`, url: 'https://example.com' },
    route: [],
  })
  vi.mocked(api.fetchScenarios).mockResolvedValue([
    {
      id: 'tale',
      title: 'A tale',
      dates: '1534',
      period: 'antiquity',
      article: 'Tale',
      articleLanguage: 'en',
      painting: { article: 'A mosaic', articleLanguage: 'en' },
      summary: 'Short',
      stopCount: 2,
    },
  ])
  vi.mocked(api.fetchScenario).mockResolvedValue({
    id: 'tale',
    title: 'A tale',
    intro: ['Once upon a time', 'Said **Homer[^1]**, a poet'],
    introSources: [],
    ending: ['Ever after'],
    endingSources: [],
    view: [0, 0, 10, 10],
    foundKm: 60,
    hasSounds: true,
    music: { 'tale-intro': 'Opening tune', Near: 'Tune of Near' },
    notes: [
      {
        title: 'Homer',
        text: 'A Greek poet',
        article: 'Homer',
        articleLanguage: 'en',
      },
    ],
    // Clicking the map means latitude 1, longitude 2.
    stops: [stop('Near', 1), stop('Far', 40)],
  })
  render(<App />)
  await click('Scenarios')
  await screen.findByText('A tale')
  screen.getByRole('group', { name: 'Antiquity' })
  const linkTo = (name: RegExp) =>
    screen.getByRole('link', { name }).getAttribute('href')
  expect(linkTo(/About this story/)).toBe('https://en.wikipedia.org/wiki/Tale')
  expect(linkTo(/About this picture/)).toBe(
    'https://en.wikipedia.org/wiki/A%20mosaic',
  )
  expect(await audit()).toEqual([])
  expect(screen.queryByText('Completed')).toBeNull()
  const lastSound = () => vi.mocked(sounds.playBackground).mock.lastCall?.[0]
  expect(lastSound()).toBe('/sounds/tale-intro.mp3')
  await click('Cancel')
  expect(lastSound()).toBeUndefined()
  await click('Scenarios')
  await screen.findByText('A tale')
  vi.mocked(sounds.playBackground).mockClear()
  await click('Start')
  await screen.findByText('Once upon a time')
  screen.getByText('Opening tune')
  expect(screen.queryByText('A Greek poet')).toBeNull()
  await click('1 Homer')
  screen.getByText('A Greek poet')
  await userEvent.keyboard('{Escape}')
  expect(screen.queryByText('A Greek poet')).toBeNull()
  // The music of the list goes on, without a break.
  expect(vi.mocked(sounds.playBackground).mock.calls).toEqual([
    ['/sounds/tale-intro.mp3'],
  ])
  // The map waits for the story.
  expect(button('map').dataset.locked).toBe('true')
  await click('Begin the journey')
  expect(button('map').dataset.locked).toBe('false')
  screen.getByText('Find Near')
  screen.getByText('Tune of Near')
  expect(screen.queryByText('Opening tune')).toBeNull()
  expect(lastSound()).toMatch(/^\/sounds\/.*near.*mp3$/i)
  expect(button('map').dataset.names).toBe('false')
  await click('map')
  await click('Check')
  screen.getByText('End of Near')
  screen.getByText('Source of Near')
  screen.getByRole('link', { name: 'Painter of Near' })
  await click('Continue the journey')
  // Leaving keeps the place in the story.
  await click('Menu')
  await click('Leave story')
  expect(lastSound()).toBeUndefined()
  await click('Scenarios')
  await screen.findByText('In progress: stop 2 / 2')
  await click('Start')
  expect(button('map').dataset.locked).toBe('true')
  await click('Continue at stop 2')
  expect(button('map').dataset.locked).toBe('false')
  screen.getByText('Find Far')
  await click('Shrink the text')
  await click('Enlarge the text')
  await click('map')
  await click('Check')
  screen.getByText(/Hint for Far/)
  expect(screen.queryByText('End of Far')).toBeNull()
  await click('map')
  await click('Check')
  screen.getByText('End of Far')
  await click('End of the journey')
  screen.getByText('You found 1 of 2 places')
  screen.getByText('First try')
  expect(lastSound()).toBe('/sounds/tale-ending.mp3')
  screen.getByText('Shown')
  await click('Back to menu')
  await click('Scenarios')
  await screen.findByText('Completed')
  // It was followed to its end, so it starts from the beginning.
  await click('Start')
  await screen.findByText('Begin the journey')
})

test('the tutorial leads through both games, then back to the menu', async () => {
  localStorage.removeItem('tutorial-seen')
  vi.mocked(api.fetchPlaces).mockResolvedValue([
    revealed('Italy', 1.1),
    revealed('Madagascar', 1),
  ])
  render(<App />)
  await click('New here? See how to play')
  await screen.findByText(/seen from space/)
  await click('Next')
  expect(button('Guess').disabled).toBe(true)
  await click('map')
  await click('Guess')
  screen.getByText(/It was the Italian Peninsula/)
  await click('Next')
  screen.getByText(/Good guesses in a row/)
  await click('Next')
  screen.getByText(/gives you a name/)
  expect(button('Guess').disabled).toBe(true)
  await click('map')
  await click('Guess')
  screen.getByText(/perfect score/)
  expect(api.createGame).not.toHaveBeenCalled()
  await click('Next')
  screen.getByText('You are ready!')
  await click('Back to menu')
  await screen.findByText('How to play')
})

test('the language can be changed, and is remembered', async () => {
  render(<App />)
  await click('Language')
  await click('Français')
  expect(screen.getByRole('button', { name: 'Jouer' })).toBeTruthy()
  expect(screen.queryByText('Play')).toBeNull()
  expect(document.documentElement.lang).toBe('fr')
  expect(localStorage.getItem('language')).toBe('fr')
  await click('Langue')
  await click('English')
  expect(screen.getByRole('button', { name: 'Play' })).toBeTruthy()
})

test('changing the language in a game translates its names, and keeps the rest', async () => {
  vi.mocked(api.startRound).mockResolvedValue({ placeName: 'Nile' })
  render(<App />)
  await startGame({ mode: 'Find the place from its name' })
  await screen.findByText('Nile')

  vi.mocked(api.startRound).mockResolvedValue({ placeName: 'Nil' })
  await click('Language')
  await click('Français')
  await screen.findByText('Nil')
  // Nothing about a place before its guess.
  expect(api.fetchPlaces).not.toHaveBeenCalled()
  await click('map')
  await click('Valider')
  await screen.findByText('Place 1')

  vi.mocked(api.startRound).mockClear()
  vi.mocked(api.fetchPlaces).mockResolvedValue([
    { ...result(0).answer, name: 'Lugar 1, País', article: 'Lugar' },
  ])
  await click('Langue')
  await click('Español')
  await screen.findByText('Lugar 1')
  // Also in what the round asked.
  screen.getByText('Lugar 1, País')
  expect(api.fetchPlaces).toHaveBeenCalledWith(['place-1'], 'find')
  expect(api.startRound).not.toHaveBeenCalled()
  expect(api.createGame).toHaveBeenCalledTimes(1)
  await click('Idioma')
  await click('English')
})

test('a game can mix the categories of one group', async () => {
  render(<App />)
  await click('Play')
  const group = await screen.findByRole('group', { name: 'Geohistorical' })
  await user.click(within(group).getByLabelText('All'))
  await click('Next')
  screen.getByText('Step 2 of 2 · Geohistorical')
  await click('Start')
  expect(api.createGame).toHaveBeenCalledWith(
    expect.objectContaining({ category: 'geohistorical' }),
  )
})

test('explains the bonus of each game only when asked', async () => {
  render(<App />)
  await click('Play')
  await click('Next')
  const help = screen.getByText(/Every click on the place itself raises/)
  // The rules are always there.
  screen.getByText(/A click anywhere on the place is perfect/)
  const info = 'Bonus: Find the place from its name'
  expect(help.closest('[hidden]')).toBeTruthy()
  await click(info)
  expect(help.closest('[hidden]')).toBeNull()
  // Closes the explanation, and not the dialog.
  await user.keyboard('{Escape}')
  expect(help.closest('[hidden]')).toBeTruthy()
  screen.getByText('Which game?')
})

test('clears the history and progress only after a warning', async () => {
  vi.mocked(api.clearHistory).mockResolvedValue()
  vi.mocked(api.fetchProgress).mockResolvedValue(progress([played]))
  localStorage.setItem('learned-places', 'a,b')
  render(<App />)
  await click('Your progress')
  await click('Clear history and progress')
  screen.getByText('This cannot be undone.')
  await click('Keep them')
  expect(api.clearHistory).not.toHaveBeenCalled()

  await click('Clear history and progress')
  vi.mocked(api.clearHistory).mockRejectedValueOnce(new Error('offline'))
  await click('Clear for good')
  await screen.findByRole('alert')
  screen.getByText('456')

  await click('Clear history and progress')
  await click('Clear for good')
  await screen.findByRole('button', { name: 'Play' })
  expect(localStorage.getItem('learned-places')).toBeNull()
  // Nothing of it is shown again, not even while loading.
  vi.mocked(api.fetchProgress).mockResolvedValue(progress([]))
  await click('Your progress')
  await screen.findByText('No finished games yet.')
  expect(
    screen.queryByRole('button', { name: 'Clear history and progress' }),
  ).toBeNull()
})

async function startChallenge() {
  vi.mocked(api.createChallenge).mockResolvedValue(
    ['a', 'b'].map((id) => ({
      gameId: id,
      mode: 'find',
      timed: true,
      rounds: 1,
      imageUrls: [],
    })),
  )
  vi.mocked(api.startRound).mockResolvedValue({ placeName: 'Somewhere' })
  render(<App />)
  await click('Challenge')
  await user.click(screen.getByRole('radio', { name: 'Administrative' }))
  // Only whole groups can be chosen.
  expect(screen.getAllByRole('radio').length).toBe(3)
  await click('Next')
  await user.click(
    screen.getByRole('radio', { name: 'Find the place from its name' }),
  )
  // The levels come by themselves.
  expect(screen.getAllByRole('radio').length).toBe(2)
  await click('Start')
  expect(api.createChallenge).toHaveBeenCalledWith({
    mode: 'find',
    category: 'administrative',
  })
  await screen.findByText(/^Game 1 \/ 2/)
}

/** Both games have one round. */
async function finishGame(score: number) {
  vi.mocked(api.sendGuess).mockResolvedValueOnce({ ...result(0), score })
  await click('map')
  await click('Guess')
  await click('See results')
}

test('a challenge goes from game to game, adding up the scores', async () => {
  await startChallenge()
  screen.getByText('0 / 800 points')
  await finishGame(800)
  await screen.findByText('800 / 1,000 points')
  screen.getByText('800 / 5,000')
  screen.getByText('Medium')
  expect(screen.queryByRole('button', { name: 'Play again' })).toBeNull()

  await click('Next game')
  await screen.findByText(/^Game 2 \/ 2 · Administrative · Medium/)
  screen.getByText('0 / 700 points')
  await finishGame(750)
  await screen.findByText('1,550 / 5,000 points')
  screen.getByText('All games completed!')
  expect(screen.queryByRole('button', { name: 'Next game' })).toBeNull()
  await click('Play again')
  await waitFor(() => expect(api.createChallenge).toHaveBeenCalledTimes(2))
})

test('a challenge ends with too few points', async () => {
  await startChallenge()
  await finishGame(799)
  await screen.findByText('799 / 5,000 points')
  screen.getByText(/^The challenge ends here/)
  // The games that were not reached are listed as well.
  screen.getByText('800 needed')
  screen.getByText('Extreme')
  expect(screen.getAllByText('Not reached')).toHaveLength(4)
  expect(screen.queryByRole('button', { name: 'Next game' })).toBeNull()
  // Nothing is lost by leaving now.
  await click('Menu')
  await screen.findByRole('button', { name: 'Play' })
})

test('leaving a challenge between two games needs a confirmation', async () => {
  await startChallenge()
  await finishGame(900)
  await click('Menu')
  screen.getByText('Leave this challenge?')
  await click('Leave challenge')
  await screen.findByRole('button', { name: 'Play' })
})

test('a challenge shows its games as steps, described one at a time', async () => {
  render(<App />)
  await click('Challenge')
  await click('Next')
  const unfolded = () =>
    screen
      .getAllByRole('button', { expanded: true })
      .map((step) => step.textContent)
  screen.getByText('5 games, one after the other')
  expect(unfolded()).toEqual(['1Easy800 points to go on'])
  screen.getByText(/The best known places/)
  fireEvent.click(screen.getByRole('button', { name: /Extreme/ }))
  expect(unfolded()).toEqual(['5ExtremeThe last game'])
  fireEvent.click(screen.getByRole('button', { name: /Extreme/ }))
  expect(screen.queryAllByRole('button', { expanded: true })).toEqual([])
  // None of this starts the challenge.
  expect(api.createChallenge).not.toHaveBeenCalled()
})

const versusGame: VersusStart = {
  gameId: 'versus-1',
  mode: 'guess',
  timed: true,
  rounds: 2,
  imageUrls: ['/image-1', '/image-2'],
  opponent: 'Bob',
}

const versusResult = (round: number): RoundResult => ({
  ...result(round),
  opponent: { guess: { lat: 3, lon: 4 }, score: 60, total: 60 * (round + 1) },
  ...(round === 1 && {
    end: { outcome: 'won', forfeit: false, opponentScore: 120 },
  }),
})

async function search() {
  vi.mocked(api.fetchMe).mockResolvedValue({
    name: 'Ada',
    listed: true,
    canSignIn: true,
  })
  render(<App />)
  await screen.findByText('Ada')
  await click('Versus')
  await choose('Administrative')
  await click('Next')
  screen.getByText(/The time limit always applies/)
  await click('Find an opponent')
}

test('guests are asked to sign in before playing against others', async () => {
  render(<App />)
  await waitFor(() => screen.getByRole('button', { name: /^Sign in/ }))
  await click('Versus')
  screen.getByText('Sign in to play against others')
  expect(await audit()).toEqual([])
  const dialog = screen.getByRole('dialog')
  vi.mocked(api.signIn).mockResolvedValue()
  await user.click(within(dialog).getByRole('button', { name: /^Sign in/ }))
  expect(api.signIn).toHaveBeenCalled()
  expect(api.searchOpponent).not.toHaveBeenCalled()
})

test('searches until there is an opponent, or the player stops', async () => {
  const signals: AbortSignal[] = []
  vi.mocked(api.searchOpponent)
    .mockResolvedValueOnce(undefined)
    .mockImplementation((_options, signal) => {
      signals.push(signal)
      return new Promise(() => {})
    })
  await search()
  await screen.findByRole('button', { name: 'Cancel' })
  expect(await audit()).toEqual([])
  await waitFor(() => expect(api.searchOpponent).toHaveBeenCalledTimes(2))
  expect(api.searchOpponent).toHaveBeenCalledWith(
    { mode: 'guess', category: 'administrative' },
    expect.any(AbortSignal),
  )
  await click('Cancel')
  await screen.findByRole('button', { name: 'Play' })
  expect(signals[0]?.aborted).toBe(true)
})

test('plays against someone, and shows who won', async () => {
  vi.mocked(api.searchOpponent).mockResolvedValue(versusGame)
  let answer = () => {}
  vi.mocked(api.sendGuess)
    .mockReturnValueOnce(
      new Promise((resolve) => {
        answer = () => resolve(versusResult(0))
      }),
    )
    .mockResolvedValueOnce(versusResult(1))
  await search()
  await screen.findByText('Round 1 / 2')
  await playRound()
  // Both answers come at the same time.
  await screen.findByText('Waiting for Bob…')
  expect(button('map').disabled).toBe(true)
  answer()
  await screen.findByText('Place 1')
  expect(screen.getAllByText('60')).toHaveLength(2)
  await user.click(await screen.findByRole('button', { name: /^Next round/ }))
  await screen.findByText('Round 2 / 2')
  await playRound()
  await click('See results')
  await screen.findByRole('heading', { name: 'You won!' })
  await screen.findByText('200')
  screen.getByText('120')
  expect(await audit()).toEqual([])
  // Progress is about playing alone.
  expect(api.fetchProgress).not.toHaveBeenCalled()
  await click('Find another opponent')
  await waitFor(() => expect(api.searchOpponent).toHaveBeenCalledTimes(2))
})

test('the next round starts by itself against someone', async () => {
  vi.mocked(api.searchOpponent).mockResolvedValue(versusGame)
  vi.mocked(api.sendGuess).mockResolvedValueOnce(versusResult(0))
  await search()
  await screen.findByText('Round 1 / 2')
  await click('map')
  await waitFor(() => expect(button('Guess').disabled).toBe(false))
  vi.useFakeTimers()
  await act(async () => fireEvent.click(button('Guess')))
  screen.getByText('(12)')
  await act(async () => vi.advanceTimersByTimeAsync(11_000))
  screen.getByText('Round 1 / 2')
  await act(async () => vi.advanceTimersByTimeAsync(1_500))
  screen.getByText('Round 2 / 2')
})

test('the game ends when the opponent leaves, and when they never come', async () => {
  vi.mocked(api.searchOpponent).mockResolvedValue(versusGame)
  vi.mocked(api.sendGuess).mockResolvedValueOnce(versusResult(0))
  await search()
  await screen.findByText('Round 1 / 2')
  await playRound()
  const end = { outcome: 'won', forfeit: true, opponentScore: 60 } as const
  vi.mocked(api.startRound).mockResolvedValueOnce({ end })
  await user.click(await screen.findByRole('button', { name: /^Next round/ }))
  await screen.findByText('Bob left the game.')
  vi.mocked(api.startRound).mockResolvedValueOnce({ cancelled: true })
  await click('Find another opponent')
  expect((await screen.findByRole('alert')).textContent).toMatch(/did not come/)
})

test('leaving a game against someone tells the server', async () => {
  vi.mocked(api.searchOpponent).mockResolvedValue(versusGame)
  await search()
  await screen.findByText('Round 1 / 2')
  await click('Menu')
  screen.getByText(/^Your opponent wins if you leave/)
  await click('Leave game')
  expect(api.leaveVersus).toHaveBeenCalledWith('versus-1')
  await screen.findByRole('button', { name: 'Play' })
})

test('the history tells the kinds of games apart', async () => {
  const past = {
    mode: 'find',
    timed: true,
    scoring: 'mixed',
    startedAt: '2027-01-13T12:00:00Z',
    score: 500,
    rounds: [result(0)],
  } as const
  vi.mocked(api.fetchHistory).mockResolvedValue([
    { ...past, id: '1', rounds: [...past.rounds] },
    { ...past, id: '2', rounds: [...past.rounds], challengeId: 'c' },
    {
      ...past,
      id: '3',
      rounds: [...past.rounds],
      versus: { opponent: 'Bob', outcome: 'lost', opponentScore: 700 },
    },
  ])
  render(<App />)
  await click('Your games')
  await screen.findByText('Classic')
  screen.getByText('Challenge')
  screen.getByText('Versus')
  screen.getByText(/^against Bob/)
  screen.getByText('Lost · 500 – 700')
  expect(await audit()).toEqual([])
})

test('the leaderboards also rank wins against others', async () => {
  vi.mocked(api.fetchLeaderboards).mockResolvedValue([])
  vi.mocked(api.fetchVersusLeaderboards).mockResolvedValue(
    boards([{ rank: 1, name: 'Bob', wins: 7, games: 9, isMe: false }]),
  )
  render(<App />)
  await click('Leaderboards')
  await choose('Versus')
  await screen.findByText('1. Bob')
  screen.getByText('of 9 games')
  screen.getByText(/^The number of games won/)
})

test('the games of a challenge are together in the history', async () => {
  const past = {
    mode: 'find',
    category: 'administrative',
    timed: true,
    scoring: 'mixed',
    startedAt: '2027-01-13T12:00:00Z',
    challengeId: 'c',
    rounds: [],
  } as const
  vi.mocked(api.fetchHistory).mockResolvedValue([
    { ...past, id: '2', rounds: [], difficulty: 'medium', score: 450 },
    { ...past, id: '1', rounds: [], difficulty: 'easy', score: 850 },
  ])
  render(<App />)
  await click('Your games')
  const total = await screen.findByText('1,300 / 5,000')
  screen.getByText('From names · Administrative · up to Medium')
  const challenge = total.closest('details') as HTMLElement
  const games = [...challenge.querySelectorAll('details')]
  expect(games.map((g) => g.textContent)).toEqual([
    'Game 1 / 5 · Easy850 / 1,000',
    'Game 2 / 5 · Medium450 / 1,000700 needed',
  ])
  expect(await audit()).toEqual([])
})
