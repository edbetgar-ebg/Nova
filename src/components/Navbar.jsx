import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Moon, Sun } from 'lucide-react'
import { useCart } from '../context/useCart'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { cart } = useCart()
  const { theme, toggleTheme } = useTheme()
  
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 py-3' 
        : 'bg-white dark:bg-[#1c1c1e] py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex justify-between items-center">
        
        <Link to="/" className="font-black text-xl sm:text-2xl tracking-tighter">NOVA.</Link>
        
        <div className="flex items-center gap-4 sm:gap-6">
          <button onClick={toggleTheme} className="p-1.5 text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white transition-colors">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Link to="/cart" className="relative p-1.5 text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}