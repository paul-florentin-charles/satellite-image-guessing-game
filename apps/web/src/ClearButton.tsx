import { useRef, useState } from 'react'
import { clearHistory } from './api.ts'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { forgetData } from './data.ts'
import { t } from './language.ts'
import { forgetProgress } from './memory.ts'
import { RichText } from './RichText.tsx'

/** Deletes all games of the player, after a warning. */
export function ClearButton({ onCleared }: { onCleared: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, setState] = useState<'busy' | 'failed'>()

  async function clear() {
    setState('busy')
    try {
      await clearHistory()
      forgetProgress()
      forgetData()
      onCleared()
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="clear">
      {state === 'failed' && <p role="alert">{t.errors.other}</p>}
      <button
        type="button"
        className="danger"
        disabled={state === 'busy'}
        onClick={() => dialog.current?.showModal()}
      >
        {t.clear.button}
      </button>
      <ConfirmDialog
        ref={dialog}
        title={t.clear.title}
        cancel={t.clear.keep}
        confirm={t.clear.now}
        danger
        onConfirm={clear}
      >
        <RichText>{t.clear.help}</RichText>
      </ConfirmDialog>
    </div>
  )
}
