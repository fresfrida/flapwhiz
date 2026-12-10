import type { Dispatch, SetStateAction } from 'react'
import type { Avatar, GameSettings, Topic } from '../../shared/types.ts'
import { FREE_SKINS, NICKNAME_MAX, PAID_SKINS, TABLE_MAX, TABLE_MIN } from '../config/game.ts'
import { cleanNickname } from '../data/nickname.ts'
import { LOGO, SKINS } from '../config/skins.ts'
import { Lock } from '../components/art/Lock'
import './pick.css'

interface Props {
  settings: GameSettings
  onChange: Dispatch<SetStateAction<GameSettings>>
  nickname: string
  onNicknameChange: (name: string) => void
  onPlay: () => void
}

const AVATARS: Avatar[] = ['bird', 'car']
const AVATAR_LABEL: Record<Avatar, string> = { bird: 'Bird', car: 'Car' }
const TOPICS: { topic: Topic; label: string }[] = [
  { topic: 'multiplication', label: '× Times' },
  { topic: 'division', label: '÷ Divide' },
]
const TABLES = Array.from({ length: TABLE_MAX - TABLE_MIN + 1 }, (_, i) => TABLE_MIN + i)

export function PickScreen({ settings, onChange, nickname, onNicknameChange, onPlay }: Props) {
  const nameOk = cleanNickname(nickname).length > 0
  const pickAvatar = (avatar: Avatar) => onChange((s) => ({ ...s, avatar, skin: FREE_SKINS[avatar] }))

  return (
    <main className="pick">
      <header className="pick__header">
        <h1 className="pick__title">
          <img className="pick__logo pixel" src={LOGO.src} width={LOGO.width} height={LOGO.height} alt="PlayWhiz" />
        </h1>
      </header>

      <section className="pick__step" aria-labelledby="step-player">
        <h2 id="step-player" className="pick__label">1. Pick your player</h2>
        <div className="pick__avatars">
          {AVATARS.map((avatar) => {
            const free = SKINS[FREE_SKINS[avatar]]
            const paid = SKINS[PAID_SKINS[avatar]]
            const selected = settings.avatar === avatar
            return (
              <div key={avatar} className="pick__avatar-col">
                <button
                  type="button"
                  className={`card${selected ? ' card--on' : ''}`}
                  aria-pressed={selected}
                  onClick={() => pickAvatar(avatar)}
                >
                  <img className="card__sprite pixel" src={free.pickSprite} alt="" />
                  <span className="card__name">{AVATAR_LABEL[avatar]}</span>
                </button>
                <button type="button" className="locked" disabled aria-label={`${paid.label}, locked`}>
                  <img className="locked__sprite pixel" src={paid.pickSprite} alt="" />
                  <Lock />
                </button>
              </div>
            )
          })}
        </div>
      </section>

      <section className="pick__step" aria-labelledby="step-topic">
        <h2 id="step-topic" className="pick__label">2. Times or divide?</h2>
        <div className="pick__toggle">
          {TOPICS.map(({ topic, label }) => (
            <button
              key={topic}
              type="button"
              className={`chip${settings.topic === topic ? ' chip--on' : ''}`}
              aria-pressed={settings.topic === topic}
              onClick={() => onChange((s) => ({ ...s, topic }))}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="pick__step" aria-labelledby="step-table">
        <h2 id="step-table" className="pick__label">3. Pick a table</h2>
        <div className="pick__tables">
          {TABLES.map((table) => (
            <button
              key={table}
              type="button"
              className={`chip chip--table${settings.table === table ? ' chip--on' : ''}`}
              aria-pressed={settings.table === table}
              onClick={() => onChange((s) => ({ ...s, table }))}
            >
              {table}
            </button>
          ))}
        </div>
      </section>

      <section className="pick__step">
        <label htmlFor="nickname" className="pick__label">Your name</label>
        <input
          id="nickname"
          className="pick__name"
          type="text"
          value={nickname}
          maxLength={NICKNAME_MAX}
          autoComplete="nickname"
          enterKeyHint="go"
          onChange={(e) => onNicknameChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && nameOk) onPlay() }}
          aria-describedby={nameOk ? undefined : 'nickname-hint'}
        />
      </section>

      <div className="pick__play-bar">
        {!nameOk && <p id="nickname-hint" className="pick__hint">Type your name to play</p>}
        <button type="button" className="btn-primary" onClick={onPlay} disabled={!nameOk}>Play</button>
      </div>
    </main>
  )
}
