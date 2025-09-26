import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertPrequalificationSchema, 
  insertHomeValuationSchema,
  insertPropertyViewSchema,
  insertTourRequestSchema,
  insertUserPreferencesSchema,
  insertPropertyRecommendationSchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Property routes
  app.get("/api/properties", async (req, res) => {
    try {
      const filters = {
        city: req.query.city as string,
        priceMin: req.query.priceMin ? parseInt(req.query.priceMin as string) : undefined,
        priceMax: req.query.priceMax ? parseInt(req.query.priceMax as string) : undefined,
        propertyType: req.query.propertyType as string,
        bedrooms: req.query.bedrooms ? parseInt(req.query.bedrooms as string) : undefined,
      };
      
      const properties = await storage.getProperties(filters);
      res.json(properties);
    } catch (error) {
      console.error("Error fetching properties:", error);
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get("/api/properties/featured", async (req, res) => {
    try {
      const properties = await storage.getFeaturedProperties();
      res.json(properties);
    } catch (error) {
      console.error("Error fetching featured properties:", error);
      res.status(500).json({ message: "Failed to fetch featured properties" });
    }
  });

  app.get("/api/properties/:id", async (req, res) => {
    try {
      const property = await storage.getProperty(req.params.id);
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      console.error("Error fetching property:", error);
      res.status(500).json({ message: "Failed to fetch property" });
    }
  });

  // Agent routes
  app.get("/api/agents", async (req, res) => {
    try {
      const agents = await storage.getAgents();
      res.json(agents);
    } catch (error) {
      console.error("Error fetching agents:", error);
      res.status(500).json({ message: "Failed to fetch agents" });
    }
  });

  app.get("/api/agents/:id", async (req, res) => {
    try {
      const agent = await storage.getAgent(req.params.id);
      if (!agent) {
        return res.status(404).json({ message: "Agent not found" });
      }
      res.json(agent);
    } catch (error) {
      console.error("Error fetching agent:", error);
      res.status(500).json({ message: "Failed to fetch agent" });
    }
  });

  // Property view tracking
  app.post("/api/property-views", async (req, res) => {
    try {
      const validatedData = insertPropertyViewSchema.parse(req.body);
      const view = await storage.createPropertyView(validatedData);
      res.status(201).json(view);
    } catch (error) {
      console.error("Error creating property view:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create property view" });
      }
    }
  });

  // Prequalification routes
  app.post("/api/prequalifications", async (req, res) => {
    try {
      const validatedData = insertPrequalificationSchema.parse(req.body);
      const prequalification = await storage.createPrequalification(validatedData);
      res.status(201).json(prequalification);
    } catch (error) {
      console.error("Error creating prequalification:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create prequalification" });
      }
    }
  });

  app.get("/api/prequalifications/:id", async (req, res) => {
    try {
      const prequalification = await storage.getPrequalification(req.params.id);
      if (!prequalification) {
        return res.status(404).json({ message: "Prequalification not found" });
      }
      res.json(prequalification);
    } catch (error) {
      console.error("Error fetching prequalification:", error);
      res.status(500).json({ message: "Failed to fetch prequalification" });
    }
  });

  // Home valuation routes
  app.post("/api/valuations", async (req, res) => {
    try {
      const validatedData = insertHomeValuationSchema.parse(req.body);
      const valuation = await storage.createHomeValuation(validatedData);
      res.status(201).json(valuation);
    } catch (error) {
      console.error("Error creating valuation:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create valuation" });
      }
    }
  });

  // Tour request routes
  app.post("/api/tour-requests", async (req, res) => {
    try {
      const validatedData = insertTourRequestSchema.parse(req.body);
      const request = await storage.createTourRequest(validatedData);
      res.status(201).json(request);
    } catch (error) {
      console.error("Error creating tour request:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create tour request" });
      }
    }
  });

  // User preferences routes
  app.post("/api/user-preferences", async (req, res) => {
    try {
      const validatedData = insertUserPreferencesSchema.parse(req.body);
      const preferences = await storage.createUserPreferences(validatedData);
      res.status(201).json(preferences);
    } catch (error) {
      console.error("Error creating user preferences:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create user preferences" });
      }
    }
  });

  app.put("/api/user-preferences/:userId", async (req, res) => {
    try {
      const validatedData = insertUserPreferencesSchema.partial().parse(req.body);
      const preferences = await storage.updateUserPreferences(req.params.userId, validatedData);
      res.json(preferences);
    } catch (error) {
      console.error("Error updating user preferences:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update user preferences" });
      }
    }
  });

  app.get("/api/user-preferences/:userId", async (req, res) => {
    try {
      const preferences = await storage.getUserPreferences(req.params.userId);
      if (!preferences) {
        return res.status(404).json({ message: "User preferences not found" });
      }
      res.json(preferences);
    } catch (error) {
      console.error("Error fetching user preferences:", error);
      res.status(500).json({ message: "Failed to fetch user preferences" });
    }
  });

  // Property recommendation routes
  app.get("/api/recommendations/:userId", async (req, res) => {
    try {
      const recommendations = await storage.getRecommendations(req.params.userId);
      res.json(recommendations);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      res.status(500).json({ message: "Failed to fetch recommendations" });
    }
  });

  app.post("/api/recommendations/generate/:userId", async (req, res) => {
    try {
      const recommendations = await storage.generateRecommendations(req.params.userId);
      res.json(recommendations);
    } catch (error) {
      console.error("Error generating recommendations:", error);
      res.status(500).json({ message: "Failed to generate recommendations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
