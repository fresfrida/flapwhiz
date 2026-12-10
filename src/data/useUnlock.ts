import { useCallback, useEffect, useState } from 'react'
import { UNLOCK_CANCELLED, UNLOCK_QUERY_PARAM } from '../config/unlock.ts'
import { confirmUnlock, fetchUnlocked, startCheckout } from './unlock.ts'

export type UnlockPhase =
  | { state: 'idle' }
  | { state: 'starting' }
  | { state: 'checking' }
  | { state: 'just-unlocked' }
  | { state: 'cancelled' }
  | { state: 'error'; message: string; retry: () => void }

function readReturnParam(): string | null {
  return new URLSearchParams(window.location.search).get(UNLOCK_QUERY_PARAM)
}

function clearReturnParam() {
  const url = new URL(window.location.href)
  url.searchParams.delete(UNLOCK_QUERY_PARAM)
  window.history.replaceState(null, '', url.pathname + url.search + url.hash)
}

/** Unlock state for the paid skins, including the return trip from Stripe Checkout. */
export function useUnlock() {
  const [unlocked, setUnlocked] = useState(false)
  const [phase, setPhase] = useState<UnlockPhase>(() => {
    const p = readReturnParam()
    if (p === UNLOCK_CANCELLED) return { state: 'cancelled' }
    return p ? { state: 'checking' } : { state: 'idle' }
  })

  // Applies the server's answer for a returned Checkout Session. Phase is already 'checking'.
  const applyConfirm = useCallback(function apply(sessionId: string, res: Awaited<ReturnType<typeof confirmUnlock>>) {
    if (res.ok && res.value) {
      setUnlocked(true)
      setPhase({ state: 'just-unlocked' })
      clearReturnParam()
      return
    }
    const message = res.ok ? 'Payment not confirmed.' : res.error.message
    const retry = () => {
      setPhase({ state: 'checking' })
      void confirmUnlock(sessionId).then((r) => apply(sessionId, r))
    }
    setPhase({ state: 'error', message, retry })
  }, [])

  useEffect(() => {
    const p = readReturnParam()
    if (p === UNLOCK_CANCELLED) { clearReturnParam(); return }
    if (p) { void confirmUnlock(p).then((res) => applyConfirm(p, res)); return }
    let cancelled = false
    void fetchUnlocked().then((res) => { if (!cancelled && res.ok) setUnlocked(res.value) })
    return () => { cancelled = true }
  }, [applyConfirm])

  const buy = useCallback(async function doBuy() {
    setPhase({ state: 'starting' })
    const res = await startCheckout()
    if (res.ok) {
      window.location.assign(res.value)
      return
    }
    setPhase({ state: 'error', message: res.error.message, retry: () => void doBuy() })
  }, [])

  return { unlocked, phase, buy }
}
