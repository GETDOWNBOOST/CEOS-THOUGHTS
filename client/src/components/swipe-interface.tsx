import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { X, Heart, Bed, Bath, Square, Sparkles, Home, MapPin, TrendingDown, DollarSign, Home as HomeIcon, Star } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Property } from "@shared/schema";
import { Link } from "wouter";

interface SwipeInterfaceProps {
  properties: Property[];
  onSwipe?: (propertyId: string, action: 'like' | 'pass') => void;
}

export default function SwipeInterface({ properties, onSwipe }: SwipeInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedProperties, setLikedProperties] = useState<Property[]>([]);
  const [showMatchDialog, setShowMatchDialog] = useState(false);
  const [matchedProperty, setMatchedProperty] = useState<Property | null>(null);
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

    // If liked, add to liked properties and show match dialog
    if (action === 'like') {
      setLikedProperties(prev => [...prev, currentProperty]);
      setMatchedProperty(currentProperty);
      setShowMatchDialog(true);
    }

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

  // Generate AI-powered match reasons based on property features
  const generateMatchReasons = (property: Property): { icon: any, text: string }[] => {
    const reasons = [];
    
    // Calculate fire sale savings if marketValue exists
    if (property.marketValue && property.marketValue > property.price) {
      const savings = property.marketValue - property.price;
      const discount = ((savings / property.marketValue) * 100).toFixed(0);
      reasons.push({
        icon: TrendingDown,
        text: `Fire Sale Price - ${discount}% off market value (save ${formatPrice(savings)})`
      });
    }
    
    // Location-based matching
    const premiumCities = ['Vancouver', 'West Vancouver', 'North Vancouver'];
    const affordableCities = ['Surrey', 'Langley', 'Maple Ridge', 'Delta'];
    if (premiumCities.includes(property.city)) {
      reasons.push({
        icon: MapPin,
        text: `Prime ${property.city} location with excellent amenities and transit access`
      });
    } else if (affordableCities.includes(property.city)) {
      reasons.push({
        icon: DollarSign,
        text: `Great value in ${property.city} with growing community and family-friendly neighborhoods`
      });
    } else {
      reasons.push({
        icon: MapPin,
        text: `${property.city} location offers the perfect balance of urban convenience and suburban comfort`
      });
    }
    
    // Size-based matching
    if (property.bedrooms >= 4) {
      reasons.push({
        icon: HomeIcon,
        text: `Spacious ${property.bedrooms}-bedroom layout perfect for growing families or home offices`
      });
    } else if (property.bedrooms === 3) {
      reasons.push({
        icon: HomeIcon,
        text: `Versatile 3-bedroom design ideal for small families or professionals needing extra space`
      });
    } else {
      reasons.push({
        icon: HomeIcon,
        text: `Efficient ${property.bedrooms}-bedroom layout perfect for first-time buyers or investors`
      });
    }
    
    // Property type matching
    const typeMessages: Record<string, string> = {
      'Condo Apt': 'Low-maintenance condo lifestyle with building amenities and security',
      'Detached': 'Complete privacy and freedom with your own detached home and yard',
      'Townhouse': 'Perfect middle ground with townhouse living - space without detached home maintenance',
      'Duplex': 'Investment potential with duplex - live in one unit, rent the other'
    };
    if (typeMessages[property.propertyType]) {
      reasons.push({
        icon: Star,
        text: typeMessages[property.propertyType]
      });
    }
    
    // Down payment boost
    if (property.downPaymentBoost && property.downPaymentBoost > 15000) {
      reasons.push({
        icon: Sparkles,
        text: `Generous ${formatPrice(property.downPaymentBoost)} Down Payment Boost to reduce your mortgage`
      });
    } else if (property.downPaymentBoost) {
      reasons.push({
        icon: Sparkles,
        text: `${formatPrice(property.downPaymentBoost)} cashback boost helps with closing costs and furniture`
      });
    }
    
    // Return top 3 reasons for clean display
    return reasons.slice(0, 3);
  };

  // Memoize match reasons for current property
  const matchReasons = useMemo(() => 
    currentProperty ? generateMatchReasons(currentProperty) : [],
    [currentProperty?.id]
  );

  if (!currentProperty) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <p className="text-gray-500">No more properties to browse</p>
      </div>
    );
  }

  // Create gallery array - use gallery field if available, otherwise fallback to imageUrl
  const galleryImages = currentProperty.gallery && currentProperty.gallery.length > 0 
    ? currentProperty.gallery 
    : [currentProperty.imageUrl];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Main Swipe Card */}
        <div className="md:col-span-2">
          <Card className="overflow-hidden shadow-lg" key={currentProperty.id} data-testid="swipe-card-current">
            {/* Image Carousel */}
            <div className="relative bg-gray-100">
              <Carousel className="w-full" data-testid="carousel-property-images">
                <CarouselContent>
                  {galleryImages.map((imageUrl, index) => (
                    <CarouselItem key={index}>
                      <img 
                        src={imageUrl} 
                        alt={`${currentProperty.address} - Image ${index + 1}`}
                        className="w-full h-96 object-cover"
                        data-testid={`img-carousel-${index}`}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {galleryImages.length > 1 && (
                  <>
                    <CarouselPrevious className="left-4" data-testid="button-carousel-prev" />
                    <CarouselNext className="right-4" data-testid="button-carousel-next" />
                  </>
                )}
              </Carousel>
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {galleryImages.length} {galleryImages.length === 1 ? 'photo' : 'photos'}
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900" data-testid="text-property-price">{formatPrice(currentProperty.price)}</h3>
                  <p className="text-gray-600" data-testid="text-property-address">{currentProperty.address}, {currentProperty.city}, {currentProperty.province}</p>
                </div>
              </div>
              
              <div className="flex space-x-4 text-sm text-gray-600 mb-4">
                <span className="flex items-center" data-testid="text-property-beds">
                  <Bed className="w-4 h-4 mr-1" />
                  {currentProperty.bedrooms} Beds
                </span>
                <span className="flex items-center" data-testid="text-property-baths">
                  <Bath className="w-4 h-4 mr-1" />
                  {currentProperty.bathrooms} Baths
                </span>
                <span className="flex items-center" data-testid="text-property-sqft">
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

              {/* Why This Matches You Section */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-primary" />
                  Why This Matches You
                </h4>
                <div className="space-y-2">
                  {matchReasons.map((reason, index) => {
                    const IconComponent = reason.icon;
                    return (
                      <div key={index} className="flex items-start text-sm" data-testid={`text-match-reason-${index}`}>
                        <IconComponent className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                        <span className="text-gray-700">{reason.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={() => handleSwipe('pass')}
                  disabled={viewMutation.isPending}
                  data-testid="button-pass"
                >
                  <X className="w-4 h-4 mr-2" />
                  Pass
                </Button>
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  onClick={() => handleSwipe('like')}
                  disabled={viewMutation.isPending}
                  data-testid="button-like"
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

        {/* Liked Homes List */}
        <div className="md:col-span-1">
          <Card className="sticky top-4">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-red-500 fill-red-500" />
                  Liked Homes
                </h3>
                <span className="bg-primary text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold" data-testid="text-liked-count">
                  {likedProperties.length}
                </span>
              </div>
              
              {likedProperties.length === 0 ? (
                <div className="text-center py-8">
                  <Home className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500 text-sm">No liked homes yet</p>
                  <p className="text-gray-400 text-xs mt-1">Tap the heart button to save properties</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {likedProperties.map((property, index) => (
                    <Link key={property.id} href={`/property/${property.id}`} data-testid={`link-liked-property-${index}`}>
                      <div className="border rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer" data-testid={`liked-property-${index}`}>
                        <img 
                          src={property.imageUrl} 
                          alt={property.address}
                          className="w-full h-24 object-cover rounded mb-2"
                          data-testid={`img-liked-property-${index}`}
                        />
                        <p className="font-semibold text-sm text-gray-900" data-testid={`text-liked-price-${index}`}>{formatPrice(property.price)}</p>
                        <p className="text-xs text-gray-600 truncate" data-testid={`text-liked-address-${index}`}>{property.address}</p>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <Bed className="w-3 h-3 mr-1" />
                          <span data-testid={`text-liked-beds-${index}`}>{property.bedrooms}</span>
                          <Bath className="w-3 h-3 ml-2 mr-1" />
                          <span data-testid={`text-liked-baths-${index}`}>{property.bathrooms}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* "It's a Match!" Dialog */}
      <Dialog open={showMatchDialog} onOpenChange={setShowMatchDialog}>
        <DialogContent className="sm:max-w-md" data-testid="dialog-match">
          <DialogHeader className="text-center">
            <div className="mx-auto mb-4">
              <Sparkles className="w-16 h-16 text-pink-500 animate-pulse mx-auto" data-testid="icon-match-sparkles" />
            </div>
            <DialogTitle className="text-3xl font-bold text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent" data-testid="text-match-title">
              It's a Match!
            </DialogTitle>
            <DialogDescription className="text-center text-gray-600 mt-2" data-testid="text-match-description">
              Our AI found this property perfectly matches your preferences!
            </DialogDescription>
          </DialogHeader>
          
          {matchedProperty && (
            <div className="mt-4">
              <img 
                src={matchedProperty.imageUrl} 
                alt={matchedProperty.address}
                className="w-full h-48 object-cover rounded-lg mb-4"
                data-testid="img-matched-property"
              />
              <h4 className="font-bold text-xl text-gray-900" data-testid="text-matched-price">{formatPrice(matchedProperty.price)}</h4>
              <p className="text-gray-600" data-testid="text-matched-address">{matchedProperty.address}, {matchedProperty.city}</p>
              <div className="flex items-center text-sm text-gray-500 mt-2">
                <Bed className="w-4 h-4 mr-1" />
                <span data-testid="text-matched-beds">{matchedProperty.bedrooms} Beds</span>
                <Bath className="w-4 h-4 ml-3 mr-1" />
                <span data-testid="text-matched-baths">{matchedProperty.bathrooms} Baths</span>
                <Square className="w-4 h-4 ml-3 mr-1" />
                <span data-testid="text-matched-sqft">{matchedProperty.squareFeet} sq.ft</span>
              </div>

              {/* AI Match Explanation */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-primary/20 rounded-lg p-4 mt-4">
                <h5 className="text-sm font-bold text-gray-900 mb-2 flex items-center" data-testid="text-match-ai-title">
                  <Sparkles className="w-4 h-4 mr-2 text-primary" />
                  AI Match Analysis
                </h5>
                <div className="space-y-2">
                  {generateMatchReasons(matchedProperty).map((reason, index) => {
                    const IconComponent = reason.icon;
                    return (
                      <div key={index} className="flex items-start text-sm" data-testid={`text-match-dialog-reason-${index}`}>
                        <IconComponent className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                        <span className="text-gray-700">{reason.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <Button 
                  variant="outline" 
                  className="flex-1" 
                  onClick={() => setShowMatchDialog(false)}
                  data-testid="button-keep-browsing"
                >
                  Keep Browsing
                </Button>
                <Link href={`/property/${matchedProperty.id}`} className="flex-1" data-testid="link-view-details">
                  <Button className="w-full" data-testid="button-view-details">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
