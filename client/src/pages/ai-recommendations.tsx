import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PropertyRecommendations from "@/components/property-recommendations";
import UserPreferencesForm from "@/components/user-preferences-form";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Sparkles, Settings, Target } from "lucide-react";

export default function AIRecommendations() {
  const [activeTab, setActiveTab] = useState("recommendations");
  const [userId] = useState("demo-user"); // In a real app, this would come from authentication

  const handlePreferencesSaved = () => {
    // Switch to recommendations tab after saving preferences
    setActiveTab("recommendations");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              AI-Powered Property Matching
            </h1>
            <p className="text-xl text-gray-600">
              Let artificial intelligence find your perfect home based on your preferences and behavior
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="recommendations" data-testid="tab-recommendations">
                <Target className="w-4 h-4 mr-2" />
                My Recommendations
              </TabsTrigger>
              <TabsTrigger value="preferences" data-testid="tab-preferences">
                <Settings className="w-4 h-4 mr-2" />
                Set Preferences
              </TabsTrigger>
            </TabsList>

            <TabsContent value="recommendations" className="mt-8">
              <PropertyRecommendations 
                userId={userId} 
                className="max-w-7xl mx-auto"
              />
            </TabsContent>

            <TabsContent value="preferences" className="mt-8">
              <div className="max-w-4xl mx-auto">
                <UserPreferencesForm 
                  userId={userId}
                  onSave={handlePreferencesSaved}
                />
                
                <Card className="mt-8 bg-blue-50 border-blue-200">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Sparkles className="w-6 h-6 text-blue-600 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-blue-900 mb-2">
                          How Our AI Works
                        </h3>
                        <div className="text-blue-800 space-y-2">
                          <p>
                            Our advanced AI analyzes multiple factors to find your perfect property matches:
                          </p>
                          <ul className="list-disc list-inside space-y-1 text-sm">
                            <li><strong>Budget Analysis (30%):</strong> Matches properties within your financial comfort zone</li>
                            <li><strong>Location Preferences (25%):</strong> Prioritizes your preferred cities and neighborhoods</li>
                            <li><strong>Property Features (20%):</strong> Considers your preferred property types and sizes</li>
                            <li><strong>Lifestyle Matching (15%):</strong> Factors in amenities and lifestyle preferences</li>
                            <li><strong>Behavioral Learning (10%):</strong> Learns from your likes, passes, and viewing history</li>
                          </ul>
                          <p className="mt-3 text-sm">
                            The more you interact with the platform, the smarter our recommendations become!
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
}