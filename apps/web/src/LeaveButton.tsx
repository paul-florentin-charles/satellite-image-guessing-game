import { useRef } from 'react'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { t } from './language.ts'

interface Props {
  texts: { leave: string; stay: string; leaveNow: string; leaveHelp: string }
  onLeave: () => void
}

/** Asks first, and says whether one can go on from there later. */
export function LeaveButton({ texts, onLeave }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()}>
        {t.menu}
      </button>
      <ConfirmDialog
        ref={dialog}
        title={texts.leave}
        cancel={texts.stay}
        confirm={texts.leaveNow}
        onConfirm={onLeave}
      >
        {texts.leaveHelp}
      </ConfirmDialog>
    </>
  )
}
