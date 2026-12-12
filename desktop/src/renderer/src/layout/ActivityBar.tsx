import { PanelLeft } from 'lucide-react'
import IconButton from './IconButton'

type ActivityBarProps = {
  sidebarOpen: boolean
  onToggleSidebar: () => void
}

function ActivityBar({ sidebarOpen, onToggleSidebar }: ActivityBarProps): React.JSX.Element {
  return (
    <nav className="flex h-full w-12 shrink-0 flex-col border-r border-line bg-panel">
      <IconButton
        label="Toggle sidebar"
        active={sidebarOpen}
        onClick={onToggleSidebar}
        className="h-12 w-12"
      >
        <PanelLeft size={20} strokeWidth={1.5} />
      </IconButton>
    </nav>
  )
}

export default ActivityBar
