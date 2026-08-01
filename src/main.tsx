import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './context/ThemeContext'
import { DashboardLayout } from './components/DashboardLayout'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <DashboardLayout />
    </ThemeProvider>
  </StrictMode>,
)
