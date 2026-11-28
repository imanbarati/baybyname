import { useState } from 'react'

type State = 'idle' | 'copied' | 'failed'

export default function ShareButton({ path, label }: { path: string; label: string }) {
  const [state, setState] = useState<State>('idle')

  async function share() {
    if (typeof window === 'undefined' || !navigator.clipboard) {
      setState('failed')
      return
    }
    try {
      await navigator.clipboard.writeText(new URL(path, window.location.origin).toString())
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <button type="button" className="chip" onClick={share} aria-label={`Copy a link to ${label}`}>
      {state === 'copied' ? 'Link copied' : state === 'failed' ? 'Copy unavailable' : 'Copy link'}
      <span aria-live="polite" className="sr-only">
        {state === 'copied' ? `Link to ${label} copied to clipboard` : ''}
      </span>
    </button>
  )
}
