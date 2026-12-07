import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'lenis/dist/lenis.css'
import App from './App'
import SmoothScroll from './SmoothScroll'

const root = document.getElementById('root')

if (root) {
  createRoot(root).render(
    <StrictMode>
      <SmoothScroll />
      <App />
    </StrictMode>,
  )
}
