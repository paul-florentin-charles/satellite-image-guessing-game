import { useRef } from 'react'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { MenuButton } from './MenuButton.tsx'

interface Props {
  texts: { leave: string; stay: string; leaveNow: string; leaveHelp: string }
  onLeave: () => void
}

/** Asks first, and says whether one can go on from there later. */
export function LeaveButton({ texts, onLeave }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <MenuButton onClick={() => dialog.current?.showModal()} />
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
