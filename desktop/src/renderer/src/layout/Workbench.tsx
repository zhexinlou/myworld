import { useState, type RefObject } from 'react'
import { PanelRight } from 'lucide-react'
import {
  Group,
  Panel,
  Separator,
  useDefaultLayout,
  usePanelRef,
  type PanelImperativeHandle
} from 'react-resizable-panels'
import ActivityBar from './ActivityBar'
import AgentPanel from './AgentPanel'
import IconButton from './IconButton'
import MainArea from './MainArea'
import Sidebar from './Sidebar'
import StatusBar from './StatusBar'

// 面板折叠着就展开，展开着就折叠。
function togglePanel(ref: RefObject<PanelImperativeHandle | null>): void {
  const panel = ref.current
  if (!panel) return
  if (panel.isCollapsed()) {
    panel.expand()
  } else {
    panel.collapse()
  }
}

function Workbench(): React.JSX.Element {
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: 'workbench',
    storage: localStorage
  })

  const sidebarRef = usePanelRef()
  const agentRef = usePanelRef()
  // 只用来决定按钮的高亮状态；面板的真实大小由 react-resizable-panels 管理。
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [agentOpen, setAgentOpen] = useState(true)

  return (
    <div className="flex h-full flex-col">
      <div className="flex min-h-0 flex-1">
        <ActivityBar sidebarOpen={sidebarOpen} onToggleSidebar={() => togglePanel(sidebarRef)} />
        {/* relative：让右上角的按钮以这块区域为参照定位 */}
        <div className="relative min-w-0 flex-1">
          <Group
            orientation="horizontal"
            defaultLayout={defaultLayout}
            onLayoutChanged={onLayoutChanged}
            className="h-full"
          >
            <Panel
              id="sidebar"
              panelRef={sidebarRef}
              defaultSize={240}
              minSize={160}
              maxSize="40%"
              collapsible
              onResize={(size) => setSidebarOpen(size.asPercentage > 0)}
            >
              <Sidebar />
            </Panel>
            <Separator className="w-px bg-line" />
            <Panel id="main" minSize={320}>
              <MainArea />
            </Panel>
            <Separator className="w-px bg-line" />
            <Panel
              id="agent"
              panelRef={agentRef}
              defaultSize={320}
              minSize={240}
              maxSize="50%"
              collapsible
              onResize={(size) => setAgentOpen(size.asPercentage > 0)}
            >
              <AgentPanel />
            </Panel>
          </Group>
          {/* 固定在右上角，不放进 agent 面板里，这样面板折叠后按钮还在 */}
          <IconButton
            label="Toggle agent panel"
            active={agentOpen}
            onClick={() => togglePanel(agentRef)}
            className="absolute top-1 right-1 h-7 w-7"
          >
            <PanelRight size={16} strokeWidth={1.5} />
          </IconButton>
        </div>
      </div>
      <StatusBar />
    </div>
  )
}

export default Workbench
