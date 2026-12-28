import { ButtonIcon } from './ButtonIcon.tsx'
import { DropDown } from './DropDown.tsx'
import { t } from './language.ts'
import { SignOutButton } from './SignOutButton.tsx'

interface Props {
  name: string
  onShowProfile: () => void
  onSignOut: () => void
}

/** The name of the player, which opens what they can do with their account. */
export function AccountMenu({ name, onShowProfile, onSignOut }: Props) {
  return (
    <DropDown
      className="with-symbol account-button"
      button={
        <>
          <span className="avatar" aria-hidden="true">
            {[...name][0]?.toUpperCase()}
          </span>
          <span className="account-name">{name}</span>
          <ButtonIcon name="down" />
        </>
      }
    >
      {(close) => (
        <>
          <button type="button" className="with-symbol" onClick={onShowProfile}>
            <ButtonIcon name="user" />
            {t.account.profile}
          </button>
          <SignOutButton
            onSignOut={() => {
              close()
              onSignOut()
            }}
          />
        </>
      )}
    </DropDown>
  )
}
