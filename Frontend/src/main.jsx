import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './Context/auth'
import { CartProvider } from './Context/cart'
import { SearchProvider } from './Context/search'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <SearchProvider>
        <CartProvider>
    <App/>
        </CartProvider>
      </SearchProvider>
    </AuthProvider>
  </StrictMode>,
)
