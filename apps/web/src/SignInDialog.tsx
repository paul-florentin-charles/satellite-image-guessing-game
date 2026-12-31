import { useEffect, useId, useRef } from 'react'
import { t } from './language.ts'

interface Props {
  canSignIn: boolean
  onSignIn: () => void
  onClose: () => void
}

/** For guests who want to play against others. */
export function SignInDialog({ canSignIn, onSignIn, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()

  useEffect(() => {
    // Opening an open dialog is an error, and effects can run twice.
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  return (
    <dialog ref={dialog} aria-labelledby={id} onClose={onClose}>
      <h2 id={id}>{t.versus.signIn}</h2>
      <p>{canSignIn ? t.versus.signInHelp : t.versus.noSignIn}</p>
      <form method="dialog">
        <button type="submit">{t.back}</button>
        {canSignIn && (
          <button type="submit" className="primary" onClick={onSignIn}>
            {t.home.signIn} {t.home.withGoogle}
          </button>
        )}
      </form>
    </dialog>
  )
}
