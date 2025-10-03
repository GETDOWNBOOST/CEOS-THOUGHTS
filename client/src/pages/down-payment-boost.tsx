import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { DollarSign, Gift, TrendingUp, Shield, Users, Heart, Calculator, FileCheck } from "lucide-react";

export default function DownPaymentBoost() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block bg-white/20 rounded-full px-6 py-2 mb-6">
              <span className="text-sm font-semibold uppercase tracking-wide">No Repayment Required</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="boost-program-title">
              Down Payment Boost Program
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Get up to <span className="font-bold text-white">$25,000</span> towards your home purchase — before you close.
            </p>
            <Link href="/pre-qualification">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6" data-testid="button-qualify-now">
                Qualify for Your Boost
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How Much Can You Get */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Much Can You Get?</h2>
            <p className="text-xl text-gray-600">Up to 1.5% of your home's purchase price</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card className="text-center shadow-lg">
              <CardContent className="p-6">
                <p className="text-gray-600 mb-2">Purchase Price</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">$500,000</p>
                <div className="border-t pt-4 mt-4">
                  <p className="text-sm text-gray-600 mb-1">Your Boost</p>
                  <p className="text-3xl font-bold text-green-600">$7,500</p>
                </div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-lg">
              <CardContent className="p-6">
                <p className="text-gray-600 mb-2">Purchase Price</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">$750,000</p>
                <div className="border-t pt-4 mt-4">
                  <p className="text-sm text-gray-600 mb-1">Your Boost</p>
                  <p className="text-3xl font-bold text-green-600">$11,250</p>
                </div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-lg">
              <CardContent className="p-6">
                <p className="text-gray-600 mb-2">Purchase Price</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">$1,000,000</p>
                <div className="border-t pt-4 mt-4">
                  <p className="text-sm text-gray-600 mb-1">Your Boost</p>
                  <p className="text-3xl font-bold text-green-600">$15,000</p>
                </div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-lg border-2 border-green-500">
              <CardContent className="p-6">
                <div className="bg-green-100 rounded-full px-3 py-1 text-xs font-semibold text-green-700 mb-2 inline-block">
                  MAXIMUM
                </div>
                <p className="text-gray-600 mb-2">Purchase Price</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">$1,666,667+</p>
                <div className="border-t pt-4 mt-4">
                  <p className="text-sm text-gray-600 mb-1">Your Boost</p>
                  <p className="text-3xl font-bold text-green-600">$25,000</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 text-center">
            <Calculator className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Calculate Your Exact Boost</h3>
            <p className="text-gray-600 mb-6">See exactly how much you could receive based on your target home price</p>
            <Link href="/affordability">
              <Button variant="outline" data-testid="button-calculate-boost">
                Use Our Calculator
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Program Benefits</h2>
            <p className="text-xl text-gray-600">More than just cash — it's peace of mind</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <Gift className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">No Repayment Required</h3>
                <p className="text-gray-600">
                  This isn't a loan. You never have to pay us back, even if you sell the property next year.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">100% Ownership</h3>
                <p className="text-gray-600">
                  We don't take any equity stake in your home. You own 100% from day one.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">All Home Appreciation is Yours</h3>
                <p className="text-gray-600">
                  When your home value increases, 100% of that gain belongs to you.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <DollarSign className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Use It However You Want</h3>
                <p className="text-gray-600">
                  Down payment, closing costs, renovations, furniture — it's your money to use as needed.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <FileCheck className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Paid Before Closing</h3>
                <p className="text-gray-600">
                  Receive your boost approximately 2 weeks before your closing date.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <Users className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Expert Support</h3>
                <p className="text-gray-600">
                  Work with salaried agents who are motivated by your success, not their commission.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How the Boost Works</h2>
            <p className="text-xl text-gray-600">Simple, transparent, and buyer-friendly</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-start">
              <div className="bg-primary rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl mr-6 flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Traditional Commission Structure</h3>
                <p className="text-gray-600">
                  In BC, sellers typically pay 5% total commission (2.5% to listing agent, 2.5% to buyer's agent).
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl mr-6 flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">We Share Our Commission</h3>
                <p className="text-gray-600">
                  As your buyer's agent, we receive the 2.5% commission. We give you up to 1.5% back (60% of our commission).
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl mr-6 flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">You Receive the Boost</h3>
                <p className="text-gray-600">
                  Two weeks before closing, you receive a direct payment of up to $25,000 to help with your purchase.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl mr-6 flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Close & Move In</h3>
                <p className="text-gray-600">
                  Complete your purchase with extra cash in hand. No repayment, no strings attached — it's yours to keep!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-green-600 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Journey Today</h2>
          <p className="text-xl mb-8 opacity-90">
            Thousands of BC homebuyers have received their Down Payment Boost. You could be next.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pre-qualification">
              <Button size="lg" variant="secondary" data-testid="button-qualify">
                Qualify for Your Boost
              </Button>
            </Link>
            <Link href="/search">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-600" data-testid="button-browse">
                Browse BC Homes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
