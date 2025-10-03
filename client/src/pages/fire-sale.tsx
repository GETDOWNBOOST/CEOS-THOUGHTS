import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PropertyCard from "@/components/property-card";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Clock, TrendingDown } from "lucide-react";
import type { Property } from "@shared/schema";

export default function FireSale() {
  const { data: properties, isLoading } = useQuery<Property[]>({
    queryKey: ['/api/properties']
  });

  // Fire sale properties - all properties discounted, sorted by price
  const fireSaleProperties = properties
    ?.filter(p => p.isActive)
    .sort((a, b) => a.price - b.price)
    .slice(0, 20) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 to-orange-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-red-600 rounded-full p-4">
                <Flame className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6" data-testid="fire-sale-title">
              🔥 Fire Sale Properties
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Exclusive properties with <span className="font-bold text-red-600">urgent closing</span> — get maximum Down Payment Boost!
            </p>
            
            <div className="flex justify-center space-x-6 mb-8">
              <div className="flex items-center">
                <Clock className="h-6 w-6 text-red-600 mr-2" />
                <span className="text-lg font-semibold">Limited Time Only</span>
              </div>
              <div className="flex items-center">
                <TrendingDown className="h-6 w-6 text-green-600 mr-2" />
                <span className="text-lg font-semibold">Below Market Value</span>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <Badge variant="destructive" className="px-6 py-2 text-lg">
                20 Properties Available
              </Badge>
              <Badge variant="secondary" className="px-6 py-2 text-lg">
                Updated Daily
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Fire Sale Benefits */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">Up to 1.5%</div>
                <p className="text-gray-700 font-medium">Down Payment Boost</p>
                <p className="text-sm text-gray-600 mt-2">Get maximum cash back on fire sale properties</p>
              </CardContent>
            </Card>
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">Fast Close</div>
                <p className="text-gray-700 font-medium">Expedited Processing</p>
                <p className="text-sm text-gray-600 mt-2">Close in as little as 2-3 weeks</p>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">Motivated</div>
                <p className="text-gray-700 font-medium">Sellers Ready to Deal</p>
                <p className="text-sm text-gray-600 mt-2">Better negotiation opportunities</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Fire Sale Properties</h2>
            <p className="text-gray-600">Act fast — these properties won't last long!</p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white animate-pulse rounded-xl h-96"></div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {fireSaleProperties.map((property) => (
                <div key={property.id} className="relative">
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="destructive" className="px-3 py-1 text-sm font-bold" data-testid={`badge-fire-sale-${property.id}`}>
                      🔥 FIRE SALE
                    </Badge>
                  </div>
                  <PropertyCard property={property} showMarketValue={true} />
                </div>
              ))}
            </div>
          )}

          {!isLoading && fireSaleProperties.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-xl text-gray-600">No fire sale properties available at the moment. Check back soon!</p>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Don't Miss These Opportunities</h2>
          <p className="text-xl mb-8 opacity-90">
            Fire sale properties go fast. Get pre-qualified today to be ready when the perfect property appears.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/pre-qualification" className="inline-block">
              <button className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Pre-Qualified Now
              </button>
            </a>
            <a href="/agents" className="inline-block">
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-colors">
                Talk to an Agent
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}