import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { CartProvider } from "./context/CartContext.jsx";
import { WishlistProvider } from "./context/WishlistContext.jsx";
import { AlertProvider } from "./context/AlertContext.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AlertProvider>
      <CartProvider>
        <WishlistProvider>
    <App />
        </WishlistProvider>
      </CartProvider>
    </AlertProvider>
  </StrictMode>,
)
