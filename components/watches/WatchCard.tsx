'use client'

import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'

interface WatchCardProps {
  id: string
  slug: string
  brand: string
  model: string
  price: number
  currency?: string
  images: string[]
  condition: string
  year?: number
  referenceNumber?: string
  isAuthenticated?: boolean
  featured?: boolean
}

export default function WatchCard({
  id,
  slug,
  brand,
  model,
  price,
  currency = 'USD',
  images,
  condition,
  year,
  referenceNumber,
  isAuthenticated = false,
  featured = false,
}: WatchCardProps) {
  const mainImage = images[0] || '/placeholder-watch.jpg'

  return (
    <Link href={`/watches/${slug}`}>
      <Card variant="watch">
        <div className="aspect-square bg-gray-lightest relative overflow-hidden">
          {isAuthenticated && (
            <Badge variant="certified" className="absolute top-4 left-4 z-10">
              ✓ Certified
            </Badge>
          )}
          {featured && (
            <Badge variant="new" className="absolute top-4 right-4 z-10">
              Featured
            </Badge>
          )}

          <Image
            src={mainImage}
            alt={`${brand} ${model}`}
            fill
            className="object-cover transition-transform duration-slower group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </div>

        <div className="watch-card-content">
          <div className="watch-card-brand">{brand}</div>
          <h3 className="watch-card-model">{model}</h3>
          <div className="watch-card-price">{formatPrice(price, currency)}</div>
          <p className="text-body-small text-gray-medium mt-2">
            {referenceNumber && `Ref. ${referenceNumber}`}
            {referenceNumber && year && ' • '}
            {year}
          </p>
          <p className="text-body-small text-gray-medium mt-1 capitalize">
            {condition.toLowerCase().replace('_', ' ')}
          </p>
        </div>
      </Card>
    </Link>
  )
}
