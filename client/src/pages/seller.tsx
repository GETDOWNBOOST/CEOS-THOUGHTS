import { useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { User, TrendingUp, Camera, CheckCircle, DollarSign, Users, Zap, Star, Check, X } from "lucide-react";

export default function Seller() {
  useEffect(() => {
    document.title = "Sell Your BC Home | Save Thousands with Down - 1% Commission";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Sell your BC home with Down's 1% commission model and save $15,000+. Full-service realtor support with professional photography, MLS listing, and end-to-end guidance for Lower Mainland homeowners."
      );
    }
  }, []);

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
      name: "Ryan & Michelle B.",
      location: "Port Moody • 2 months ago",
      text: "Down's technology + human expertise = perfect combo. Virtual tours, instant showings, and $21,500 cashback. This is the future of real estate!",
      avatar: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-blue-700 opacity-95"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6" data-testid="text-hero-heading">
              Save $15,000+ when you<br />sell your BC home
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-10 max-w-3xl mx-auto">
              Experience full-service support at a fraction of the cost
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/valuation">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold" data-testid="button-instant-valuation">
                  Get Instant Valuation
                </Button>
              </Link>
              <Link href="/agents">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold" data-testid="button-get-started">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center gap-3 mb-6">
              <div className="h-12 w-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                <span className="gradient-text">$800,000+</span> in commissions saved
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              by 150+ BC home sellers across the Lower Mainland
            </p>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-10">
              Our mission is to empower BC Canadians to sell their homes with ease and confidence,
              keeping more money in their pockets for what matters most.
            </p>
            <Link href="/valuation">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-6 text-lg" data-testid="button-start-saving">
                Start Saving Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About/Credibility Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              BC's Fastest Growing Real Estate Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by hundreds of BC homeowners for transparent, tech-powered real estate solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2" data-testid="text-transaction-volume">
                  $75M+
                </div>
                <div className="text-gray-600 font-medium">Transaction Volume</div>
              </CardContent>
            </Card>
            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-blue-600 mb-2" data-testid="text-agent-count">
                  25+
                </div>
                <div className="text-gray-600 font-medium">Expert BC Agents</div>
              </CardContent>
            </Card>
            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2" data-testid="text-satisfaction">
                  98%
                </div>
                <div className="text-gray-600 font-medium">Customer Satisfaction</div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-2 bg-white px-6 py-4 rounded-full shadow-lg">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <span className="ml-2 text-gray-900 font-semibold">4.9/5 on Google Reviews</span>
            </div>
            
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">As Featured On</p>
              <div className="flex flex-wrap justify-center items-center gap-8">
                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                  <svg width="140" height="30" viewBox="0 0 140 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#1E3A8A">Bloomberg</text>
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Down Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How Down Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A simple 4-step process to sell your BC home with confidence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:shadow-xl transition-shadow border-2" data-testid="card-step-1">
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-bold text-purple-600 mb-2">STEP 1</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Consult a Down Realtor</h3>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Consultation" 
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-600 text-sm leading-relaxed">
                  Meet with your dedicated agent to discuss your goals, timeline, and get a professional valuation of your property.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2" data-testid="card-step-2">
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-bold text-purple-600 mb-2">STEP 2</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Prepare & Pre-Market</h3>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Pre-market" 
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-600 text-sm leading-relaxed">
                  Showcase your home to qualified buyers before the official MLS listing, generating early interest and offers.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2" data-testid="card-step-3">
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-bold text-purple-600 mb-2">STEP 3</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Showcase Your Home</h3>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Professional photography" 
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-600 text-sm leading-relaxed">
                  Professional photography, staging consultation, open houses, and maximum MLS exposure to attract serious buyers.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2" data-testid="card-step-4">
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-bold text-purple-600 mb-2">STEP 4</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Close with Confidence</h3>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Closing" 
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-600 text-sm leading-relaxed">
                  End-to-end support through negotiations, paperwork, and closing day to ensure a smooth, stress-free sale.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/agents">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-6 text-lg" data-testid="button-start-process">
                Start the Process
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Sell with Down */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Sell with Down
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Full-service support with incredible savings for BC homeowners
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-xl transition-shadow border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50" data-testid="card-benefit-commission">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Save Thousands with 1% Commission</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Pay just 1% listing commission (capped at $6,999) instead of the traditional 2-3%. 
                      On a $750,000 home, that's over $15,000 in savings you keep in your pocket.
                    </p>
                    <div className="bg-purple-100 border-l-4 border-purple-600 p-4 rounded">
                      <p className="text-sm font-semibold text-purple-900">
                        Example: $750K home = $7,500 traditional vs $6,999 with Down
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50" data-testid="card-benefit-buyers">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Access to Thousands of BC Buyers</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Tap into our growing network of pre-qualified buyers actively searching in Vancouver, 
                      Burnaby, Surrey, Coquitlam, Richmond, and across the Lower Mainland.
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">Vancouver</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">Burnaby</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">Surrey</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">Richmond</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50" data-testid="card-benefit-support">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Zap className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Dedicated End-to-End Support</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Work with the same dedicated agent from valuation to closing. No commission-driven pressure, 
                      just expert guidance focused on getting you the best outcome for your unique situation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50" data-testid="card-benefit-fullservice">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Camera className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Full-Service Realtor Experience</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Professional photography, strategic MLS listing, staging consultation, open houses, 
                      and AI-powered market insights. All included, no hidden fees or upgrades required.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Compare Your Options
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how Down stacks up against traditional and discount brokers
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white shadow-xl rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                  <th className="p-4 text-left font-bold text-lg">Features</th>
                  <th className="p-4 text-center font-bold text-lg bg-purple-700" data-testid="header-down">Down</th>
                  <th className="p-4 text-center font-bold text-lg">Traditional Agents</th>
                  <th className="p-4 text-center font-bold text-lg">Discount Broker</th>
                  <th className="p-4 text-center font-bold text-lg">Online Broker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Total Selling Cost ($750K home)</td>
                  <td className="p-4 text-center bg-purple-50">
                    <span className="font-bold text-purple-600 text-lg">$6,999</span>
                  </td>
                  <td className="p-4 text-center text-gray-600">$22,500</td>
                  <td className="p-4 text-center text-gray-600">$12,000</td>
                  <td className="p-4 text-center text-gray-600">$8,000</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Save $15K+ on Commission</td>
                  <td className="p-4 text-center bg-purple-50">
                    <Check className="w-6 h-6 text-green-600 mx-auto" data-testid="check-save-down" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <Check className="w-6 h-6 text-green-600 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Priority Access to Buyers</td>
                  <td className="p-4 text-center bg-purple-50">
                    <Check className="w-6 h-6 text-green-600 mx-auto" data-testid="check-buyers-down" />
                  </td>
                  <td className="p-4 text-center">
                    <Check className="w-6 h-6 text-green-600 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">AI-Powered Offer Negotiation</td>
                  <td className="p-4 text-center bg-purple-50">
                    <Check className="w-6 h-6 text-green-600 mx-auto" data-testid="check-ai-down" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Home & Market Insights</td>
                  <td className="p-4 text-center bg-purple-50">
                    <Check className="w-6 h-6 text-green-600 mx-auto" data-testid="check-insights-down" />
                  </td>
                  <td className="p-4 text-center">
                    <Check className="w-6 h-6 text-green-600 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Hosted Open Houses</td>
                  <td className="p-4 text-center bg-purple-50">
                    <Check className="w-6 h-6 text-green-600 mx-auto" data-testid="check-openhouse-down" />
                  </td>
                  <td className="p-4 text-center">
                    <Check className="w-6 h-6 text-green-600 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-sm text-gray-500">Extra Fee</span>
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">Professional Photography</td>
                  <td className="p-4 text-center bg-purple-50">
                    <Check className="w-6 h-6 text-green-600 mx-auto" data-testid="check-photo-down" />
                  </td>
                  <td className="p-4 text-center">
                    <Check className="w-6 h-6 text-green-600 mx-auto" />
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-sm text-gray-500">Extra Fee</span>
                  </td>
                  <td className="p-4 text-center">
                    <X className="w-6 h-6 text-red-500 mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-center mt-12">
            <Link href="/valuation">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-6 text-lg" data-testid="button-list-home">
                List Your Home with Down
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What BC Homeowners Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from satisfied sellers and buyers across the Lower Mainland
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-2" data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-xs text-gray-500">{testimonial.location}</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Save Thousands on Your Home Sale?
          </h2>
          <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto">
            Join 150+ BC homeowners who have already saved over $800,000 in commission fees. 
            Get your free instant home valuation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/valuation">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold" data-testid="button-final-valuation">
                Get Your Free Valuation
              </Button>
            </Link>
            <Link href="/agents">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold" data-testid="button-final-contact">
                Talk to an Agent
              </Button>
            </Link>
          </div>
          <p className="mt-8 text-purple-100">
            Questions? Call us at <a href="tel:+18444389696" className="font-bold underline hover:text-white">1-(844) GET-DOWN</a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
