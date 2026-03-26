'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import { Upload, X, Home, MapPin, DollarSign, Info } from 'lucide-react'

const propertySchema = z.object({
  title: z.string().min(10, 'Título debe tener al menos 10 caracteres'),
  operation_type: z.enum(['venta', 'alquiler', 'arriendo']),
  property_type: z.enum(['casa', 'departamento', 'local', 'terreno', 'oficina', 'bodega']),
  price: z.coerce.number().positive('Precio debe ser positivo'),
  city: z.string().min(3, 'Ciudad inválida'),
  address: z.string().min(5, 'Dirección inválida'),
  description: z.string().min(20, 'Descripción debe tener al menos 20 caracteres'),
  bedrooms: z.coerce.number().min(0),
  bathrooms: z.coerce.number().min(0),
  built_area: z.coerce.number().min(0),
  land_area: z.coerce.number().min(0),
  parking: z.boolean().default(false),
  furnished: z.boolean().default(false),
})

type PropertyValues = z.infer<typeof propertySchema>

export default function PublishPage() {
  const [images, setImages] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const { toast } = useToast()

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<PropertyValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      operation_type: 'venta',
      property_type: 'casa',
      parking: false,
      furnished: false,
    }
  })

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push('/auth/login')
      } else {
        setUser(session.user)
      }
    })
  }, [])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setImages([...images, ...newFiles])
      
      const newPreviews = newFiles.map(file => URL.createObjectURL(file))
      setPreviews([...previews, ...newPreviews])
    }
  }

  const removeImage = (index: number) => {
    const newImages = [...images]
    newImages.splice(index, 1)
    setImages(newImages)
    
    const newPreviews = [...previews]
    URL.revokeObjectURL(newPreviews[index])
    newPreviews.splice(index, 1)
    setPreviews(newPreviews)
  }

  const onSubmit = async (values: PropertyValues) => {
    if (images.length === 0) {
      toast({
        title: 'Error',
        description: 'Debes subir al menos una imagen.',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)
    
    try {
      // 1. Insert property
      const { data: property, error: propertyError } = await supabase
        .from('properties')
        .insert([{
          ...values,
          user_id: user.id,
          status: 'pending'
        }])
        .select()
        .single()

      if (propertyError) throw propertyError

      // 2. Upload images
      for (let i = 0; i < images.length; i++) {
        const file = images[i]
        const fileExt = file.name.split('.').pop()
        const fileName = `${property.id}/${Date.now()}-${i}.${fileExt}`
        
        const { error: uploadError } = await supabase.storage
          .from('property-images')
          .upload(fileName, file)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('property-images')
          .getPublicUrl(fileName)

        // 3. Insert image record
        await supabase
          .from('property_images')
          .insert([{
            property_id: property.id,
            image_url: publicUrl,
            order: i
          }])
      }

      toast({
        title: 'Propiedad publicada',
        description: 'Tu propiedad ha sido enviada para revisión.',
      })
      router.push('/my-properties')
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-display font-bold mb-8">Publicar nueva propiedad</h1>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Info */}
          <Card className="rounded-2xl border-none shadow-md">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Info className="text-primary" /> Información básica
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2 space-y-2">
                <Label htmlFor="title">Título del anuncio</Label>
                <Input id="title" {...register('title')} placeholder="Ej: Hermosa casa en Las Condes con piscina" />
                {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
              </div>

              <div className="space-y-2">
                <Label>Tipo de operación</Label>
                <Select onValueChange={(v) => setValue('operation_type', v as any)} defaultValue="venta">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="venta">Venta</SelectItem>
                    <SelectItem value="alquiler">Alquiler</SelectItem>
                    <SelectItem value="arriendo">Arriendo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Tipo de propiedad</Label>
                <Select onValueChange={(v) => setValue('property_type', v as any)} defaultValue="casa">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="casa">Casa</SelectItem>
                    <SelectItem value="departamento">Departamento</SelectItem>
                    <SelectItem value="local">Local comercial</SelectItem>
                    <SelectItem value="oficina">Oficina</SelectItem>
                    <SelectItem value="terreno">Terreno</SelectItem>
                    <SelectItem value="bodega">Bodega</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Precio (CLP)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <Input id="price" type="number" {...register('price')} className="pl-9" />
                </div>
                {errors.price && <p className="text-xs text-red-500">{errors.price.message}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Location */}
          <Card className="rounded-2xl border-none shadow-md">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2 text-xl">
                <MapPin className="text-primary" /> Ubicación
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="city">Ciudad</Label>
                <Input id="city" {...register('city')} placeholder="Santiago" />
                {errors.city && <p className="text-xs text-red-500">{errors.city.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input id="address" {...register('address')} placeholder="Av. Providencia 1234" />
                {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card className="rounded-2xl border-none shadow-md">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Home className="text-primary" /> Características
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Dormitorios</Label>
                  <Input id="bedrooms" type="number" {...register('bedrooms')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bathrooms">Baños</Label>
                  <Input id="bathrooms" type="number" {...register('bathrooms')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="built_area">Área const. (m²)</Label>
                  <Input id="built_area" type="number" {...register('built_area')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="land_area">Área terreno (m²)</Label>
                  <Input id="land_area" type="number" {...register('land_area')} />
                </div>
              </div>

              <div className="flex flex-wrap gap-8">
                <div className="flex items-center space-x-2">
                  <Switch id="parking" onCheckedChange={(v) => setValue('parking', v)} />
                  <Label htmlFor="parking">Estacionamiento</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="furnished" onCheckedChange={(v) => setValue('furnished', v)} />
                  <Label htmlFor="furnished">Amoblado</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción detallada</Label>
                <Textarea 
                  id="description" 
                  {...register('description')} 
                  placeholder="Describe las mejores características de tu propiedad..."
                  className="min-h-[150px]"
                />
                {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Images */}
          <Card className="rounded-2xl border-none shadow-md">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Upload className="text-primary" /> Imágenes
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                {previews.map((preview, index) => (
                  <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                
                <label className="aspect-square border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
                  <Upload className="text-gray-400" />
                  <span className="text-xs text-gray-500">Subir imagen</span>
                  <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
                </label>
              </div>
              <p className="text-xs text-gray-400">Sube al menos una imagen de alta calidad de tu propiedad.</p>
            </CardContent>
          </Card>

          <Button type="submit" className="w-full py-6 text-lg rounded-xl" disabled={loading}>
            {loading ? 'Publicando...' : 'Publicar propiedad'}
          </Button>
        </form>
      </div>
    </div>
  )
}
