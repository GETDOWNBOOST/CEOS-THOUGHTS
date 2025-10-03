import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PropertyCard from "@/components/property-card";
import AgentCard from "@/components/agent-card";
import MortgageCalculator from "@/components/mortgage-calculator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Heart, Smile, Check, Star, TrendingUp, Globe, DollarSign } from "lucide-react";
import type { Property, Agent } from "@shared/schema";

export default function Home() {
  const { data: featuredProperties, isLoading: propertiesLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties/featured"],
  });

  const { data: agents, isLoading: agentsLoading } = useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });

  const testimonials = [
    {
      name: "Anika A.",
      location: "Mississauga • 1 month ago",
      text: "Our experience with Down has been full of strengths, but the one I appreciated the most was their highly engaged approach to communication and coordination.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b665?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Nicolas A.",
      location: "Mississauga • 1 month ago",
      text: "We can't recommend Down enough for anyone looking for a dedicated, knowledgeable, and genuinely helpful real estate team.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Tasmiah K.",
      location: "Pickering • 2 months ago",
      text: "In the current housing market, where buying is out of reach for many, it's refreshing to have a company that genuinely helps buyers navigate the process.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-8 mb-8">
              <div className="flex items-center opacity-60">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <span className="ml-2 text-lg font-semibold text-gray-700">Bloomberg</span>
              </div>
              <div className="flex items-center opacity-60">
                <Globe className="h-8 w-8 text-red-600" />
                <span className="ml-2 text-lg font-semibold text-gray-700">Global News</span>
              </div>
              <div className="flex items-center opacity-60">
                <DollarSign className="h-8 w-8 text-purple-600" />
                <span className="ml-2 text-lg font-semibold text-gray-700">Yahoo Finance</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Meet The Down<br />
              <span className="text-primary">Payment Boost</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Get rewarded with up to <span className="font-semibold text-blue-900">$25,000</span> towards your home purchase — straight from our commission.
            </p>
            
            <Link href="/pre-qualification">
              <Button size="lg" className="text-lg px-8 py-4 mb-12">
                Get Started
              </Button>
            </Link>

            {/* Value Props Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Heart className="text-2xl text-red-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">We Win Together</h3>
                <p className="text-gray-600">Down earns 2.5% commission from the seller. We give you up to 1.5% back. Before you move in.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Smile className="text-2xl text-yellow-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Repayment, Ever</h3>
                <p className="text-gray-600">You keep 100% ownership. We don't ask for repayment. It's just our way of sharing the win.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Check className="text-2xl text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Paid Before You Close</h3>
                <p className="text-gray-600">You get your money two weeks before closing. No delays. No last-minute surprises.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Real People. Real Rewards.</h2>
            <p className="text-xl text-gray-600">We're helping Canadians close the gap — one down payment at a time.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-50">
                <CardContent className="p-6">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full mb-4"
                  />
                  <div className="flex text-yellow-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-gray-500 text-sm">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">More Than Just A Boost</h2>
            <p className="text-xl text-gray-600">Salaried realtors, on-demand showings and lenders. All in one place, working for you.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8 text-center">
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250" 
                  alt="Pre-approval process" 
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />
                <h3 className="text-xl font-semibold mb-4">Get Pre-Approved in 24hr</h3>
                <p className="text-gray-600">We partner with top lenders to show you what you can afford — within a day, not weeks.</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8 text-center">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250" 
                  alt="Professional realtor" 
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />
                <h3 className="text-xl font-semibold mb-4">REALTORS® Built for Buyers</h3>
                <p className="text-gray-600">Our agents are salaried — not commission-driven. You move at your pace, with real guidance.</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8 text-center">
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250" 
                  alt="Property showing schedule" 
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />
                <h3 className="text-xl font-semibold mb-4">Showings On Your Schedule</h3>
                <p className="text-gray-600">Browse homes and book showings instantly — on your time, not your agent's.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Agent Profiles */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Your Dedicated Agents</h2>
            <p className="text-xl text-gray-600">Professional, salaried agents focused on your success</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {agentsLoading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-100 animate-pulse rounded-xl h-64"></div>
              ))
            ) : (
              agents?.slice(0, 4).map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Properties</h2>
              <p className="text-xl text-gray-600">Every home is a Down home</p>
            </div>
            <Link href="/search">
              <Button>Browse All Homes</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {propertiesLoading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="bg-white animate-pulse rounded-xl h-96"></div>
              ))
            ) : (
              featuredProperties?.slice(0, 3).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Mortgage Calculator */}
      <MortgageCalculator />

      <Footer />
    </div>
  );
}
