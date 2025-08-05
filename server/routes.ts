import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertConsultationRequestSchema,
  insertContactMessageSchema,
  insertSeoAuditSchema,
  insertNewsletterSubscriptionSchema
} from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Consultation Requests API
  app.post("/api/consultation-requests", async (req, res) => {
    try {
      const validatedData = insertConsultationRequestSchema.parse(req.body);
      const consultationRequest = await storage.createConsultationRequest(validatedData);
      
      // Here you could add email notification logic
      console.log(`New consultation request from ${consultationRequest.name} (${consultationRequest.email})`);
      
      res.status(201).json({ 
        success: true, 
        message: "Consultation request submitted successfully!",
        id: consultationRequest.id 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.get("/api/consultation-requests", async (req, res) => {
    try {
      const requests = await storage.getConsultationRequests();
      res.json({ success: true, data: requests });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.get("/api/consultation-requests/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const request = await storage.getConsultationRequestById(id);
      
      if (!request) {
        res.status(404).json({ success: false, message: "Consultation request not found" });
        return;
      }
      
      res.json({ success: true, data: request });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  app.patch("/api/consultation-requests/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status, notes } = req.body;
      
      const updatedRequest = await storage.updateConsultationRequestStatus(id, status, notes);
      
      if (!updatedRequest) {
        res.status(404).json({ success: false, message: "Consultation request not found" });
        return;
      }
      
      res.json({ success: true, data: updatedRequest });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Contact Messages API
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const contactMessage = await storage.createContactMessage(validatedData);
      
      console.log(`New contact message from ${contactMessage.name}: ${contactMessage.subject}`);
      
      res.status(201).json({ 
        success: true, 
        message: "Message sent successfully!",
        id: contactMessage.id 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json({ success: true, data: messages });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // SEO Audit API
  app.post("/api/seo-audit", async (req, res) => {
    try {
      const validatedData = insertSeoAuditSchema.parse(req.body);
      const seoAudit = await storage.createSeoAudit(validatedData);
      
      // Simulate audit processing (in real implementation, this would be async)
      setTimeout(async () => {
        const mockResults = {
          technicalScore: Math.floor(Math.random() * 40) + 60, // 60-100
          contentScore: Math.floor(Math.random() * 40) + 60,
          performanceScore: Math.floor(Math.random() * 40) + 60,
          seoScore: Math.floor(Math.random() * 40) + 60,
          issues: [
            "Missing meta descriptions on 3 pages",
            "Page load speed could be improved",
            "Some images missing alt text",
            "Internal linking opportunities identified"
          ],
          recommendations: [
            "Implement comprehensive meta descriptions",
            "Optimize image compression and formats",
            "Add structured data markup",
            "Improve internal linking strategy"
          ]
        };
        
        await storage.updateSeoAuditResults(seoAudit.id, mockResults, 'completed');
        console.log(`SEO audit completed for ${validatedData.website}`);
      }, 5000); // Complete after 5 seconds
      
      res.status(201).json({ 
        success: true, 
        message: "SEO audit started! You'll receive results via email.",
        id: seoAudit.id 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.get("/api/seo-audit/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const audit = await storage.getSeoAuditById(id);
      
      if (!audit) {
        res.status(404).json({ success: false, message: "SEO audit not found" });
        return;
      }
      
      res.json({ success: true, data: audit });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Newsletter Subscription API
  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      
      // Check if already subscribed
      const existingSubscription = await storage.getNewsletterSubscriptionByEmail(validatedData.email);
      if (existingSubscription && existingSubscription.status === 'active') {
        res.status(400).json({ 
          success: false, 
          message: "Email already subscribed to newsletter" 
        });
        return;
      }
      
      const subscription = await storage.createNewsletterSubscription(validatedData);
      
      console.log(`New newsletter subscription: ${subscription.email}`);
      
      res.status(201).json({ 
        success: true, 
        message: "Successfully subscribed to newsletter!",
        id: subscription.id 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  app.post("/api/newsletter/unsubscribe", async (req, res) => {
    try {
      const { email } = req.body;
      const updatedSubscription = await storage.updateNewsletterSubscriptionStatus(email, 'unsubscribed');
      
      if (!updatedSubscription) {
        res.status(404).json({ success: false, message: "Subscription not found" });
        return;
      }
      
      res.json({ success: true, message: "Successfully unsubscribed from newsletter" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Analytics and Dashboard API
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const consultations = await storage.getConsultationRequests();
      const contacts = await storage.getContactMessages();
      const audits = await storage.getSeoAudits();
      const subscribers = await storage.getNewsletterSubscriptions();
      
      const stats = {
        totalConsultations: consultations.length,
        pendingConsultations: consultations.filter(c => c.status === 'pending').length,
        totalContacts: contacts.length,
        unreadContacts: contacts.filter(c => c.status === 'new').length,
        totalAudits: audits.length,
        completedAudits: audits.filter(a => a.status === 'completed').length,
        totalSubscribers: subscribers.filter(s => s.status === 'active').length,
        recentActivity: [
          ...consultations.slice(0, 3).map(c => ({
            type: 'consultation',
            message: `New consultation request from ${c.name}`,
            timestamp: c.createdAt
          })),
          ...contacts.slice(0, 3).map(c => ({
            type: 'contact',
            message: `New message: ${c.subject}`,
            timestamp: c.createdAt
          }))
        ].sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime()).slice(0, 5)
      };
      
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ 
      success: true, 
      message: "SEO Consulting API is running",
      timestamp: new Date().toISOString()
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
