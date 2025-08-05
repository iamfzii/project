import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const consultationRequests = pgTable("consultation_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  website: text("website"),
  currentSituation: text("current_situation").notNull(),
  goals: text("goals").notNull(),
  timeline: text("timeline"),
  budget: text("budget"),
  previousSEO: boolean("previous_seo").default(false),
  urgency: text("urgency").notNull(), // 'low', 'medium', 'high', 'emergency'
  preferredContact: text("preferred_contact").notNull(), // 'email', 'phone', 'video'
  phone: text("phone"),
  status: text("status").default('pending'), // 'pending', 'contacted', 'scheduled', 'completed'
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(), // 'general', 'support', 'partnership', 'media'
  status: text("status").default('new'), // 'new', 'read', 'replied', 'closed'
  priority: text("priority").default('normal'), // 'low', 'normal', 'high'
  createdAt: timestamp("created_at").defaultNow(),
});

export const seoAudits = pgTable("seo_audits", {
  id: serial("id").primaryKey(),
  website: text("website").notNull(),
  email: text("email").notNull(),
  auditType: text("audit_type").notNull(), // 'quick', 'comprehensive', 'emergency'
  results: jsonb("results"), // Store audit results as JSON
  status: text("status").default('pending'), // 'pending', 'processing', 'completed', 'failed'
  createdAt: timestamp("created_at").defaultNow(),
});

export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  interests: text("interests").array(), // Array of interests like 'geo', 'aeo', 'technical-seo'
  source: text("source"), // Where they subscribed from
  status: text("status").default('active'), // 'active', 'unsubscribed', 'bounced'
  subscribedAt: timestamp("subscribed_at").defaultNow(),
});

// Schema validations
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertConsultationRequestSchema = createInsertSchema(consultationRequests).pick({
  name: true,
  email: true,
  company: true,
  website: true,
  currentSituation: true,
  goals: true,
  timeline: true,
  budget: true,
  previousSEO: true,
  urgency: true,
  preferredContact: true,
  phone: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  website: z.string().url("Please enter a valid website URL").optional().or(z.literal('')),
  urgency: z.enum(['low', 'medium', 'high', 'emergency']),
  preferredContact: z.enum(['email', 'phone', 'video']),
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).pick({
  name: true,
  email: true,
  subject: true,
  message: true,
  type: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  type: z.enum(['general', 'support', 'partnership', 'media']),
  message: z.string().min(10, "Message must be at least 10 characters long"),
});

export const insertSeoAuditSchema = createInsertSchema(seoAudits).pick({
  website: true,
  email: true,
  auditType: true,
}).extend({
  website: z.string().url("Please enter a valid website URL"),
  email: z.string().email("Please enter a valid email address"),
  auditType: z.enum(['quick', 'comprehensive', 'emergency']),
});

export const insertNewsletterSubscriptionSchema = createInsertSchema(newsletterSubscriptions).pick({
  email: true,
  name: true,
  interests: true,
  source: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  interests: z.array(z.enum(['geo', 'aeo', 'technical-seo', 'ai-overviews', 'case-studies'])).optional(),
});

// Type exports
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertConsultationRequest = z.infer<typeof insertConsultationRequestSchema>;
export type ConsultationRequest = typeof consultationRequests.$inferSelect;

export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;

export type InsertSeoAudit = z.infer<typeof insertSeoAuditSchema>;
export type SeoAudit = typeof seoAudits.$inferSelect;

export type InsertNewsletterSubscription = z.infer<typeof insertNewsletterSubscriptionSchema>;
export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;
