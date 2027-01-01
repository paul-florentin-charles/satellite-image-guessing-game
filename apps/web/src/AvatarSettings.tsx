import { AVATARS, type Me } from '@game/core'
import { useRef, useState } from 'react'
import { Avatar } from './Avatar.tsx'
import { saveProfile } from './api.ts'
import { ButtonIcon } from './ButtonIcon.tsx'
import { t } from './language.ts'
import { readPhoto } from './photo.ts'

interface Props {
  /** Of a player who is signed in. */
  me: Me
  onSaved: (me: Me) => void
}

/** Chooses a drawing or a photo. Each choice is saved at once. */
export function AvatarSettings({ me, onSaved }: Props) {
  const file = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()
  const name = me.nickname ?? me.name ?? ''
  const current = me.avatar ?? ''
  const isPhoto = current.startsWith('data:')

  async function save(avatar: string) {
    if (busy || avatar === current) return
    setBusy(true)
    setError(undefined)
    try {
      onSaved(await saveProfile({ avatar }))
    } catch {
      setError(t.errors.other)
    } finally {
      setBusy(false)
    }
  }

  async function choosePhoto(chosen: File | undefined) {
    if (!chosen) return
    const photo = await readPhoto(chosen).catch(() => undefined)
    if (photo) await save(photo)
    else setError(t.account.badPhoto)
  }

  const choice = (avatar: string, label: string) => (
    <button
      key={label}
      type="button"
      className="avatar-choice"
      aria-pressed={avatar === current}
      aria-label={label}
      title={label}
      onClick={() => save(avatar)}
    >
      <Avatar name={name} avatar={avatar} />
      {avatar === current && (
        <span className="avatar-check">
          <ButtonIcon name="check" />
        </span>
      )}
    </button>
  )

  return (
    <section className="avatar-settings" aria-labelledby="avatar-title">
      <div className="avatar-current">
        <Avatar name={name} avatar={current} />
      </div>
      <h2 id="avatar-title">{t.account.picture}</h2>
      <small>
        {me.listed ? t.account.pictureShown : t.account.pictureHidden}
      </small>
      <div className="avatar-choices">
        {choice('', t.account.initial)}
        {AVATARS.map((drawing) => choice(drawing, t.categories[drawing]))}
        {isPhoto && choice(current, t.account.ownPhoto)}
      </div>
      <button
        type="button"
        className="with-symbol"
        disabled={busy}
        onClick={() => file.current?.click()}
      >
        <ButtonIcon name="image" />
        {t.account.choosePhoto}
      </button>
      <input
        ref={file}
        type="file"
        accept="image/*"
        hidden
        data-testid="photo"
        onChange={(event) => {
          choosePhoto(event.target.files?.[0])
          // So that the same file can be chosen again.
          event.target.value = ''
        }}
      />
      {error && <p role="alert">{error}</p>}
    </section>
  )
}
