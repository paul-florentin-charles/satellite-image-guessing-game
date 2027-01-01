import type { Me } from '@game/core'
import { useRef, useState } from 'react'
import { AvatarSettings } from './AvatarSettings.tsx'
import { deleteAccount, signOut } from './api.ts'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { t } from './language.ts'
import { MenuButton } from './MenuButton.tsx'
import { Screen } from './Screen.tsx'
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
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const deleteDialog = useRef<HTMLDialogElement>(null)

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setFailed(false)
    try {
      await action()
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Screen className="menu" title={t.account.profile}>
      <Toggles withTimeLimits />
      <h1>{t.account.profile}</h1>
      <AvatarSettings me={me} onSaved={onChanged} />
      <LeaderboardSettings me={me} onSaved={onChanged} />
      {failed && <p role="alert">{t.errors.other}</p>}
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
          {t.account.delete}
        </button>
        <MenuButton primary onClick={onBack} />
      </div>
      <ConfirmDialog
        ref={deleteDialog}
        title={t.account.confirmDelete}
        cancel={t.account.keep}
        confirm={t.account.deleteNow}
        danger
        onConfirm={() => run(async () => deleteAccount().then(onLeft))}
      >
        {t.account.deleteHelp}
      </ConfirmDialog>
    </Screen>
  )
}
