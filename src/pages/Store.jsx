import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import HeroCarousel from '../components/HeroCarousel'
import SortDropdown from '../components/SortDropdown' // <-- Importamos el nuevo componente
import { useStore } from '../context/useStore'

export default function Store() {
  const { products, categories } = useStore()
  const { categoryName } = useParams()
  const navigate = useNavigate()
  
  const [activeCategory, setActiveCategory] = useState(categoryName || 'Todos')
  const [sortBy, setSortBy] = useState('none')

  const [prevCategoryName, setPrevCategoryName] = useState(categoryName)
  if (categoryName !== prevCategoryName) {
    setPrevCategoryName(categoryName)
    setActiveCategory(categoryName || 'Todos')
  }

  let filtered = products.filter(p => activeCategory === 'Todos' || p.category === activeCategory)

  if (sortBy === 'stock') filtered.sort((a, b) => b.stock - a.stock)
  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price)
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price)

  return (
    <div className="pt-16 sm:pt-20 bg-[#fafafa] dark:bg-[#1c1c1e] min-h-screen">
      <HeroCarousel />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        
        {/* BARRA DE FILTROS MEJORADA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          
          {/* Categorías con scroll táctil */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 w-full sm:w-auto">
            <button 
              onClick={() => navigate('/')} 
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === 'Todos' ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700'}`}
            >
              Todos
            </button>
            {categories.map(cat => (
              <button 
                key={cat.name} 
                onClick={() => navigate(`/category/${cat.name}`)} 
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat.name ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Nuevo Dropdown */}
          <div className="shrink-0">
            <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
          </div>
        </div>

        {/* GRID DE PRODUCTOS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-neutral-500">No hay productos en esta categoría.</div>
        )}
      </div>
    </div>
  )
}