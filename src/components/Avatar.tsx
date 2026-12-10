import type { Skin } from '../../shared/types.ts'
import { SKINS } from '../config/skins.ts'
import type { Phase } from '../game/useGameLoop.ts'
import { Burst } from './art/Burst'
import { Puff } from './art/Puff'
import { UhOhBubble } from './UhOhBubble'

interface Props {
  skin: Skin
  phase: Phase
  ref: React.Ref<HTMLDivElement>
}

/** The player sprite in its lane track. The loop moves the outer element; CSS animates the inner one. */
export function Avatar({ skin, phase, ref }: Props) {
  const info = SKINS[skin]
  return (
    <div className={`avatar-track${phase === 'right' ? ' avatar-track--through' : ''}`} ref={ref}>
      <div className={`avatar avatar--${info.avatar} avatar--${phase}`}>
        <img className="avatar__sprite pixel" src={info.playSprite} alt={info.label} />
      </div>
      {phase === 'right' && <div className="avatar__fx"><Burst /></div>}
      {phase === 'wrong' && <div className="avatar__fx"><Puff /></div>}
      {phase === 'wrong' && <UhOhBubble />}
    </div>
  )
}
