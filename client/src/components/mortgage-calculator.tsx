import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(1000000);
  const [downPayment, setDownPayment] = useState(100000);
  const [interestRate, setInterestRate] = useState(3.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const calculatePayment = () => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;
    
    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    return Math.round(monthlyPayment);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const monthlyPayment = calculatePayment();
  const propertyTax = Math.round(homePrice * 0.0074 / 12); // Approximate Toronto rate
  const homeInsurance = 200; // Estimate
  const totalMonthlyPayment = monthlyPayment + propertyTax + homeInsurance;
  const downPaymentBoost = Math.round(homePrice * 0.015); // 1.5% boost

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mortgage & Affordability Calculator
          </h2>
          <p className="text-xl text-gray-600">
            Understand your buying power with our AI-enhanced calculators
          </p>
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-6">Loan Details</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="homePrice">Home Price</Label>
                    <Input
                      id="homePrice"
                      type="number"
                      value={homePrice}
                      onChange={(e) => setHomePrice(Number(e.target.value))}
                      className="mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="downPayment">Down Payment</Label>
                    <div className="mt-2 space-y-2">
                      <Input
                        id="downPayment"
                        type="number"
                        value={downPayment}
                        onChange={(e) => setDownPayment(Number(e.target.value))}
                      />
                      <p className="text-sm text-gray-500">
                        {((downPayment / homePrice) * 100).toFixed(1)}% of home price
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="interestRate">Interest Rate (%)</Label>
                    <Input
                      id="interestRate"
                      type="number"
                      step="0.01"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="loanTerm">Loan Term</Label>
                    <Select value={loanTerm.toString()} onValueChange={(value) => setLoanTerm(Number(value))}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 years</SelectItem>
                        <SelectItem value="25">25 years</SelectItem>
                        <SelectItem value="30">30 years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-6">Monthly Payment Breakdown</h3>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total Monthly Payment:</span>
                      <span className="text-primary">{formatCurrency(totalMonthlyPayment)}</span>
                    </div>
                    <hr />
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Principal & Interest:</span>
                        <span>{formatCurrency(monthlyPayment)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Property Tax:</span>
                        <span>{formatCurrency(propertyTax)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Home Insurance:</span>
                        <span>{formatCurrency(homeInsurance)}</span>
                      </div>
                    </div>
                    <hr />
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-green-800 font-medium text-center">
                        Down Payment Boost: {formatCurrency(downPaymentBoost)}
                      </p>
                      <p className="text-green-700 text-sm text-center mt-1">
                        Reduces your upfront costs significantly
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
