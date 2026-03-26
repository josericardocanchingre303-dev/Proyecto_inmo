export type OperationType = 'venta' | 'alquiler' | 'arriendo'
export type PropertyType = 'casa' | 'departamento' | 'local' | 'terreno' | 'oficina' | 'bodega'
export type PropertyStatus = 'pending' | 'active' | 'rejected'

export interface Property {
  id: string
  title: string
  operation_type: OperationType
  price: number
  city: string
  address: string
  description: string
  property_type: PropertyType
  bedrooms: number
  bathrooms: number
  built_area: number
  land_area: number
  parking: boolean
  furnished: boolean
  status: PropertyStatus
  user_id: string
  created_at: string
  images?: PropertyImage[]
  user?: Profile
  latitude?: number
  longitude?: number
}

export interface PropertyImage {
  id: string
  property_id: string
  image_url: string
  order: number
  created_at: string
}

export interface Profile {
  id: string
  full_name: string
  phone: string
  email: string
  avatar_url?: string
  role: 'user' | 'admin'
  created_at: string
}

export interface Message {
  id: string
  property_id: string
  sender_name: string
  sender_email: string
  sender_phone: string
  message: string
  responded: boolean
  created_at: string
  property?: Property
}
