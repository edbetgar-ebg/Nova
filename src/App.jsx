import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Store from './pages/Store'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'

function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-neutral-950 text-neutral-900 dark:text-white font-sans transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/category/:categoryName" element={<Store />} />
<Route path="/" element={<Store />} />
        <Route path="/" element={<Store />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        {/* Cualquier otra ruta redirige al inicio */}
        <Route path="*" element={<Store />} />
      </Routes>
    </div>
  )
}

export default App