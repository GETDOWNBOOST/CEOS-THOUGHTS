import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PropertyCard from "@/components/property-card";
import SwipeInterface from "@/components/swipe-interface";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Property } from "@shared/schema";

export default function PropertySearch() {
  const [filters, setFilters] = useState<{
    city: string;
    priceMin?: number;
    priceMax?: number;
    propertyType: string;
    bedrooms?: number;
  }>({
    city: "Vancouver",
    priceMin: undefined,
    priceMax: undefined,
    propertyType: "All Types",
    bedrooms: undefined
  });

  const { data: allProperties, isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  // Filter properties client-side based on selected filters
  const properties = allProperties?.filter(property => {
    // City filter
    if (filters.city && property.city !== filters.city) {
      return false;
    }
    
    // Price range filter
    if (filters.priceMin && property.price < filters.priceMin) {
      return false;
    }
    if (filters.priceMax && property.price > filters.priceMax) {
      return false;
    }
    
    // Property type filter
    if (filters.propertyType && filters.propertyType !== "All Types" && property.propertyType !== filters.propertyType) {
      return false;
    }
    
    // Bedrooms filter
    if (filters.bedrooms && property.bedrooms < Number(filters.bedrooms)) {
      return false;
    }
    
    return true;
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === "Any" || value === "All Types" ? undefined : value
    }));
  };

  const handleSwipe = (propertyId: string, action: 'like' | 'pass') => {
    console.log(`${action} property ${propertyId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Search for Homes Across BC
            </h1>
            <p className="text-xl text-gray-600">
              Swipe through properties tailored to your preferences
            </p>
          </div>

          {/* Search Filters */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-5 gap-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Select 
                    value={filters.city} 
                    onValueChange={(value) => handleFilterChange('city', value)}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Vancouver">Vancouver</SelectItem>
                      <SelectItem value="Burnaby">Burnaby</SelectItem>
                      <SelectItem value="Surrey">Surrey</SelectItem>
                      <SelectItem value="Coquitlam">Coquitlam</SelectItem>
                      <SelectItem value="North Vancouver">North Vancouver</SelectItem>
                      <SelectItem value="West Vancouver">West Vancouver</SelectItem>
                      <SelectItem value="Richmond">Richmond</SelectItem>
                      <SelectItem value="New Westminster">New Westminster</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="priceRange">Price Range</Label>
                  <Select onValueChange={(value) => {
                    const [min, max] = value.split('-').map(Number);
                    setFilters(prev => ({ ...prev, priceMin: min, priceMax: max }));
                  }}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="300000-500000">$300K - $500K</SelectItem>
                      <SelectItem value="500000-700000">$500K - $700K</SelectItem>
                      <SelectItem value="700000-1000000">$700K - $1M</SelectItem>
                      <SelectItem value="1000000-2000000">$1M+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select 
                    value={filters.propertyType} 
                    onValueChange={(value) => handleFilterChange('propertyType', value)}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Types">All Types</SelectItem>
                      <SelectItem value="Detached">Detached</SelectItem>
                      <SelectItem value="Condo Apt">Condo</SelectItem>
                      <SelectItem value="Townhouse">Townhouse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <Select onValueChange={(value) => handleFilterChange('bedrooms', value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Any">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button className="w-full">
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Property Display Tabs */}
          <Tabs defaultValue="swipe" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="swipe">Swipe Mode</TabsTrigger>
              <TabsTrigger value="grid">Grid View</TabsTrigger>
            </TabsList>
            
            <TabsContent value="swipe">
              {isLoading ? (
                <div className="text-center py-16">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  <p className="mt-4 text-gray-600">Loading properties...</p>
                </div>
              ) : properties && properties.length > 0 ? (
                <SwipeInterface 
                  properties={properties} 
                  onSwipe={handleSwipe}
                />
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-600">No properties found matching your criteria.</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="grid">
              {isLoading ? (
                <div className="grid md:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white animate-pulse rounded-xl h-96"></div>
                  ))}
                </div>
              ) : properties && properties.length > 0 ? (
                <div className="grid md:grid-cols-3 gap-6">
                  {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-600">No properties found matching your criteria.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
}
