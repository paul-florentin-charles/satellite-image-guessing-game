import type { Me } from '@game/core'
import { useRef, useState } from 'react'
import { deleteAccount, signOut } from './api.ts'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  me: Me
  onChanged: (me: Me) => void
  /** Signed out, or the account no longer exists. */
  onLeft: () => void
  onBack: () => void
}

export function Profile({ me, onChanged, onLeft, onBack }: Props) {
  const [message, setMessage] = useState<string>()
  const [busy, setBusy] = useState(false)
  const deleteDialog = useRef<HTMLDialogElement>(null)

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setMessage(undefined)
    try {
      await action()
    } catch {
      setMessage('That did not work. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="menu">
      <Toggles />
      <h1>Your profile</h1>
      <LeaderboardSettings me={me} onSaved={onChanged} />
      {message && <p role="alert">{message}</p>}
      <div className="actions">
        <button
          type="button"
          disabled={busy}
          onClick={() => run(async () => signOut().then(onLeft))}
        >
          Sign out
        </button>
        <button
          type="button"
          className="danger"
          disabled={busy}
          onClick={() => deleteDialog.current?.showModal()}
        >
          Delete account
        </button>
        <button type="button" className="primary" onClick={onBack}>
          Menu
        </button>
      </div>
      <dialog ref={deleteDialog} aria-labelledby="delete-title">
        <h2 id="delete-title">Delete your account?</h2>
        <p>Your name, email and all your games are deleted for good.</p>
        <form method="dialog">
          <button type="submit">Keep it</button>
          <button
            type="submit"
            className="danger"
            onClick={() => run(async () => deleteAccount().then(onLeft))}
          >
            Delete for good
          </button>
        </form>
      </dialog>
    </main>
  )
}
