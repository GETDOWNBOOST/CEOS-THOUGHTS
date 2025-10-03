import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Prequalification } from "@shared/schema";

export default function PreQualification() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    annualIncome: "85000",
    monthlyDebts: "1200",
    downPaymentAvailable: "75000",
    employmentStatus: "Full-time Employee"
  });
  const [qualification, setQualification] = useState<Prequalification | null>(null);
  const { toast } = useToast();

  const qualificationMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/prequalifications", data);
      return response.json();
    },
    onSuccess: (data) => {
      setQualification(data);
      setCurrentStep(4);
      toast({
        title: "Pre-qualification Complete",
        description: "Your mortgage pre-qualification has been processed successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to process pre-qualification. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      annualIncome: parseInt(formData.annualIncome),
      monthlyDebts: parseInt(formData.monthlyDebts),
      downPaymentAvailable: parseInt(formData.downPaymentAvailable),
      employmentStatus: formData.employmentStatus
    };
    
    if (!data.annualIncome || !data.monthlyDebts || !data.downPaymentAvailable || !data.employmentStatus) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    
    qualificationMutation.mutate(data);
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getEstimatedQualification = () => {
    if (!formData.annualIncome || !formData.monthlyDebts || !formData.downPaymentAvailable) {
      return null;
    }
    
    const annualIncome = parseInt(formData.annualIncome);
    const monthlyDebts = parseInt(formData.monthlyDebts);
    const downPayment = parseInt(formData.downPaymentAvailable);
    
    const grossMonthlyIncome = annualIncome / 12;
    const maxMonthlyPayment = grossMonthlyIncome * 0.32 - monthlyDebts;
    const estimatedHomePrice = Math.floor(maxMonthlyPayment * 300 + downPayment);
    const debtToIncomeRatio = (monthlyDebts / grossMonthlyIncome) * 100;
    
    let approvalLikelihood = "High";
    if (debtToIncomeRatio > 40) approvalLikelihood = "Low";
    else if (debtToIncomeRatio > 30) approvalLikelihood = "Medium";
    else approvalLikelihood = "Very High";
    
    return {
      estimatedHomePrice,
      monthlyPayment: Math.floor(maxMonthlyPayment),
      debtToIncomeRatio: Math.round(debtToIncomeRatio),
      approvalLikelihood,
      downPaymentBoost: Math.round(estimatedHomePrice * 0.015)
    };
  };

  const estimated = getEstimatedQualification();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Pre-Qualified in Minutes
            </h1>
            <p className="text-xl text-gray-600">
              Soft credit check - won't impact your credit score
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-500 mb-2">
                  <span>Step {currentStep} of 4</span>
                  <span>{currentStep * 25}% Complete</span>
                </div>
                <Progress value={currentStep * 25} className="h-2" />
              </div>

              {currentStep < 4 ? (
                <form onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-6">Personal Information</h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="annualIncome">Annual Income</Label>
                          <Input
                            id="annualIncome"
                            type="number"
                            placeholder="85000"
                            value={formData.annualIncome}
                            onChange={(e) => setFormData(prev => ({ ...prev, annualIncome: e.target.value }))}
                            className="mt-2"
                            data-testid="input-annual-income"
                            required
                          />
                          <p className="text-xs text-gray-500 mt-1">Your total annual household income before taxes</p>
                        </div>
                        
                        <div>
                          <Label htmlFor="monthlyDebts">Monthly Debts</Label>
                          <Input
                            id="monthlyDebts"
                            type="number"
                            placeholder="1200"
                            value={formData.monthlyDebts}
                            onChange={(e) => setFormData(prev => ({ ...prev, monthlyDebts: e.target.value }))}
                            className="mt-2"
                            data-testid="input-monthly-debts"
                            required
                          />
                          <p className="text-xs text-gray-500 mt-1">Total monthly debt payments (car loans, credit cards, student loans)</p>
                        </div>
                        
                        <div>
                          <Label htmlFor="downPaymentAvailable">Down Payment Available</Label>
                          <Input
                            id="downPaymentAvailable"
                            type="number"
                            placeholder="75000"
                            value={formData.downPaymentAvailable}
                            onChange={(e) => setFormData(prev => ({ ...prev, downPaymentAvailable: e.target.value }))}
                            className="mt-2"
                            data-testid="input-down-payment"
                            required
                          />
                          <p className="text-xs text-gray-500 mt-1">How much you have saved for your down payment</p>
                        </div>
                        
                        <div>
                          <Label htmlFor="employmentStatus">Employment Status</Label>
                          <Select 
                            value={formData.employmentStatus} 
                            onValueChange={(value) => setFormData(prev => ({ ...prev, employmentStatus: value }))}
                          >
                            <SelectTrigger className="mt-2" data-testid="select-employment">
                              <SelectValue placeholder="Select employment status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Full-time Employee">Full-time Employee</SelectItem>
                              <SelectItem value="Self-employed">Self-employed</SelectItem>
                              <SelectItem value="Part-time">Part-time</SelectItem>
                              <SelectItem value="Contract">Contract</SelectItem>
                            </SelectContent>
                          </Select>
                          <p className="text-xs text-gray-500 mt-1">Your current employment situation</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold mb-6">Estimated Qualification</h3>
                      <Card>
                        <CardContent className="p-6">
                          <div className="text-center mb-6">
                            <div className="text-3xl font-bold text-primary mb-2">
                              {estimated ? formatCurrency(estimated.estimatedHomePrice) : "$425,000"}
                            </div>
                            <p className="text-gray-600">Estimated home price range</p>
                          </div>
                          
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Monthly Payment:</span>
                              <span className="font-medium">
                                {estimated ? formatCurrency(estimated.monthlyPayment) : "~$2,800"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Debt-to-Income Ratio:</span>
                              <span className="font-medium">
                                {estimated ? `${estimated.debtToIncomeRatio}%` : "32%"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Approval Likelihood:</span>
                              <span className="font-medium text-secondary">
                                {estimated ? estimated.approvalLikelihood : "Very High"}
                              </span>
                            </div>
                          </div>

                          <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-green-800 text-sm font-medium text-center">
                              + Up to {estimated ? formatCurrency(estimated.downPaymentBoost) : "$6,375"} Down Payment Boost
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Button 
                        type="submit" 
                        className="w-full mt-6" 
                        disabled={qualificationMutation.isPending}
                        data-testid="button-submit-prequalification"
                      >
                        {qualificationMutation.isPending ? "Processing..." : "Get My Pre-Qualification"}
                      </Button>
                      <p className="text-xs text-center text-gray-500 mt-2">
                        This is a soft credit check and won't impact your credit score
                      </p>
                    </div>
                  </div>
                </form>
              ) : (
                qualification && (
                  <div className="text-center">
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Congratulations! You're Pre-Qualified
                      </h3>
                      <div className="text-4xl font-bold text-primary mb-2">
                        {formatCurrency(qualification.estimatedHomePrice || 0)}
                      </div>
                      <p className="text-gray-600">Estimated home buying power</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                      <Card>
                        <CardContent className="p-6 text-center">
                          <div className="text-2xl font-bold text-primary mb-2">
                            {formatCurrency(qualification.monthlyPayment || 0)}
                          </div>
                          <p className="text-gray-600">Monthly Payment</p>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardContent className="p-6 text-center">
                          <div className="text-2xl font-bold text-primary mb-2">
                            {qualification.debtToIncomeRatio}%
                          </div>
                          <p className="text-gray-600">Debt-to-Income</p>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardContent className="p-6 text-center">
                          <div className="text-2xl font-bold text-secondary mb-2">
                            {qualification.approvalLikelihood}
                          </div>
                          <p className="text-gray-600">Approval Likelihood</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
                      <h4 className="text-xl font-semibold text-green-800 mb-2">
                        Your Down Payment Boost
                      </h4>
                      <div className="text-3xl font-bold text-green-800 mb-2">
                        Up to {formatCurrency((qualification.estimatedHomePrice || 0) * 0.015)}
                      </div>
                      <p className="text-green-700">
                        Available for your home purchase - no strings attached!
                      </p>
                    </div>

                    <div className="space-y-4">
                      <a href="/search">
                        <Button size="lg" className="w-full md:w-auto" data-testid="button-start-hunting">
                          Start House Hunting
                        </Button>
                      </a>
                      <div>
                        <a href="/agents">
                          <Button variant="outline" className="w-full md:w-auto" data-testid="button-talk-agent">
                            Talk to an Agent
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                )
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
