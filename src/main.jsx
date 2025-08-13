import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { initFigmaTypographyPolling } from './figmaTypography'

// Start polling Figma MCP typography tokens (every 30s)
initFigmaTypographyPolling(30000)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
) 