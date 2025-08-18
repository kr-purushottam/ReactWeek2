import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { ThemeProvider } from './Context/ThemeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <AuthProvider>
      <App/>
    </AuthProvider>
  </ThemeProvider>
)


// Look at the left-hand sidebar where your chat history is.

// Find this conversation’s title.

// Hover over it — you’ll see a small trash bin (🗑️) icon.