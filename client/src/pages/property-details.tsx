import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRoute } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import AgentCard from "@/components/agent-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, Bed, Bath, Square, MapPin, Calendar, Clock, Share2, Calculator } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Property, Agent } from "@shared/schema";

export default function PropertyDetails() {
  const [, params] = useRoute("/property/:id");
  const propertyId = params?.id;
  const [tourFormOpen, setTourFormOpen] = useState(false);
  const [tourData, setTourData] = useState({
    preferredDate: "",
    preferredTime: "",
    message: "",
    agentId: ""
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: property, isLoading: propertyLoading } = useQuery<Property>({
    queryKey: ["/api/properties", propertyId],
    enabled: !!propertyId,
  });

  const { data: agents } = useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });

  const tourMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/tour-requests", {
        ...data,
        propertyId,
        preferredDate: new Date(data.preferredDate + "T" + data.preferredTime),
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Tour Request Sent",
        description: "Your tour request has been sent to the agent. They will contact you shortly.",
      });
      setTourFormOpen(false);
      setTourData({ preferredDate: "", preferredTime: "", message: "", agentId: "" });
      queryClient.invalidateQueries({ queryKey: ["/api/tour-requests"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send tour request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const calculateMortgage = (price: number, downPayment: number = 0.1) => {
    const principal = price * (1 - downPayment);
    const monthlyRate = 0.0625 / 12; // 6.25% annual rate
    const numPayments = 25 * 12; // 25 years
    
    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    return Math.round(monthlyPayment);
  };

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tourData.preferredDate || !tourData.preferredTime || !tourData.agentId) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    tourMutation.mutate(tourData);
  };

  if (propertyLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="animate-pulse">
            <div className="h-96 bg-gray-200 rounded-lg mb-8"></div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <div className="h-8 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
              <div>
                <div className="h-64 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h1>
          <p className="text-gray-600 mb-8">The property you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
        <Footer />
      </div>
    );
  }

  const monthlyPayment = calculateMortgage(property.price);
  const suggestedAgent = agents?.[0]; // For simplicity, suggest the first agent

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Property Images */}
        <div className="relative mb-8">
          <img 
            src={property.imageUrl} 
            alt={`${property.address} exterior`}
            className="w-full h-96 object-cover rounded-lg"
          />
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
              <Heart className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Property Details */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{formatPrice(property.price)}</h1>
                <Badge variant="secondary">{property.propertyType}</Badge>
              </div>
              
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{property.address}, {property.city}, {property.province} {property.postalCode}</span>
              </div>
              
              <div className="flex space-x-6 text-gray-600 mb-6">
                <div className="flex items-center">
                  <Bed className="w-5 h-5 mr-2" />
                  <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}</span>
                </div>
                <div className="flex items-center">
                  <Bath className="w-5 h-5 mr-2" />
                  <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}</span>
                </div>
                <div className="flex items-center">
                  <Square className="w-5 h-5 mr-2" />
                  <span>{property.squareFeet} sq ft</span>
                </div>
              </div>

              {property.downPaymentBoost && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-green-800 mb-2">Down Payment Boost Available</h3>
                  <p className="text-green-700 text-lg font-medium">
                    Save up to {formatPrice(property.downPaymentBoost)} on this property
                  </p>
                  <p className="text-green-600 text-sm mt-1">
                    Get rewarded straight from our commission - no strings attached!
                  </p>
                </div>
              )}
            </div>

            <Separator className="my-6" />

            {/* Property Description */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">About This Property</h2>
              <p className="text-gray-600 leading-relaxed">
                {property.description || `Beautiful ${property.propertyType.toLowerCase()} located in the heart of ${property.city}. This well-maintained property offers ${property.bedrooms} bedrooms and ${property.bathrooms} bathrooms across ${property.squareFeet} square feet of living space. Perfect for those looking for a comfortable home in a prime location with easy access to amenities and transportation.`}
              </p>
            </div>

            <Separator className="my-6" />

            {/* Monthly Payment Calculator */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Calculator className="w-5 h-5 mr-2" />
                  Monthly Payment Estimate
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-2xl font-bold text-primary mb-2">
                      {formatPrice(monthlyPayment)}
                    </div>
                    <p className="text-gray-600 text-sm">
                      Based on 10% down payment, 6.25% interest rate, 25-year amortization
                    </p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Principal & Interest:</span>
                      <span>{formatPrice(monthlyPayment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Property Tax (est.):</span>
                      <span>{formatPrice(Math.round(property.price * 0.0074 / 12))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Home Insurance (est.):</span>
                      <span>$200</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tour Booking */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Schedule a Tour</h3>
                <p className="text-gray-600 mb-4">
                  See this property in person with one of our professional agents.
                </p>
                
                <Dialog open={tourFormOpen} onOpenChange={setTourFormOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full mb-3">
                      <Calendar className="w-4 h-4 mr-2" />
                      Book a Tour
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Schedule Your Tour</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleTourSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="preferredDate">Preferred Date</Label>
                        <Input
                          id="preferredDate"
                          type="date"
                          value={tourData.preferredDate}
                          onChange={(e) => setTourData(prev => ({ ...prev, preferredDate: e.target.value }))}
                          className="mt-2"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="preferredTime">Preferred Time</Label>
                        <Select 
                          value={tourData.preferredTime} 
                          onValueChange={(value) => setTourData(prev => ({ ...prev, preferredTime: value }))}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="09:00">9:00 AM</SelectItem>
                            <SelectItem value="10:00">10:00 AM</SelectItem>
                            <SelectItem value="11:00">11:00 AM</SelectItem>
                            <SelectItem value="12:00">12:00 PM</SelectItem>
                            <SelectItem value="13:00">1:00 PM</SelectItem>
                            <SelectItem value="14:00">2:00 PM</SelectItem>
                            <SelectItem value="15:00">3:00 PM</SelectItem>
                            <SelectItem value="16:00">4:00 PM</SelectItem>
                            <SelectItem value="17:00">5:00 PM</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="agentId">Preferred Agent</Label>
                        <Select 
                          value={tourData.agentId} 
                          onValueChange={(value) => setTourData(prev => ({ ...prev, agentId: value }))}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select an agent" />
                          </SelectTrigger>
                          <SelectContent>
                            {agents?.map((agent) => (
                              <SelectItem key={agent.id} value={agent.id}>
                                {agent.firstName} {agent.lastName} - {agent.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="message">Message (Optional)</Label>
                        <Textarea
                          id="message"
                          placeholder="Any specific questions or requirements?"
                          value={tourData.message}
                          onChange={(e) => setTourData(prev => ({ ...prev, message: e.target.value }))}
                          className="mt-2"
                        />
                      </div>
                      
                      <Button type="submit" className="w-full" disabled={tourMutation.isPending}>
                        {tourMutation.isPending ? "Sending..." : "Request Tour"}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
                
                <Button variant="outline" className="w-full">
                  <Clock className="w-4 h-4 mr-2" />
                  Virtual Tour
                </Button>
              </CardContent>
            </Card>

            {/* Suggested Agent */}
            {suggestedAgent && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Your Agent</h3>
                  <AgentCard agent={suggestedAgent} />
                </CardContent>
              </Card>
            )}

            {/* Neighborhood Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Neighborhood</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Walk Score:</span>
                    <span className="font-medium">85/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transit Score:</span>
                    <span className="font-medium">78/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bike Score:</span>
                    <span className="font-medium">72/100</span>
                  </div>
                </div>
                <Button variant="link" className="p-0 h-auto text-primary text-sm mt-3">
                  View Neighborhood Details
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
