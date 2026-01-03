export interface Property {
  id: string
  title: string
  description: string
  location: string
  price_per_night: number
  max_guests: number
  bedrooms: number
  bathrooms: number
  property_type: string
  amenities: string[]
  images: string[]
  rating: number
  review_count: number
  is_beachside?: boolean
  is_available?: boolean
}

