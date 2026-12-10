import { useCallback, useEffect, useState } from 'react'
import type { GameSettings, RunResult } from '../shared/types.ts'
import { FREE_SKINS, TABLE_MIN } from './config/game.ts'
import { cleanNickname, loadNickname, storeNickname } from './data/nickname.ts'
import { OfflineBanner } from './components/OfflineBanner'
import { LeaderboardScreen } from './screens/LeaderboardScreen'
import { PickScreen } from './screens/PickScreen'
import { GameScreen } from './screens/GameScreen'
import { GameOverScreen } from './screens/GameOverScreen'

type Path = '/' | '/play' | '/over' | '/leaderboard'

const DEFAULT_SETTINGS: GameSettings = { avatar: 'bird', skin: FREE_SKINS.bird, topic: 'multiplication', table: TABLE_MIN }

function readPath(): Path {
  const p = window.location.pathname
  return p === '/play' || p === '/over' || p === '/leaderboard' ? p : '/'
}

/** On first load there is no finished run yet, so /over has nothing to show: start at the picker. */
function initialPath(): Path {
  const p = readPath()
  if (p === '/over') {
    window.history.replaceState(null, '', '/')
    return '/'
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
    if (!name) { go('/'); return }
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
  if (path === '/leaderboard') {
    screen = <LeaderboardScreen />
  } else if (path === '/play' && name) {
    screen = <GameScreen key={runId} settings={settings} onGameOver={handleGameOver} onQuit={() => go('/', true)} />
  } else if (path === '/over' && result) {
    screen = <GameOverScreen result={result} nickname={name} onPlayAgain={play} onChangeGame={() => go('/')} />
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
