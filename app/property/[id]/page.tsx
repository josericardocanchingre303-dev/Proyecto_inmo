'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Property } from '@/lib/types'
import ImageGallery from '@/components/ImageGallery'
import ContactForm from '@/components/ContactForm'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Bed, Bath, Square, MapPin, Calendar, Check, X, Phone, Mail, User } from 'lucide-react'
import dynamic from 'next/dynamic'

// Import Leaflet dynamically to avoid SSR issues
const Map = dynamic(() => import('@/components/Map'), { ssr: false })

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProperty()
  }, [params.id])

  const fetchProperty = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('properties')
      .select('*, images(*), profiles(*)')
      .eq('id', params.id)
      .single()

    if (data) {
      // Map profiles to user for consistency
      const propertyData = {
        ...data,
        user: data.profiles
      }
      setProperty(propertyData)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="h-96 bg-gray-100 animate-pulse rounded-2xl mb-8" />
        <div className="h-12 bg-gray-100 animate-pulse rounded-xl w-2/3 mb-4" />
        <div className="h-6 bg-gray-100 animate-pulse rounded-xl w-1/3" />
      </div>
    )
  }

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Propiedad no encontrada</h1>
        <p className="text-gray-500">Lo sentimos, la propiedad que buscas no existe o ha sido eliminada.</p>
      </div>
    )
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
    }).format(price)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className="bg-primary text-white capitalize px-3 py-1">
            {property.operation_type}
          </Badge>
          <Badge variant="outline" className="capitalize px-3 py-1">
            {property.property_type}
          </Badge>
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">{property.title}</h1>
        <div className="flex items-center gap-2 text-gray-500">
          <MapPin size={18} />
          <span>{property.address}, {property.city}</span>
        </div>
      </div>

      {/* Gallery */}
      <div className="mb-12">
        <ImageGallery images={property.images || []} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Price and Key Features */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <span className="text-3xl font-bold text-primary">
                {formatPrice(property.price)}
              </span>
              <div className="flex gap-6 text-gray-600">
                <div className="flex flex-col items-center">
                  <Bed className="text-primary mb-1" />
                  <span className="text-sm font-medium">{property.bedrooms} Dorm.</span>
                </div>
                <div className="flex flex-col items-center">
                  <Bath className="text-primary mb-1" />
                  <span className="text-sm font-medium">{property.bathrooms} Baños</span>
                </div>
                <div className="flex flex-col items-center">
                  <Square className="text-primary mb-1" />
                  <span className="text-sm font-medium">{property.built_area} m² const.</span>
                </div>
              </div>
            </div>
            
            <Separator className="my-6" />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                {property.parking ? <Check className="text-green-500" /> : <X className="text-red-500" />}
                <span className="text-sm">Estacionamiento</span>
              </div>
              <div className="flex items-center gap-2">
                {property.furnished ? <Check className="text-green-500" /> : <X className="text-red-500" />}
                <span className="text-sm">Amoblado</span>
              </div>
              <div className="flex items-center gap-2">
                <Square size={16} className="text-gray-400" />
                <span className="text-sm">{property.land_area} m² terreno</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-400" />
                <span className="text-sm">Publicado {new Date(property.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-12">
            <h2 className="text-2xl font-display font-bold mb-4">Descripción</h2>
            <div className="prose max-w-none text-gray-600 whitespace-pre-line">
              {property.description}
            </div>
          </div>

          {/* Map */}
          <div className="mb-12">
            <h2 className="text-2xl font-display font-bold mb-4">Ubicación</h2>
            <div className="h-[400px] rounded-2xl overflow-hidden border">
              <Map 
                center={[property.latitude || -33.4489, property.longitude || -70.6693]} 
                zoom={15} 
                title={property.title}
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 flex flex-col gap-8">
            {/* Contact Form */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border">
              <h3 className="text-xl font-bold mb-6">Contactar anunciante</h3>
              <ContactForm propertyId={property.id} />
            </div>

            {/* Agent Info */}
            <div className="bg-gray-50 p-6 rounded-2xl border">
              <h3 className="text-lg font-bold mb-4">Información del anunciante</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                  {property.user?.full_name?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="font-bold">{property.user?.full_name || 'Usuario'}</p>
                  <p className="text-sm text-gray-500">Miembro desde {new Date(property.user?.created_at || Date.now()).getFullYear()}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone size={16} className="text-primary" />
                  <span>{property.user?.phone || 'No disponible'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail size={16} className="text-primary" />
                  <span>{property.user?.email || 'No disponible'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
