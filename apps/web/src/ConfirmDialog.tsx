import { type ReactNode, type RefObject, useId } from 'react'

interface Props {
  /** To open it, with showModal(). */
  ref: RefObject<HTMLDialogElement | null>
  title: string
  children: ReactNode
  cancel: string
  confirm: string
  danger?: boolean
  onConfirm: () => void
}

/** Asks before something that cannot be taken back. */
export function ConfirmDialog(props: Props) {
  const { ref, title, children, cancel, confirm, danger, onConfirm } = props
  const id = useId()
  return (
    <dialog ref={ref} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
      <form method="dialog">
        <button type="submit" className="primary">
          {cancel}
        </button>
        <button
          type="submit"
          className={danger ? 'danger' : undefined}
          onClick={onConfirm}
        >
          {confirm}
        </button>
      </form>
    </dialog>
  )
}
