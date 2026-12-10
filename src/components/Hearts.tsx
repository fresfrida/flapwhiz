import { LIVES } from '../config/game.ts'
import { Heart } from './art/Heart'

export function Hearts({ lives }: { lives: number }) {
  return (
    <div className="hearts" role="img" aria-label={`${lives} of ${LIVES} lives left`}>
      {Array.from({ length: LIVES }, (_, i) => <Heart key={i} full={i < lives} />)}
    </div>
  )
}
