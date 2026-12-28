import { LANGUAGES } from '@game/core'
import { ButtonIcon } from './ButtonIcon.tsx'
import { DropDown } from './DropDown.tsx'
import { forgetData } from './data.ts'
import { LANGUAGE_NAMES, language, setLanguage, t } from './language.ts'

export function LanguageButton() {
  return (
    <DropDown
      className="icon-button"
      label={t.language}
      button={<ButtonIcon name="language" />}
    >
      {(close) =>
        LANGUAGES.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            aria-current={l === language}
            onClick={() => {
              // It has the names of places.
              forgetData()
              setLanguage(l)
              close()
            }}
          >
            {LANGUAGE_NAMES[l]}
          </button>
        ))
      }
    </DropDown>
  )
}
