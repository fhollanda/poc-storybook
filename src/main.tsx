import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from './components/pages/HomePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HomePage />
  </StrictMode>,
)

if (typeof document !== 'undefined') {
  document.body.classList.add('bg-slate-50', 'text-slate-900', 'antialiased', 'font-sans');
}
