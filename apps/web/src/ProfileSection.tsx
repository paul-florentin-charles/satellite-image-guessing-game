import { type ComponentProps, type ReactNode, useId } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'

interface Props {
  icon: ComponentProps<typeof ButtonIcon>['name']
  title: string
  children: ReactNode
}

/** A card of the profile, about one thing. */
export function ProfileSection({ icon, title, children }: Props) {
  const id = useId()
  return (
    <section className="profile-section" aria-labelledby={id}>
      <h2 id={id} className="with-icon profile-heading">
        <ButtonIcon name={icon} />
        {title}
      </h2>
      {children}
    </section>
  )
}
