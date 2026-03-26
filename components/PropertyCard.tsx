import Link from 'next/link'
import Image from 'next/image'
import { Property } from '@/lib/types'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bed, Bath, Square, MapPin } from 'lucide-react'

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const mainImage = property.images?.[0]?.image_url || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
    }).format(price)
  }

  return (
    <Link href={`/property/${property.id}`}>
      <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-2xl border-none shadow-md group">
        <div className="relative h-64 overflow-hidden">
          <img 
            src={mainImage} 
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className="bg-primary text-white border-none capitalize">
              {property.operation_type}
            </Badge>
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-gray-800 border-none capitalize">
              {property.property_type}
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-5">
          <h3 className="text-xl font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
            <MapPin size={14} />
            <span className="line-clamp-1">{property.address}, {property.city}</span>
          </div>
          
          <div className="flex items-center justify-between text-gray-600 text-sm border-t pt-4">
            <div className="flex items-center gap-1">
              <Bed size={16} className="text-primary" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath size={16} className="text-primary" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Square size={16} className="text-primary" />
              <span>{property.built_area} m²</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-5 pt-0 flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">
            {formatPrice(property.price)}
          </span>
        </CardFooter>
      </Card>
    </Link>
  )
}
