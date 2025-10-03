import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { TrendingDown, TrendingUp, Shield, Clock, Calendar, Info } from "lucide-react";

export default function MortgageRates() {
  const currentRates = {
    fixed: [
      { term: "1-Year Fixed", rate: 6.19, change: -0.10, provider: "Major Banks" },
      { term: "2-Year Fixed", rate: 5.99, change: -0.15, provider: "Major Banks" },
      { term: "3-Year Fixed", rate: 5.49, change: -0.20, provider: "Major Banks" },
      { term: "4-Year Fixed", rate: 5.39, change: -0.15, provider: "Major Banks" },
      { term: "5-Year Fixed", rate: 4.99, change: -0.25, provider: "Major Banks" }
    ],
    variable: [
      { term: "Variable Rate", rate: 6.25, change: +0.00, provider: "Prime - 0.75%" }
    ]
  };

  const lastUpdated = new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="mortgage-rates-title">
              Current Mortgage Rates in BC
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Compare the latest mortgage rates from top Canadian lenders. Updated daily to help you find the best deal.
            </p>
            <div className="flex justify-center items-center space-x-2 text-sm">
              <Clock className="h-4 w-4" />
              <span>Last Updated: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Rate Highlights */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">4.99%</div>
                <p className="text-gray-700 font-medium">5-Year Fixed</p>
                <p className="text-sm text-green-600 mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  Down 0.25% this month
                </p>
              </CardContent>
            </Card>
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">5.49%</div>
                <p className="text-gray-700 font-medium">3-Year Fixed</p>
                <p className="text-sm text-blue-600 mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  Down 0.20% this month
                </p>
              </CardContent>
            </Card>
            <Card className="bg-orange-50 border-orange-200">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">6.25%</div>
                <p className="text-gray-700 font-medium">Variable Rate</p>
                <p className="text-sm text-gray-600 mt-2 flex items-center justify-center">
                  <Info className="h-4 w-4 mr-1" />
                  No change this month
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fixed Rates Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Fixed Mortgage Rates</h2>
            <p className="text-gray-600">Lock in your rate for peace of mind and predictable payments</p>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="fixed-rates-table">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Term</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Rate</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Monthly Change</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Provider</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {currentRates.fixed.map((rate, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors" data-testid={`fixed-rate-row-${index}`}>
                        <td className="px-6 py-4 text-gray-900 font-medium">{rate.term}</td>
                        <td className="px-6 py-4">
                          <span className="text-2xl font-bold text-primary" data-testid={`rate-${index}`}>{rate.rate}%</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`flex items-center ${rate.change < 0 ? 'text-green-600' : rate.change > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                            {rate.change < 0 ? (
                              <TrendingDown className="h-4 w-4 mr-1" />
                            ) : rate.change > 0 ? (
                              <TrendingUp className="h-4 w-4 mr-1" />
                            ) : (
                              <Info className="h-4 w-4 mr-1" />
                            )}
                            <span className="font-medium">{rate.change > 0 ? '+' : ''}{rate.change}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{rate.provider}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Variable Rates Table */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Variable Mortgage Rates</h2>
            <p className="text-gray-600">Rates that adjust with the Bank of Canada's prime rate</p>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="variable-rates-table">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Rate</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Monthly Change</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Discount from Prime</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {currentRates.variable.map((rate, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-900 font-medium">{rate.term}</td>
                        <td className="px-6 py-4">
                          <span className="text-2xl font-bold text-primary">{rate.rate}%</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center text-gray-600">
                            <Info className="h-4 w-4 mr-1" />
                            <span className="font-medium">{rate.change}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{rate.provider}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Rate Comparison Benefits */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Compare Rates?</h2>
            <p className="text-xl text-gray-600">Small differences in rates can mean thousands in savings</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Save Thousands</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  A 0.25% rate difference on a $500,000 mortgage saves you over $7,000 in interest over 5 years.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <Calendar className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Flexible Terms</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Choose from 1 to 5-year terms based on your financial goals and risk tolerance.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Expert Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our mortgage specialists help you navigate options and secure the best rate for your situation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Pre-Approved?</h2>
          <p className="text-xl mb-8 opacity-90">
            Lock in today's great rates and get up to $25,000 in Down Payment Boost
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pre-qualification">
              <Button size="lg" variant="secondary" data-testid="button-get-preapproved">
                Get Pre-Approved Now
              </Button>
            </Link>
            <Link href="/agents">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary" data-testid="button-talk-specialist">
                Talk to a Mortgage Specialist
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
