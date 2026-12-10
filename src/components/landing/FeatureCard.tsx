import type { ReactNode } from 'react'

interface Props { icon: ReactNode; title: string; text: string }

export function FeatureCard({ icon, title, text }: Props) {
  return (
    <li className="feature">
      <div className="feature__icon" aria-hidden="true">{icon}</div>
      <h3 className="feature__title">{title}</h3>
      <p className="feature__text">{text}</p>
    </li>
  )
}
