import { MAX_NAME_LENGTH, type Me } from '@game/core'
import { type SubmitEvent, useState } from 'react'
import { saveProfile } from './api.ts'
import { t } from './language.ts'
import { RichText } from './RichText.tsx'

interface Props {
  /** Of a player who is signed in. */
  me: Me
  onSaved: (me: Me) => void
  /** Of the profile, which has the title and the border. */
  inSection?: boolean
}

/**
 * Asks whether, and under which name, to appear on the leaderboards. Nobody
 * is shown before answering.
 */
export function LeaderboardSettings({ me, onSaved, inSection }: Props) {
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

  const show = (event: SubmitEvent) => {
    event.preventDefault()
    save(true)
  }

  return (
    <form className={inSection ? 'listing-fields' : 'listing'} onSubmit={show}>
      {!inSection && (
        <h2>
          {me.listed === undefined ? t.leaderboards.join : t.home.leaderboards}
        </h2>
      )}
      <p role="status">
        {me.listed === undefined ? (
          t.leaderboards.joinHelp
        ) : me.listed ? (
          <RichText>
            {t.leaderboards.shown(me.nickname ?? me.name ?? '')}
          </RichText>
        ) : (
          t.leaderboards.hidden
        )}
      </p>
      <label>
        {t.leaderboards.nickname}
        <input
          type="text"
          value={nickname}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => setNickname(event.target.value)}
        />
      </label>
      <small>
        <RichText>{t.leaderboards.googleName(me.name ?? '')}</RichText>
      </small>
      <div className="actions">
        <button
          type="button"
          disabled={busy || (me.listed === false && unchanged)}
          onClick={() => save(false)}
        >
          {me.listed ? t.leaderboards.hide : t.leaderboards.stayHidden}
        </button>
        <button
          type="submit"
          className="primary"
          disabled={busy || (me.listed === true && unchanged)}
        >
          {t.leaderboards.show(shownName ?? '')}
        </button>
      </div>
      {failed && <p role="alert">{t.errors.other}</p>}
    </form>
  )
}
