import { Property } from '../types/property'
import { PropertyCard } from './PropertyCard'
import './PropertyList.css'

interface PropertyListProps {
  properties: Property[]
  isLoading: boolean
}

export const PropertyList = ({ properties, isLoading }: PropertyListProps) => {
  if (isLoading) {
    return (
      <div className="property-list-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Searching for properties...</p>
        </div>
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="property-list-container">
        <div className="no-results">
          <h2>No properties found</h2>
          <p>Try adjusting your search criteria or check your requirements.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="property-list-container">
      <div className="results-header">
        <h2>Found {properties.length} {properties.length === 1 ? 'property' : 'properties'}</h2>
      </div>
      <div className="property-grid">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  )
}

