import { useCallback, useEffect, useState } from 'react'
import type { GameSettings, RunResult } from '../shared/types.ts'
import { FREE_SKINS, TABLE_MIN } from './config/game.ts'
import { UNLOCK_QUERY_PARAM } from './config/unlock.ts'
import { cleanNickname, loadNickname, storeNickname } from './data/nickname.ts'
import { OfflineBanner } from './components/OfflineBanner'
import { LeaderboardScreen } from './screens/LeaderboardScreen'
import { PickScreen } from './screens/PickScreen'
import { LandingScreen } from './screens/LandingScreen'
import { GameScreen } from './screens/GameScreen'
import { GameOverScreen } from './screens/GameOverScreen'

type Path = '/' | '/pick' | '/play' | '/over' | '/leaderboard'

const DEFAULT_SETTINGS: GameSettings = { avatar: 'bird', skin: FREE_SKINS.bird, topic: 'multiplication', table: TABLE_MIN }

function readPath(): Path {
  const p = window.location.pathname
  return p === '/pick' || p === '/play' || p === '/over' || p === '/leaderboard' ? p : '/'
}

/**
 * On first load there is no finished run yet, so /over has nothing to show: start at the picker.
 * A Stripe return that lands on "/" (older sessions) is moved to the picker, keeping its query.
 */
function initialPath(): Path {
  const p = readPath()
  const hasUnlock = new URLSearchParams(window.location.search).has(UNLOCK_QUERY_PARAM)
  if (p === '/over' || (p === '/' && hasUnlock)) {
    window.history.replaceState(null, '', '/pick' + (p === '/' ? window.location.search : ''))
    return '/pick'
  }
  return p
}

export default function App() {
  const [path, setPath] = useState<Path>(initialPath)
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS)
  const [result, setResult] = useState<RunResult | null>(null)
  const [nickname, setNickname] = useState(loadNickname)
  const [runId, setRunId] = useState(0)

  const go = useCallback((next: Path, replace = false) => {
    if (replace) window.history.replaceState(null, '', next)
    else window.history.pushState(null, '', next)
    setPath(next)
  }, [])

  useEffect(() => {
    const onPop = () => setPath(readPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const play = useCallback(() => {
    const name = cleanNickname(nickname)
    if (!name) { go('/pick'); return }
    storeNickname(name)
    setNickname(name)
    setRunId((n) => n + 1)
    go('/play')
  }, [go, nickname])

  const handleGameOver = useCallback((r: RunResult) => {
    setResult(r)
    go('/over', true)
  }, [go])

  const name = cleanNickname(nickname)
  let screen
  if (path === '/') {
    screen = <LandingScreen onPlay={() => go('/pick')} />
  } else if (path === '/leaderboard') {
    screen = <LeaderboardScreen />
  } else if (path === '/play' && name) {
    screen = <GameScreen key={runId} settings={settings} onGameOver={handleGameOver} onQuit={() => go('/pick', true)} />
  } else if (path === '/over' && result) {
    screen = <GameOverScreen result={result} nickname={name} onPlayAgain={play} onChangeGame={() => go('/pick')} />
  } else {
    // Also the fallback for /play without a name (e.g. a reload before typing one).
    screen = <PickScreen settings={settings} onChange={setSettings} nickname={nickname} onNicknameChange={setNickname} onPlay={play} />
  }

  return (
    <>
      <OfflineBanner />
      {screen}
    </>
  )
}
