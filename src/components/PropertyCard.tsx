import { Property } from '../types/property'
import './PropertyCard.css'

interface PropertyCardProps {
  property: Property
}

export const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <div className="property-card">
      <div className="property-image">
        <img src={property.images[0] || 'https://via.placeholder.com/400x300'} alt={property.title} />
        {property.is_beachside && <span className="beach-badge">Beachside</span>}
      </div>
      <div className="property-content">
        <div className="property-header">
          <h3>{property.title}</h3>
          <div className="property-rating">
            <span className="star">⭐</span>
            <span>{property.rating}</span>
            <span className="review-count">({property.review_count})</span>
          </div>
        </div>
        <p className="property-location">{property.location}</p>
        <p className="property-description">{property.description}</p>
        <div className="property-details">
          <div className="detail-item">
            <span className="detail-label">Guests:</span>
            <span>{property.max_guests}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Bedrooms:</span>
            <span>{property.bedrooms}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Bathrooms:</span>
            <span>{property.bathrooms}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Type:</span>
            <span>{property.property_type}</span>
          </div>
        </div>
        <div className="property-amenities">
          {property.amenities.slice(0, 4).map((amenity, index) => (
            <span key={index} className="amenity-tag">{amenity}</span>
          ))}
          {property.amenities.length > 4 && (
            <span className="amenity-tag">+{property.amenities.length - 4} more</span>
          )}
        </div>
        <div className="property-footer">
          <div className="property-price">
            <span className="price-amount">${property.price_per_night}</span>
            <span className="price-label">per night</span>
          </div>
          {property.is_available && (
            <span className="availability-badge">Available</span>
          )}
        </div>
      </div>
    </div>
  )
}

