import { useState, useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useOrders, ORDER_STATUS } from '../context/OrderContext'

export default function RevenueChart() {
  const { orders } = useOrders()
  const [filter, setFilter] = useState('day')

  // 1. Filtrar solo los pedidos entregados
  const deliveredOrders = orders.filter(o => o.status === ORDER_STATUS.DELIVERED)

  // 2. Procesar los datos según el filtro seleccionado
  const chartData = useMemo(() => {
    const grouped = {}

    deliveredOrders.forEach(order => {
      const date = new Date(order.createdAt)
      let key = ''

      if (filter === 'day') {
        // Agrupar por día (ej. "12 Nov")
        key = date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
      } else if (filter === 'week') {
        // Agrupar por semana (aproximada por el número de semana del mes)
        const firstDay = new Date(date.getFullYear(), date.getMonth(), 1)
        const week = Math.ceil((date.getDate() + firstDay.getDay()) / 7)
        key = `Sem ${week} (${date.toLocaleDateString('es-ES', { month: 'short' })})`
      } else if (filter === 'month') {
        // Agrupar por mes (ej. "Nov 2026")
        key = date.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })
      } else if (filter === 'year') {
        // Agrupar por año (ej. "2026")
        key = date.getFullYear().toString()
      }

      if (!grouped[key]) grouped[key] = 0
      grouped[key] += order.total
    })

    // Convertir el objeto a un arreglo que Recharts pueda leer
    return Object.keys(grouped).map(key => ({
      name: key,
      ingresos: grouped[key]
    }))
  }, [deliveredOrders, filter])

  return (
    <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm mt-8">
      
      {/* Encabezado y Filtros */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-xl font-bold">Ingresos Reales (Entregados)</h2>
          <p className="text-sm text-neutral-500">Basado en el historial de pedidos</p>
        </div>
        
        <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-lg">
          {['day', 'week', 'month', 'year'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 text-sm font-medium rounded-md capitalize transition-colors ${
                filter === type 
                  ? 'bg-white dark:bg-neutral-950 text-black dark:text-white shadow-sm' 
                  : 'text-neutral-500 hover:text-black dark:hover:text-white'
              }`}
            >
              {type === 'day' ? 'Día' : type === 'week' ? 'Semana' : type === 'month' ? 'Mes' : 'Año'}
            </button>
          ))}
        </div>
      </div>

      {/* Gráfico o Mensaje de Vacío */}
      <div className="h-[300px] w-full flex items-center justify-center">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" vertical={false} opacity={0.3} />
              <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#171717', color: '#fff', borderRadius: '8px', border: 'none' }}
                itemStyle={{ color: '#fff' }}
                formatter={(value) => [`$${value.toFixed(2)}`, 'Ingresos']}
              />
              <Line 
                type="monotone" 
                dataKey="ingresos" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#3b82f6', stroke: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center text-neutral-500">
            <p className="text-lg font-medium mb-2">No hay ingresos para mostrar</p>
            <p className="text-sm">Marca algunos pedidos como "Entregados" para ver las estadísticas aquí.</p>
          </div>
        )}
      </div>
    </div>
  )
}