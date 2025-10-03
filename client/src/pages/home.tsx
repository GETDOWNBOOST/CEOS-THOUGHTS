import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PropertyCard from "@/components/property-card";
import AgentCard from "@/components/agent-card";
import MortgageCalculator from "@/components/mortgage-calculator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Link } from "wouter";
import { Heart, Smile, Check, Star, TrendingUp, Globe, DollarSign, Play, Award, TrendingDown, Clock, CalendarCheck, Users } from "lucide-react";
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
      name: "Sarah M.",
      location: "Vancouver • 2 weeks ago",
      text: "Down made buying our first home in Vancouver possible! The $19,500 boost covered our closing costs and gave us breathing room. Our agent was patient and never pushy.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Michael & Jennifer T.",
      location: "Burnaby • 1 month ago",
      text: "We saved $22,000 with the Down Payment Boost on our townhouse! The whole process was transparent and our salaried agent truly had our best interests at heart.",
      avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Priya K.",
      location: "Surrey • 3 weeks ago",
      text: "As a first-time buyer, I was nervous about the process. Down's team made everything easy to understand. The $16,800 boost helped me furnish my new place!",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "David L.",
      location: "Richmond • 2 months ago",
      text: "The Fire Sale pricing was incredible - we got our condo for 20% below market value PLUS the down payment boost. Down delivered on every promise.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Emma & James W.",
      location: "Coquitlam • 1 month ago",
      text: "We interviewed 5 realtors before choosing Down. Best decision ever! Our agent was salaried so no pressure tactics. We got $20,500 back at closing.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Kevin C.",
      location: "New Westminster • 3 weeks ago",
      text: "Down's AI matching saved us months of searching. Found our perfect home in week 2. The $18,200 boost was the cherry on top. Highly recommend!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Lisa & Tom H.",
      location: "Langley • 2 weeks ago",
      text: "Moving from Alberta, we didn't know BC's market. Down's team guided us through everything. Got pre-approved in 24 hours and closed on our dream home!",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Marcus R.",
      location: "West Vancouver • 1 month ago",
      text: "Luxury home shopping with Down was refreshing. No commission pressure, just honest advice. Negotiated $35,000 below asking and got max $25,000 boost.",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Jasmine P.",
      location: "Maple Ridge • 3 weeks ago",
      text: "Single mom here - thought homeownership was impossible. Down proved me wrong! The boost covered my entire down payment shortage. Forever grateful!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    },
    {
      name: "Ryan & Michelle B.",
      location: "Port Moody • 2 months ago",
      text: "Down's technology + human expertise = perfect combo. Virtual tours, instant showings, and $21,500 cashback. This is the future of real estate!",
      avatar: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">As Featured On</p>
              <div className="flex flex-wrap justify-center items-center gap-8">
                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                  <svg width="140" height="30" viewBox="0 0 140 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#1E3A8A">Bloomberg</text>
                  </svg>
                </div>
                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                  <svg width="140" height="30" viewBox="0 0 140 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="20" fontFamily="Georgia, serif" fontSize="16" fontWeight="bold" fill="#000">The New York Times</text>
                  </svg>
                </div>
                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                  <svg width="80" height="30" viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#E31B23">CP24</text>
                  </svg>
                </div>
                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                  <svg width="120" height="30" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="#0F1419">Global News</text>
                  </svg>
                </div>
                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                  <svg width="120" height="30" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#720E9E">Yahoo Finance</text>
                  </svg>
                </div>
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

      {/* Client Testimonials Carousel */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Real Buyers. Real Stories.</h2>
            <p className="text-xl text-gray-600">Join thousands of BC homeowners who saved with Down Payment Boost</p>
          </div>

          <Carousel 
            opts={{ align: "start", loop: true }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-gradient-to-br from-gray-50 to-blue-50 border-2 border-gray-200 hover:border-primary/50 transition-all h-full">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center mb-4">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name} 
                          className="w-14 h-14 rounded-full border-2 border-white shadow-md"
                        />
                        <div className="ml-3">
                          <p className="font-bold text-gray-900">{testimonial.name}</p>
                          <p className="text-gray-500 text-xs">{testimonial.location}</p>
                        </div>
                      </div>
                      <div className="flex text-yellow-400 mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed flex-grow italic">"{testimonial.text}"</p>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-xs text-gray-500 flex items-center">
                          <Check className="w-3 h-3 mr-1 text-green-600" />
                          Verified Down Buyer
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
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
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Get Pre-Approved in 24hr</h3>
                <p className="text-gray-600">We partner with top lenders to show you what you can afford — within a day, not weeks.</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <Users className="w-10 h-10 text-green-700" />
                </div>
                <h3 className="text-xl font-semibold mb-4">REALTORS® Built for Buyers</h3>
                <p className="text-gray-600">Our agents are salaried — not commission-driven. You move at your pace, with real guidance.</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <CalendarCheck className="w-10 h-10 text-purple-700" />
                </div>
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

      {/* Video Interview Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">See How Down Works</h2>
              <p className="text-xl text-gray-300 mb-8">
                Watch Joshua Daniel, CEO & REALTOR®, explain how our Down Payment Boost program helps BC homebuyers get into their dream homes faster.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Check className="h-6 w-6 text-green-400 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-300">Up to $25,000 towards your down payment</p>
                </div>
                <div className="flex items-start">
                  <Check className="h-6 w-6 text-green-400 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-300">No repayment required, ever</p>
                </div>
                <div className="flex items-start">
                  <Check className="h-6 w-6 text-green-400 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-300">Professional salaried agents focused on your success</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gray-700 rounded-xl overflow-hidden shadow-2xl relative group cursor-pointer" data-testid="video-player">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450" 
                  alt="CEO Interview" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center group-hover:bg-opacity-30 transition-all">
                  <div className="bg-white rounded-full p-6 group-hover:scale-110 transition-transform">
                    <Play className="h-12 w-12 text-primary" fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Graph Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Agent Rewards Work</h2>
            <p className="text-xl text-gray-600">Our agents are incentivized to find you the best deal — not the highest commission</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">Base Salary</span>
                      <span className="text-sm font-bold text-primary">$75,000/year</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-primary h-3 rounded-full" style={{width: '60%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">Client Satisfaction Bonus</span>
                      <span className="text-sm font-bold text-green-600">Up to $30,000</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full" style={{width: '80%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">Traditional Commission</span>
                      <span className="text-sm font-bold text-red-600 line-through">$0</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-red-500 h-3 rounded-full" style={{width: '0%'}}></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            <div className="space-y-6">
              <div className="flex items-start">
                <Award className="h-8 w-8 text-primary mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Paid for Performance, Not Sales Pressure</h3>
                  <p className="text-gray-600">Our agents earn bonuses based on your satisfaction, not their commission split.</p>
                </div>
              </div>
              <div className="flex items-start">
                <TrendingDown className="h-8 w-8 text-green-600 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Lower Price = Bigger Boost for You</h3>
                  <p className="text-gray-600">When you pay less, you save more on your down payment boost.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Heart className="h-8 w-8 text-red-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Win-Win Partnership</h3>
                  <p className="text-gray-600">Your success is our success. We're aligned with your goals, not the seller's.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories with Check Images */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Real Buyers. Real Savings.</h2>
            <p className="text-xl text-gray-600">See how much BC homebuyers saved with our Down Payment Boost</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Happy homebuyer with check" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <div className="text-white">
                    <p className="text-3xl font-bold mb-1">$18,500</p>
                    <p className="text-sm">Sarah & Michael • Vancouver</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-gray-600">"We couldn't believe it when we got the check. $18,500 made all the difference for our first home!"</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Excited homebuyer holding check" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <div className="text-white">
                    <p className="text-3xl font-bold mb-1">$22,000</p>
                    <p className="text-sm">Jennifer • Burnaby</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-gray-600">"Down helped me achieve my dream of homeownership. The boost covered my closing costs and then some!"</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Family celebrating with check" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <div className="text-white">
                    <p className="text-3xl font-bold mb-1">$25,000</p>
                    <p className="text-sm">David & Lisa • Surrey</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-gray-600">"Maximum boost! We used it to upgrade to a bigger home for our growing family."</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about the Down Payment Boost</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4" data-testid="faq-accordion">
            <AccordionItem value="item-1" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline" data-testid="faq-trigger-1">
                How much money can I get with the Down Payment Boost?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600" data-testid="faq-content-1">
                You can receive up to 1.5% of the purchase price, up to a maximum of $25,000. For example, on a $1,000,000 home, you could receive $15,000. The exact amount depends on the property value and our commission structure.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline" data-testid="faq-trigger-2">
                Do I have to pay back the Down Payment Boost?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600" data-testid="faq-content-2">
                No! There is absolutely no repayment required. This is not a loan or second mortgage. It's our way of sharing our commission with you, and you keep 100% ownership of your home. You never have to pay us back, even if you sell the property.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline" data-testid="faq-trigger-3">
                When do I receive the money?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600" data-testid="faq-content-3">
                You'll receive your Down Payment Boost approximately 2 weeks before your closing date. This gives you time to coordinate with your lender and ensures the funds are available when you need them most.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline" data-testid="faq-trigger-4">
                Can I use Down for any property in BC?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600" data-testid="faq-content-4">
                Yes! We serve all major BC markets including Vancouver, Burnaby, Surrey, Coquitlam, Richmond, New Westminster, and surrounding areas. Whether you're looking for a condo, townhouse, or single-family home, we can help.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline" data-testid="faq-trigger-5">
                How are your agents different from traditional realtors?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600" data-testid="faq-content-5">
                Our agents are salaried professionals, not commission-based. This means they're motivated by your satisfaction and success, not by maximizing their commission. They earn bonuses based on client reviews and successful closings, ensuring they're always working in your best interest.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline" data-testid="faq-trigger-6">
                Is there a catch or hidden fees?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600" data-testid="faq-content-6">
                No catch! There are no hidden fees, no strings attached, and no fine print. We make our money from the seller's commission (which they pay anyway), and we simply choose to share a portion of it with you. It's that simple.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">Still have questions?</p>
            <Link href="/contact">
              <Button size="lg" data-testid="button-contact-us">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
