'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Property } from '@/lib/types'
import PropertyCard from '@/components/PropertyCard'
import { Button } from '@/components/ui/button'
import { Plus, Building2, Search, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useToast } from '@/components/ui/use-toast'

export default function MyPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchMyProperties()
  }, [])

  const fetchMyProperties = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('properties')
      .select('*, images(*)')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false })

    if (data) {
      setProperties(data)
    }
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta propiedad? Esta acción no se puede deshacer.')) return

    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id)

    if (error) {
      toast({
        title: 'Error',
        description: 'No se pudo eliminar la propiedad.',
        variant: 'destructive',
      })
    } else {
      setProperties(properties.filter(p => p.id !== id))
      toast({
        title: 'Éxito',
        description: 'Propiedad eliminada correctamente.',
      })
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Mis Propiedades</h1>
          <p className="text-gray-500">Gestiona las propiedades que has publicado en la plataforma.</p>
        </div>
        <Link href="/publish">
          <Button className="rounded-xl h-12 px-6 gap-2">
            <Plus size={20} />
            Publicar Nueva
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
        <>
          {properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property) => (
                <div key={property.id} className="relative group">
                  <PropertyCard property={property} />
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button 
                      variant="destructive" 
                      size="sm" 
                      className="rounded-lg shadow-lg"
                      onClick={() => handleDelete(property.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                  {property.status === 'pending' && (
                    <div className="absolute top-4 left-4">
                      <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                        <AlertCircle size={12} />
                        Pendiente de Revisión
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Aún no has publicado nada</h3>
              <p className="text-gray-500 mb-8">Comienza a publicar tus propiedades para llegar a miles de personas.</p>
              <Link href="/publish">
                <Button variant="outline" className="rounded-xl px-8">
                  Publicar mi primera propiedad
                </Button>
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  )
}
