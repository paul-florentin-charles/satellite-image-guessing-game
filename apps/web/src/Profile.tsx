import type { Me } from '@game/core'
import { useRef, useState } from 'react'
import { deleteAccount, signOut } from './api.ts'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { SignOutButton } from './SignOutButton.tsx'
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
        <SignOutButton
          disabled={busy}
          onSignOut={() => run(async () => signOut().then(onLeft))}
        />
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
      <ConfirmDialog
        ref={deleteDialog}
        title="Delete your account?"
        cancel="Keep it"
        confirm="Delete for good"
        danger
        onConfirm={() => run(async () => deleteAccount().then(onLeft))}
      >
        Your name, email and all your games are deleted for good.
      </ConfirmDialog>
    </main>
  )
}
