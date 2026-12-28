import { useRef } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { t } from './language.ts'

interface Props {
  disabled?: boolean
  onSignOut: () => void
}

export function SignOutButton({ disabled, onSignOut }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        type="button"
        className="with-symbol"
        disabled={disabled}
        onClick={() => dialog.current?.showModal()}
      >
        <ButtonIcon name="leave" />
        {t.account.signOut}
      </button>
      <ConfirmDialog
        ref={dialog}
        title={t.account.confirmSignOut}
        cancel={t.account.staySignedIn}
        confirm={t.account.signOutNow}
        onConfirm={onSignOut}
      >
        {t.account.signOutHelp}
      </ConfirmDialog>
    </>
  )
}
