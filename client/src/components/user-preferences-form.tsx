import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Settings, MapPin, Home, DollarSign, Bed } from "lucide-react";
import type { InsertUserPreferences } from "@shared/schema";

interface UserPreferencesFormProps {
  userId?: string;
  onSave?: () => void;
  className?: string;
}

export default function UserPreferencesForm({ 
  userId = "demo-user", 
  onSave, 
  className 
}: UserPreferencesFormProps) {
  const [preferences, setPreferences] = useState<Partial<InsertUserPreferences>>({
    userId,
    budgetMin: 400000,
    budgetMax: 800000,
    preferredCities: ["Toronto"],
    propertyTypes: ["Condo"],
    minBedrooms: 2,
    maxBedrooms: 4,
    minBathrooms: 2,
    lifestylePreferences: ["Transit"],
    commuteLocation: "",
    maxCommuteTime: 30
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const savePreferencesMutation = useMutation({
    mutationFn: async (data: Partial<InsertUserPreferences>) => {
      return apiRequest("POST", "/api/user-preferences", data);
    },
    onSuccess: () => {
      toast({
        title: "Preferences Saved",
        description: "Your preferences have been saved. Generate new recommendations to see personalized results.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/user-preferences"] });
      onSave?.();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save preferences. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    savePreferencesMutation.mutate(preferences);
  };

  const handleCityToggle = (city: string, checked: boolean) => {
    const currentCities = preferences.preferredCities || [];
    if (checked) {
      setPreferences({
        ...preferences,
        preferredCities: [...currentCities, city]
      });
    } else {
      setPreferences({
        ...preferences,
        preferredCities: currentCities.filter(c => c !== city)
      });
    }
  };

  const handlePropertyTypeToggle = (type: string, checked: boolean) => {
    const currentTypes = preferences.propertyTypes || [];
    if (checked) {
      setPreferences({
        ...preferences,
        propertyTypes: [...currentTypes, type]
      });
    } else {
      setPreferences({
        ...preferences,
        propertyTypes: currentTypes.filter(t => t !== type)
      });
    }
  };

  const handleLifestyleToggle = (lifestyle: string, checked: boolean) => {
    const currentLifestyle = preferences.lifestylePreferences || [];
    if (checked) {
      setPreferences({
        ...preferences,
        lifestylePreferences: [...currentLifestyle, lifestyle]
      });
    } else {
      setPreferences({
        ...preferences,
        lifestylePreferences: currentLifestyle.filter(l => l !== lifestyle)
      });
    }
  };

  const cities = ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa", "Edmonton", "Mississauga", "Winnipeg"];
  const propertyTypes = ["Condo", "House", "Townhouse", "Duplex", "Loft"];
  const lifestyleOptions = ["Transit", "Schools", "Parks", "Shopping", "Nightlife", "Gyms", "Restaurants"];

  return (
    <Card className={className} data-testid="user-preferences-form">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Set Your Preferences
        </CardTitle>
        <p className="text-gray-600">
          Tell us what you're looking for and we'll use AI to find your perfect matches
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Budget Range */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <Label className="text-base font-semibold">Budget Range</Label>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="budgetMin">Minimum Budget</Label>
                <Input
                  id="budgetMin"
                  type="number"
                  value={preferences.budgetMin || ''}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    budgetMin: parseInt(e.target.value) || undefined
                  })}
                  placeholder="400000"
                  data-testid="input-budget-min"
                />
              </div>
              <div>
                <Label htmlFor="budgetMax">Maximum Budget</Label>
                <Input
                  id="budgetMax"
                  type="number"
                  value={preferences.budgetMax || ''}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    budgetMax: parseInt(e.target.value) || undefined
                  })}
                  placeholder="800000"
                  data-testid="input-budget-max"
                />
              </div>
            </div>
          </div>

          {/* Preferred Cities */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <Label className="text-base font-semibold">Preferred Cities</Label>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {cities.map((city) => (
                <div key={city} className="flex items-center space-x-2">
                  <Checkbox
                    id={`city-${city}`}
                    checked={preferences.preferredCities?.includes(city) || false}
                    onCheckedChange={(checked) => handleCityToggle(city, checked as boolean)}
                    data-testid={`checkbox-city-${city.toLowerCase()}`}
                  />
                  <Label htmlFor={`city-${city}`} className="text-sm">{city}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Property Types */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Home className="w-4 h-4 text-primary" />
              <Label className="text-base font-semibold">Property Types</Label>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {propertyTypes.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={`type-${type}`}
                    checked={preferences.propertyTypes?.includes(type) || false}
                    onCheckedChange={(checked) => handlePropertyTypeToggle(type, checked as boolean)}
                    data-testid={`checkbox-type-${type.toLowerCase()}`}
                  />
                  <Label htmlFor={`type-${type}`} className="text-sm">{type}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Bedrooms & Bathrooms */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bed className="w-4 h-4 text-primary" />
              <Label className="text-base font-semibold">Bedrooms & Bathrooms</Label>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="minBedrooms">Min Bedrooms</Label>
                <Select 
                  value={preferences.minBedrooms?.toString() || ""} 
                  onValueChange={(value) => setPreferences({
                    ...preferences,
                    minBedrooms: parseInt(value) || undefined
                  })}
                >
                  <SelectTrigger data-testid="select-min-bedrooms">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+</SelectItem>
                    <SelectItem value="2">2+</SelectItem>
                    <SelectItem value="3">3+</SelectItem>
                    <SelectItem value="4">4+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="maxBedrooms">Max Bedrooms</Label>
                <Select 
                  value={preferences.maxBedrooms?.toString() || ""} 
                  onValueChange={(value) => setPreferences({
                    ...preferences,
                    maxBedrooms: parseInt(value) || undefined
                  })}
                >
                  <SelectTrigger data-testid="select-max-bedrooms">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4</SelectItem>
                    <SelectItem value="5">5+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="minBathrooms">Min Bathrooms</Label>
                <Select 
                  value={preferences.minBathrooms?.toString() || ""} 
                  onValueChange={(value) => setPreferences({
                    ...preferences,
                    minBathrooms: parseInt(value) || undefined
                  })}
                >
                  <SelectTrigger data-testid="select-min-bathrooms">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+</SelectItem>
                    <SelectItem value="2">2+</SelectItem>
                    <SelectItem value="3">3+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Lifestyle Preferences */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Lifestyle Preferences</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {lifestyleOptions.map((lifestyle) => (
                <div key={lifestyle} className="flex items-center space-x-2">
                  <Checkbox
                    id={`lifestyle-${lifestyle}`}
                    checked={preferences.lifestylePreferences?.includes(lifestyle) || false}
                    onCheckedChange={(checked) => handleLifestyleToggle(lifestyle, checked as boolean)}
                    data-testid={`checkbox-lifestyle-${lifestyle.toLowerCase()}`}
                  />
                  <Label htmlFor={`lifestyle-${lifestyle}`} className="text-sm">{lifestyle}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Commute Preferences */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Commute (Optional)</Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="commuteLocation">Commute Location</Label>
                <Input
                  id="commuteLocation"
                  value={preferences.commuteLocation || ''}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    commuteLocation: e.target.value
                  })}
                  placeholder="e.g., Downtown Toronto"
                  data-testid="input-commute-location"
                />
              </div>
              <div>
                <Label htmlFor="maxCommuteTime">Max Commute (minutes)</Label>
                <Input
                  id="maxCommuteTime"
                  type="number"
                  value={preferences.maxCommuteTime || ''}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    maxCommuteTime: parseInt(e.target.value) || undefined
                  })}
                  placeholder="30"
                  data-testid="input-max-commute-time"
                />
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={savePreferencesMutation.isPending}
            data-testid="button-save-preferences"
          >
            {savePreferencesMutation.isPending ? "Saving..." : "Save Preferences & Generate Recommendations"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}