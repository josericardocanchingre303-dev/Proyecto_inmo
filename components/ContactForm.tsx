'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Send } from 'lucide-react'

const contactSchema = z.object({
  sender_name: z.string().min(3, 'Nombre debe tener al menos 3 caracteres'),
  sender_email: z.string().email('Email inválido'),
  sender_phone: z.string().min(8, 'Teléfono inválido'),
  message: z.string().min(10, 'Mensaje demasiado corto'),
})

type ContactFormValues = z.infer<typeof contactSchema>

export default function ContactForm({ propertyId }: { propertyId: string }) {
  const { toast } = useToast()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (values: ContactFormValues) => {
    const { error } = await supabase
      .from('messages')
      .insert([{ ...values, property_id: propertyId }])

    if (error) {
      toast({
        title: 'Error',
        description: 'No se pudo enviar el mensaje. Inténtalo de nuevo.',
        variant: 'destructive',
      })
    } else {
      toast({
        title: 'Mensaje enviado',
        description: 'El anunciante recibirá tu mensaje pronto.',
      })
      reset()
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="sender_name">Nombre completo</Label>
        <Input id="sender_name" {...register('sender_name')} placeholder="Juan Pérez" />
        {errors.sender_name && <p className="text-xs text-red-500">{errors.sender_name.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="sender_email">Email</Label>
        <Input id="sender_email" type="email" {...register('sender_email')} placeholder="juan@ejemplo.com" />
        {errors.sender_email && <p className="text-xs text-red-500">{errors.sender_email.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="sender_phone">Teléfono</Label>
        <Input id="sender_phone" {...register('sender_phone')} placeholder="+56 9 1234 5678" />
        {errors.sender_phone && <p className="text-xs text-red-500">{errors.sender_phone.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Mensaje</Label>
        <Textarea 
          id="message" 
          {...register('message')} 
          placeholder="Hola, me interesa esta propiedad. ¿Podríamos coordinar una visita?"
          className="min-h-[120px]"
        />
        {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
      </div>

      <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
        <Send size={18} />
        {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
      </Button>
    </form>
  )
}
