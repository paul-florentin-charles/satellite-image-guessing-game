import {
  outcomeOf,
  ROUNDS_PER_VERSUS,
  VERSUS_SECONDS,
  type VersusEnd,
} from '@game/core'

/** Lets a guess sent as the countdown ends still arrive in time. */
export const GRACE_SECONDS = 5

/** In milliseconds. */
export const VERSUS_TIMES = {
  /** Then the browser asks again, before anything in between gives up. */
  search: 25_000,
  /** For the opponent to load the first image. Then the game is off. */
  arrival: 30_000,
  /** For the opponent to go on. Then the round starts without them. */
  ready: 20_000,
  /** After that, whoever has not answered has no guess. */
  round: (VERSUS_SECONDS + GRACE_SECONDS + 1) * 1000,
  /** With no sign of either player between two rounds. */
  idle: 60_000,
  /** The result stays available, for a player who comes back late. */
  over: 300_000,
}

/** What only the database can do. */
interface Storage {
  /** Saves a game for each player, and returns their ids in that order. */
  create: (players: [string, string], key: string) => Promise<[string, string]>
  startRound: (gameIds: string[], round: number) => Promise<Date>
  /** Without a guess, unless there is already an answer. */
  skipRound: (gameId: string, round: number) => Promise<void>
  score: (gameId: string) => Promise<number>
  finish: (ends: { gameId: string; end: VersusEnd }[]) => Promise<void>
}

interface Seat {
  gameId: string
  /** For the current round. */
  ready: boolean
  answered: boolean
  left: boolean
  end?: VersusEnd
}

interface Match {
  seats: [Seat, Seat]
  round: number
  /** Undefined until the clock of the current round runs. */
  startedAt: Date | undefined
  starting: boolean
  state: 'playing' | 'finishing' | 'over' | 'cancelled'
  timer: NodeJS.Timeout | undefined
  /** Called at every change. */
  waiting: Set<() => void>
}

interface Seated {
  gameId: string
  opponentId: string
}

interface Searching {
  playerId: string
  key: string
  settle: (seated: Seated | Promise<Seated> | undefined) => void
}

export type VersusRound =
  { startedAt: Date } | { end: VersusEnd } | { cancelled: true }

/**
 * Brings two players together, and keeps them in the same round: it starts for
 * both at once, and neither learns the answer before both have guessed. In
 * memory, so games that are being played end with the server, and all players
 * need to be on the same one.
 */
export function createVersus(storage: Storage, times = VERSUS_TIMES) {
  let searching: Searching[] = []
  const matches = new Map<string, Match>()

  const seatOf = (match: Match, gameId: string) =>
    match.seats.find((s) => s.gameId === gameId)

  function setTimer(match: Match, ms: number, action: () => unknown) {
    clearTimeout(match.timer)
    match.timer = setTimeout(async () => {
      try {
        await action()
      } catch (error) {
        console.error(error)
        cancel(match)
      }
    }, ms)
  }

  /** Resolves once this is the case. */
  const until = (match: Match, isTrue: () => boolean) =>
    new Promise<void>((resolve) => {
      const check = () => {
        if (!isTrue()) return
        match.waiting.delete(check)
        resolve()
      }
      match.waiting.add(check)
      check()
    })

  const announce = (match: Match) => {
    for (const check of [...match.waiting]) check()
  }

  const isOver = ({ state }: Match) => state === 'over' || state === 'cancelled'

  function close(match: Match, state: 'over' | 'cancelled') {
    match.state = state
    setTimer(match, times.over, () => {
      for (const { gameId } of match.seats) matches.delete(gameId)
    })
    // Nothing is lost if the server stops before.
    match.timer?.unref()
    announce(match)
  }

  /** Counts for nobody. */
  const cancel = (match: Match) => close(match, 'cancelled')

  async function finish(match: Match) {
    if (match.state !== 'playing') return
    const [first, second] = match.seats
    if (first.left && second.left) return cancel(match)
    clearTimeout(match.timer)
    match.state = 'finishing'
    try {
      const scores = await Promise.all(
        match.seats.map((s) => storage.score(s.gameId)),
      )
      const forfeit = first.left || second.left
      match.seats.forEach((seat, i) => {
        const own = scores[i] ?? 0
        const opponentScore = scores[1 - i] ?? 0
        const outcome = !forfeit
          ? outcomeOf(own, opponentScore)
          : seat.left
            ? 'lost'
            : 'won'
        seat.end = { outcome, forfeit, opponentScore }
      })
      await storage.finish(
        match.seats.flatMap(({ gameId, end }) => (end ? { gameId, end } : [])),
      )
      close(match, 'over')
    } catch (error) {
      cancel(match)
      throw error
    }
  }

  /** Both have answered, or never will. */
  async function endRound(match: Match) {
    if (
      match.round === ROUNDS_PER_VERSUS - 1 ||
      match.seats.some((s) => s.left)
    ) {
      return finish(match)
    }
    match.round++
    match.startedAt = undefined
    match.starting = false
    for (const seat of match.seats) {
      seat.ready = false
      seat.answered = false
    }
    setTimer(match, times.idle, () => cancel(match))
    announce(match)
  }

  /** Whoever is still missing loses time, or the game. */
  async function timeOut(match: Match, round: number) {
    for (const seat of match.seats) {
      if (seat.answered) continue
      if (!seat.ready) seat.left = true
      await storage.skipRound(seat.gameId, round)
    }
    // The last answer may have arrived in the meantime.
    if (match.round === round && match.state === 'playing') {
      await endRound(match)
    }
  }

  async function startRound(match: Match) {
    if (match.starting || match.state !== 'playing') return
    match.starting = true
    clearTimeout(match.timer)
    const { round } = match
    match.startedAt = await storage.startRound(
      match.seats.map((s) => s.gameId),
      round,
    )
    // Unless someone left right then.
    if (match.state !== 'playing') return
    setTimer(match, times.round, () => timeOut(match, round))
    announce(match)
  }

  async function seat(players: [string, string], key: string) {
    const gameIds = await storage.create(players, key)
    const empty = { ready: false, answered: false, left: false }
    const match: Match = {
      seats: [
        { gameId: gameIds[0], ...empty },
        { gameId: gameIds[1], ...empty },
      ],
      round: 0,
      startedAt: undefined,
      starting: false,
      state: 'playing',
      timer: undefined,
      waiting: new Set(),
    }
    for (const id of gameIds) matches.set(id, match)
    setTimer(match, times.arrival, () => cancel(match))
    return gameIds
  }

  return {
    /**
     * Waits for someone who wants the same game, given by the key. Undefined
     * when nobody came for a while.
     */
    search(
      playerId: string,
      key: string,
      signal?: AbortSignal,
    ): Promise<Seated | undefined> {
      // A second search takes the place of the first.
      for (const s of searching) {
        if (s.playerId === playerId) s.settle(undefined)
      }
      const other = searching.find((s) => s.key === key)
      if (other) {
        const seating = seat([other.playerId, playerId], key)
        other.settle(
          seating.then(([gameId]) => ({ gameId, opponentId: playerId })),
        )
        return seating.then(([, gameId]) => ({
          gameId,
          opponentId: other.playerId,
        }))
      }
      return new Promise((resolve) => {
        const own: Searching = {
          playerId,
          key,
          settle: (seated) => {
            clearTimeout(timeout)
            searching = searching.filter((s) => s !== own)
            resolve(seated)
          },
        }
        const timeout = setTimeout(() => own.settle(undefined), times.search)
        searching.push(own)
        signal?.addEventListener('abort', () => own.settle(undefined))
      })
    },

    /** Resolves once the round starts for both. Undefined if unknown. */
    async ready(
      gameId: string,
      round: number,
    ): Promise<VersusRound | undefined> {
      const match = matches.get(gameId)
      const own = match && seatOf(match, gameId)
      if (!own) return undefined
      if (!isOver(match) && match.round === round && !own.ready) {
        own.ready = true
        if (match.seats.every((s) => s.ready)) await startRound(match)
        else if (!match.starting && round > 0) {
          setTimer(match, times.ready, () => startRound(match))
        }
      }
      await until(
        match,
        () =>
          isOver(match) ||
          match.round !== round ||
          match.startedAt !== undefined,
      )
      if (own.end) return { end: own.end }
      if (match.state === 'cancelled') return { cancelled: true }
      return match.startedAt && match.round === round
        ? { startedAt: match.startedAt }
        : undefined
    },

    /**
     * After an answer is saved: resolves once both have answered, with the end
     * if that was the last round. False if the game is unknown.
     */
    async answered(
      gameId: string,
      round: number,
    ): Promise<{ end?: VersusEnd } | false> {
      const match = matches.get(gameId)
      const own = match && seatOf(match, gameId)
      if (!own) return false
      if (match.round === round && match.state === 'playing') {
        own.answered = true
        if (match.seats.every((s) => s.answered || s.left)) {
          await endRound(match)
        }
      }
      await until(match, () => isOver(match) || match.round > round)
      return own.end ? { end: own.end } : {}
    },

    /** Gives up. The opponent wins, but can still answer the current round. */
    async leave(gameId: string) {
      const match = matches.get(gameId)
      const own = match && seatOf(match, gameId)
      if (!own || match.state !== 'playing') return
      own.left = true
      if (match.round === 0 && !match.starting) return cancel(match)
      const playing = match.seats.some((s) => !s.left && !s.answered)
      if (!match.starting || !playing) await finish(match)
    },

    /** Lets everyone who waits go, so that the server can stop. */
    stop() {
      for (const s of searching) s.settle(undefined)
      for (const match of new Set(matches.values())) {
        if (!isOver(match)) cancel(match)
        clearTimeout(match.timer)
      }
    },
  }
}
