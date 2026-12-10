import { useOnline } from '../data/useOnline.ts'
import './offline-banner.css'

export function OfflineBanner() {
  const online = useOnline()
  if (online) return null
  return <div className="offline-banner" role="status">You're offline. You can still play, but scores won't save.</div>
}
