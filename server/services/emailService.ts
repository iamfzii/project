// Email Service for notifications and communications
// In a real implementation, this would integrate with services like SendGrid, Mailgun, or AWS SES

interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

export class EmailService {
  private readonly fromEmail = "contact@strategic-architect-seo.com";
  private readonly replyToEmail = "muhammad@strategic-architect-seo.com";

  // Send consultation request confirmation
  async sendConsultationConfirmation(to: string, name: string, consultationId: number): Promise<boolean> {
    const template = this.getConsultationConfirmationTemplate(name, consultationId);
    return this.sendEmail(to, template);
  }

  // Send contact form confirmation
  async sendContactConfirmation(to: string, name: string, subject: string): Promise<boolean> {
    const template = this.getContactConfirmationTemplate(name, subject);
    return this.sendEmail(to, template);
  }

  // Send SEO audit results
  async sendSeoAuditResults(to: string, website: string, results: any): Promise<boolean> {
    const template = this.getSeoAuditResultsTemplate(website, results);
    return this.sendEmail(to, template);
  }

  // Send newsletter welcome
  async sendNewsletterWelcome(to: string, name?: string): Promise<boolean> {
    const template = this.getNewsletterWelcomeTemplate(name || "there");
    return this.sendEmail(to, template);
  }

  // Internal notification to Muhammad
  async sendInternalNotification(type: string, data: any): Promise<boolean> {
    const template = this.getInternalNotificationTemplate(type, data);
    return this.sendEmail("muhammad@strategic-architect-seo.com", template);
  }

  private async sendEmail(to: string, template: EmailTemplate): Promise<boolean> {
    try {
      // In a real implementation, this would use an actual email service
      console.log(`📧 Email sent to ${to}:`);
      console.log(`Subject: ${template.subject}`);
      console.log(`Content: ${template.text}`);
      console.log("---");
      
      // Simulate email sending delay
      await new Promise(resolve => setTimeout(resolve, 100));
      
      return true;
    } catch (error) {
      console.error(`Failed to send email to ${to}:`, error);
      return false;
    }
  }

  private getConsultationConfirmationTemplate(name: string, consultationId: number): EmailTemplate {
    return {
      subject: "Consultation Request Received - Strategic Architect",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Thank you for your consultation request!</h2>
          <p>Hi ${name},</p>
          <p>I've received your consultation request (ID: #${consultationId}) and I'm excited to learn more about your SEO goals.</p>
          <p>I'll review your submission and get back to you within 24 hours to discuss:</p>
          <ul>
            <li>Your current search visibility challenges</li>
            <li>AI Overview optimization opportunities</li>
            <li>The best strategic approach for your goals</li>
          </ul>
          <p>In the meantime, feel free to explore my <a href="https://strategic-architect-seo.com/blueprint">3-Layer Authority Framework</a> and <a href="https://strategic-architect-seo.com/case-studies">success stories</a>.</p>
          <p>Best regards,<br><strong>Muhammad Babar</strong><br>Strategic Architect of Modern Search</p>
        </div>
      `,
      text: `Hi ${name}, I've received your consultation request and I'll get back to you within 24 hours. - Muhammad Babar`
    };
  }

  private getContactConfirmationTemplate(name: string, subject: string): EmailTemplate {
    return {
      subject: "Message Received - Strategic Architect",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Message received!</h2>
          <p>Hi ${name},</p>
          <p>Thank you for reaching out regarding "${subject}". I've received your message and will respond as soon as possible.</p>
          <p>If this is urgent, please feel free to mention that in a follow-up message.</p>
          <p>Best regards,<br><strong>Muhammad Babar</strong></p>
        </div>
      `,
      text: `Hi ${name}, I've received your message about "${subject}" and will respond soon. - Muhammad`
    };
  }

  private getSeoAuditResultsTemplate(website: string, results: any): EmailTemplate {
    return {
      subject: `SEO Audit Results for ${website}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Your SEO Audit Results</h2>
          <p>Your comprehensive SEO audit for <strong>${website}</strong> is complete!</p>
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3>Overall SEO Score: ${results.seoScore}/100</h3>
            <p><strong>Technical Score:</strong> ${results.technicalScore}/100</p>
            <p><strong>Content Score:</strong> ${results.contentScore}/100</p>
            <p><strong>Performance Score:</strong> ${results.performanceScore}/100</p>
          </div>
          <h3>Key Issues Found:</h3>
          <ul>
            ${results.issues.map((issue: string) => `<li>${issue}</li>`).join('')}
          </ul>
          <h3>Recommended Actions:</h3>
          <ul>
            ${results.recommendations.map((rec: string) => `<li>${rec}</li>`).join('')}
          </ul>
          <p>Ready to fix these issues and dominate AI-powered search? <a href="https://strategic-architect-seo.com/services">Let's discuss your strategy</a>.</p>
        </div>
      `,
      text: `SEO Audit complete for ${website}. Score: ${results.seoScore}/100. Key issues and recommendations included.`
    };
  }

  private getNewsletterWelcomeTemplate(name: string): EmailTemplate {
    return {
      subject: "Welcome to the Strategic Architect Newsletter",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Welcome to the community, ${name}!</h2>
          <p>You're now part of an exclusive group of forward-thinking professionals who understand that the future of search is about being the answer, not just ranking.</p>
          <p>You'll receive:</p>
          <ul>
            <li>🚀 Latest AI Overview optimization strategies</li>
            <li>🎯 GEO (Generative Engine Optimization) updates</li>
            <li>📊 Case study breakdowns and results</li>
            <li>💡 Industry insights and trend analysis</li>
          </ul>
          <p>As a welcome gift, check out my <a href="https://strategic-architect-seo.com/blueprint">3-Layer Authority Framework</a> - the systematic approach that's helping businesses dominate AI-powered search.</p>
          <p>Strategic insights coming your way soon!</p>
          <p><strong>Muhammad Babar</strong><br>Strategic Architect of Modern Search</p>
        </div>
      `,
      text: `Welcome ${name}! You'll receive strategic SEO insights, AI Overview strategies, and GEO updates. Check out the 3-Layer Framework at strategic-architect-seo.com/blueprint`
    };
  }

  private getInternalNotificationTemplate(type: string, data: any): EmailTemplate {
    let subject = "New Activity - Strategic Architect";
    let content = "";

    switch (type) {
      case "consultation":
        subject = `🔥 New Consultation Request - ${data.urgency} priority`;
        content = `
          New consultation request received:
          
          Name: ${data.name}
          Email: ${data.email}
          Company: ${data.company || 'Not specified'}
          Website: ${data.website || 'Not specified'}
          Urgency: ${data.urgency}
          
          Current Situation: ${data.currentSituation}
          Goals: ${data.goals}
          
          Preferred Contact: ${data.preferredContact}
          ${data.phone ? `Phone: ${data.phone}` : ''}
        `;
        break;
      
      case "contact":
        subject = `📩 New Contact Message: ${data.subject}`;
        content = `
          New contact message:
          
          From: ${data.name} (${data.email})
          Subject: ${data.subject}
          Type: ${data.type}
          
          Message:
          ${data.message}
        `;
        break;
      
      case "audit":
        subject = `🔍 New SEO Audit Request`;
        content = `
          New SEO audit requested:
          
          Website: ${data.website}
          Email: ${data.email}
          Audit Type: ${data.auditType}
        `;
        break;
    }

    return {
      subject,
      html: `<pre style="font-family: Arial, sans-serif;">${content}</pre>`,
      text: content
    };
  }
}

export const emailService = new EmailService();