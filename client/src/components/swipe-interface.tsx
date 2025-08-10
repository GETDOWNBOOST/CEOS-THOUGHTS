import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Heart, Bed, Bath, Square } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Property } from "@shared/schema";

interface SwipeInterfaceProps {
  properties: Property[];
  onSwipe?: (propertyId: string, action: 'like' | 'pass') => void;
}

export default function SwipeInterface({ properties, onSwipe }: SwipeInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const queryClient = useQueryClient();

  const viewMutation = useMutation({
    mutationFn: async (data: { propertyId: string; action: string }) => {
      return apiRequest("POST", "/api/property-views", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/property-views"] });
    }
  });

  const currentProperty = properties[currentIndex];

  const handleSwipe = (action: 'like' | 'pass') => {
    if (!currentProperty) return;
    
    // Track the view
    viewMutation.mutate({
      propertyId: currentProperty.id,
      action: action
    });

    // Call the callback
    onSwipe?.(currentProperty.id, action);

    // Move to next property
    setCurrentIndex(prev => (prev + 1) % properties.length);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(price);
  };

  if (!currentProperty) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <p className="text-gray-500">No more properties to browse</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <Card className="overflow-hidden shadow-lg" key={currentProperty.id}>
        <div className="relative">
          <img 
            src={currentProperty.imageUrl} 
            alt={`${currentProperty.address} exterior`}
            className="w-full h-64 object-cover"
          />
          <button className="absolute top-4 right-4 text-white hover:text-red-500 transition-colors">
            <Heart className="w-6 h-6" />
          </button>
        </div>
        
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{formatPrice(currentProperty.price)}</h3>
              <p className="text-gray-600">{currentProperty.address}, {currentProperty.city}, {currentProperty.province}</p>
            </div>
          </div>
          
          <div className="flex space-x-4 text-sm text-gray-600 mb-4">
            <span className="flex items-center">
              <Bed className="w-4 h-4 mr-1" />
              {currentProperty.bedrooms} Beds
            </span>
            <span className="flex items-center">
              <Bath className="w-4 h-4 mr-1" />
              {currentProperty.bathrooms} Baths
            </span>
            <span className="flex items-center">
              <Square className="w-4 h-4 mr-1" />
              {currentProperty.squareFeet} sq.ft
            </span>
          </div>
          
          {currentProperty.downPaymentBoost && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <p className="text-green-800 font-medium">
                Save up to {formatPrice(currentProperty.downPaymentBoost)} on this property
              </p>
            </div>
          )}
          
          <div className="flex space-x-3">
            <Button
              variant="destructive"
              className="flex-1"
              onClick={() => handleSwipe('pass')}
              disabled={viewMutation.isPending}
            >
              <X className="w-4 h-4 mr-2" />
              Pass
            </Button>
            <Button
              className="flex-1 bg-secondary hover:bg-green-600"
              onClick={() => handleSwipe('like')}
              disabled={viewMutation.isPending}
            >
              <Heart className="w-4 h-4 mr-2" />
              Like
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="text-center mt-6">
        <p className="text-gray-500 text-sm">
          {currentIndex + 1} of {properties.length} • Swipe or use buttons to browse properties
        </p>
      </div>
    </div>
  );
}
