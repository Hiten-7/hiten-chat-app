import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './sign-in.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
