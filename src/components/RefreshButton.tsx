// A button that fetches the latest version of the app (the installed web app keeps an offline copy of itself
// and can go on showing an old version). It clears that copy and reloads. Needs a connection, otherwise the
// app would have nothing to open from, so offline it only explains. Data and the minutes outbox are untouched.
import { useState } from 'react'

export default function RefreshButton() {
  const [busy, setBusy] = useState(false)
  const refresh = async () => {
    if (!navigator.onLine) return alert('You are offline. Reconnect first, then refresh to get the latest version.')
    setBusy(true)
    try {
      const regs = (await navigator.serviceWorker?.getRegistrations()) ?? []
      await Promise.all(regs.map((r) => r.unregister()))
      if ('caches' in window) await Promise.all((await caches.keys()).map((k) => caches.delete(k)))
    } catch {
      /* reload anyway */
    }
    window.location.reload()
  }
  return (
    <button className="icon-button" onClick={refresh} disabled={busy} title="Refresh: get the latest version of the app" aria-label="Refresh the app">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden className={busy ? 'spin' : undefined}>
        <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
