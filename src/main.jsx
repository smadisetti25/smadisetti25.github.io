import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
// Schriften lokal eingebunden (kein Google-Server -> keine IP-Übertragung, DSGVO)
import '@fontsource/pixelify-sans/500.css'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/700.css'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './cart/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </HashRouter>
  </StrictMode>,
)
