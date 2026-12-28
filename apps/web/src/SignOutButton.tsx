import { useRef } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { ConfirmDialog } from './ConfirmDialog.tsx'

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
        Sign out
      </button>
      <ConfirmDialog
        ref={dialog}
        title="Sign out?"
        cancel="Stay signed in"
        confirm="Sign out now"
        onConfirm={onSignOut}
      >
        Your games stay saved. Sign in again to see them.
      </ConfirmDialog>
    </>
  )
}
