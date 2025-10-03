import { 
  type User, type InsertUser,
  type Property, type InsertProperty,
  type Agent, type InsertAgent,
  type PropertyView, type InsertPropertyView,
  type Prequalification, type InsertPrequalification,
  type HomeValuation, type InsertHomeValuation,
  type TourRequest, type InsertTourRequest,
  type UserPreferences, type InsertUserPreferences,
  type PropertyRecommendation, type InsertPropertyRecommendation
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

  // User preferences operations
  createUserPreferences(preferences: InsertUserPreferences): Promise<UserPreferences>;
  updateUserPreferences(userId: string, preferences: Partial<InsertUserPreferences>): Promise<UserPreferences>;
  getUserPreferences(userId: string): Promise<UserPreferences | undefined>;

  // Property recommendation operations
  generateRecommendations(userId: string): Promise<PropertyRecommendation[]>;
  getRecommendations(userId: string): Promise<PropertyRecommendation[]>;
  createRecommendation(recommendation: InsertPropertyRecommendation): Promise<PropertyRecommendation>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private properties: Map<string, Property> = new Map();
  private agents: Map<string, Agent> = new Map();
  private propertyViews: Map<string, PropertyView> = new Map();
  private prequalifications: Map<string, Prequalification> = new Map();
  private homeValuations: Map<string, HomeValuation> = new Map();
  private tourRequests: Map<string, TourRequest> = new Map();
  private userPreferences: Map<string, UserPreferences> = new Map();
  private propertyRecommendations: Map<string, PropertyRecommendation> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed agents
    const agents: InsertAgent[] = [
      {
        firstName: "Joshua",
        lastName: "Daniel",
        email: "joshua.daniel@down.ca",
        phone: "+1-416-555-0100",
        profileImageUrl: "/attached_assets/Untitled design (1)_1759140050454.jpg",
        title: "CEO & REALTOR",
        experience: 12,
        regions: ["Vancouver"],
        bio: "Former Amazon executive leveraging AI and technology to revolutionize real estate. 12+ years of experience building scalable platforms and leading high-performance teams."
      },
      {
        firstName: "Syl",
        lastName: "W",
        email: "syl.w@down.ca",
        phone: "+1-416-555-0101",
        profileImageUrl: "S_LOGO",
        title: "Co-Founder",
        experience: 11,
        regions: ["Vancouver"],
        bio: "Innovative leader with 11+ years in tech and real estate. Former Amazon strategist focused on AI-powered customer experiences and market disruption."
      },
      {
        firstName: "Sarah",
        lastName: "Chen",
        email: "sarah.chen@down.ca",
        phone: "+1-416-555-0123",
        profileImageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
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
      },
      {
        price: 1150000,
        address: "2176 Sunnydale Drive",
        city: "Burlington",
        province: "ON",
        postalCode: "L7R 3L9",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2400,
        description: "Beautiful family home with finished basement and large backyard.",
        imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 17250
      },
      {
        price: 685000,
        address: "322-366 The East Mall",
        city: "Toronto",
        province: "ON",
        postalCode: "M9B 4B1",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1100,
        description: "Spacious 2-bedroom condo with modern finishes and balcony.",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 10275
      },
      {
        price: 525000,
        address: "6256 Roseville Garden Dr",
        city: "Windsor",
        province: "ON",
        postalCode: "N8T 3M5",
        propertyType: "Semi-Detached",
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1550,
        description: "Well-maintained semi with updated kitchen and private driveway.",
        imageUrl: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 7875
      },
      {
        price: 1299000,
        address: "1586 Severn Dr",
        city: "Milton",
        province: "ON",
        postalCode: "L9T 7T1",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 4,
        squareFeet: 2800,
        description: "Luxury executive home with premium finishes throughout.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 19485
      },
      {
        price: 890000,
        address: "13 Knotwood Cres",
        city: "Toronto",
        province: "ON",
        postalCode: "M1B 5R4",
        propertyType: "Detached",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1900,
        description: "Renovated home in family-friendly neighborhood with double garage.",
        imageUrl: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 13350
      },
      {
        price: 575000,
        address: "137 Elworthy Ave",
        city: "London",
        province: "ON",
        postalCode: "N6C 3R3",
        propertyType: "Detached",
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1600,
        description: "Charming bungalow with hardwood floors and updated bathrooms.",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 8625
      },
      {
        price: 485000,
        address: "380 Chaffey Street",
        city: "Welland",
        province: "ON",
        postalCode: "L3B 4M8",
        propertyType: "Detached",
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1450,
        description: "Starter home perfect for first-time buyers with large lot.",
        imageUrl: "https://images.unsplash.com/photo-1600047508788-786f47141f4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 7275
      },
      {
        price: 765000,
        address: "9 Oxtail Lane",
        city: "Brampton",
        province: "ON",
        postalCode: "L6Y 5V5",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2100,
        description: "Modern family home with open concept and finished basement.",
        imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 11475
      },
      {
        price: 950000,
        address: "1103-1060 Sheppard Ave W",
        city: "Toronto",
        province: "ON",
        postalCode: "M3J 3S4",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1050,
        description: "Corner unit with floor-to-ceiling windows and 2 parking spots.",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 14250
      },
      {
        price: 1875000,
        address: "608 Marksbury Road",
        city: "Pickering",
        province: "ON",
        postalCode: "L1V 6Z4",
        propertyType: "Detached",
        bedrooms: 5,
        bathrooms: 4,
        squareFeet: 3500,
        description: "Luxurious estate home with pool and professional landscaping.",
        imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 28125
      },
      {
        price: 625000,
        address: "33 Glasgow Street",
        city: "Kitchener",
        province: "ON",
        postalCode: "N2G 4X7",
        propertyType: "Detached",
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1700,
        description: "Well-kept home in established neighborhood near schools.",
        imageUrl: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 9375
      },
      {
        price: 725000,
        address: "118 Chestnut Crescent",
        city: "Toronto",
        province: "ON",
        postalCode: "M1E 3E5",
        propertyType: "Semi-Detached",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1800,
        description: "Renovated semi-detached with modern kitchen and finished basement.",
        imageUrl: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 10875
      },
      {
        price: 825000,
        address: "26 Carr Drive",
        city: "Ajax",
        province: "ON",
        postalCode: "L1S 7K4",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2200,
        description: "Spacious family home with walkout basement and deck.",
        imageUrl: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 12375
      },
      {
        price: 1950000,
        address: "241 Rosedale Heights Drive",
        city: "Vaughan",
        province: "ON",
        postalCode: "L4J 8T6",
        propertyType: "Detached",
        bedrooms: 5,
        bathrooms: 5,
        squareFeet: 4200,
        description: "Custom-built mansion in prestigious neighborhood with home theater.",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
        isActive: true,
        downPaymentBoost: 29250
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

  // User preferences operations
  async createUserPreferences(insertPreferences: InsertUserPreferences): Promise<UserPreferences> {
    const id = randomUUID();
    const preferences: UserPreferences = {
      ...insertPreferences,
      id,
      preferredCities: (insertPreferences.preferredCities || []) as string[],
      propertyTypes: (insertPreferences.propertyTypes || []) as string[],
      lifestylePreferences: (insertPreferences.lifestylePreferences || []) as string[],
      updatedAt: new Date(),
      userId: insertPreferences.userId || null,
      budgetMin: insertPreferences.budgetMin || null,
      budgetMax: insertPreferences.budgetMax || null,
      minBedrooms: insertPreferences.minBedrooms || null,
      maxBedrooms: insertPreferences.maxBedrooms || null,
      minBathrooms: insertPreferences.minBathrooms || null,
      commuteLocation: insertPreferences.commuteLocation || null,
      maxCommuteTime: insertPreferences.maxCommuteTime || null
    };
    this.userPreferences.set(id, preferences);
    return preferences;
  }

  async updateUserPreferences(userId: string, updates: Partial<InsertUserPreferences>): Promise<UserPreferences> {
    const existing = Array.from(this.userPreferences.values()).find(pref => pref.userId === userId);
    
    if (existing) {
      const updated: UserPreferences = {
        ...existing,
        ...updates,
        preferredCities: (updates.preferredCities || existing.preferredCities) as string[],
        propertyTypes: (updates.propertyTypes || existing.propertyTypes) as string[],
        lifestylePreferences: (updates.lifestylePreferences || existing.lifestylePreferences) as string[],
        updatedAt: new Date()
      };
      this.userPreferences.set(existing.id, updated);
      return updated;
    } else {
      // Create new preferences if none exist
      return this.createUserPreferences({ userId, ...updates });
    }
  }

  async getUserPreferences(userId: string): Promise<UserPreferences | undefined> {
    return Array.from(this.userPreferences.values()).find(pref => pref.userId === userId);
  }

  // Property recommendation operations
  async generateRecommendations(userId: string): Promise<PropertyRecommendation[]> {
    const userPrefs = await this.getUserPreferences(userId);
    const userViews = await this.getUserPropertyViews(userId);
    const allProperties = await this.getProperties();
    
    // AI algorithm to score properties based on user preferences and behavior
    const recommendations: PropertyRecommendation[] = [];
    
    for (const property of allProperties) {
      const score = this.calculatePropertyScore(property, userPrefs, userViews);
      const reasons = this.generateRecommendationReasons(property, userPrefs, userViews, score);
      
      if (score > 0.3) { // Only recommend properties with decent scores
        const recommendation: PropertyRecommendation = {
          id: randomUUID(),
          userId,
          propertyId: property.id,
          score: score.toString(),
          reasons,
          matchFactors: this.calculateMatchFactors(property, userPrefs, userViews) || null,
          generatedAt: new Date()
        };
        
        recommendations.push(recommendation);
        this.propertyRecommendations.set(recommendation.id, recommendation);
      }
    }
    
    // Sort by score (highest first) and return top 20
    return recommendations
      .sort((a, b) => parseFloat(b.score) - parseFloat(a.score))
      .slice(0, 20);
  }

  async getRecommendations(userId: string): Promise<PropertyRecommendation[]> {
    return Array.from(this.propertyRecommendations.values())
      .filter(rec => rec.userId === userId)
      .sort((a, b) => parseFloat(b.score) - parseFloat(a.score));
  }

  async createRecommendation(insertRecommendation: InsertPropertyRecommendation): Promise<PropertyRecommendation> {
    const id = randomUUID();
    const recommendation: PropertyRecommendation = {
      ...insertRecommendation,
      id,
      reasons: (insertRecommendation.reasons || []) as string[],
      matchFactors: insertRecommendation.matchFactors || null,
      generatedAt: new Date(),
      userId: insertRecommendation.userId || null
    };
    this.propertyRecommendations.set(id, recommendation);
    return recommendation;
  }

  // AI scoring algorithm
  private calculatePropertyScore(
    property: Property, 
    userPrefs: UserPreferences | undefined, 
    userViews: PropertyView[]
  ): number {
    let score = 0.5; // Base score
    
    if (!userPrefs) return score;
    
    // Budget matching (30% weight)
    if (userPrefs.budgetMin && userPrefs.budgetMax) {
      if (property.price >= userPrefs.budgetMin && property.price <= userPrefs.budgetMax) {
        score += 0.3;
      } else if (property.price < userPrefs.budgetMin) {
        score += 0.15; // Still decent if under budget
      } else {
        score -= 0.2; // Penalty for over budget
      }
    }
    
    // Location matching (25% weight)
    if (userPrefs.preferredCities && userPrefs.preferredCities.includes(property.city)) {
      score += 0.25;
    }
    
    // Property type matching (20% weight)
    if (userPrefs.propertyTypes && userPrefs.propertyTypes.includes(property.propertyType)) {
      score += 0.2;
    }
    
    // Bedroom/bathroom matching (15% weight)
    if (userPrefs.minBedrooms && property.bedrooms >= userPrefs.minBedrooms) {
      score += 0.075;
    }
    if (userPrefs.maxBedrooms && property.bedrooms <= userPrefs.maxBedrooms) {
      score += 0.075;
    }
    if (userPrefs.minBathrooms && property.bathrooms >= userPrefs.minBathrooms) {
      score += 0.075;
    }
    
    // Behavioral matching (10% weight) - based on user views
    const likedProperties = userViews.filter(view => view.action === 'like');
    const passedProperties = userViews.filter(view => view.action === 'pass');
    
    // Boost score if similar to liked properties
    likedProperties.forEach(view => {
      const likedProperty = this.properties.get(view.propertyId);
      if (likedProperty && this.arePropertiesSimilar(property, likedProperty)) {
        score += 0.05;
      }
    });
    
    // Reduce score if similar to passed properties  
    passedProperties.forEach(view => {
      const passedProperty = this.properties.get(view.propertyId);
      if (passedProperty && this.arePropertiesSimilar(property, passedProperty)) {
        score -= 0.03;
      }
    });
    
    return Math.max(0, Math.min(1, score)); // Clamp between 0 and 1
  }

  private calculateMatchFactors(
    property: Property, 
    userPrefs: UserPreferences | undefined, 
    userViews: PropertyView[]
  ) {
    if (!userPrefs) {
      return { budgetMatch: 0, locationMatch: 0, preferenceMatch: 0, behaviorMatch: 0 };
    }
    
    let budgetMatch = 0;
    if (userPrefs.budgetMin && userPrefs.budgetMax) {
      if (property.price >= userPrefs.budgetMin && property.price <= userPrefs.budgetMax) {
        budgetMatch = 1;
      } else if (property.price < userPrefs.budgetMin) {
        budgetMatch = 0.7;
      }
    }
    
    const locationMatch = userPrefs.preferredCities?.includes(property.city) ? 1 : 0;
    const preferenceMatch = userPrefs.propertyTypes?.includes(property.propertyType) ? 1 : 0;
    
    const likedCount = userViews.filter(view => view.action === 'like').length;
    const behaviorMatch = likedCount > 0 ? Math.min(likedCount / 10, 1) : 0;
    
    return { budgetMatch, locationMatch, preferenceMatch, behaviorMatch };
  }

  private generateRecommendationReasons(
    property: Property, 
    userPrefs: UserPreferences | undefined, 
    userViews: PropertyView[],
    score: number
  ): string[] {
    const reasons: string[] = [];
    
    if (!userPrefs) {
      reasons.push("Great starter home");
      return reasons;
    }
    
    if (userPrefs.budgetMin && userPrefs.budgetMax && 
        property.price >= userPrefs.budgetMin && property.price <= userPrefs.budgetMax) {
      reasons.push("Within your budget range");
    }
    
    if (userPrefs.preferredCities?.includes(property.city)) {
      reasons.push(`Located in your preferred area: ${property.city}`);
    }
    
    if (userPrefs.propertyTypes?.includes(property.propertyType)) {
      reasons.push(`Matches your preferred property type: ${property.propertyType}`);
    }
    
    if (property.downPaymentBoost && property.downPaymentBoost > 0) {
      reasons.push(`Down payment boost available: $${property.downPaymentBoost.toLocaleString()}`);
    }
    
    if (score > 0.8) {
      reasons.push("Excellent match for your preferences");
    } else if (score > 0.6) {
      reasons.push("Good match for your lifestyle");
    }
    
    const likedSimilar = userViews.some(view => {
      if (view.action === 'like') {
        const likedProperty = this.properties.get(view.propertyId);
        return likedProperty && this.arePropertiesSimilar(property, likedProperty);
      }
      return false;
    });
    
    if (likedSimilar) {
      reasons.push("Similar to properties you've liked");
    }
    
    return reasons;
  }

  private arePropertiesSimilar(prop1: Property, prop2: Property): boolean {
    return (
      prop1.city === prop2.city &&
      prop1.propertyType === prop2.propertyType &&
      Math.abs(prop1.bedrooms - prop2.bedrooms) <= 1 &&
      Math.abs(prop1.price - prop2.price) <= 100000
    );
  }
}

export const storage = new MemStorage();
