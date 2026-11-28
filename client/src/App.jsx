import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import Home from './pages/Home.jsx';

// Versión CATÁLOGO: sin panel de administración (no hay base de datos).
// Admin.jsx y AdminLogin.jsx se quedan en el proyecto para la versión completa.
export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
