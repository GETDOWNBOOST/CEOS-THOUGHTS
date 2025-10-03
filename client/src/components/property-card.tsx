import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Heart, Bed, Bath, Square } from "lucide-react";
import type { Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
  showActions?: boolean;
  showMarketValue?: boolean;
}

export default function PropertyCard({ property, showActions = true, showMarketValue = false }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const marketValue = property.marketValue || Math.round(property.price * 1.18);
  const discountPercent = Math.round(((marketValue - property.price) / marketValue) * 100);

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow" data-testid={`card-property-${property.id}`}>
      <div className="relative">
        <img 
          src={property.imageUrl} 
          alt={`${property.address} exterior`}
          className="w-full h-48 object-cover"
          data-testid={`img-property-${property.id}`}
        />
        <button className="absolute top-4 right-4 text-white hover:text-red-500 transition-colors" data-testid={`button-favorite-${property.id}`}>
          <Heart className="w-6 h-6" />
        </button>
      </div>
      
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          {showMarketValue ? (
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 line-through" data-testid={`text-market-value-${property.id}`}>
                {formatPrice(marketValue)}
              </span>
              <h3 className="text-2xl font-bold text-red-600" data-testid={`text-price-${property.id}`}>
                {formatPrice(property.price)}
              </h3>
              <span className="text-sm text-green-600 font-semibold" data-testid={`text-discount-${property.id}`}>
                {discountPercent}% below market
              </span>
            </div>
          ) : (
            <h3 className="text-xl font-bold text-gray-900" data-testid={`text-price-${property.id}`}>
              {formatPrice(property.price)}
            </h3>
          )}
        </div>
        <p className="text-gray-600 mb-3">{property.address}, {property.city}, {property.province}</p>
        
        <div className="flex space-x-4 text-sm text-gray-600 mb-4">
          <span className="flex items-center">
            <Bed className="w-4 h-4 mr-1" />
            {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}
          </span>
          <span className="flex items-center">
            <Bath className="w-4 h-4 mr-1" />
            {property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}
          </span>
          <span className="flex items-center">
            <Square className="w-4 h-4 mr-1" />
            {property.squareFeet} sq.ft
          </span>
        </div>
        
        {property.downPaymentBoost && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-2 mb-4">
            <p className="text-green-800 text-sm font-medium">
              Save up to {formatPrice(property.downPaymentBoost)} on this property
            </p>
          </div>
        )}
        
        {showActions && (
          <Link href={`/property/${property.id}`}>
            <Button className="w-full">View Details</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
