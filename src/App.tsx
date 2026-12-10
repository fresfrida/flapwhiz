import { useCallback, useEffect, useState } from 'react'
import type { GameSettings, RunResult } from '../shared/types.ts'
import { FREE_SKINS, TABLE_MIN } from './config/game.ts'
import { onRunEnd } from './game/runEnd.ts'
import { PickScreen } from './screens/PickScreen'
import { GameScreen } from './screens/GameScreen'
import { GameOverScreen } from './screens/GameOverScreen'

type Path = '/' | '/play' | '/over'

const DEFAULT_SETTINGS: GameSettings = { avatar: 'bird', skin: FREE_SKINS.bird, topic: 'multiplication', table: TABLE_MIN }

function readPath(): Path {
  const p = window.location.pathname
  return p === '/play' || p === '/over' ? p : '/'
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
    setRunId((n) => n + 1)
    go('/play')
  }, [go])

  const handleGameOver = useCallback((r: RunResult) => {
    onRunEnd(r)
    setResult(r)
    go('/over', true)
  }, [go])

  if (path === '/play') {
    return <GameScreen key={runId} settings={settings} onGameOver={handleGameOver} onQuit={() => go('/', true)} />
  }
  if (path === '/over' && result) {
    return <GameOverScreen result={result} onPlayAgain={play} onChangeGame={() => go('/')} />
  }
  return <PickScreen settings={settings} onChange={setSettings} onPlay={play} />
}
