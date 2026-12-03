import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import HeroCarousel from '../components/HeroCarousel'
import FadeIn from '../components/FadeIn'
import { useStore } from '../context/useStore'

export default function Store() {
  const { products, categories } = useStore()
  const { categoryName } = useParams()
  const navigate = useNavigate()
  
  // 1. Inicializamos el estado basado en la URL o en 'Todos'
  const [activeCategory, setActiveCategory] = useState(categoryName || 'Todos')
  const [activeSubcategory, setActiveSubcategory] = useState('Todos')
  const [sortBy, setSortBy] = useState('none')

  // 2. 🛡️ SINCRONIZACIÓN SIN useEffect (Patrón oficial de React)
  // Si la URL cambia (ej. el usuario hace clic en el carrusel), actualizamos el estado
  const [prevCategoryName, setPrevCategoryName] = useState(categoryName)
  if (categoryName !== prevCategoryName) {
    setPrevCategoryName(categoryName)
    setActiveCategory(categoryName || 'Todos')
    setActiveSubcategory('Todos')
  }

  const currentCategoryObj = categories.find(c => c.name === activeCategory)
  const subcategories = currentCategoryObj ? currentCategoryObj.subcategories : []

  // Filtrar productos
  let filtered = products.filter(p => {
    const matchCategory = activeCategory === 'Todos' || p.category === activeCategory
    const matchSubcategory = activeSubcategory === 'Todos' || p.subcategory === activeSubcategory
    return matchCategory && matchSubcategory
  })

  // Ordenar
  if (sortBy === 'stock') filtered.sort((a, b) => b.stock - a.stock)
  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price)
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price)

  // Manejar cambio de categoría desde los botones
  const handleCategoryClick = (catName) => {
    if (catName === 'Todos') {
      navigate('/') 
    } else {
      navigate(`/category/${catName}`) 
    }
  }

  return (
    <div>
      <FadeIn>
        <HeroCarousel />
      </FadeIn>

      <div className="max-w-7xl mx-auto px-6 py-16">
        
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tighter mb-4">Colección Esencial</h2>
          </div>
        </FadeIn>

        {/* Barra de Filtros */}
        <FadeIn delay={0.1}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 bg-white/60 dark:bg-[#2c2c2e]/60 backdrop-blur-md p-4 rounded-2xl border border-white/40 dark:border-neutral-800">
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => handleCategoryClick('Todos')} 
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activeCategory === 'Todos' ? 'bg-black text-white dark:bg-white dark:text-black shadow-md scale-105' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'}`}
              >
                Todas
              </button>
              {categories.map(cat => (
                <button 
                  key={cat.name} 
                  onClick={() => handleCategoryClick(cat.name)} 
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activeCategory === cat.name ? 'bg-black text-white dark:bg-white dark:text-black shadow-md scale-105' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)} 
              className="p-3 border border-neutral-200 dark:border-neutral-700 rounded-xl bg-transparent text-sm font-medium outline-none cursor-pointer"
            >
              <option value="none">Ordenar por...</option>
              <option value="price-asc">Menor a Mayor</option>
              <option value="price-desc">Mayor a Menor</option>
            </select>
          </div>
        </FadeIn>

        {/* Subcategorías */}
        {activeCategory !== 'Todos' && subcategories.length > 0 && (
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap gap-2 mb-8 -mt-2">
              <button 
                onClick={() => setActiveSubcategory('Todos')} 
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${activeSubcategory === 'Todos' ? 'bg-neutral-800 text-white dark:bg-white dark:text-black' : 'bg-neutral-200 dark:bg-neutral-800'}`}
              >
                Ver Todo
              </button>
              {subcategories.map(sub => (
                <button 
                  key={sub} 
                  onClick={() => setActiveSubcategory(sub)} 
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${activeSubcategory === sub ? 'bg-neutral-800 text-white dark:bg-white dark:text-black' : 'bg-neutral-200 dark:bg-neutral-800'}`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </FadeIn>
        )}

        {/* Grid de Productos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {filtered.map((product, index) => (
            <FadeIn key={product.id} delay={index * 0.05}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-neutral-500">
            No hay productos en esta categoría.
          </div>
        )}
        
      </div>
    </div>
  )
}