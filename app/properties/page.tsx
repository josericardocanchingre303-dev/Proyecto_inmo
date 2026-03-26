'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Property } from '@/lib/types'
import PropertyCard from '@/components/PropertyCard'
import Filters from '@/components/Filters'
import { Button } from '@/components/ui/button'
import { Search, MapPin, Home } from 'lucide-react'

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('properties')
      .select('*, images(*)')
      .eq('status', 'active')
      .order('created_at', { ascending: false })

    if (data) {
      setProperties(data)
    }
    setLoading(false)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">Explorar Propiedades</h1>
        <p className="text-gray-500 max-w-2xl mb-8">
          Encuentra la propiedad perfecta entre nuestra amplia selección de casas, departamentos y locales comerciales.
        </p>
        
        <Filters />
      </div>

      <div className="flex items-center justify-between mb-8">
        <p className="text-gray-600">
          Mostrando <span className="font-bold text-primary">{properties.length}</span> propiedades encontradas
        </p>
        
        <div className="flex gap-2">
          {/* Sort options could go here */}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-[400px] bg-gray-100 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
          {properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">No se encontraron propiedades</h3>
              <p className="text-gray-500">Intenta ajustar tus filtros de búsqueda.</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
