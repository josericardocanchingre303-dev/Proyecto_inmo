'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Property } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import { Check, X, Eye, Trash2, MapPin, DollarSign, Building2 } from 'lucide-react'
import Link from 'next/link'

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('properties')
      .select('*, profiles(full_name)')
      .order('created_at', { ascending: false })

    if (data) {
      setProperties(data)
    }
    setLoading(false)
  }

  const updateStatus = async (id: string, status: 'active' | 'rejected') => {
    const { error } = await supabase
      .from('properties')
      .update({ status })
      .eq('id', id)

    if (error) {
      toast({
        title: 'Error',
        description: 'No se pudo actualizar el estado.',
        variant: 'destructive',
      })
    } else {
      toast({
        title: 'Estado actualizado',
        description: `Propiedad ${status === 'active' ? 'aprobada' : 'rechazada'}.`,
      })
      fetchProperties()
    }
  }

  const deleteProperty = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta propiedad?')) return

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
      toast({
        title: 'Propiedad eliminada',
      })
      fetchProperties()
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge className="bg-green-500">Activa</Badge>
      case 'pending': return <Badge className="bg-orange-500">Pendiente</Badge>
      case 'rejected': return <Badge className="bg-red-500">Rechazada</Badge>
      default: return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold">Gestión de Propiedades</h1>
        <div className="flex gap-4">
          <Badge variant="outline" className="px-4 py-1">Total: {properties.length}</Badge>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => <div key={i} className="h-24 bg-gray-100 animate-pulse rounded-xl" />)}
          </div>
        ) : (
          properties.map((property: any) => (
            <Card key={property.id} className="border-none shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-full md:w-32 h-24 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                    {/* Placeholder for thumbnail */}
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Building2 size={32} />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0 text-center md:text-left">
                    <h3 className="font-bold text-lg line-clamp-1">{property.title}</h3>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-500 mt-1">
                      <span className="flex items-center gap-1"><MapPin size={14} /> {property.city}</span>
                      <span className="flex items-center gap-1"><DollarSign size={14} /> {property.price.toLocaleString()}</span>
                      <span className="font-medium text-primary">Por: {property.profiles?.full_name || 'Usuario'}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    {getStatusBadge(property.status)}
                    <span className="text-xs text-gray-400">{new Date(property.created_at).toLocaleDateString()}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link href={`/property/${property.id}`}>
                      <Button variant="ghost" size="icon" title="Ver">
                        <Eye size={18} />
                      </Button>
                    </Link>
                    
                    {property.status === 'pending' && (
                      <>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                          onClick={() => updateStatus(property.id, 'active')}
                          title="Aprobar"
                        >
                          <Check size={18} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                          onClick={() => updateStatus(property.id, 'rejected')}
                          title="Rechazar"
                        >
                          <X size={18} />
                        </Button>
                      </>
                    )}

                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => deleteProperty(property.id)}
                      title="Eliminar"
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
