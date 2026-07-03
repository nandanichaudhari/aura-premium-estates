import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { Database, Booking, PaymentRecord, ChatMessage } from './server/db';
import { loginHandler, registerHandler, requireAuth, requireRole, AuthenticatedRequest } from './server/auth';
import { getAIRecommendations, handleAdvisorChat, handleAgentChatReply } from './server/gemini';
import { simulateStripeCheckout, calculateEMI, calculateROI, generateInvoiceHTML, generateBrochureHTML } from './server/stripe';
import { generateSitemapXML, generatePropertySchema } from './server/seo';
import { Property, Lead, Project, FAQItem, Blog, Agent } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;
  const server = createServer(app);

  // Initialize Local JSON Database
  const db = Database.getInstance();
  await db.init();

  // Basic Security Middleware (XSS, Clickjacking, CSRF mitigations, Security Headers)
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade');
    next();
  });

  // Simple IP Rate Limiting Map
  const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
  app.use('/api/', (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.headers['x-forwarded-for']?.toString() || 'unknown';
    const now = Date.now();
    const limitWindow = 60 * 1000; // 1 minute
    const maxRequests = 120; // Allow max 120 API requests/min

    const ipData = rateLimitMap.get(ip);
    if (!ipData || now > ipData.resetTime) {
      rateLimitMap.set(ip, { count: 1, resetTime: now + limitWindow });
      next();
    } else {
      ipData.count++;
      if (ipData.count > maxRequests) {
        return res.status(429).json({ error: 'Too many requests. Please slow down and try again later.' });
      }
      next();
    }
  });

  app.use(express.json());

  // ==========================================
  // 1. AUTHENTICATION & SECURITY ENDPOINTS
  // ==========================================
  app.post('/api/auth/register', registerHandler);
  app.post('/api/auth/login', loginHandler);
  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    return res.json({ user: req.user });
  });

  // ==========================================
  // 2. PROPERTIES PORTFOLIO MANAGEMENT (CRUD)
  // ==========================================
  app.get('/api/properties', (req: Request, res: Response) => {
    return res.json(db.getProperties());
  });

  app.post('/api/properties', requireAuth, requireRole(['Agent', 'Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const properties = db.getProperties();
      const newProp: Property = {
        ...req.body,
        id: `prop-${Date.now()}`
      };
      properties.unshift(newProp);
      await db.saveProperties(properties);
      await db.logActivity('Create Property', `Created property "${newProp.name}"`, req.user?.id, req.user?.email);
      return res.status(201).json(newProp);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/properties/:id', requireAuth, requireRole(['Agent', 'Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const properties = db.getProperties();
      const idx = properties.findIndex(p => p.id === req.params.id);
      if (idx === -1) return res.status(404).json({ error: 'Property not found' });

      properties[idx] = { ...properties[idx], ...req.body };
      await db.saveProperties(properties);
      await db.logActivity('Update Property', `Updated property "${properties[idx].name}"`, req.user?.id, req.user?.email);
      return res.json(properties[idx]);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/properties/:id', requireAuth, requireRole(['Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const properties = db.getProperties();
      const prop = properties.find(p => p.id === req.params.id);
      if (!prop) return res.status(404).json({ error: 'Property not found' });

      const filtered = properties.filter(p => p.id !== req.params.id);
      await db.saveProperties(filtered);
      await db.logActivity('Delete Property', `Deleted property "${prop.name}"`, req.user?.id, req.user?.email);
      return res.json({ success: true, message: `Property "${prop.name}" successfully deleted.` });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // ==========================================
  // 3. LEADS & CONTACT REQUESTS MANAGEMENT (CRUD)
  // ==========================================
  app.get('/api/leads', requireAuth, requireRole(['Agent', 'Admin']), (req: Request, res: Response) => {
    return res.json(db.getLeads());
  });

  app.post('/api/leads', async (req: Request, res: Response) => {
    try {
      const leads = db.getLeads();
      const newLead: Lead = {
        id: `lead-${Date.now()}`,
        name: req.body.name,
        phone: req.body.phone,
        email: req.body.email || '',
        city: req.body.city || 'General Inquiry',
        requirement: req.body.requirement || 'General Information',
        message: req.body.message || '',
        date: new Date().toLocaleDateString(),
        status: 'New',
        propertyId: req.body.propertyId
      };
      leads.unshift(newLead);
      await db.saveLeads(leads);
      await db.logActivity('New Lead Capture', `Lead received from ${newLead.name} (${newLead.phone})`);
      return res.status(201).json(newLead);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/leads/:id', requireAuth, requireRole(['Agent', 'Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const leads = db.getLeads();
      const idx = leads.findIndex(l => l.id === req.params.id);
      if (idx === -1) return res.status(404).json({ error: 'Lead not found' });

      leads[idx] = { ...leads[idx], ...req.body };
      await db.saveLeads(leads);
      await db.logActivity('Update Lead Status', `Updated lead ID ${req.params.id} status to ${leads[idx].status}`, req.user?.id, req.user?.email);
      return res.json(leads[idx]);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/leads/:id', requireAuth, requireRole(['Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const leads = db.getLeads();
      const filtered = leads.filter(l => l.id !== req.params.id);
      await db.saveLeads(filtered);
      await db.logActivity('Delete Lead', `Deleted lead record ${req.params.id}`, req.user?.id, req.user?.email);
      return res.json({ success: true });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // ==========================================
  // 4. BOOKINGS SYSTEM (CALENDAR & APPOINTMENTS)
  // ==========================================
  app.get('/api/bookings', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const bookings = db.getBookings();
    if (req.user?.role === 'Admin' || req.user?.role === 'Agent') {
      return res.json(bookings);
    }
    // Customer can only view their own bookings
    return res.json(bookings.filter(b => b.userId === req.user?.id));
  });

  app.post('/api/bookings', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const bookings = db.getBookings();
      const newBooking: Booking = {
        id: `book-${Date.now()}`,
        name: req.body.name,
        phone: req.body.phone,
        email: req.user?.email || req.body.email || '',
        date: req.body.date,
        time: req.body.time || '11:00',
        propertyName: req.body.propertyName || 'General Consultation',
        status: 'Pending',
        userId: req.user?.id,
        createdAt: new Date().toISOString()
      };
      bookings.unshift(newBooking);
      await db.saveBookings(bookings);
      await db.logActivity('Schedule Booking', `Booking created for "${newBooking.propertyName}" on ${newBooking.date}`, req.user?.id, req.user?.email);
      return res.status(201).json(newBooking);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/bookings/:id/status', requireAuth, requireRole(['Agent', 'Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const bookings = db.getBookings();
      const idx = bookings.findIndex(b => b.id === req.params.id);
      if (idx === -1) return res.status(404).json({ error: 'Booking not found' });

      bookings[idx].status = req.body.status;
      await db.saveBookings(bookings);
      await db.logActivity('Update Booking Status', `Updated Booking ${req.params.id} status to ${req.body.status}`, req.user?.id, req.user?.email);
      return res.json(bookings[idx]);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // ==========================================
  // 5. TRANSACTIONAL PAYMENT GATEWAY SYSTEM
  // ==========================================
  app.get('/api/payments/logs', requireAuth, requireRole(['Agent', 'Admin']), (req: Request, res: Response) => {
    return res.json(db.getPayments());
  });

  app.post('/api/payments/checkout', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { bookingId, propertyName, amount, email } = req.body;
      if (!propertyName || !amount || !email) {
        return res.status(400).json({ error: 'propertyName, amount, and email are required' });
      }

      // Record simulated payment
      const payment = simulateStripeCheckout(bookingId, propertyName, amount, email);
      const payments = db.getPayments();
      payments.unshift(payment);
      await db.savePayments(payments);

      // If a specific booking was linked, auto-confirm it
      if (bookingId) {
        const bookings = db.getBookings();
        const booking = bookings.find(b => b.id === bookingId);
        if (booking) {
          booking.status = 'Confirmed';
          await db.saveBookings(bookings);
        }
      }

      await db.logActivity('Payment Gateway Processing', `Payment received: $${amount.toLocaleString()} for ${propertyName}`, req.user?.id, req.user?.email);
      return res.status(201).json(payment);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/payments/receipt/:txnId', (req: Request, res: Response) => {
    const payments = db.getPayments();
    const payment = payments.find(p => p.transactionId === req.params.txnId);
    if (!payment) {
      return res.status(404).send('<h1>Receipt/Invoice Transaction Not Found</h1>');
    }
    const html = generateInvoiceHTML(payment);
    res.setHeader('Content-Type', 'text/html');
    return res.send(html);
  });

  // ==========================================
  // 6. EMI, ROI CALCULATORS & FINANCIAL ENGINE
  // ==========================================
  app.get('/api/calculators/emi', (req: Request, res: Response) => {
    const principal = parseFloat(req.query.principal as string) || 1000000;
    const rate = parseFloat(req.query.rate as string) || 7.5;
    const tenure = parseFloat(req.query.tenure as string) || 20;

    const result = calculateEMI(principal, rate, tenure);
    return res.json(result);
  });

  app.get('/api/calculators/roi', (req: Request, res: Response) => {
    const buyPrice = parseFloat(req.query.buyPrice as string) || 1000000;
    const rent = parseFloat(req.query.rent as string) || 5000;
    const expenses = parseFloat(req.query.expenses as string) || 12000;

    const result = calculateROI(buyPrice, rent, expenses);
    return res.json(result);
  });

  // ==========================================
  // 7. GEMINI AI ENGINE (CHAT & ADVANCED PROFILE MATCH)
  // ==========================================
  app.post('/api/ai/recommendations', async (req: Request, res: Response) => {
    try {
      const preferences = req.body.preferences || {};
      const properties = db.getProperties();
      const recommendations = await getAIRecommendations(preferences, properties);
      return res.json(recommendations);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    try {
      const messages = req.body.messages || [];
      const properties = db.getProperties();
      const answer = await handleAdvisorChat(messages, properties);
      return res.json({ answer });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // ==========================================
  // 8. ENTERPRISE EXPORT/IMPORT & AUDIT LOGS
  // ==========================================
  app.get('/api/admin/logs', requireAuth, requireRole(['Admin']), (req: Request, res: Response) => {
    return res.json(db.getActivityLogs());
  });

  app.get('/api/admin/backups', requireAuth, requireRole(['Admin']), async (req: Request, res: Response) => {
    const backups = await db.getBackups();
    return res.json(backups);
  });

  app.post('/api/admin/backups/create', requireAuth, requireRole(['Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const file = await db.createBackup();
      return res.json({ success: true, file });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/admin/backups/restore', requireAuth, requireRole(['Admin']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { filename } = req.body;
      if (!filename) return res.status(400).json({ error: 'Filename is required' });

      const success = await db.restoreFromBackup(filename);
      if (success) {
        return res.json({ success: true });
      } else {
        return res.status(400).json({ error: 'Restore failed. Invalid format or missing file.' });
      }
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // ==========================================
  // 9. DYNAMIC BROCHURES & MISC SERVICES
  // ==========================================
  app.get('/api/properties/brochure/:id', (req: Request, res: Response) => {
    const properties = db.getProperties();
    const prop = properties.find(p => p.id === req.params.id);
    if (!prop) {
      return res.status(404).send('<h1>Property Brochure Not Found</h1>');
    }
    const html = generateBrochureHTML(prop);
    res.setHeader('Content-Type', 'text/html');
    return res.send(html);
  });

  // ==========================================
  // 10. SEO GENERATORS & STATIC SITEMAPS
  // ==========================================
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const properties = db.getProperties();
    const appUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const xml = generateSitemapXML(properties, appUrl);
    res.setHeader('Content-Type', 'application/xml');
    return res.send(xml);
  });

  app.get('/api/seo/schema/:propertyId', (req: Request, res: Response) => {
    const properties = db.getProperties();
    const prop = properties.find(p => p.id === req.params.propertyId);
    if (!prop) {
      return res.status(404).json({ error: 'Property not found' });
    }
    const appUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const schema = generatePropertySchema(prop, appUrl);
    return res.json(schema);
  });

  // Seed Static/Standard lists (blogs, faqs, projects, agents)
  app.get('/api/blogs', (req: Request, res: Response) => res.json(db.getBlogs()));
  app.get('/api/faqs', (req: Request, res: Response) => res.json(db.getFaqs()));
  app.get('/api/projects', (req: Request, res: Response) => res.json(db.getProjects()));
  app.get('/api/agents', (req: Request, res: Response) => res.json(db.getAgents()));

  // Admin CRUD for remaining models
  app.post('/api/blogs', requireAuth, requireRole(['Agent', 'Admin']), async (req: AuthenticatedRequest, res: Response) => {
    const blogs = db.getBlogs();
    const newBlog: Blog = { ...req.body, id: `blog-${Date.now()}` };
    blogs.unshift(newBlog);
    await db.saveBlogs(blogs);
    return res.status(201).json(newBlog);
  });

  app.delete('/api/blogs/:id', requireAuth, requireRole(['Admin', 'Agent']), async (req: AuthenticatedRequest, res: Response) => {
    const blogs = db.getBlogs();
    const filtered = blogs.filter(b => b.id !== req.params.id);
    await db.saveBlogs(filtered);
    return res.json({ success: true });
  });

  app.post('/api/faqs', requireAuth, requireRole(['Admin']), async (req: AuthenticatedRequest, res: Response) => {
    const faqs = db.getFaqs();
    const newFaq: FAQItem = { ...req.body, id: `faq-${Date.now()}` };
    faqs.push(newFaq);
    await db.saveFaqs(faqs);
    return res.status(201).json(newFaq);
  });

  app.delete('/api/faqs/:id', requireAuth, requireRole(['Admin']), async (req: AuthenticatedRequest, res: Response) => {
    const faqs = db.getFaqs();
    const filtered = faqs.filter(f => f.id !== req.params.id);
    await db.saveFaqs(filtered);
    return res.json({ success: true });
  });

  app.post('/api/projects', requireAuth, requireRole(['Agent', 'Admin']), async (req: AuthenticatedRequest, res: Response) => {
    const projects = db.getProjects();
    const newProj: Project = { ...req.body, id: `proj-${Date.now()}` };
    projects.push(newProj);
    await db.saveProjects(projects);
    return res.status(201).json(newProj);
  });

  app.delete('/api/projects/:id', requireAuth, requireRole(['Admin']), async (req: AuthenticatedRequest, res: Response) => {
    const projects = db.getProjects();
    const filtered = projects.filter(p => p.id !== req.params.id);
    await db.saveProjects(filtered);
    return res.json({ success: true });
  });

  // ==========================================
  // REAL-TIME AGENT CONNECTION CHAT ROUTES
  // ==========================================
  const activeRooms = new Map<string, Set<WebSocket>>();

  app.get('/api/chats/:propertyId', (req: Request, res: Response) => {
    const { propertyId } = req.params;
    const sessionId = req.query.sessionId as string;
    
    if (!sessionId) {
      return res.status(400).json({ error: 'sessionId query parameter is required' });
    }

    const messages = db.getChatMessages().filter(m => m.propertyId === propertyId && m.sessionId === sessionId);
    messages.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    return res.json(messages);
  });

  app.post('/api/chats/message', async (req: Request, res: Response) => {
    try {
      const { propertyId, sessionId, agentId, senderId, senderName, senderRole, text } = req.body;
      
      if (!propertyId || !sessionId || !text) {
        return res.status(400).json({ error: 'propertyId, sessionId, and text are required' });
      }

      const newMessage: ChatMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        propertyId,
        sessionId,
        agentId: agentId || '',
        senderId: senderId || sessionId,
        senderName: senderName || 'Guest',
        senderRole: senderRole || 'customer',
        text,
        timestamp: new Date().toISOString()
      };

      const allMessages = db.getChatMessages();
      allMessages.push(newMessage);
      await db.saveChatMessages(allMessages);

      // Trigger WS room broadcast if wss is active
      const roomKey = `${propertyId}:${sessionId}`;
      const sockets = activeRooms.get(roomKey);
      if (sockets) {
        for (const client of sockets) {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({
              type: 'message',
              message: newMessage
            }));
          }
        }
      }

      // If user message, schedule AI response as fallback
      if (newMessage.senderRole === 'customer') {
        setTimeout(async () => {
          try {
            const latestHistory = db.getChatMessages().filter(m => m.propertyId === propertyId && m.sessionId === sessionId);
            latestHistory.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
            
            const properties = db.getProperties();
            const agents = db.getAgents();
            
            const prop = properties.find(p => p.id === propertyId);
            const agent = agents.find(a => a.id === (prop?.agentId || agentId));
            
            if (prop && agent) {
              const replyText = await handleAgentChatReply(prop, agent, latestHistory);
              
              const agentMessage: ChatMessage = {
                id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
                propertyId,
                sessionId,
                agentId: agent.id,
                senderId: `agent-${agent.id}`,
                senderName: agent.name,
                senderRole: 'agent',
                text: replyText,
                timestamp: new Date().toISOString()
              };

              const updatedMessages = db.getChatMessages();
              updatedMessages.push(agentMessage);
              await db.saveChatMessages(updatedMessages);

              // Broadcast agent reply
              const currentSockets = activeRooms.get(roomKey);
              if (currentSockets) {
                for (const client of currentSockets) {
                  if (client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify({
                      type: 'message',
                      message: agentMessage
                    }));
                  }
                }
              }
            }
          } catch (aiErr) {
            console.error('REST AI reply fallback error:', aiErr);
          }
        }, 1500);
      }

      return res.status(201).json(newMessage);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/chats', requireAuth, requireRole(['Agent', 'Admin']), (req: Request, res: Response) => {
    const messages = db.getChatMessages();
    const properties = db.getProperties();
    const agents = db.getAgents();
    
    const threadMap = new Map<string, {
      propertyId: string;
      propertyName: string;
      sessionId: string;
      customerName: string;
      agentId: string;
      agentName: string;
      lastMessage: string;
      lastTimestamp: string;
      messages: ChatMessage[];
    }>();

    for (const msg of messages) {
      const key = `${msg.propertyId}:${msg.sessionId}`;
      const prop = properties.find(p => p.id === msg.propertyId);
      const agent = agents.find(a => a.id === msg.agentId);
      
      const customerName = msg.senderRole === 'customer' ? msg.senderName : 'Guest';
      
      if (!threadMap.has(key)) {
        threadMap.set(key, {
          propertyId: msg.propertyId,
          propertyName: prop ? prop.name : 'Unknown Property',
          sessionId: msg.sessionId,
          customerName: customerName,
          agentId: msg.agentId,
          agentName: agent ? agent.name : 'Unknown Agent',
          lastMessage: msg.text,
          lastTimestamp: msg.timestamp,
          messages: []
        });
      }
      
      const thread = threadMap.get(key)!;
      thread.messages.push(msg);
      
      if (new Date(msg.timestamp) > new Date(thread.lastTimestamp)) {
        thread.lastMessage = msg.text;
        thread.lastTimestamp = msg.timestamp;
      }
      
      if (msg.senderRole === 'customer') {
        thread.customerName = msg.senderName;
      }
    }

    const threads = Array.from(threadMap.values()).sort(
      (a, b) => new Date(b.lastTimestamp).getTime() - new Date(a.lastTimestamp).getTime()
    );

    return res.json(threads);
  });

  // ==========================================
  // WEBSOCKET SERVER INITIALIZATION
  // ==========================================
  const wss = new WebSocketServer({ server });

  wss.on('connection', (ws: WebSocket) => {
    let currentRoomKey: string | null = null;

    ws.on('message', async (data: string) => {
      try {
        const payload = JSON.parse(data);
        
        if (payload.type === 'join') {
          const { propertyId, sessionId } = payload;
          const roomKey = `${propertyId}:${sessionId}`;
          currentRoomKey = roomKey;

          if (!activeRooms.has(roomKey)) {
            activeRooms.set(roomKey, new Set());
          }
          activeRooms.get(roomKey)!.add(ws);
          
          // Send current message history to this socket
          const history = db.getChatMessages().filter(m => m.propertyId === propertyId && m.sessionId === sessionId);
          history.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
          
          ws.send(JSON.stringify({
            type: 'history',
            messages: history
          }));
        } 
        else if (payload.type === 'message') {
          const { propertyId, sessionId, agentId, senderId, senderName, senderRole, text } = payload;
          
          const newMessage: ChatMessage = {
            id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            propertyId,
            sessionId,
            agentId,
            senderId,
            senderName,
            senderRole,
            text,
            timestamp: new Date().toISOString()
          };

          const allMessages = db.getChatMessages();
          allMessages.push(newMessage);
          await db.saveChatMessages(allMessages);

          // Broadcast to everyone in the room
          const roomKey = `${propertyId}:${sessionId}`;
          const sockets = activeRooms.get(roomKey);
          if (sockets) {
            for (const client of sockets) {
              if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify({
                  type: 'message',
                  message: newMessage
                }));
              }
            }
          }

          // Trigger AI Agent response if sender is customer
          if (senderRole === 'customer') {
            setTimeout(async () => {
              try {
                const latestHistory = db.getChatMessages().filter(m => m.propertyId === propertyId && m.sessionId === sessionId);
                latestHistory.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
                
                const properties = db.getProperties();
                const agents = db.getAgents();
                
                const prop = properties.find(p => p.id === propertyId);
                const agent = agents.find(a => a.id === (prop?.agentId || agentId));
                
                if (prop && agent) {
                  const replyText = await handleAgentChatReply(prop, agent, latestHistory);
                  
                  const agentMessage: ChatMessage = {
                    id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
                    propertyId,
                    sessionId,
                    agentId: agent.id,
                    senderId: `agent-${agent.id}`,
                    senderName: agent.name,
                    senderRole: 'agent',
                    text: replyText,
                    timestamp: new Date().toISOString()
                  };

                  const updatedMessages = db.getChatMessages();
                  updatedMessages.push(agentMessage);
                  await db.saveChatMessages(updatedMessages);

                  // Broadcast agent reply
                  const currentSockets = activeRooms.get(roomKey);
                  if (currentSockets) {
                    for (const client of currentSockets) {
                      if (client.readyState === WebSocket.OPEN) {
                        client.send(JSON.stringify({
                          type: 'message',
                          message: agentMessage
                        }));
                      }
                    }
                  }
                }
              } catch (aiErr) {
                console.error('WebSocket AI reply error:', aiErr);
              }
            }, 1500);
          }
        }
      } catch (err) {
        console.error('WS message handling error:', err);
      }
    });

    ws.on('close', () => {
      if (currentRoomKey && activeRooms.has(currentRoomKey)) {
        const sockets = activeRooms.get(currentRoomKey)!;
        sockets.delete(ws);
        if (sockets.size === 0) {
          activeRooms.delete(currentRoomKey);
        }
      }
    });
  });

  // ==========================================
  // VITE DEVELOPMENT ENGINE / PRODUCTION FALLBACK
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Elysian Estates Enterprise Server listening on port ${PORT}`);
  });
}

startServer();
