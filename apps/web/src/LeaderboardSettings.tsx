import { MAX_NAME_LENGTH, type Me } from '@game/core'
import { type FormEvent, useState } from 'react'
import { saveProfile } from './api.ts'

interface Props {
  /** Of a player who is signed in. */
  me: Me
  onSaved: (me: Me) => void
}

/**
 * Asks whether, and under which name, to appear on the leaderboards. Nobody
 * is shown before answering.
 */
export function LeaderboardSettings({ me, onSaved }: Props) {
  const [nickname, setNickname] = useState(me.nickname ?? '')
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const shownName = nickname.trim() || me.name
  const unchanged = nickname.trim() === (me.nickname ?? '')

  async function save(listed: boolean) {
    setBusy(true)
    setFailed(false)
    try {
      const saved = await saveProfile({ nickname, listed })
      setNickname(saved.nickname ?? '')
      onSaved(saved)
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  const show = (event: FormEvent) => {
    event.preventDefault()
    save(true)
  }

  return (
    <form className="listing" onSubmit={show}>
      <h2>
        {me.listed === undefined ? 'Join the leaderboards?' : 'Leaderboards'}
      </h2>
      <p role="status">
        {me.listed === undefined ? (
          'Everyone can see them. You are not on them unless you choose to be.'
        ) : me.listed ? (
          <>
            Everyone can see your best scores, under the name{' '}
            <strong>{me.nickname ?? me.name}</strong>.
          </>
        ) : (
          'You are hidden: nobody sees your scores.'
        )}
      </p>
      <label>
        Nickname (optional)
        <input
          type="text"
          value={nickname}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => setNickname(event.target.value)}
        />
      </label>
      <small>
        Without a nickname, your Google name is shown:{' '}
        <strong>{me.name}</strong>
      </small>
      <div className="actions">
        <button
          type="button"
          disabled={busy || (me.listed === false && unchanged)}
          onClick={() => save(false)}
        >
          {me.listed ? 'Hide me' : 'Stay hidden'}
        </button>
        <button
          type="submit"
          className="primary"
          disabled={busy || (me.listed === true && unchanged)}
        >
          Show me as “{shownName}”
        </button>
      </div>
      {failed && <p role="alert">That did not work. Please try again.</p>}
    </form>
  )
}
