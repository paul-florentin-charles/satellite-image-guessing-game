import { AVATARS, type AvatarDrawing } from '@game/core'
import type { ReactNode } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'

/** Drawn for the game, on a 48 x 48 grid that is shown as a circle. */
const DRAWINGS: Record<AvatarDrawing, ReactNode> = {
  mountain: (
    <>
      <path fill="#bfe0f2" d="M0 0h48v48H0z" />
      <path fill="#9db7cf" d="M-4 38 12 18l10 12 6-7 24 17v8H-4z" />
      <path fill="#6484a3" d="M6 42 27 11l21 31z" />
      <path fill="#fff" d="m27 11 7 10.5-4-1.5-3 4-3-4-4 1.5z" />
      <path fill="#7fb58a" d="M0 39q12-5 24-1t24-1v11H0z" />
    </>
  ),
  volcano: (
    <>
      <path fill="#fbd9c0" d="M0 0h48v48H0z" />
      <g fill="#b9a7ad">
        <circle cx="25" cy="9" r="5" />
        <circle cx="31" cy="6" r="5" />
        <circle cx="19" cy="6" r="4" />
      </g>
      <path fill="#80565a" d="M3 44 19 18h10l16 26z" />
      <path fill="#f2703f" d="M19 18h10l3 5-2 6-3-5-2 11-3-10-3 4-2-6z" />
      <path fill="#5f7f63" d="M0 40q12-4 24 0t24 0v8H0z" />
    </>
  ),
  island: (
    <>
      <path fill="#c5ecf5" d="M0 0h48v48H0z" />
      <circle cx="36" cy="12" r="5" fill="#fbd15b" />
      <path fill="#4fb0cf" d="M0 31h48v17H0z" />
      <path fill="#f1d79a" d="M7 36q17-12 34 0z" />
      <path
        fill="none"
        stroke="#9a6b43"
        strokeWidth="2.5"
        d="M23 32q-1-9 2-17"
      />
      <path
        fill="#3f9a62"
        d="M25 15q-8-5-13 2 7-2 13-2-8 1-9 9 5-6 9-9 1 6 7 9 0-7-7-9 7-1 12 3-3-8-12-3"
      />
      <path
        fill="none"
        stroke="#d8f2f8"
        strokeWidth="1.5"
        d="M6 41q4-2 8 0t8 0 8 0 8 0"
      />
    </>
  ),
  desert: (
    <>
      <path fill="#fde6bd" d="M0 0h48v48H0z" />
      <circle cx="13" cy="13" r="5" fill="#f5a44e" />
      <path fill="#eebd74" d="M0 31q14-10 27-2t21-3v22H0z" />
      <path fill="#d99a50" d="M0 39q16-8 30-1t18-2v12H0z" />
      <path
        fill="none"
        stroke="#4f8f63"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M32 38V16M32 31h-6v-7M32 28h6v-7"
      />
    </>
  ),
  forest: (
    <>
      <path fill="#dcefd2" d="M0 0h48v48H0z" />
      <path
        fill="#8dbd8c"
        d="m10 12 7 12h-4l6 10H1l6-10H3zM39 10l7 12h-4l6 12H30l6-12h-4z"
      />
      <path fill="#7a5a42" d="M22 36h4v8h-4z" />
      <path fill="#3b7f57" d="m24 7 8 12h-4l7 10h-4l6 9H11l6-9h-4l7-10h-4z" />
      <path fill="#a8cf8d" d="M0 41q12-4 24 0t24 0v7H0z" />
    </>
  ),
  river: (
    <>
      <path fill="#cfe9f5" d="M0 0h48v48H0z" />
      <path fill="#a7bccb" d="m0 19 10-9 9 9 9-12 20 14v4H0z" />
      <path fill="#8fc07f" d="M0 18h48v30H0z" />
      <path
        fill="#4d9fd0"
        d="M24 18q-9 5 0 9 11 5-10 21h22q10-14-5-21-9-5-3-9z"
      />
      <g fill="#4c8a5b">
        <circle cx="8" cy="31" r="4" />
        <circle cx="41" cy="29" r="4" />
      </g>
    </>
  ),
  sea: (
    <>
      <path fill="#cdeaf7" d="M0 0h48v48H0z" />
      <path fill="#fff" d="M25 7q11 9 11 20H25zM22 11v16H12q2-10 10-16" />
      <path fill="#8a5a3c" d="M9 29h30q-3 8-8 8H17q-5 0-8-8" />
      <path fill="#3b8dbd" d="M0 36q4-3 8 0t8 0 8 0 8 0 8 0 8 0v12H0z" />
      <path fill="#2a6f9e" d="M0 42q4-3 8 0t8 0 8 0 8 0 8 0 8 0v6H0z" />
    </>
  ),
  city: (
    <>
      <path fill="#d9d5f3" d="M0 0h48v48H0z" />
      <path fill="#a9a4d6" d="M4 22h9v26H4zM34 18h10v30H34z" />
      <path fill="#6b66a8" d="M11 28h10v20H11zM20 12l5-4 5 4v36H20z" />
      <path fill="#524d8c" d="M29 25h10v23H29z" />
      <path
        fill="#ffe08a"
        d="M14 32h2v2h-2zM14 37h2v2h-2zM23 16h2v2h-2zM26 22h2v2h-2zM23 28h2v2h-2zM26 34h2v2h-2zM32 29h2v2h-2zM35 34h2v2h-2zM32 39h2v2h-2z"
      />
    </>
  ),
  monument: (
    <>
      <path fill="#fbe3c8" d="M0 0h48v48H0z" />
      <circle cx="37" cy="12" r="4" fill="#f2975a" />
      <path fill="#e0b36c" d="m34 20 16 19H19z" />
      <path fill="#c6924a" d="m34 20 16 19H37z" />
      <path fill="#edc580" d="M18 13 39 39H-3z" />
      <path fill="#cf9c53" d="m18 13 21 26H23z" />
      <path fill="#f3d79f" d="M0 38h48v10H0z" />
    </>
  ),
  'ancient-city': (
    <>
      <path fill="#cfe6ee" d="M0 0h48v48H0z" />
      <path fill="#b9c98f" d="M0 37q24-7 48 0v11H0z" />
      <path fill="#f6efe2" d="m24 9 17 9v3H7v-3z" />
      <path fill="#d9cbb3" d="M10 21h28v3H10z" />
      <path
        fill="#f6efe2"
        d="M11 24h4v13h-4zM18 24h4v13h-4zM26 24h4v13h-4zM33 24h4v13h-4z"
      />
      <path fill="#d9cbb3" d="M8 36h32v3H8zM6 39h36v3H6z" />
    </>
  ),
  battle: (
    <>
      <path fill="#f3d3cf" d="M0 0h48v48H0z" />
      <g stroke="#7d8794" strokeWidth="3" strokeLinecap="round">
        <path d="m9 9 30 30M39 9 9 39" />
      </g>
      <g stroke="#8a5a3c" strokeWidth="3" strokeLinecap="round">
        <path d="m32 39 7-7M16 39l-7-7" />
      </g>
      <path
        fill="#b64a4a"
        d="M24 11q6 4 11 3 1 17-11 23Q12 31 13 14q5 1 11-3"
      />
      <path
        fill="#f2cf74"
        d="m24 17 2 5h5l-4 3.5 1.5 5-4.5-3-4.5 3 1.5-5-4-3.5h5z"
      />
    </>
  ),
  landmark: (
    <>
      <path fill="#cfe0d5" d="M0 0h48v48H0z" />
      <path fill="#f4e3bd" d="m7 13 11-3 12 3 11-3v25l-11 3-12-3-11 3z" />
      <path fill="#e5cd98" d="m18 10 12 3v25l-12-3z" />
      <path
        fill="none"
        stroke="#9a6b43"
        strokeWidth="2"
        strokeDasharray="3 3"
        d="M12 30q5-9 11-4t9-6"
      />
      <path
        stroke="#c0453f"
        strokeWidth="3"
        strokeLinecap="round"
        d="m32 15 5 5M37 15l-5 5"
      />
    </>
  ),
}

interface Props {
  /** Shows its first letter without a picture. Left out for the unknown. */
  name?: string | undefined
  /** A drawing, or the address of a photo. */
  avatar?: string | undefined
}

/** Always beside words that say the same. */
export function Avatar({ name, avatar }: Props) {
  const drawing = AVATARS.find((a) => a === avatar)
  return (
    <span className={`avatar${avatar ? ' drawn' : ''}`} aria-hidden="true">
      {drawing ? (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          {DRAWINGS[drawing]}
        </svg>
      ) : avatar ? (
        <img src={avatar} alt="" />
      ) : (
        ([...(name ?? '')][0]?.toUpperCase() ?? <ButtonIcon name="user" />)
      )}
    </span>
  )
}
