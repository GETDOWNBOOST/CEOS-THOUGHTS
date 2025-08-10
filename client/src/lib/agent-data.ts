import type { Agent } from "@shared/schema";

// Utility functions for agent data formatting and operations
export const formatAgentName = (agent: Agent): string => {
  return `${agent.firstName} ${agent.lastName}`;
};

export const formatAgentExperience = (years: number): string => {
  if (years === 1) {
    return "1 year experience";
  }
  return `${years} years experience`;
};

export const getAgentsByRegion = (agents: Agent[], region: string): Agent[] => {
  return agents.filter(agent => 
    agent.regions.some(r => r.toLowerCase().includes(region.toLowerCase()))
  );
};

export const getAgentSpecialties = (agent: Agent): string[] => {
  const specialties: string[] = [];
  
  // Determine specialties based on title and experience
  if (agent.title.includes('Senior')) {
    specialties.push('Experienced Professional');
  }
  
  if (agent.experience >= 5) {
    specialties.push('Market Expert');
  }
  
  if (agent.regions.length > 2) {
    specialties.push('Multi-Market Specialist');
  }
  
  if (agent.title.includes('Buyer')) {
    specialties.push('Buyer Representation');
  }
  
  return specialties;
};

export const getAgentRating = (agent: Agent): number => {
  // Simulate rating based on experience and other factors
  const baseRating = 4.0;
  const experienceBonus = Math.min(agent.experience * 0.1, 1.0);
  const regionBonus = agent.regions.length > 1 ? 0.2 : 0;
  const titleBonus = agent.title.includes('Senior') ? 0.3 : 0;
  
  return Math.min(baseRating + experienceBonus + regionBonus + titleBonus, 5.0);
};

export const formatAgentPhone = (phone: string): string => {
  // Format phone number to Canadian standard
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    const number = cleaned.slice(1);
    return `+1 (${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6)}`;
  } else if (cleaned.length === 10) {
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  return phone; // Return original if format doesn't match
};

export const getAgentContactMethods = (agent: Agent): Array<{
  type: 'email' | 'phone' | 'text';
  value: string;
  label: string;
}> => {
  return [
    {
      type: 'email',
      value: agent.email,
      label: 'Email'
    },
    {
      type: 'phone',
      value: agent.phone,
      label: 'Call'
    },
    {
      type: 'text',
      value: agent.phone,
      label: 'Text'
    }
  ];
};

export const sortAgentsByExperience = (agents: Agent[]): Agent[] => {
  return [...agents].sort((a, b) => b.experience - a.experience);
};

export const sortAgentsByRating = (agents: Agent[]): Agent[] => {
  return [...agents].sort((a, b) => getAgentRating(b) - getAgentRating(a));
};

export const getAgentAvailability = (agent: Agent): {
  status: 'available' | 'busy' | 'offline';
  message: string;
} => {
  // Simulate availability based on current time
  const hour = new Date().getHours();
  
  if (hour >= 9 && hour <= 17) {
    return {
      status: 'available',
      message: 'Available now'
    };
  } else if (hour >= 18 && hour <= 20) {
    return {
      status: 'busy',
      message: 'Available for calls'
    };
  } else {
    return {
      status: 'offline',
      message: 'Available tomorrow'
    };
  }
};

export const generateAgentProfileUrl = (agent: Agent): string => {
  const nameSlug = `${agent.firstName}-${agent.lastName}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  
  return `/agents/${nameSlug}-${agent.id}`;
};

export const getAgentTestimonials = (agent: Agent): Array<{
  text: string;
  author: string;
  rating: number;
}> => {
  // Simulate testimonials based on agent data
  const testimonials = [
    {
      text: `${agent.firstName} made our home buying process seamless and stress-free. Highly recommended!`,
      author: "Sarah M.",
      rating: 5
    },
    {
      text: `Professional, knowledgeable, and always available when we needed guidance.`,
      author: "Mike T.",
      rating: 5
    },
    {
      text: `Excellent market knowledge and negotiation skills helped us get our dream home.`,
      author: "Lisa K.",
      rating: 4
    }
  ];
  
  return testimonials;
};
