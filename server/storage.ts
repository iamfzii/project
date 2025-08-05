import type { 
  User, InsertUser,
  ConsultationRequest, InsertConsultationRequest,
  ContactMessage, InsertContactMessage,
  SeoAudit, InsertSeoAudit,
  NewsletterSubscription, InsertNewsletterSubscription
} from "@shared/schema";

export interface IStorage {
  // User management
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Consultation requests
  createConsultationRequest(request: InsertConsultationRequest): Promise<ConsultationRequest>;
  getConsultationRequests(): Promise<ConsultationRequest[]>;
  getConsultationRequestById(id: number): Promise<ConsultationRequest | undefined>;
  updateConsultationRequestStatus(id: number, status: string, notes?: string): Promise<ConsultationRequest | undefined>;
  
  // Contact messages
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  getContactMessageById(id: number): Promise<ContactMessage | undefined>;
  updateContactMessageStatus(id: number, status: string): Promise<ContactMessage | undefined>;
  
  // SEO audits
  createSeoAudit(audit: InsertSeoAudit): Promise<SeoAudit>;
  getSeoAudits(): Promise<SeoAudit[]>;
  getSeoAuditById(id: number): Promise<SeoAudit | undefined>;
  updateSeoAuditResults(id: number, results: any, status: string): Promise<SeoAudit | undefined>;
  
  // Newsletter subscriptions
  createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  getNewsletterSubscriptions(): Promise<NewsletterSubscription[]>;
  getNewsletterSubscriptionByEmail(email: string): Promise<NewsletterSubscription | undefined>;
  updateNewsletterSubscriptionStatus(email: string, status: string): Promise<NewsletterSubscription | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private consultationRequests: Map<number, ConsultationRequest> = new Map();
  private contactMessages: Map<number, ContactMessage> = new Map();
  private seoAudits: Map<number, SeoAudit> = new Map();
  private newsletterSubscriptions: Map<string, NewsletterSubscription> = new Map();
  
  private userIdCounter = 1;
  private consultationIdCounter = 1;
  private contactIdCounter = 1;
  private auditIdCounter = 1;
  private subscriptionIdCounter = 1;

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userIdCounter++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Consultation request methods
  async createConsultationRequest(request: InsertConsultationRequest): Promise<ConsultationRequest> {
    const id = this.consultationIdCounter++;
    const consultationRequest: ConsultationRequest = {
      id,
      ...request,
      status: 'pending',
      notes: null,
      createdAt: new Date(),
    };
    this.consultationRequests.set(id, consultationRequest);
    return consultationRequest;
  }

  async getConsultationRequests(): Promise<ConsultationRequest[]> {
    return Array.from(this.consultationRequests.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getConsultationRequestById(id: number): Promise<ConsultationRequest | undefined> {
    return this.consultationRequests.get(id);
  }

  async updateConsultationRequestStatus(id: number, status: string, notes?: string): Promise<ConsultationRequest | undefined> {
    const request = this.consultationRequests.get(id);
    if (request) {
      request.status = status;
      if (notes) request.notes = notes;
      this.consultationRequests.set(id, request);
    }
    return request;
  }

  // Contact message methods
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const id = this.contactIdCounter++;
    const contactMessage: ContactMessage = {
      id,
      ...message,
      status: 'new',
      priority: 'normal',
      createdAt: new Date(),
    };
    this.contactMessages.set(id, contactMessage);
    return contactMessage;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getContactMessageById(id: number): Promise<ContactMessage | undefined> {
    return this.contactMessages.get(id);
  }

  async updateContactMessageStatus(id: number, status: string): Promise<ContactMessage | undefined> {
    const message = this.contactMessages.get(id);
    if (message) {
      message.status = status;
      this.contactMessages.set(id, message);
    }
    return message;
  }

  // SEO audit methods
  async createSeoAudit(audit: InsertSeoAudit): Promise<SeoAudit> {
    const id = this.auditIdCounter++;
    const seoAudit: SeoAudit = {
      id,
      ...audit,
      results: null,
      status: 'pending',
      createdAt: new Date(),
    };
    this.seoAudits.set(id, seoAudit);
    return seoAudit;
  }

  async getSeoAudits(): Promise<SeoAudit[]> {
    return Array.from(this.seoAudits.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getSeoAuditById(id: number): Promise<SeoAudit | undefined> {
    return this.seoAudits.get(id);
  }

  async updateSeoAuditResults(id: number, results: any, status: string): Promise<SeoAudit | undefined> {
    const audit = this.seoAudits.get(id);
    if (audit) {
      audit.results = results;
      audit.status = status;
      this.seoAudits.set(id, audit);
    }
    return audit;
  }

  // Newsletter subscription methods
  async createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const id = this.subscriptionIdCounter++;
    const newsletterSubscription: NewsletterSubscription = {
      id,
      ...subscription,
      status: 'active',
      subscribedAt: new Date(),
    };
    this.newsletterSubscriptions.set(subscription.email, newsletterSubscription);
    return newsletterSubscription;
  }

  async getNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return Array.from(this.newsletterSubscriptions.values()).sort((a, b) => 
      new Date(b.subscribedAt!).getTime() - new Date(a.subscribedAt!).getTime()
    );
  }

  async getNewsletterSubscriptionByEmail(email: string): Promise<NewsletterSubscription | undefined> {
    return this.newsletterSubscriptions.get(email);
  }

  async updateNewsletterSubscriptionStatus(email: string, status: string): Promise<NewsletterSubscription | undefined> {
    const subscription = this.newsletterSubscriptions.get(email);
    if (subscription) {
      subscription.status = status;
      this.newsletterSubscriptions.set(email, subscription);
    }
    return subscription;
  }
}

export const storage = new MemStorage();
