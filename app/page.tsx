'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import PropertyCard from '@/components/PropertyCard'
import Filters from '@/components/Filters'
import { Property } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Search, MapPin, Home, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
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
      .limit(6)
      .order('created_at', { ascending: false })

    if (data) {
      setProperties(data)
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Encuentra tu próximo hogar <br /> con InmoPlatform
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            La plataforma inmobiliaria más confiable para comprar, vender o alquilar propiedades en todo el país.
          </p>
          
          <div className="bg-white p-4 rounded-2xl shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex items-center gap-3 px-4 py-2 border rounded-xl">
              <Search className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Ciudad, barrio o dirección..." 
                className="w-full outline-none text-gray-800"
              />
            </div>
            <Button size="lg" className="rounded-xl px-8">
              Buscar ahora
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-display font-bold">Propiedades destacadas</h2>
            <p className="text-gray-500">Echa un vistazo a nuestras mejores ofertas</p>
          </div>
          <Link href="/properties">
            <Button variant="ghost" className="gap-2">
              Ver todas <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[400px] bg-gray-100 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">¿Por qué elegirnos?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Ofrecemos la mejor experiencia para encontrar tu propiedad ideal con herramientas modernas y seguras.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Búsqueda avanzada</h3>
              <p className="text-gray-500">Filtros precisos para encontrar exactamente lo que buscas en segundos.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Mapa interactivo</h3>
              <p className="text-gray-500">Visualiza la ubicación exacta de cada propiedad y sus alrededores.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Home size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Publicación fácil</h3>
              <p className="text-gray-500">Publica tu propiedad en pocos minutos y llega a miles de interesados.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
