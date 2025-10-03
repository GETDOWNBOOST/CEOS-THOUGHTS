import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PropertyCard from "@/components/property-card";
import { Sparkles, Target, TrendingUp, Heart } from "lucide-react";
import type { Property, PropertyRecommendation } from "@shared/schema";

interface PropertyRecommendationsProps {
  userId?: string;
  className?: string;
}

export default function PropertyRecommendations({ userId = "demo-user", className }: PropertyRecommendationsProps) {
  const [activeTab, setActiveTab] = useState("ai-picks");
  const queryClient = useQueryClient();

  // Fetch AI recommendations
  const { data: recommendations, isLoading: recommendationsLoading } = useQuery<PropertyRecommendation[]>({
    queryKey: ["/api/recommendations", userId],
    enabled: !!userId,
  });

  // Fetch all properties to display recommended ones
  const { data: allProperties } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  // Generate new recommendations
  const generateRecommendations = async () => {
    try {
      const response = await fetch(`/api/recommendations/generate/${userId}`, {
        method: "POST",
      });
      if (response.ok) {
        // Refresh recommendations cache
        queryClient.invalidateQueries({ queryKey: ["/api/recommendations", userId] });
        queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
      }
    } catch (error) {
      console.error("Error generating recommendations:", error);
    }
  };

  // Get recommended properties with their recommendation data
  const getRecommendedPropertiesWithScores = () => {
    if (!recommendations || !allProperties) return [];
    
    return recommendations
      .map(rec => {
        const property = allProperties.find(p => p.id === rec.propertyId);
        return property ? { property, recommendation: rec } : null;
      })
      .filter((item): item is { property: Property; recommendation: PropertyRecommendation } => item !== null)
      .slice(0, 12); // Show top 12 recommendations
  };

  const recommendedProperties = getRecommendedPropertiesWithScores();

  const formatScore = (score: string) => {
    return Math.round(parseFloat(score) * 100);
  };

  const getScoreColor = (score: string) => {
    const numScore = parseFloat(score);
    if (numScore >= 0.8) return "text-green-600";
    if (numScore >= 0.6) return "text-yellow-600";
    return "text-gray-600";
  };

  if (recommendationsLoading) {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-gray-600 mt-2">Finding your perfect matches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`} data-testid="property-recommendations">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-primary" />
          <h2 className="text-3xl font-bold text-gray-900">AI-Powered Recommendations</h2>
        </div>
        <p className="text-xl text-gray-600 mb-6">
          Properties matched to your preferences using advanced AI analysis
        </p>
        
        {(!recommendations || recommendations.length === 0) && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Get Personalized Recommendations</h3>
            <p className="text-blue-700 mb-4">
              Let our AI analyze the market and find properties that match your preferences and budget.
            </p>
            <Button onClick={generateRecommendations} data-testid="button-generate-recommendations">
              <Sparkles className="w-4 h-4 mr-2" />
              Generate My Recommendations
            </Button>
          </div>
        )}
      </div>

      {recommendations && recommendations.length > 0 && (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="ai-picks" data-testid="tab-ai-picks">
              <Sparkles className="w-4 h-4 mr-2" />
              AI Picks
            </TabsTrigger>
            <TabsTrigger value="high-match" data-testid="tab-high-match">
              <Target className="w-4 h-4 mr-2" />
              High Match
            </TabsTrigger>
            <TabsTrigger value="trending" data-testid="tab-trending">
              <TrendingUp className="w-4 h-4 mr-2" />
              Trending
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ai-picks" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">Your Top Picks</h3>
              <Button 
                variant="outline" 
                onClick={generateRecommendations}
                data-testid="button-refresh-recommendations"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Refresh Recommendations
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedProperties.map(({ property, recommendation }) => (
                <div key={property.id} className="relative">
                  <PropertyCard property={property} />
                  
                  {/* AI Score Overlay */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg p-2 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className={`text-sm font-bold ${getScoreColor(recommendation.score)}`}>
                        {formatScore(recommendation.score)}% Match
                      </div>
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  
                  {/* Recommendation Reasons */}
                  <Card className="mt-3 bg-gray-50">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-sm mb-2">Why this matches you:</h4>
                      <div className="space-y-1">
                        {recommendation.reasons?.slice(0, 3).map((reason: string, index: number) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                            <span className="text-xs text-gray-700">{reason}</span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Match Factors */}
                      {recommendation.matchFactors && (
                        <div className="flex gap-2 mt-3">
                          {recommendation.matchFactors.budgetMatch > 0.7 && (
                            <Badge variant="secondary" className="text-xs">Budget Match</Badge>
                          )}
                          {recommendation.matchFactors.locationMatch > 0.5 && (
                            <Badge variant="secondary" className="text-xs">Location Match</Badge>
                          )}
                          {recommendation.matchFactors.preferenceMatch > 0.5 && (
                            <Badge variant="secondary" className="text-xs">Type Match</Badge>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="high-match" className="space-y-6">
            <h3 className="text-xl font-semibold">High Match Properties (80%+ Match)</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedProperties
                .filter(({ recommendation }) => parseFloat(recommendation.score) >= 0.8)
                .map(({ property, recommendation }) => (
                  <div key={property.id} className="relative">
                    <PropertyCard property={property} />
                    <div className="absolute top-4 left-4 bg-green-500 text-white rounded-lg p-2 shadow-sm">
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-bold">
                          {formatScore(recommendation.score)}% Match
                        </div>
                        <Heart className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            <h3 className="text-xl font-semibold">Trending in Your Area</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedProperties
                .filter(({ property }) => property.downPaymentBoost && property.downPaymentBoost > 0)
                .map(({ property, recommendation }) => (
                  <div key={property.id} className="relative">
                    <PropertyCard property={property} />
                    <div className="absolute top-4 left-4 bg-blue-500 text-white rounded-lg p-2 shadow-sm">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        <div className="text-sm font-bold">Trending</div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}