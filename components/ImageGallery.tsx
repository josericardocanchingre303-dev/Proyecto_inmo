'use client'

import { useState } from 'react'
import { PropertyImage } from '@/lib/types'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ImageGalleryProps {
  images: PropertyImage[]
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  
  const displayImages = images.length > 0 
    ? images.sort((a, b) => a.order - b.order) 
    : [{ image_url: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }]

  const nextImage = () => {
    setActiveIndex((prev) => (prev + 1) % displayImages.length)
  }

  const prevImage = () => {
    setActiveIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden group">
        <img 
          src={displayImages[activeIndex].image_url} 
          alt={`Imagen ${activeIndex + 1}`}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {displayImages.length > 1 && (
          <>
            <Button 
              variant="secondary" 
              size="icon" 
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={prevImage}
            >
              <ChevronLeft />
            </Button>
            <Button 
              variant="secondary" 
              size="icon" 
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={nextImage}
            >
              <ChevronRight />
            </Button>
          </>
        )}
        
        <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
          {activeIndex + 1} / {displayImages.length}
        </div>
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {displayImages.map((image, index) => (
            <button
              key={image.id || index}
              className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${
                activeIndex === index ? 'border-primary ring-2 ring-primary/20' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <img 
                src={image.image_url} 
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
