import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/archivo/wght.css'
import { ThemeProvider } from './components/Appearance'
import './styles/licensed-fonts.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/home.css'
import './styles/pages.css'

import './styles/edition.css'
import App from './App'
import { MotionProvider } from './motion/MotionProvider'

document.documentElement.classList.add('js')

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <ThemeProvider><MotionProvider>
      <App />
    </MotionProvider></ThemeProvider>
  </StrictMode>,
)
