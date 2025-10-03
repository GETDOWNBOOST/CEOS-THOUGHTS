import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Search, FileCheck, Home, DollarSign, CheckCircle, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Browse & Fall in Love",
      description: "Search thousands of BC homes using our AI-powered platform. Swipe through properties, save your favorites, and get instant recommendations based on your preferences.",
      icon: Search,
      color: "blue"
    },
    {
      number: "02",
      title: "Get Pre-Qualified",
      description: "Apply for mortgage pre-qualification in minutes. Our partner lenders review your application and provide you with a pre-approval letter within 24 hours.",
      icon: FileCheck,
      color: "green"
    },
    {
      number: "03",
      title: "Tour & Make an Offer",
      description: "Book showings on your schedule with our salaried agents. When you find 'the one', we'll help you craft a competitive offer and negotiate the best deal.",
      icon: Home,
      color: "purple"
    },
    {
      number: "04",
      title: "Get Your Down Payment Boost",
      description: "Receive up to $25,000 (1.5% of purchase price) from our commission — two weeks before closing. Use it for your down payment, closing costs, or moving expenses.",
      icon: DollarSign,
      color: "orange"
    },
    {
      number: "05",
      title: "Move In & Celebrate",
      description: "Close on your dream home and move in. Keep 100% ownership — no repayment required, ever. Your boost is yours to keep!",
      icon: CheckCircle,
      color: "red"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="how-it-works-title">
              How Down Works
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              From search to close, we've streamlined the home buying process to save you time, money, and stress.
            </p>
            <Link href="/search">
              <Button size="lg" variant="secondary" data-testid="button-start-browsing">
                Start Browsing Homes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const getGradientClass = (color: string) => {
                const gradients: Record<string, string> = {
                  blue: 'bg-gradient-to-br from-blue-500 to-blue-600',
                  green: 'bg-gradient-to-br from-green-500 to-green-600',
                  purple: 'bg-gradient-to-br from-purple-500 to-purple-600',
                  orange: 'bg-gradient-to-br from-orange-500 to-orange-600',
                  red: 'bg-gradient-to-br from-red-500 to-red-600'
                };
                return gradients[color] || 'bg-gradient-to-br from-gray-500 to-gray-600';
              };
              
              return (
                <Card key={index} className="overflow-hidden shadow-xl" data-testid={`step-card-${index}`}>
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className={`${getGradientClass(step.color)} p-12 flex items-center justify-center text-white`}>
                        <div className="text-center">
                          <div className="text-8xl font-bold opacity-20 mb-4">{step.number}</div>
                          <Icon className="h-24 w-24 mx-auto" />
                        </div>
                      </div>
                      <div className="p-12">
                        <h3 className="text-3xl font-bold text-gray-900 mb-4" data-testid={`step-title-${index}`}>
                          {step.title}
                        </h3>
                        <p className="text-lg text-gray-600 mb-6" data-testid={`step-description-${index}`}>
                          {step.description}
                        </p>
                        {index < steps.length - 1 && (
                          <div className="flex items-center text-primary font-semibold">
                            <span>Next Step</span>
                            <ArrowRight className="h-5 w-5 ml-2" />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Different Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Down Is Different</h2>
            <p className="text-xl text-gray-600">We put buyers first, not commissions</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Traditional Real Estate</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-red-100 rounded-full p-1 mr-3 mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Commission-Driven Agents</p>
                    <p className="text-gray-600">Motivated to close deals quickly, not find you the best value</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 rounded-full p-1 mr-3 mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">5% Total Commission</p>
                    <p className="text-gray-600">$50,000 on a $1M home — paid by seller, baked into price</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 rounded-full p-1 mr-3 mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Limited Availability</p>
                    <p className="text-gray-600">Schedule showings around your agent's availability</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Down Way</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Salaried Agents</p>
                    <p className="text-gray-600">Earn bonuses based on YOUR satisfaction, not commission</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Up to $25,000 Back to You</p>
                    <p className="text-gray-600">We share our commission with you — before you even close</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">On-Demand Showings</p>
                    <p className="text-gray-600">Book tours instantly on YOUR schedule, 7 days a week</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join hundreds of BC homebuyers who've saved thousands with Down
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pre-qualification">
              <Button size="lg" data-testid="button-get-qualified">
                Get Pre-Qualified
              </Button>
            </Link>
            <Link href="/search">
              <Button size="lg" variant="outline" data-testid="button-browse-homes">
                Browse Homes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
