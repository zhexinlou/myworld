import { useEffect, useState } from 'react'
import type { AppInfo } from '../../shared/ipc'

function App(): React.JSX.Element {
  const [info, setInfo] = useState<AppInfo | null>(null)

  useEffect(() => {
    window.api.getAppInfo().then(setInfo)
  }, [])

  return (
    <main>
      <h1>MyWorld</h1>
      <p>{info ? `${info.name} ${info.version} on ${info.platform}` : 'Loading…'}</p>
    </main>
  )
}

export default App
