import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { MapPin, DollarSign, Home, TrendingUp, TrendingDown, Info } from "lucide-react";

export default function AffordabilityMap() {
  const bcRegions = [
    {
      name: "Vancouver",
      avgPrice: 1250000,
      medianIncome: 85000,
      affordabilityRating: "Low",
      color: "red",
      monthlyPayment: 6250,
      downPaymentNeeded: 250000
    },
    {
      name: "Burnaby",
      avgPrice: 980000,
      medianIncome: 78000,
      affordabilityRating: "Low",
      color: "orange",
      monthlyPayment: 4900,
      downPaymentNeeded: 196000
    },
    {
      name: "Surrey",
      avgPrice: 850000,
      medianIncome: 72000,
      affordabilityRating: "Medium",
      color: "yellow",
      monthlyPayment: 4250,
      downPaymentNeeded: 170000
    },
    {
      name: "Coquitlam",
      avgPrice: 920000,
      medianIncome: 75000,
      affordabilityRating: "Medium",
      color: "yellow",
      monthlyPayment: 4600,
      downPaymentNeeded: 184000
    },
    {
      name: "Richmond",
      avgPrice: 1100000,
      medianIncome: 80000,
      affordabilityRating: "Low",
      color: "orange",
      monthlyPayment: 5500,
      downPaymentNeeded: 220000
    },
    {
      name: "New Westminster",
      avgPrice: 780000,
      medianIncome: 70000,
      affordabilityRating: "Medium",
      color: "yellow",
      monthlyPayment: 3900,
      downPaymentNeeded: 156000
    },
    {
      name: "North Vancouver",
      avgPrice: 1150000,
      medianIncome: 90000,
      affordabilityRating: "Low",
      color: "red",
      monthlyPayment: 5750,
      downPaymentNeeded: 230000
    },
    {
      name: "West Vancouver",
      avgPrice: 2100000,
      medianIncome: 120000,
      affordabilityRating: "Very Low",
      color: "red",
      monthlyPayment: 10500,
      downPaymentNeeded: 420000
    },
    {
      name: "Maple Ridge",
      avgPrice: 720000,
      medianIncome: 68000,
      affordabilityRating: "Medium",
      color: "green",
      monthlyPayment: 3600,
      downPaymentNeeded: 144000
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      red: 'bg-red-100 border-red-300 text-red-800',
      orange: 'bg-orange-100 border-orange-300 text-orange-800',
      yellow: 'bg-yellow-100 border-yellow-300 text-yellow-800',
      green: 'bg-green-100 border-green-300 text-green-800'
    };
    return colorMap[color] || 'bg-gray-100';
  };

  const getRatingBadge = (rating: string) => {
    const variantMap: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      "Very Low": "destructive",
      "Low": "destructive",
      "Medium": "secondary",
      "High": "default"
    };
    return variantMap[rating] || "secondary";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="affordability-map-title">
              BC Affordability Map
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Explore average home prices, income levels, and affordability across Greater Vancouver and BC
            </p>
            <div className="flex justify-center items-center space-x-2 text-sm">
              <Info className="h-4 w-4" />
              <span>Data updated monthly from REBGV and Statistics Canada</span>
            </div>
          </div>
        </div>
      </section>

      {/* Affordability Legend */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Affordability Rating Scale</h2>
            <p className="text-gray-600">Based on median household income vs. average home price</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center">
              <div className="w-6 h-6 bg-green-500 rounded mr-2"></div>
              <span className="font-medium">High Affordability</span>
              <span className="text-gray-600 ml-2">(Income &gt; 35% of payment)</span>
            </div>
            <div className="flex items-center">
              <div className="w-6 h-6 bg-yellow-500 rounded mr-2"></div>
              <span className="font-medium">Medium Affordability</span>
              <span className="text-gray-600 ml-2">(Income 30-35% of payment)</span>
            </div>
            <div className="flex items-center">
              <div className="w-6 h-6 bg-orange-500 rounded mr-2"></div>
              <span className="font-medium">Low Affordability</span>
              <span className="text-gray-600 ml-2">(Income 25-30% of payment)</span>
            </div>
            <div className="flex items-center">
              <div className="w-6 h-6 bg-red-500 rounded mr-2"></div>
              <span className="font-medium">Very Low Affordability</span>
              <span className="text-gray-600 ml-2">(Income &lt; 25% of payment)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">BC Regions</h2>
            <p className="text-gray-600">Compare affordability across Greater Vancouver and surrounding areas</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bcRegions.map((region, index) => (
              <Card key={index} className={`border-2 ${getColorClass(region.color)}`} data-testid={`region-card-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center mb-2">
                        <MapPin className="h-5 w-5 mr-2 text-gray-700" />
                        <h3 className="text-xl font-bold text-gray-900" data-testid={`region-name-${index}`}>
                          {region.name}
                        </h3>
                      </div>
                      <Badge variant={getRatingBadge(region.affordabilityRating)} data-testid={`region-rating-${index}`}>
                        {region.affordabilityRating} Affordability
                      </Badge>
                    </div>
                    {region.affordabilityRating === "Medium" ? (
                      <TrendingUp className="h-6 w-6 text-yellow-600" />
                    ) : (
                      <TrendingDown className="h-6 w-6 text-red-600" />
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Avg Home Price</span>
                      <span className="font-semibold text-gray-900" data-testid={`region-price-${index}`}>
                        {formatCurrency(region.avgPrice)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Median Income</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(region.medianIncome)}
                      </span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-gray-600">Monthly Payment (est.)</span>
                        <span className="font-bold text-primary">
                          {formatCurrency(region.monthlyPayment)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">20% Down Payment</span>
                        <span className="font-bold text-green-600">
                          {formatCurrency(region.downPaymentNeeded)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Link href={`/search?city=${region.name}`}>
                      <Button variant="outline" className="w-full" size="sm" data-testid={`button-view-homes-${index}`}>
                        <Home className="h-4 w-4 mr-2" />
                        View Homes in {region.name}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Down Payment Boost Impact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Down Payment Boost Helps
            </h2>
            <p className="text-xl text-gray-600">
              Our commission rebate reduces your upfront costs significantly
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8 text-center">
                <DollarSign className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Lower Your Down Payment</h3>
                <p className="text-gray-600">
                  Get up to $25,000 back from our commission to reduce your upfront costs
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8 text-center">
                <Home className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Afford a Better Home</h3>
                <p className="text-gray-600">
                  Use the boost to qualify for a larger mortgage or upgrade to your dream neighborhood
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8 text-center">
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Close Faster</h3>
                <p className="text-gray-600">
                  Receive your boost 2 weeks before closing to cover unexpected costs
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Find Your BC Home?</h2>
          <p className="text-xl mb-8 opacity-90">
            Use our tools to calculate affordability and get pre-qualified today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/affordability">
              <Button size="lg" variant="secondary" data-testid="button-calculate-affordability">
                Calculate Affordability
              </Button>
            </Link>
            <Link href="/pre-qualification">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-purple-600" data-testid="button-get-prequalified">
                Get Pre-Qualified
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
