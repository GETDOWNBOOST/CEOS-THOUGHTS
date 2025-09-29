import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone } from "lucide-react";
import type { Agent } from "@shared/schema";

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({ agent }: AgentCardProps) {
  const handleContact = () => {
    // In a real app, this would open a contact modal or navigate to agent page
    window.location.href = `mailto:${agent.email}`;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6 text-center">
        {agent.profileImageUrl === "S_LOGO" ? (
          <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-primary flex items-center justify-center">
            <span className="text-2xl font-bold text-white">S</span>
          </div>
        ) : (
          <img 
            src={agent.profileImageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"} 
            alt={`${agent.firstName} ${agent.lastName}`}
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
          />
        )}
        <h3 className="font-semibold text-lg mb-1">
          {agent.firstName} {agent.lastName}
        </h3>
        <p className="text-gray-600 text-sm mb-2">{agent.title}</p>
        <p className="text-gray-500 text-sm mb-4">{agent.experience} years experience</p>
        
        <div className="flex justify-center space-x-2 mb-4 flex-wrap">
          {agent.regions.map((region, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {region}
            </Badge>
          ))}
        </div>
        
        <Button onClick={handleContact} className="w-full" size="sm">
          Contact {agent.firstName}
        </Button>
      </CardContent>
    </Card>
  );
}
