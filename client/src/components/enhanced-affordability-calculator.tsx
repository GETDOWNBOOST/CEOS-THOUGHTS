import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calculator, TrendingUp, ArrowRight } from "lucide-react";

interface AffordabilityResults {
  maxAffordability: number;
  downsSavingsNeeded: number;
  downPaymentBoost: number;
  newSavingsNeeded: number;
  monthlyPaymentWithDown: number;
  monthlyPaymentWithoutDown: number;
  monthlySavings: number;
  totalMortgageSavings: number;
  recommendedDownPayment: number;
}

export default function EnhancedAffordabilityCalculator() {
  const [, setLocation] = useLocation();
  const [income, setIncome] = useState(120000);
  const [downPaymentSavings, setDownPaymentSavings] = useState(100000);
  const [monthlyDebts, setMonthlyDebts] = useState(1200);
  const [interestRate] = useState(3.5); // Default rate with Down's partner
  const [loanTerm] = useState(30);

  const calculateAffordability = (): AffordabilityResults => {
    const grossMonthlyIncome = income / 12;
    const maxHousingPayment = grossMonthlyIncome * 0.32 - monthlyDebts;
    
    // Calculate maximum affordability without Down payment boost
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;
    const mortgagePaymentCapacity = maxHousingPayment * 0.75; // 75% for mortgage, 25% for taxes/insurance
    
    // Calculate max loan amount based on payment capacity
    const maxLoanAmount = mortgagePaymentCapacity * (Math.pow(1 + monthlyRate, numPayments) - 1) / 
      (monthlyRate * Math.pow(1 + monthlyRate, numPayments));
    
    const maxAffordability = maxLoanAmount + downPaymentSavings;
    
    // Down payment calculations
    const minDownPaymentPercent = maxAffordability > 500000 ? 0.1 : 0.05; // 10% if over $500k, 5% otherwise
    const recommendedDownPayment = Math.max(downPaymentSavings, maxAffordability * minDownPaymentPercent);
    
    // Down's contribution (1.5% of purchase price)
    const downPaymentBoost = Math.round(maxAffordability * 0.015);
    
    // Closing costs (typically 1.5-2% of purchase price)
    const closingCosts = Math.round(maxAffordability * 0.015);
    
    // Total savings needed without Down
    const downsSavingsNeeded = recommendedDownPayment + closingCosts;
    
    // New savings needed with Down's contribution
    const newSavingsNeeded = downsSavingsNeeded - downPaymentBoost;
    
    // Monthly payment calculations
    const loanAmountWithoutDown = maxAffordability - recommendedDownPayment;
    const loanAmountWithDown = maxAffordability - (recommendedDownPayment + downPaymentBoost);
    
    const monthlyPaymentWithoutDown = loanAmountWithoutDown * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    const monthlyPaymentWithDown = loanAmountWithDown * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    const monthlySavings = monthlyPaymentWithoutDown - monthlyPaymentWithDown;
    const totalMortgageSavings = monthlySavings * numPayments;

    return {
      maxAffordability: Math.round(maxAffordability),
      downsSavingsNeeded: Math.round(downsSavingsNeeded),
      downPaymentBoost,
      newSavingsNeeded: Math.round(newSavingsNeeded),
      monthlyPaymentWithDown: Math.round(monthlyPaymentWithDown),
      monthlyPaymentWithoutDown: Math.round(monthlyPaymentWithoutDown),
      monthlySavings: Math.round(monthlySavings),
      totalMortgageSavings: Math.round(totalMortgageSavings),
      recommendedDownPayment: Math.round(recommendedDownPayment)
    };
  };

  const results = calculateAffordability();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const downPaymentPercent = (results.recommendedDownPayment / results.maxAffordability * 100).toFixed(2);

  const handlePreQualify = () => {
    // Navigate to pre-qualification page with the current affordability data
    setLocation("/pre-qualification");
  };

  const handleBookCall = () => {
    // In a real app, this would open a booking modal or navigate to a booking page
    setLocation("/agents");
  };

  return (
    <section className="py-16 bg-gray-50" data-testid="enhanced-affordability-calculator">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Affordability Calculator
          </h2>
          <p className="text-xl text-gray-600">
            Find out what's within your reach and take the first step toward owning your dream home with no stress and complete clarity.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Your Financial Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="income" data-testid="label-annual-income">Annual Household Income</Label>
                  <p className="text-sm text-gray-600 mb-2">The total income for your household before taxes</p>
                  <Input
                    id="income"
                    data-testid="input-annual-income"
                    type="number"
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    placeholder="80000"
                  />
                </div>
                
                <div>
                  <Label htmlFor="savings" data-testid="label-down-payment-savings">Total Down Payment Savings</Label>
                  <p className="text-sm text-gray-600 mb-2">Include RRSP, FHSA, TFSA etc. savings if applicable</p>
                  <Input
                    id="savings"
                    data-testid="input-down-payment-savings"
                    type="number"
                    value={downPaymentSavings}
                    onChange={(e) => setDownPaymentSavings(Number(e.target.value))}
                    placeholder="50000"
                  />
                </div>
                
                <div>
                  <Label htmlFor="debts" data-testid="label-monthly-debts">Monthly Debt Payments</Label>
                  <p className="text-sm text-gray-600 mb-2">What you currently pay monthly for loans, credit cards, or other debts.</p>
                  <Input
                    id="debts"
                    data-testid="input-monthly-debts"
                    type="number"
                    value={monthlyDebts}
                    onChange={(e) => setMonthlyDebts(Number(e.target.value))}
                    placeholder="800"
                  />
                </div>

                <Button 
                  className="w-full" 
                  data-testid="button-get-prequalified"
                  onClick={handlePreQualify}
                >
                  Pre-Qualify For This Amount
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* Your Current Buying Power */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Your Current Buying Power</CardTitle>
                  <Tabs defaultValue="withDown" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="withDown" data-testid="tab-with-down">With Down</TabsTrigger>
                      <TabsTrigger value="withoutDown" data-testid="tab-without-down">Without Down</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="withDown" className="space-y-4 mt-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-2">Maximum Affordability</p>
                        <p className="text-4xl font-bold text-green-600" data-testid="text-max-affordability-with-down">
                          {formatCurrency(results.maxAffordability)}
                        </p>
                        <Badge variant="secondary" className="mt-2">
                          Down's Contribution: {formatCurrency(results.downPaymentBoost)}
                        </Badge>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="withoutDown" className="space-y-4 mt-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-2">Maximum Affordability</p>
                        <p className="text-4xl font-bold text-gray-600" data-testid="text-max-affordability-without-down">
                          {formatCurrency(results.maxAffordability)}
                        </p>
                        <Badge variant="outline" className="mt-2">
                          No Down Payment Boost
                        </Badge>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardHeader>
              </Card>

              {/* Savings Breakdown */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      Total Savings Needed ({downPaymentPercent}%)
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Down Payment:</span>
                        <span>{formatCurrency(results.recommendedDownPayment)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Closing Costs:</span>
                        <span>{formatCurrency(results.downsSavingsNeeded - results.recommendedDownPayment)}</span>
                      </div>
                      <hr />
                      <div className="flex justify-between font-semibold">
                        <span>Total Savings Needed:</span>
                        <span>{formatCurrency(results.downsSavingsNeeded)}</span>
                      </div>
                      <div className="flex justify-between text-green-600 font-semibold">
                        <span>Down's Contribution:</span>
                        <span>-{formatCurrency(results.downPaymentBoost)}</span>
                      </div>
                      <hr />
                      <div className="flex justify-between text-lg font-bold">
                        <span>New Total Savings Needed:</span>
                        <span className="text-green-600">{formatCurrency(results.newSavingsNeeded)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Monthly Payment Comparison</h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Payments With Down:</span>
                        <span className="font-semibold text-green-600">{formatCurrency(results.monthlyPaymentWithDown)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Payments Without Down:</span>
                        <span>{formatCurrency(results.monthlyPaymentWithoutDown)}</span>
                      </div>
                      <hr />
                      <div className="flex justify-between font-semibold text-green-600">
                        <span>Total Monthly Savings:</span>
                        <span>{formatCurrency(results.monthlySavings)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Total Mortgage Savings (25-Years):</span>
                        <span className="font-semibold text-green-600">{formatCurrency(results.totalMortgageSavings)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Call to Action */}
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-green-800 mb-2">
                    Not Sure What's Right for You?
                  </h3>
                  <p className="text-green-700 mb-4">
                    Book a call to explore your options and get expert advice tailored to your needs.
                  </p>
                  <Button 
                    className="bg-green-600 hover:bg-green-700" 
                    data-testid="button-book-call"
                    onClick={handleBookCall}
                  >
                    Book a Call <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}