import { cn } from '@/lib/utils'

interface SidebarProps {
  children: React.ReactNode
  className?: string
  collapsed?: boolean
}

export function Sidebar({ children, className, collapsed = false }: SidebarProps) {
  return (
    <aside
      className={cn(
        'bg-surface-sidebar border-r border-border-light h-full',
        'transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      {children}
    </aside>
  )
}

interface SidebarHeaderProps {
  children: React.ReactNode
  className?: string
}

export function SidebarHeader({ children, className }: SidebarHeaderProps) {
  return (
    <div className={cn('px-4 py-4 border-b border-border-light', className)}>
      {children}
    </div>
  )
}

interface SidebarNavProps {
  children: React.ReactNode
  className?: string
}

export function SidebarNav({ children, className }: SidebarNavProps) {
  return (
    <nav className={cn('p-2 space-y-1', className)}>
      {children}
    </nav>
  )
}

interface SidebarNavItemProps {
  children: React.ReactNode
  href?: string
  active?: boolean
  icon?: React.ReactNode
  collapsed?: boolean
  onClick?: () => void
}

export function SidebarNavItem({ 
  children, 
  href, 
  active = false, 
  icon,
  collapsed = false,
  onClick 
}: SidebarNavItemProps) {
  const content = (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-md text-text-secondary hover:bg-background-secondary hover:text-text-primary',
        'transition-colors duration-150',
        active && 'bg-accent-blue/10 text-accent-blue font-medium',
        collapsed && 'justify-center'
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {!collapsed && (
        <span className="text-sm truncate">{children}</span>
      )}
    </a>
  )

  return content
}

interface SidebarFooterProps {
  children: React.ReactNode
  className?: string
}

export function SidebarFooter({ children, className }: SidebarFooterProps) {
  return (
    <div className={cn('px-4 py-4 border-t border-border-light mt-auto', className)}>
      {children}
    </div>
  )
}
