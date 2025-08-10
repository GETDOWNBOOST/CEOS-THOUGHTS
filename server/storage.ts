import { 
  type User, type InsertUser,
  type Property, type InsertProperty,
  type Agent, type InsertAgent,
  type PropertyView, type InsertPropertyView,
  type Prequalification, type InsertPrequalification,
  type HomeValuation, type InsertHomeValuation,
  type TourRequest, type InsertTourRequest
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Property operations
  getProperties(filters?: { city?: string; priceMin?: number; priceMax?: number; propertyType?: string; bedrooms?: number }): Promise<Property[]>;
  getProperty(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  getFeaturedProperties(): Promise<Property[]>;

  // Agent operations
  getAgents(): Promise<Agent[]>;
  getAgent(id: string): Promise<Agent | undefined>;
  createAgent(agent: InsertAgent): Promise<Agent>;

  // Property view operations
  createPropertyView(view: InsertPropertyView): Promise<PropertyView>;
  getUserPropertyViews(userId: string): Promise<PropertyView[]>;

  // Prequalification operations
  createPrequalification(preqdata: InsertPrequalification): Promise<Prequalification>;
  getPrequalification(id: string): Promise<Prequalification | undefined>;

  // Home valuation operations
  createHomeValuation(valuation: InsertHomeValuation): Promise<HomeValuation>;
  getHomeValuation(address: string): Promise<HomeValuation | undefined>;

  // Tour request operations
  createTourRequest(request: InsertTourRequest): Promise<TourRequest>;
  getTourRequestsByUser(userId: string): Promise<TourRequest[]>;
  getTourRequestsByAgent(agentId: string): Promise<TourRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private properties: Map<string, Property> = new Map();
  private agents: Map<string, Agent> = new Map();
  private propertyViews: Map<string, PropertyView> = new Map();
  private prequalifications: Map<string, Prequalification> = new Map();
  private homeValuations: Map<string, HomeValuation> = new Map();
  private tourRequests: Map<string, TourRequest> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed agents
    const agents: InsertAgent[] = [
      {
        firstName: "Sarah",
        lastName: "Chen",
        email: "sarah.chen@down.ca",
        phone: "+1-416-555-0123",
        profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b665?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Senior Buyer's Agent",
        experience: 5,
        regions: ["Toronto", "GTA"],
        bio: "Specialized in first-time home buyers with expertise in Toronto and GTA markets."
      },
      {
        firstName: "Michael",
        lastName: "Rodriguez",
        email: "michael.rodriguez@down.ca",
        phone: "+1-604-555-0124",
        profileImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Buyer's Agent",
        experience: 3,
        regions: ["Vancouver", "Burnaby"],
        bio: "Focused on helping young professionals find their perfect home in Vancouver."
      },
      {
        firstName: "Emily",
        lastName: "Johnson",
        email: "emily.johnson@down.ca",
        phone: "+1-514-555-0125",
        profileImageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Senior Buyer's Agent",
        experience: 7,
        regions: ["Montreal", "Laval"],
        bio: "Bilingual agent with extensive knowledge of Montreal's diverse neighborhoods."
      },
      {
        firstName: "David",
        lastName: "Kim",
        email: "david.kim@down.ca",
        phone: "+1-403-555-0126",
        profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Buyer's Agent",
        experience: 4,
        regions: ["Calgary", "Edmonton"],
        bio: "Helping families find their dream homes in Alberta's growing markets."
      }
    ];

    agents.forEach(agent => {
      const id = randomUUID();
      this.agents.set(id, { 
        ...agent, 
        id, 
        isActive: true, 
        profileImageUrl: agent.profileImageUrl || null, 
        bio: null,
        regions: [...agent.regions] as string[]
      });
    });

    // Seed properties
    const properties: InsertProperty[] = [
      {
        price: 479800,
        address: "3305-38 Elm St",
        city: "Toronto",
        province: "ON",
        postalCode: "M5G 1X5",
        propertyType: "Condo Apt",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 650,
        description: "Modern condo in downtown Toronto with stunning city views. Walking distance to subway and shopping.",
        imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 7197
      },
      {
        price: 798000,
        address: "3711-488 University Ave",
        city: "Toronto",
        province: "ON",
        postalCode: "M5G 1V2",
        propertyType: "Condo Apt",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 680,
        description: "Luxury condo with premium finishes and building amenities. Prime downtown location.",
        imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 11970
      },
      {
        price: 609900,
        address: "1101-220 Victoria St",
        city: "Toronto",
        province: "ON",
        postalCode: "M5B 1T8",
        propertyType: "Condo Apt",
        bedrooms: 1,
        bathrooms: 2,
        squareFeet: 750,
        description: "Spacious one-bedroom plus den with two full bathrooms. Great for professionals.",
        imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 9149
      },
      {
        price: 850000,
        address: "45 Charles St E",
        city: "Toronto",
        province: "ON",
        postalCode: "M4Y 1S2",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 950,
        description: "Two-bedroom condo in prestigious Yorkville neighborhood with concierge service.",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 12750
      },
      {
        price: 1250000,
        address: "123 Harbourfront",
        city: "Toronto",
        province: "ON",
        postalCode: "M5J 1A7",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1200,
        description: "Waterfront condo with breathtaking lake views and resort-style amenities.",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 18750
      },
      {
        price: 950000,
        address: "2456 Bloor St W",
        city: "Toronto",
        province: "ON",
        postalCode: "M6S 1P9",
        propertyType: "Detached",
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1800,
        description: "Charming detached home in High Park area with private garden and garage.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 14250
      },
      {
        price: 725000,
        address: "789 Queen St E",
        city: "Toronto",
        province: "ON",
        postalCode: "M4M 1H5",
        propertyType: "Townhouse",
        bedrooms: 2,
        bathrooms: 3,
        squareFeet: 1400,
        description: "Modern townhouse in trendy Leslieville with rooftop terrace and parking.",
        imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 10875
      },
      {
        price: 675000,
        address: "567 College St",
        city: "Toronto",
        province: "ON",
        postalCode: "M6G 1B5",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 1,
        squareFeet: 900,
        description: "Loft-style condo in Little Italy with exposed brick and high ceilings.",
        imageUrl: "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 10125
      }
    ];

    properties.forEach(property => {
      const id = randomUUID();
      this.properties.set(id, { 
        ...property, 
        id, 
        listingDate: new Date(),
        isActive: property.isActive ?? true,
        downPaymentBoost: property.downPaymentBoost || null,
        description: property.description || null
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
      phone: insertUser.phone || null
    };
    this.users.set(id, user);
    return user;
  }

  async getProperties(filters?: { city?: string; priceMin?: number; priceMax?: number; propertyType?: string; bedrooms?: number }): Promise<Property[]> {
    let properties = Array.from(this.properties.values()).filter(p => p.isActive);
    
    if (filters) {
      if (filters.city) {
        properties = properties.filter(p => p.city.toLowerCase() === filters.city!.toLowerCase());
      }
      if (filters.priceMin) {
        properties = properties.filter(p => p.price >= filters.priceMin!);
      }
      if (filters.priceMax) {
        properties = properties.filter(p => p.price <= filters.priceMax!);
      }
      if (filters.propertyType && filters.propertyType !== 'All Types') {
        properties = properties.filter(p => p.propertyType === filters.propertyType);
      }
      if (filters.bedrooms) {
        properties = properties.filter(p => p.bedrooms >= filters.bedrooms!);
      }
    }
    
    return properties;
  }

  async getProperty(id: string): Promise<Property | undefined> {
    return this.properties.get(id);
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const id = randomUUID();
    const property: Property = { 
      ...insertProperty, 
      id,
      listingDate: new Date(),
      isActive: insertProperty.isActive ?? true,
      downPaymentBoost: insertProperty.downPaymentBoost || null,
      description: insertProperty.description || null
    };
    this.properties.set(id, property);
    return property;
  }

  async getFeaturedProperties(): Promise<Property[]> {
    const all = Array.from(this.properties.values()).filter(p => p.isActive);
    return all.slice(0, 6);
  }

  async getAgents(): Promise<Agent[]> {
    return Array.from(this.agents.values()).filter(agent => agent.isActive);
  }

  async getAgent(id: string): Promise<Agent | undefined> {
    return this.agents.get(id);
  }

  async createAgent(insertAgent: InsertAgent): Promise<Agent> {
    const id = randomUUID();
    const agent: Agent = { 
      ...insertAgent, 
      id, 
      isActive: true,
      profileImageUrl: insertAgent.profileImageUrl || null,
      bio: insertAgent.bio || null,
      regions: [...insertAgent.regions] as string[]
    };
    this.agents.set(id, agent);
    return agent;
  }

  async createPropertyView(insertView: InsertPropertyView): Promise<PropertyView> {
    const id = randomUUID();
    const view: PropertyView = { 
      ...insertView, 
      id,
      viewedAt: new Date(),
      userId: insertView.userId || null
    };
    this.propertyViews.set(id, view);
    return view;
  }

  async getUserPropertyViews(userId: string): Promise<PropertyView[]> {
    return Array.from(this.propertyViews.values()).filter(view => view.userId === userId);
  }

  async createPrequalification(insertPrequal: InsertPrequalification): Promise<Prequalification> {
    const id = randomUUID();
    
    // Calculate prequalification values
    const grossMonthlyIncome = insertPrequal.annualIncome / 12;
    const maxMonthlyPayment = grossMonthlyIncome * 0.32 - insertPrequal.monthlyDebts;
    const estimatedHomePrice = Math.floor(maxMonthlyPayment * 300 + insertPrequal.downPaymentAvailable); // Rough calculation
    const debtToIncomeRatio = (insertPrequal.monthlyDebts / grossMonthlyIncome) * 100;
    
    let approvalLikelihood = "High";
    if (debtToIncomeRatio > 40) approvalLikelihood = "Low";
    else if (debtToIncomeRatio > 30) approvalLikelihood = "Medium";
    else approvalLikelihood = "Very High";

    const prequalification: Prequalification = {
      ...insertPrequal,
      id,
      estimatedHomePrice,
      monthlyPayment: Math.floor(maxMonthlyPayment),
      debtToIncomeRatio: debtToIncomeRatio.toString(),
      approvalLikelihood,
      createdAt: new Date(),
      userId: insertPrequal.userId || null
    };
    
    this.prequalifications.set(id, prequalification);
    return prequalification;
  }

  async getPrequalification(id: string): Promise<Prequalification | undefined> {
    return this.prequalifications.get(id);
  }

  async createHomeValuation(insertValuation: InsertHomeValuation): Promise<HomeValuation> {
    const id = randomUUID();
    
    // Simulate AI valuation based on address/area
    const baseValue = 650000 + Math.floor(Math.random() * 200000);
    const threeMonthForecast = Math.floor(baseValue * (1 + (Math.random() * 0.04 - 0.02)));
    const oneYearForecast = Math.floor(baseValue * (1 + (Math.random() * 0.12 - 0.04)));
    const saleProbability = Math.floor(75 + Math.random() * 20);

    const valuation: HomeValuation = {
      ...insertValuation,
      id,
      currentValue: baseValue,
      threeMonthForecast,
      oneYearForecast,
      saleProbability,
      createdAt: new Date()
    };
    
    this.homeValuations.set(id, valuation);
    return valuation;
  }

  async getHomeValuation(address: string): Promise<HomeValuation | undefined> {
    return Array.from(this.homeValuations.values()).find(val => 
      val.address.toLowerCase().includes(address.toLowerCase())
    );
  }

  async createTourRequest(insertRequest: InsertTourRequest): Promise<TourRequest> {
    const id = randomUUID();
    const request: TourRequest = {
      ...insertRequest,
      id,
      status: "pending",
      createdAt: new Date(),
      userId: insertRequest.userId || null,
      message: insertRequest.message || null,
      agentId: insertRequest.agentId || null
    };
    this.tourRequests.set(id, request);
    return request;
  }

  async getTourRequestsByUser(userId: string): Promise<TourRequest[]> {
    return Array.from(this.tourRequests.values()).filter(req => req.userId === userId);
  }

  async getTourRequestsByAgent(agentId: string): Promise<TourRequest[]> {
    return Array.from(this.tourRequests.values()).filter(req => req.agentId === agentId);
  }
}

export const storage = new MemStorage();
