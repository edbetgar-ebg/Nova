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
        // 👇 URL ESCRITA DIRECTAMENTE, SIN VARIABLES 👇
        const url = "https://raw.githubusercontent.com/edbetgar-ebg/Nova/refs/heads/main/src/data/products.json"
        
        const response = await fetch(url)
        
        if (response.ok) {
          const data = await response.json()
          setProducts(data.products || [])
          setCategories(data.categories || [])
        } else {
          console.error("Error al cargar el JSON. Status:", response.status)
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