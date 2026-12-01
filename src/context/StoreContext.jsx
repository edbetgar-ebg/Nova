/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect, useContext } from 'react'
import { StoreContext } from './storeContextObject'

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 👇 REEMPLAZA ESTO CON TUS DATOS DE GITHUB 👇
        const user = "TU_USUARIO_GITHUB" 
        const repo = "TU_REPOSITORIO" // ej. "nova-store"

        // Descargamos el JSON directamente desde GitHub
        const response = await fetch(`https://raw.githubusercontent.com/${user}/${repo}/main/src/data/products.json`)
        
        if (response.ok) {
          const data = await response.json()
          setProducts(data.products || [])
          setCategories(data.categories || [])
        } else {
          console.error("No se pudo cargar el JSON desde GitHub")
        }
      } catch (error) {
        console.error("Error de conexión:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <StoreContext.Provider value={{ products, categories, isLoading }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}