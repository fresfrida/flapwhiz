import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initMusic } from './audio/music.ts'

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element')

initMusic()

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
