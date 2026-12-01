import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import HeroCarousel from '../components/HeroCarousel'
import { useStore } from '../context/useStore'

export default function Store() {
  const { products, categories, isLoading  } = useStore()
  
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [activeSubcategory, setActiveSubcategory] = useState('Todos')
  const [sortBy, setSortBy] = useState('none')

   if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black dark:border-white"></div>
      </div>
    )
  }

  // Buscar subcategorías de la categoría activa
  const currentCategoryObj = categories.find(c => c.name === activeCategory)
  const subcategories = currentCategoryObj ? currentCategoryObj.subcategories : []

  // Filtrar productos
  let filtered = products.filter(p => {
    const matchCategory = activeCategory === 'Todos' || p.category === activeCategory
    const matchSubcategory = activeSubcategory === 'Todos' || p.subcategory === activeSubcategory
    return matchCategory && matchSubcategory
  })

  if (sortBy === 'stock') filtered.sort((a, b) => b.stock - a.stock)
  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price)
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price)

  return (
    <div>
      <HeroCarousel />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tighter mb-4">Colección Esencial</h2>
        </div>

        {/* Filtros */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-wrap gap-2 w-full">
            <button 
              onClick={() => { setActiveCategory('Todos'); setActiveSubcategory('Todos') }} 
              className={`px-4 py-2 rounded-full text-sm font-medium ${activeCategory === 'Todos' ? 'bg-black text-white' : 'bg-neutral-100 dark:bg-neutral-800'}`}
            >
              Todas
            </button>
            {categories.map(cat => (
              <button 
                key={cat.name} 
                onClick={() => { setActiveCategory(cat.name); setActiveSubcategory('Todos') }} 
                className={`px-4 py-2 rounded-full text-sm font-medium ${activeCategory === cat.name ? 'bg-black text-white' : 'bg-neutral-100 dark:bg-neutral-800'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="p-2 border rounded-lg text-sm dark:bg-neutral-800">
            <option value="none">Ordenar por...</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="stock">Más Disponibles</option>
          </select>
        </div>

        {/* Subcategorías dinámicas */}
        {activeCategory !== 'Todos' && subcategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button 
              onClick={() => setActiveSubcategory('Todos')} 
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${activeSubcategory === 'Todos' ? 'bg-neutral-800 text-white dark:bg-white dark:text-black' : 'bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300'}`}
            >
              Ver Todo
            </button>
            {subcategories.map(sub => (
              <button 
                key={sub} 
                onClick={() => setActiveSubcategory(sub)} 
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${activeSubcategory === sub ? 'bg-neutral-800 text-white dark:bg-white dark:text-black' : 'bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300'}`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </div>
  )
}