import { MAX_NAME_LENGTH } from '@game/core'
import { type FormEvent, useRef, useState } from 'react'
import { deleteAccount, renamePlayer, signOut } from './api.ts'
import { Toggles } from './Toggles.tsx'

interface Props {
  name: string
  onRenamed: (name: string) => void
  /** Signed out, or the account no longer exists. */
  onLeft: () => void
  onBack: () => void
}

export function Profile({ name, onRenamed, onLeft, onBack }: Props) {
  const [draft, setDraft] = useState(name)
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

  const rename = (event: FormEvent) => {
    event.preventDefault()
    run(async () => {
      const saved = await renamePlayer(draft)
      setDraft(saved)
      onRenamed(saved)
      setMessage('Name saved.')
    })
  }

  return (
    <main className="menu">
      <Toggles />
      <h1>Your profile</h1>
      <form className="rename" onSubmit={rename}>
        <label>
          Name
          <input
            type="text"
            value={draft}
            maxLength={MAX_NAME_LENGTH}
            required
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
        <button
          type="submit"
          disabled={busy || !draft.trim() || draft.trim() === name}
        >
          Save
        </button>
      </form>
      {message && <p role="status">{message}</p>}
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
