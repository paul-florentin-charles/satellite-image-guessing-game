import { Avatar } from './Avatar.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { DropDown } from './DropDown.tsx'
import { t } from './language.ts'
import { SignOutButton } from './SignOutButton.tsx'

interface Props {
  name: string
  avatar: string | undefined
  onShowProfile: () => void
  onSignOut: () => void
}

/** The name of the player, which opens what they can do with their account. */
export function AccountMenu({ name, avatar, onShowProfile, onSignOut }: Props) {
  return (
    <DropDown
      className="with-symbol account-button"
      button={
        <>
          <Avatar name={name} avatar={avatar} />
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
