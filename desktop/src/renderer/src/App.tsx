import { useEffect, useState } from 'react'
import type { AppInfo } from '../../shared/ipc'

function App(): React.JSX.Element {
  const [info, setInfo] = useState<AppInfo | null>(null)

  useEffect(() => {
    window.api.getAppInfo().then(setInfo)
  }, [])

  return (
    <main>
      <h1 className="text-2xl font-bold text-accent">MyWorld</h1>
      <p className="text-fg-muted">
        {info ? `${info.name} ${info.version} on ${info.platform}` : 'Loading…'}
      </p>
    </main>
  )
}

export default App
