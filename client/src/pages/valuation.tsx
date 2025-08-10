import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { HomeValuation } from "@shared/schema";

export default function Valuation() {
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    postalCode: ""
  });
  const [valuation, setValuation] = useState<HomeValuation | null>(null);
  const { toast } = useToast();

  const valuationMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/valuations", data);
      return response.json();
    },
    onSuccess: (data) => {
      setValuation(data);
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
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Instant Home Valuation
            </h1>
            <p className="text-xl text-gray-600">
              Get AI-powered estimates and future forecasts for any property
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Enter Property Address</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="address">Street Address</Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder="123 Main Street"
                        value={formData.address}
                        onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                        className="mt-2"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          type="text"
                          placeholder="Toronto"
                          value={formData.city}
                          onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="postalCode">Postal Code</Label>
                        <Input
                          id="postalCode"
                          type="text"
                          placeholder="M5V 3A8"
                          value={formData.postalCode}
                          onChange={(e) => setFormData(prev => ({ ...prev, postalCode: e.target.value }))}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={valuationMutation.isPending}
                    >
                      {valuationMutation.isPending ? "Generating..." : "Get Instant Valuation"}
                    </Button>
                  </form>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">
                    {valuation ? "Your Valuation Report" : "Sample Valuation Report"}
                  </h4>
                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Current Value:</span>
                          <span className="font-semibold">
                            {valuation ? formatCurrency(valuation.currentValue) : "$725,000"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">3-Month Forecast:</span>
                          <span className="font-semibold text-secondary">
                            {valuation && valuation.threeMonthForecast ? (
                              <>
                                {formatCurrency(valuation.threeMonthForecast)} 
                                <span className="text-sm ml-1">
                                  ({formatPercentage(valuation.currentValue, valuation.threeMonthForecast)})
                                </span>
                              </>
                            ) : (
                              "$738,000 (+1.8%)"
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">1-Year Forecast:</span>
                          <span className="font-semibold text-secondary">
                            {valuation && valuation.oneYearForecast ? (
                              <>
                                {formatCurrency(valuation.oneYearForecast)}
                                <span className="text-sm ml-1">
                                  ({formatPercentage(valuation.currentValue, valuation.oneYearForecast)})
                                </span>
                              </>
                            ) : (
                              "$768,000 (+5.9%)"
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sale Probability:</span>
                          <span className="font-semibold">
                            {valuation ? `${valuation.saleProbability}%` : "87%"}
                          </span>
                        </div>
                      </div>
                      
                      {valuation && (
                        <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-green-800 text-sm font-medium text-center">
                            Potential Down Payment Boost: {formatCurrency(valuation.currentValue * 0.015)}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
