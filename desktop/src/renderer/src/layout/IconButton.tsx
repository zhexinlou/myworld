type IconButtonProps = {
  label: string
  active: boolean
  onClick: () => void
  children: React.ReactNode
  // 按钮尺寸，例如 'h-12 w-12'
  className?: string
}

// 只放一个图标的切换按钮：active 时图标亮，否则灰；悬停时变亮。
function IconButton({
  label,
  active,
  onClick,
  children,
  className = ''
}: IconButtonProps): React.JSX.Element {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`flex items-center justify-center hover:text-fg ${active ? 'text-fg' : 'text-fg-muted'} ${className}`}
    >
      {children}
    </button>
  )
}

export default IconButton
