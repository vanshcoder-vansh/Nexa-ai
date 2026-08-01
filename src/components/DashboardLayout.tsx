import { useState } from 'react'
import { MessageSquare, Plus, Settings, Moon, Sun, Sparkles, FolderOpen, User, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Card, CardContent } from './ui/Card'
import { 
  Sidebar, 
  SidebarHeader, 
  SidebarNav, 
  SidebarNavItem, 
  SidebarFooter 
} from './ui/Sidebar'
import { useTheme } from '@/context/ThemeContext'

interface Conversation {
  id: string
  title: string
  timestamp: Date
}

const mockConversations: Conversation[] = [
  { id: '1', title: 'Project Planning Discussion', timestamp: new Date() },
  { id: '2', title: 'Code Review Assistant', timestamp: new Date() },
  { id: '3', title: 'Research on AI Trends', timestamp: new Date() },
  { id: '4', title: 'Writing Creative Content', timestamp: new Date() },
]

export function DashboardLayout() {
  const { theme, toggleTheme } = useTheme()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeConversation, setActiveConversation] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState('')

  return (
    <div className="flex h-screen bg-background-primary">
      {/* Sidebar */}
      <Sidebar collapsed={sidebarCollapsed}>
        <div className="flex flex-col h-full">
          {/* Logo & Header */}
          <SidebarHeader>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              {!sidebarCollapsed && (
                <span className="text-xl font-bold text-text-primary">Forge</span>
              )}
            </div>
          </SidebarHeader>

          {/* New Chat Button */}
          {!sidebarCollapsed && (
            <div className="px-4 py-3">
              <Button variant="ai" className="w-full justify-start gap-2">
                <Plus className="w-4 h-4" />
                New Chat
              </Button>
            </div>
          )}

          {/* Navigation */}
          <SidebarNav className="flex-1 overflow-y-auto scrollbar-thin">
            {!sidebarCollapsed && (
              <div className="px-3 pb-2">
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">
                  Recent Chats
                </p>
              </div>
            )}
            
            {mockConversations.map((conv) => (
              <SidebarNavItem
                key={conv.id}
                active={activeConversation === conv.id}
                icon={<MessageSquare className="w-4 h-4" />}
                collapsed={sidebarCollapsed}
                onClick={() => setActiveConversation(conv.id)}
              >
                {conv.title}
              </SidebarNavItem>
            ))}
          </SidebarNav>

          {/* Footer */}
          <SidebarFooter>
            <SidebarNavItem
              icon={theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              collapsed={sidebarCollapsed}
              onClick={toggleTheme}
            >
              {sidebarCollapsed ? '' : theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </SidebarNavItem>
            
            {!sidebarCollapsed && (
              <>
                <SidebarNavItem
                  icon={<Settings className="w-4 h-4" />}
                  href="/settings"
                >
                  Settings
                </SidebarNavItem>
                
                <SidebarNavItem
                  icon={<User className="w-4 h-4" />}
                  href="/profile"
                >
                  Profile
                </SidebarNavItem>
              </>
            )}
          </SidebarFooter>

          {/* Collapse Toggle */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-surface-card border border-border-light shadow-sm flex items-center justify-center hover:bg-background-secondary transition-colors"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-3 h-3 text-text-muted" />
            ) : (
              <ChevronLeft className="w-3 h-3 text-text-muted" />
            )}
          </button>
        </div>
      </Sidebar>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-14 border-b border-border-light bg-surface-workspace flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold text-text-primary">
              {activeConversation 
                ? mockConversations.find(c => c.id === activeConversation)?.title 
                : 'New Conversation'}
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              <FolderOpen className="w-4 h-4 mr-2" />
              Open Workspace
            </Button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="max-w-4xl mx-auto px-6 py-12">
            {!activeConversation ? (
              /* Welcome Screen */
              <div className="text-center space-y-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple mx-auto flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                
                <div className="space-y-2">
                  <h2 className="text-hero font-bold text-text-primary">
                    Welcome to Forge
                  </h2>
                  <p className="text-body-lg text-text-muted max-w-md mx-auto">
                    Your AI operating system. Ask anything, create everything.
                  </p>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-8">
                  <Card hoverable className="cursor-pointer">
                    <CardContent>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-accent-blue" />
                        </div>
                        <div>
                          <h3 className="font-medium text-text-primary">Start a Conversation</h3>
                          <p className="text-sm text-text-muted mt-1">Ask questions and get intelligent answers</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card hoverable className="cursor-pointer">
                    <CardContent>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-accent-purple/10 flex items-center justify-center">
                          <Sparkles className="w-5 h-5 text-accent-purple" />
                        </div>
                        <div>
                          <h3 className="font-medium text-text-primary">Create Content</h3>
                          <p className="text-sm text-text-muted mt-1">Generate articles, code, or creative writing</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card hoverable className="cursor-pointer">
                    <CardContent>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                          <FolderOpen className="w-5 h-5 text-success" />
                        </div>
                        <div>
                          <h3 className="font-medium text-text-primary">Open Workspace</h3>
                          <p className="text-sm text-text-muted mt-1">Access your projects and files</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              /* Chat Messages */
              <div className="space-y-6">
                {/* Example messages would go here */}
                <div className="text-center text-text-muted py-12">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Conversation loaded: {mockConversations.find(c => c.id === activeConversation)?.title}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-border-light bg-surface-workspace p-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Input
                placeholder="Ask Forge anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="pr-32 py-4 text-body-lg rounded-xl border-border-medium focus:ring-4"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    // Handle send
                  }
                }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <Button variant="ai" size="sm" disabled={!inputValue.trim()}>
                  <Sparkles className="w-4 h-4 mr-1" />
                  Send
                </Button>
              </div>
            </div>
            <p className="text-xs text-text-muted text-center mt-3">
              Forge can make mistakes. Consider checking important information.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
