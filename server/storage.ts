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
    // Seed agents - BC Lower Mainland focused
    const agents: InsertAgent[] = [
      {
        firstName: "Joshua",
        lastName: "Daniel",
        email: "joshua.daniel@down.ca",
        phone: "+1-604-332-5222",
        profileImageUrl: "https://cdn.lofty.com/image/fs/user-info/202551/10/w600_original_ba634f33-16b4-44a0-8646-0e062636a15e-jpeg.webp",
        title: "CEO & REALTOR",
        experience: 10,
        regions: ["Vancouver", "Burnaby", "Richmond"],
        bio: "Tech-Savvy REALTOR® Delivering Honest, Strategic Real Estate Solutions Across the Lower Mainland & Beyond. After 10 years in tech at Amazon, Joshua brings innovation to real estate."
      },
      {
        firstName: "Syl",
        lastName: "W",
        email: "syl.w@down.ca",
        phone: "+1-604-555-0101",
        profileImageUrl: "S_LOGO",
        title: "Co-Founder",
        experience: 11,
        regions: ["Vancouver", "North Vancouver"],
        bio: "Innovative leader with 11+ years in tech and real estate. Former Amazon strategist focused on AI-powered customer experiences and market disruption."
      },
      {
        firstName: "Sarah",
        lastName: "Chen",
        email: "sarah.chen@down.ca",
        phone: "+1-604-555-0123",
        profileImageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Senior Buyer's Agent",
        experience: 5,
        regions: ["Vancouver", "Burnaby", "New Westminster"],
        bio: "Specialized in first-time home buyers with expertise in Vancouver and surrounding areas. Fluent in Mandarin and English."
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
        bio: "Focused on helping young professionals find their perfect home in Vancouver's competitive market."
      },
      {
        firstName: "Emily",
        lastName: "Thompson",
        email: "emily.thompson@down.ca",
        phone: "+1-604-555-0125",
        profileImageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Senior Buyer's Agent",
        experience: 7,
        regions: ["Surrey", "Langley", "Delta"],
        bio: "Expert in Fraser Valley real estate with deep knowledge of Surrey, Langley, and Delta neighborhoods."
      },
      {
        firstName: "David",
        lastName: "Kim",
        email: "david.kim@down.ca",
        phone: "+1-604-555-0126",
        profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Buyer's Agent",
        experience: 4,
        regions: ["Coquitlam", "Port Coquitlam", "Port Moody"],
        bio: "Helping families find their dream homes in the Tri-Cities area. Fluent in Korean and English."
      },
      {
        firstName: "Jessica",
        lastName: "Patel",
        email: "jessica.patel@down.ca",
        phone: "+1-604-555-0127",
        profileImageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Senior Buyer's Agent",
        experience: 8,
        regions: ["Richmond", "Vancouver"],
        bio: "Richmond specialist with exceptional knowledge of the Asian-Canadian market. Fluent in English, Punjabi, and Hindi."
      },
      {
        firstName: "Ryan",
        lastName: "MacDonald",
        email: "ryan.macdonald@down.ca",
        phone: "+1-604-555-0128",
        profileImageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Buyer's Agent",
        experience: 6,
        regions: ["West Vancouver", "North Vancouver"],
        bio: "Luxury home specialist serving the North Shore. Expert in waterfront and mountain properties."
      },
      {
        firstName: "Priya",
        lastName: "Sharma",
        email: "priya.sharma@down.ca",
        phone: "+1-604-555-0129",
        profileImageUrl: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Buyer's Agent",
        experience: 5,
        regions: ["Surrey", "Langley"],
        bio: "Dedicated to helping first-time buyers in Surrey and Langley achieve homeownership. Fluent in English and Punjabi."
      },
      {
        firstName: "James",
        lastName: "Wong",
        email: "james.wong@down.ca",
        phone: "+1-604-555-0130",
        profileImageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Senior Buyer's Agent",
        experience: 9,
        regions: ["Burnaby", "New Westminster", "Coquitlam"],
        bio: "Burnaby market expert with deep connections in the community. Fluent in Cantonese, Mandarin, and English."
      },
      {
        firstName: "Amanda",
        lastName: "Lee",
        email: "amanda.lee@down.ca",
        phone: "+1-604-555-0131",
        profileImageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
        title: "Buyer's Agent",
        experience: 4,
        regions: ["Maple Ridge", "Langley"],
        bio: "Passionate about helping families find affordable homes in Maple Ridge and Langley with great schools and community."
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

    // Seed properties - BC Lower Mainland focused with varied fire sale discounts
    const properties: InsertProperty[] = [
      // Vancouver Condos
      {
        price: 585000,
        marketValue: 688000,
        address: "1205-1288 W Georgia St",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6E 4R2",
        propertyType: "Condo Apt",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 650,
        description: "Modern downtown Vancouver condo with stunning mountain and city views. Steps to SkyTrain and shopping.",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 8775
      },
      {
        price: 895000,
        marketValue: 1052000,
        address: "2107-1188 Howe St",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6Z 2S8",
        propertyType: "Condo Apt",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 680,
        description: "Luxury Yaletown condo with premium finishes and building amenities. Prime downtown location.",
        imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 13425
      },
      {
        price: 725000,
        marketValue: 906250,
        address: "706-4815 Eldorado Mews",
        city: "Vancouver",
        province: "BC",
        postalCode: "V5R 0B2",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 750,
        description: "Spacious Renfrew Heights condo with mountain views. Great for professionals.",
        imageUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 10875
      },
      {
        price: 950000,
        marketValue: 1158537,
        address: "1802-1288 Alberni St",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6E 1A5",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 950,
        description: "Two-bedroom condo in prestigious Coal Harbour with concierge service and ocean glimpses.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 14250
      },
      {
        price: 1450000,
        marketValue: 1812500,
        address: "3201-1233 W Cordova St",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6C 3N1",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1200,
        description: "Waterfront Coal Harbour condo with breathtaking ocean and mountain views. Resort-style amenities.",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688960-e095ff83135a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 21750
      },
      {
        price: 1850000,
        marketValue: 2176471,
        address: "3256 W 21st Ave",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6L 1J2",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2400,
        description: "Charming Dunbar character home with private garden and laneway house potential.",
        imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 27750
      },
      {
        price: 875000,
        marketValue: 1029412,
        address: "27-6383 Cambie St",
        city: "Vancouver",
        province: "BC",
        postalCode: "V5Z 3B1",
        propertyType: "Townhouse",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1400,
        description: "Modern Oakridge townhouse with rooftop terrace and 2 parking spots.",
        imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 13125
      },
      {
        price: 795000,
        marketValue: 935294,
        address: "1408-4182 Dawson St",
        city: "Burnaby",
        province: "BC",
        postalCode: "V5C 0A4",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 900,
        description: "Modern Brentwood condo with mountain views. Steps to SkyTrain and shopping.",
        imageUrl: "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 11925
      },
      {
        price: 1495000,
        marketValue: 1758824,
        address: "5267 Elgin St",
        city: "Burnaby",
        province: "BC",
        postalCode: "V5G 1Y8",
        propertyType: "Detached",
        bedrooms: 5,
        bathrooms: 4,
        squareFeet: 2800,
        description: "Beautiful Deer Lake family home with finished basement and large backyard.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 22425
      },
      {
        price: 775000,
        marketValue: 968750,
        address: "2102-4880 Bennett St",
        city: "Burnaby",
        province: "BC",
        postalCode: "V5H 4N8",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1100,
        description: "Spacious Metrotown condo with modern finishes and balcony. Walk to everything.",
        imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 11625
      },
      {
        price: 649000,
        marketValue: 763529,
        address: "412-1432 Parkway Blvd",
        city: "Coquitlam",
        province: "BC",
        postalCode: "V3E 3J5",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 850,
        description: "Well-maintained Westwood Plateau condo with city and mountain views.",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 9735
      },
      {
        price: 1325000,
        marketValue: 1615854,
        address: "2847 Woodbine Dr",
        city: "Coquitlam",
        province: "BC",
        postalCode: "V3B 4E2",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2400,
        description: "Luxury Ranch Park executive home with premium finishes throughout.",
        imageUrl: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 19875
      },
      {
        price: 1125000,
        marketValue: 1323529,
        address: "1547 Orkney Pl",
        city: "North Vancouver",
        province: "BC",
        postalCode: "V7H 2Z2",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2200,
        description: "Renovated Lynn Valley home in family-friendly neighborhood with mountain views.",
        imageUrl: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 16875
      },
      {
        price: 695000,
        marketValue: 817647,
        address: "507-2689 Kingsway",
        city: "Vancouver",
        province: "BC",
        postalCode: "V5R 5H4",
        propertyType: "Condo Apt",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 650,
        description: "Bright East Vancouver condo near transit and parks. Perfect starter home.",
        imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 10425
      },
      {
        price: 725000,
        marketValue: 853659,
        address: "203-13740 75A Ave",
        city: "Surrey",
        province: "BC",
        postalCode: "V3W 0C4",
        propertyType: "Townhouse",
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1550,
        description: "Modern Newton townhouse with open concept and finished basement.",
        imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 10875
      },
      {
        price: 1098000,
        marketValue: 1372500,
        address: "1605-13325 102A Ave",
        city: "Surrey",
        province: "BC",
        postalCode: "V3T 0J4",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1050,
        description: "Corner unit in Whalley City Centre with floor-to-ceiling windows and 2 parking spots.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 16470
      },
      {
        price: 2250000,
        marketValue: 2647059,
        address: "3347 Point Grey Rd",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6R 1A6",
        propertyType: "Detached",
        bedrooms: 5,
        bathrooms: 5,
        squareFeet: 3800,
        description: "Luxurious Point Grey estate home with ocean views and professional landscaping.",
        imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 33750
      },
      {
        price: 825000,
        marketValue: 1031250,
        address: "108-2288 West Broadway",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6K 2E4",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 850,
        description: "Well-kept Kitsilano condo near beaches, shopping and restaurants.",
        imageUrl: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 12375
      },
      {
        price: 865000,
        marketValue: 1017647,
        address: "45-7238 189 St",
        city: "Surrey",
        province: "BC",
        postalCode: "V4N 6M6",
        propertyType: "Townhouse",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1650,
        description: "Renovated Clayton townhouse with modern kitchen and rooftop patio.",
        imageUrl: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 12975
      },
      {
        price: 1050000,
        marketValue: 1235294,
        address: "1267 Pacific Blvd",
        city: "Vancouver",
        province: "BC",
        postalCode: "V6Z 2V2",
        propertyType: "Townhouse",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1800,
        description: "Spacious Yaletown townhouse with walkout patio and 2-car garage.",
        imageUrl: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 15750
      },
      {
        price: 2895000,
        marketValue: 3406250,
        address: "1438 Chippendale Rd",
        city: "West Vancouver",
        province: "BC",
        postalCode: "V7S 2R5",
        propertyType: "Detached",
        bedrooms: 6,
        bathrooms: 6,
        squareFeet: 5200,
        description: "Custom-built British Properties mansion with panoramic ocean views and home theater.",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 43425
      },
      {
        price: 629000,
        marketValue: 785625,
        address: "2205-8988 Patterson Rd",
        city: "Richmond",
        province: "BC",
        postalCode: "V6X 0P3",
        propertyType: "Condo Apt",
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 780,
        description: "Bright Richmond City Centre condo with balcony and city views. Near SkyTrain and shopping.",
        imageUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 9435
      },
      {
        price: 1675000,
        marketValue: 2041463,
        address: "4288 Moncton St",
        city: "Richmond",
        province: "BC",
        postalCode: "V7E 3A6",
        propertyType: "Detached",
        bedrooms: 5,
        bathrooms: 4,
        squareFeet: 3100,
        description: "Spacious Richmond family home with double garage and landscaped yard. Close to schools.",
        imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 25125
      },
      {
        price: 755000,
        marketValue: 920732,
        address: "45-1200 Eighth Ave",
        city: "New Westminster",
        province: "BC",
        postalCode: "V3M 0C3",
        propertyType: "Townhouse",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1500,
        description: "Modern New Westminster townhouse near SkyTrain. Perfect for commuters to Vancouver.",
        imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 11325
      },
      {
        price: 849000,
        marketValue: 1061250,
        address: "3215 St. Johns St",
        city: "Port Moody",
        province: "BC",
        postalCode: "V3H 2C8",
        propertyType: "Duplex",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2100,
        description: "Rare duplex opportunity in Port Moody. Live in one unit and rent the other. Mountain views.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 12735
      },
      {
        price: 569000,
        marketValue: 669412,
        address: "1801-2955 Glen Dr",
        city: "Coquitlam",
        province: "BC",
        postalCode: "V3B 0H7",
        propertyType: "Condo Apt",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 580,
        description: "Affordable Coquitlam condo perfect for first-time buyers. Building amenities included.",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 8535
      },
      {
        price: 945000,
        marketValue: 1181250,
        address: "2856 Pitt River Rd",
        city: "Port Coquitlam",
        province: "BC",
        postalCode: "V3C 1M5",
        propertyType: "Townhouse",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1700,
        description: "Spacious Port Coquitlam townhouse with garage and fenced yard. Great for families.",
        imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 14175
      },
      {
        price: 1285000,
        marketValue: 1566098,
        address: "22456 122nd Ave",
        city: "Maple Ridge",
        province: "BC",
        postalCode: "V2X 3W7",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2650,
        description: "Beautiful Maple Ridge family home with mountain views and large yard. Great schools nearby.",
        imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 19275
      },
      {
        price: 1098000,
        marketValue: 1292353,
        address: "5847 88B St",
        city: "Delta",
        province: "BC",
        postalCode: "V4K 3R2",
        propertyType: "Detached",
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2350,
        description: "Delta family home with large lot and basement suite potential. Close to Ladner village.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 16470
      },
      {
        price: 815000,
        marketValue: 1018750,
        address: "78-20356 72B Ave",
        city: "Langley",
        province: "BC",
        postalCode: "V2Y 2N3",
        propertyType: "Townhouse",
        bedrooms: 3,
        bathrooms: 3,
        squareFeet: 1600,
        description: "Modern Langley townhouse with open-concept living and rooftop deck. Near shopping and transit.",
        imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        gallery: [
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1600047509758-9da5729a9140?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800"
        ],
        isActive: true,
        downPaymentBoost: 12225
      }
    ];

    properties.forEach(property => {
      const id = randomUUID();
      const prop: Property = {
        ...property,
        id,
        listingDate: new Date(),
        isActive: property.isActive ?? true,
        downPaymentBoost: property.downPaymentBoost ?? null,
        description: property.description ?? null,
        marketValue: property.marketValue ?? null,
        gallery: property.gallery ? [...property.gallery] : null
      };
      this.properties.set(id, prop);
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
      description: insertProperty.description || null,
      marketValue: insertProperty.marketValue || null,
      gallery: insertProperty.gallery ? [...insertProperty.gallery] : null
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
