import { Link } from 'react-router-dom'
import { ShoppingBag, Moon, Sun } from 'lucide-react' // <-- Nuevos iconos
import { useCart } from '../context/useCart'
import { useTheme } from '../context/ThemeContext' // <-- Importar

export default function Navbar() {
  const { cart } = useCart()
  const { theme, toggleTheme } = useTheme() // <-- Usar hook
  
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  return (
    // Añadimos clases dark: para adaptar la navbar
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tighter">NOVA.</Link>
        
        <div className="flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-400">
          <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">Tienda</Link>
          
          {/* Botón de Tema */}
          <button onClick={toggleTheme} className="hover:text-black dark:hover:text-white transition-colors">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Link to="/cart" className="relative hover:text-black dark:hover:text-white transition-colors flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Carrito
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-black dark:bg-white text-white dark:text-black text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}