'use client'

import { useState } from 'react'
import { Search, MapPin, Home, DollarSign, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'

export default function Filters() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input className="pl-10 rounded-xl h-12" placeholder="Buscar por título, ciudad o dirección..." />
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="w-full sm:w-40">
            <Select defaultValue="all">
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="Operación" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="venta">Venta</SelectItem>
                <SelectItem value="alquiler">Alquiler</SelectItem>
                <SelectItem value="arriendo">Arriendo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-40">
            <Select defaultValue="all">
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="Propiedad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="casa">Casa</SelectItem>
                <SelectItem value="departamento">Departamento</SelectItem>
                <SelectItem value="local">Local</SelectItem>
                <SelectItem value="oficina">Oficina</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            variant="outline" 
            className="h-12 rounded-xl gap-2"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <SlidersHorizontal size={18} />
            Filtros
          </Button>

          <Button className="h-12 rounded-xl px-8">
            Buscar
          </Button>
        </div>
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 pt-8 border-t animate-in fade-in slide-in-from-top-4">
          <div className="space-y-2">
            <Label>Precio mínimo</Label>
            <Input type="number" placeholder="0" className="rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label>Precio máximo</Label>
            <Input type="number" placeholder="999.999.999" className="rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label>Dormitorios</Label>
            <Select defaultValue="any">
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Cualquiera" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Cualquiera</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Baños</Label>
            <Select defaultValue="any">
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Cualquiera" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Cualquiera</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}
    </div>
  )
}
