import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom' // <-- HashRouter
import App from './App.jsx'
import './index.css'
import { StoreProvider } from './context/StoreContext'
import { CartProvider } from './context/CartContext'
import { ThemeProvider } from './context/ThemeContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <StoreProvider>
        <CartProvider>
          <HashRouter>
            <App />
          </HashRouter>
        </CartProvider>
      </StoreProvider>
    </ThemeProvider>
  </React.StrictMode>,
)