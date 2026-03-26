'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Message } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { Mail, Phone, User, Building2, CheckCircle, Trash2, Clock } from 'lucide-react'

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('messages')
      .select('*, properties(title)')
      .order('created_at', { ascending: false })

    if (data) {
      setMessages(data)
    }
    setLoading(false)
  }

  const markAsResponded = async (id: string) => {
    const { error } = await supabase
      .from('messages')
      .update({ responded: true })
      .eq('id', id)

    if (error) {
      toast({
        title: 'Error',
        description: 'No se pudo actualizar el mensaje.',
        variant: 'destructive',
      })
    } else {
      toast({
        title: 'Mensaje actualizado',
      })
      fetchMessages()
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-display font-bold mb-8">Gestión de Mensajes</h1>

      <div className="space-y-6">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-32 bg-gray-100 animate-pulse rounded-2xl" />)
        ) : (
          messages.map((message: any) => (
            <Card key={message.id} className={`border-none shadow-sm rounded-2xl overflow-hidden ${message.responded ? 'opacity-70' : 'ring-2 ring-primary/10'}`}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-primary/10 p-2 rounded-lg text-primary">
                        <User size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold">{message.sender_name}</h3>
                        <p className="text-xs text-gray-500">{new Date(message.created_at).toLocaleString()}</p>
                      </div>
                      {message.responded ? (
                        <Badge className="bg-green-500 ml-auto">Respondido</Badge>
                      ) : (
                        <Badge className="bg-orange-500 ml-auto">Nuevo</Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail size={14} className="text-gray-400" />
                        <span>{message.sender_email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone size={14} className="text-gray-400" />
                        <span>{message.sender_phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-primary font-medium col-span-2">
                        <Building2 size={14} />
                        <span>Propiedad: {message.properties?.title || 'No disponible'}</span>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl text-gray-700 italic text-sm">
                      "{message.message}"
                    </div>
                  </div>

                  <div className="flex md:flex-col justify-end gap-2">
                    {!message.responded && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="rounded-xl gap-2 text-green-600 border-green-200 hover:bg-green-50"
                        onClick={() => markAsResponded(message.id)}
                      >
                        <CheckCircle size={16} />
                        Marcar respondido
                      </Button>
                    )}
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="rounded-xl gap-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Eliminar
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
