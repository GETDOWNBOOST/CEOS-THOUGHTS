import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, Home as HomeIcon, DollarSign, Calendar, Sparkles } from "lucide-react";
import type { HomeValuation } from "@shared/schema";

export default function Valuation() {
  // Pre-fill with example BC address
  const [formData, setFormData] = useState({
    address: "1234 Main Street",
    city: "Vancouver",
    postalCode: "V6B 1A1"
  });
  const [valuation, setValuation] = useState<HomeValuation | null>(null);
  const [showDemo, setShowDemo] = useState(true);
  const { toast } = useToast();

  // Show demo valuation on component mount
  useEffect(() => {
    if (showDemo) {
      setValuation({
        id: "demo",
        address: "1234 Main Street",
        city: "Vancouver",
        postalCode: "V6B 1A1",
        currentValue: 985000,
        threeMonthForecast: 1005000,
        oneYearForecast: 1048000,
        saleProbability: 92,
        createdAt: new Date()
      });
    }
  }, [showDemo]);

  const valuationMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/valuations", data);
      return response.json();
    },
    onSuccess: (data) => {
      setValuation(data);
      setShowDemo(false);
      toast({
        title: "Valuation Complete",
        description: "Your home valuation has been generated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate valuation. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.address || !formData.city || !formData.postalCode) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    setShowDemo(false);
    valuationMutation.mutate(formData);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (current: number, future: number) => {
    const change = ((future - current) / current) * 100;
    return change > 0 ? `+${change.toFixed(1)}%` : `${change.toFixed(1)}%`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Header />
      
      {/* Hero Section with Form */}
      <section className="pt-12 pb-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6" />
              <h1 className="text-3xl md:text-5xl font-bold">
                Instant Home Valuation
              </h1>
            </div>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Get AI-powered estimates and future forecasts for any property in seconds
            </p>
          </div>

          <Card className="max-w-4xl mx-auto bg-white/95 backdrop-blur">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <Label htmlFor="address" className="text-gray-700">Street Address</Label>
                    <Input
                      id="address"
                      type="text"
                      placeholder="1234 Main Street"
                      value={formData.address}
                      onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                      className="mt-2"
                      data-testid="input-address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city" className="text-gray-700">City</Label>
                    <Input
                      id="city"
                      type="text"
                      placeholder="Vancouver"
                      value={formData.city}
                      onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                      className="mt-2"
                      data-testid="input-city"
                    />
                  </div>
                  <div>
                    <Label htmlFor="postalCode" className="text-gray-700">Postal Code</Label>
                    <Input
                      id="postalCode"
                      type="text"
                      placeholder="V6B 1A1"
                      value={formData.postalCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, postalCode: e.target.value }))}
                      className="mt-2"
                      data-testid="input-postal-code"
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full md:w-auto px-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" 
                  disabled={valuationMutation.isPending}
                  data-testid="button-get-valuation"
                >
                  {valuationMutation.isPending ? "Generating Valuation..." : "Get Your Valuation"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Valuation Results Section */}
      {valuation && (
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Demo Badge */}
            {showDemo && (
              <div className="flex justify-center mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 border-2 border-yellow-400 rounded-full">
                  <Sparkles className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm font-semibold text-yellow-800">Sample Demo Valuation</span>
                </div>
              </div>
            )}

            {/* Property Address */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 text-gray-600 mb-2">
                <HomeIcon className="w-5 h-5" />
                <p className="text-lg">
                  {valuation.address}, {valuation.city}, BC {valuation.postalCode}
                </p>
              </div>
            </div>

            {/* Current Value - Hero Card */}
            <Card className="mb-8 bg-gradient-to-br from-purple-600 to-blue-600 text-white border-0 shadow-2xl">
              <CardContent className="p-8 md:p-12 text-center">
                <div className="inline-flex items-center gap-3 mb-4">
                  <DollarSign className="w-8 h-8" />
                  <h2 className="text-2xl font-semibold">Estimated Home Value</h2>
                </div>
                <div className="text-6xl md:text-7xl font-bold mb-4" data-testid="text-current-value">
                  {formatCurrency(valuation.currentValue)}
                </div>
                <p className="text-purple-100 text-lg">
                  AI-powered valuation based on recent market data
                </p>
              </CardContent>
            </Card>

            {/* Forecasts Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* 3-Month Forecast */}
              {valuation.threeMonthForecast && (
                <Card className="border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar className="w-5 h-5 text-purple-600" />
                          <h3 className="text-lg font-semibold text-gray-900">3-Month Forecast</h3>
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-3month-forecast">
                          {formatCurrency(valuation.threeMonthForecast)}
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <span className="text-green-600 font-semibold text-lg">
                            {formatPercentage(valuation.currentValue, valuation.threeMonthForecast)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* 1-Year Forecast */}
              {valuation.oneYearForecast && (
                <Card className="border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-semibold text-gray-900">1-Year Forecast</h3>
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-1year-forecast">
                          {formatCurrency(valuation.oneYearForecast)}
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <span className="text-green-600 font-semibold text-lg">
                            {formatPercentage(valuation.currentValue, valuation.oneYearForecast)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Additional Info Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Sale Probability</h3>
                  <div className="text-4xl font-bold text-green-600 mb-2" data-testid="text-sale-probability">
                    {valuation.saleProbability}%
                  </div>
                  <p className="text-gray-600">Likelihood of selling within 60 days at this price</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Down Payment Boost</h3>
                  <div className="text-4xl font-bold text-purple-600 mb-2" data-testid="text-down-payment-boost">
                    {formatCurrency(valuation.currentValue * 0.015)}
                  </div>
                  <p className="text-gray-600">Potential assistance available for qualified buyers</p>
                </CardContent>
              </Card>
            </div>

            {/* Market Insights */}
            {showDemo && (
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Market Insights</h3>
                  <p className="text-gray-700" data-testid="text-market-insights">
                    AI-powered valuation based on recent comparable sales in Vancouver's Yaletown neighborhood. Market conditions show steady growth with strong demand for properties in this area.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* CTA Button */}
            <div className="text-center mt-8">
              <Button 
                onClick={() => {
                  setShowDemo(false);
                  setValuation(null);
                  setFormData({ address: "", city: "", postalCode: "" });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-6 text-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                data-testid="button-try-another"
              >
                <HomeIcon className="w-5 h-5 mr-2" />
                Try Another Address
              </Button>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
