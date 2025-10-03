import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const properties = pgTable("properties", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  price: integer("price").notNull(),
  marketValue: integer("market_value"),
  address: text("address").notNull(),
  city: text("city").notNull(),
  province: text("province").notNull(),
  postalCode: text("postal_code").notNull(),
  propertyType: text("property_type").notNull(),
  bedrooms: integer("bedrooms").notNull(),
  bathrooms: integer("bathrooms").notNull(),
  squareFeet: integer("square_feet").notNull(),
  description: text("description"),
  imageUrl: text("image_url").notNull(),
  gallery: json("gallery").$type<string[]>(),
  listingDate: timestamp("listing_date").defaultNow(),
  isActive: boolean("is_active").default(true),
  downPaymentBoost: integer("down_payment_boost"),
});

export const agents = pgTable("agents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  profileImageUrl: text("profile_image_url"),
  title: text("title").notNull(),
  experience: integer("experience").notNull(),
  regions: json("regions").$type<string[]>().notNull(),
  bio: text("bio"),
  isActive: boolean("is_active").default(true),
});

export const propertyViews = pgTable("property_views", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  propertyId: varchar("property_id").references(() => properties.id).notNull(),
  action: text("action").notNull(), // 'like', 'pass', 'view'
  viewedAt: timestamp("viewed_at").defaultNow(),
});

export const prequalifications = pgTable("prequalifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  annualIncome: integer("annual_income").notNull(),
  monthlyDebts: integer("monthly_debts").notNull(),
  downPaymentAvailable: integer("down_payment_available").notNull(),
  employmentStatus: text("employment_status").notNull(),
  estimatedHomePrice: integer("estimated_home_price"),
  monthlyPayment: integer("monthly_payment"),
  debtToIncomeRatio: decimal("debt_to_income_ratio", { precision: 5, scale: 2 }),
  approvalLikelihood: text("approval_likelihood"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const homeValuations = pgTable("home_valuations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  address: text("address").notNull(),
  city: text("city").notNull(),
  postalCode: text("postal_code").notNull(),
  currentValue: integer("current_value").notNull(),
  threeMonthForecast: integer("three_month_forecast"),
  oneYearForecast: integer("one_year_forecast"),
  saleProbability: integer("sale_probability"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const tourRequests = pgTable("tour_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  propertyId: varchar("property_id").references(() => properties.id).notNull(),
  agentId: varchar("agent_id").references(() => agents.id),
  preferredDate: timestamp("preferred_date").notNull(),
  preferredTime: text("preferred_time").notNull(),
  message: text("message"),
  status: text("status").default("pending"), // 'pending', 'confirmed', 'cancelled'
  createdAt: timestamp("created_at").defaultNow(),
});

// User preferences for AI matching
export const userPreferences = pgTable("user_preferences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  budgetMin: integer("budget_min"),
  budgetMax: integer("budget_max"),
  preferredCities: json("preferred_cities").$type<string[]>().default(sql`'[]'`),
  propertyTypes: json("property_types").$type<string[]>().default(sql`'[]'`), // ['condo', 'house', 'townhouse']
  minBedrooms: integer("min_bedrooms"),
  maxBedrooms: integer("max_bedrooms"),
  minBathrooms: integer("min_bathrooms"),
  lifestylePreferences: json("lifestyle_preferences").$type<string[]>().default(sql`'[]'`), // ['schools', 'transit', 'nightlife', 'parks']
  commuteLocation: text("commute_location"),
  maxCommuteTime: integer("max_commute_time"), // in minutes
  updatedAt: timestamp("updated_at").defaultNow(),
});

// AI recommendation scores
export const propertyRecommendations = pgTable("property_recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  propertyId: varchar("property_id").references(() => properties.id).notNull(),
  score: decimal("score", { precision: 5, scale: 3 }).notNull(), // 0.000 - 1.000
  reasons: json("reasons").$type<string[]>().default(sql`'[]'`), // Reasons for recommendation
  matchFactors: json("match_factors").$type<{
    budgetMatch: number;
    locationMatch: number;
    preferenceMatch: number;
    behaviorMatch: number;
  }>(),
  generatedAt: timestamp("generated_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertPropertySchema = createInsertSchema(properties).omit({
  id: true,
  listingDate: true,
});

export const insertAgentSchema = createInsertSchema(agents).omit({
  id: true,
});

export const insertPropertyViewSchema = createInsertSchema(propertyViews).omit({
  id: true,
  viewedAt: true,
});

export const insertPrequalificationSchema = createInsertSchema(prequalifications).omit({
  id: true,
  createdAt: true,
  estimatedHomePrice: true,
  monthlyPayment: true,
  debtToIncomeRatio: true,
  approvalLikelihood: true,
});

export const insertHomeValuationSchema = createInsertSchema(homeValuations).omit({
  id: true,
  createdAt: true,
  currentValue: true,
  threeMonthForecast: true,
  oneYearForecast: true,
  saleProbability: true,
});

export const insertTourRequestSchema = createInsertSchema(tourRequests).omit({
  id: true,
  createdAt: true,
});

export const insertUserPreferencesSchema = createInsertSchema(userPreferences).omit({
  id: true,
  updatedAt: true,
});

export const insertPropertyRecommendationSchema = createInsertSchema(propertyRecommendations).omit({
  id: true,
  generatedAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Property = typeof properties.$inferSelect;

export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type Agent = typeof agents.$inferSelect;

export type InsertPropertyView = z.infer<typeof insertPropertyViewSchema>;
export type PropertyView = typeof propertyViews.$inferSelect;

export type InsertPrequalification = z.infer<typeof insertPrequalificationSchema>;
export type Prequalification = typeof prequalifications.$inferSelect;

export type InsertHomeValuation = z.infer<typeof insertHomeValuationSchema>;
export type HomeValuation = typeof homeValuations.$inferSelect;

export type InsertTourRequest = z.infer<typeof insertTourRequestSchema>;
export type TourRequest = typeof tourRequests.$inferSelect;

export type InsertUserPreferences = z.infer<typeof insertUserPreferencesSchema>;
export type UserPreferences = typeof userPreferences.$inferSelect;

export type InsertPropertyRecommendation = z.infer<typeof insertPropertyRecommendationSchema>;
export type PropertyRecommendation = typeof propertyRecommendations.$inferSelect;
