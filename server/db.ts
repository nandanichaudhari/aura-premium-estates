import fs from 'fs/promises';
import path from 'path';
import { Property, Project, Agent, Testimonial, Blog, FAQItem, Lead } from '../src/types';
import {
  INITIAL_PROPERTIES, INITIAL_PROJECTS, INITIAL_AGENTS,
  INITIAL_TESTIMONIALS, INITIAL_BLOGS, INITIAL_FAQS
} from '../src/data';

// Extended Interfaces for Database Models
export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'Customer' | 'Agent' | 'Admin';
  createdAt: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  propertyName: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  userId?: string;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  bookingId?: string;
  propertyName: string;
  amount: number;
  currency: string;
  status: 'Succeeded' | 'Failed' | 'Pending';
  receiptUrl?: string;
  email: string;
  date: string;
  transactionId: string;
}

export interface ActivityLog {
  id: string;
  userId?: string;
  userEmail?: string;
  action: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
}

export interface ChatMessage {
  id: string;
  propertyId: string;
  sessionId: string;
  agentId: string;
  senderId: string;
  senderName: string;
  senderRole: 'customer' | 'agent';
  text: string;
  timestamp: string;
}

interface DatabaseSchema {
  properties: Property[];
  projects: Project[];
  agents: Agent[];
  testimonials: Testimonial[];
  blogs: Blog[];
  faqs: FAQItem[];
  leads: Lead[];
  users: User[];
  bookings: Booking[];
  payments: PaymentRecord[];
  activityLogs: ActivityLog[];
  chatMessages?: ChatMessage[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');

export class Database {
  private static instance: Database;
  private cache: DatabaseSchema | null = null;
  private initialized = false;

  private constructor() {}

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public async init() {
    if (this.initialized) return;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.mkdir(BACKUP_DIR, { recursive: true });

      try {
        const raw = await fs.readFile(DB_FILE, 'utf-8');
        this.cache = JSON.parse(raw);
        if (this.cache && !this.cache.chatMessages) {
          this.cache.chatMessages = [];
        }
        console.log('Database loaded successfully.');
      } catch (err) {
        console.log('Database file not found, initializing with seed data...');
        this.cache = this.getSeedData();
        await this.save();
      }
      this.initialized = true;
    } catch (error) {
      console.error('Failed to initialize database:', error);
      throw error;
    }
  }

  private getSeedData(): DatabaseSchema {
    // Generate some default admin/agent/customer users
    // Password hash for 'password123'
    const defaultPasswordHash = '$2a$10$UoWbXmN8eD1uKk3h6pE7XebfRCO.aBv0P8z/z7FpA67QvFfT6jBby'; 
    const defaultUsers: User[] = [
      {
        id: 'user-admin',
        name: 'Elysian Admin',
        email: 'admin@elysian.com',
        passwordHash: defaultPasswordHash,
        role: 'Admin',
        createdAt: new Date().toISOString()
      },
      {
        id: 'user-agent-1',
        name: 'Sarah Jenkins',
        email: 'sarah.j@auraestates.com',
        passwordHash: defaultPasswordHash,
        role: 'Agent',
        createdAt: new Date().toISOString()
      },
      {
        id: 'user-customer-1',
        name: 'Alice Cooper',
        email: 'alice@gmail.com',
        passwordHash: defaultPasswordHash,
        role: 'Customer',
        createdAt: new Date().toISOString()
      }
    ];

    const initialLeads: Lead[] = [
      {
        id: 'lead-sample-1',
        name: 'Johnathan Stark',
        phone: '+1 (555) 712-4521',
        email: 'johnathan@starkinc.com',
        city: 'Beverly Hills, LA',
        requirement: 'Inquiry: The Obsidian Pavilion',
        message: 'Interested in scheduling a private site visit next Tuesday for Obsidian Pavilion. Need absolute discretion and title clear audits.',
        date: 'July 1, 2026',
        status: 'New',
        propertyId: 'prop-1'
      },
      {
        id: 'lead-sample-2',
        name: 'Clara Montgomery',
        phone: '+1 (555) 321-7890',
        email: 'clara.m@montgomery.com',
        city: 'New York City',
        requirement: 'Inquiry: Lumiere Heights Penthouse',
        message: 'Requesting floor elevations and private roof access dimensions for the corners penthouse.',
        date: 'June 30, 2026',
        status: 'Contacted',
        propertyId: 'prop-2'
      }
    ];

    return {
      properties: INITIAL_PROPERTIES,
      projects: INITIAL_PROJECTS,
      agents: INITIAL_AGENTS,
      testimonials: INITIAL_TESTIMONIALS,
      blogs: INITIAL_BLOGS,
      faqs: INITIAL_FAQS,
      leads: initialLeads,
      users: defaultUsers,
      bookings: [],
      payments: [],
      chatMessages: [],
      activityLogs: [
        {
          id: 'log-1',
          action: 'System Initialized',
          details: 'Elysian Estates database seeded with enterprise defaults.',
          timestamp: new Date().toISOString()
        }
      ]
    };
  }

  private async save() {
    if (!this.cache) return;
    await fs.writeFile(DB_FILE, JSON.stringify(this.cache, null, 2), 'utf-8');
  }

  private ensureLoaded() {
    if (!this.cache) {
      throw new Error('Database has not been initialized. Call init() first.');
    }
  }

  // Activity Logging Utility
  public async logActivity(action: string, details: string, userId?: string, userEmail?: string, ipAddress?: string) {
    this.ensureLoaded();
    const log: ActivityLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      userId,
      userEmail,
      action,
      details,
      timestamp: new Date().toISOString(),
      ipAddress
    };
    this.cache!.activityLogs.unshift(log);
    if (this.cache!.activityLogs.length > 1000) {
      this.cache!.activityLogs = this.cache!.activityLogs.slice(0, 1000); // Caps logs size
    }
    await this.save();
  }

  // Backup & Restore Utilities
  public async createBackup(): Promise<string> {
    this.ensureLoaded();
    const filename = `backup-${Date.now()}.json`;
    const targetPath = path.join(BACKUP_DIR, filename);
    await fs.writeFile(targetPath, JSON.stringify(this.cache, null, 2), 'utf-8');
    await this.logActivity('Backup Created', `Automated backup stored at ${filename}`);
    return filename;
  }

  public async getBackups(): Promise<string[]> {
    try {
      const files = await fs.readdir(BACKUP_DIR);
      return files.filter(f => f.endsWith('.json')).sort().reverse();
    } catch {
      return [];
    }
  }

  public async restoreFromBackup(filename: string): Promise<boolean> {
    const targetPath = path.join(BACKUP_DIR, filename);
    try {
      const raw = await fs.readFile(targetPath, 'utf-8');
      const data = JSON.parse(raw);
      // Validate structure minimally
      if (data && Array.isArray(data.properties) && Array.isArray(data.users)) {
        this.cache = data;
        await this.save();
        await this.logActivity('Database Restored', `Database rolled back using backup file: ${filename}`);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Restore failed:', err);
      return false;
    }
  }

  // Getters & Mutation Operations
  public getProperties(): Property[] {
    this.ensureLoaded();
    return this.cache!.properties;
  }

  public async saveProperties(properties: Property[]) {
    this.ensureLoaded();
    this.cache!.properties = properties;
    await this.save();
  }

  public getProjects(): Project[] {
    this.ensureLoaded();
    return this.cache!.projects;
  }

  public async saveProjects(projects: Project[]) {
    this.ensureLoaded();
    this.cache!.projects = projects;
    await this.save();
  }

  public getAgents(): Agent[] {
    this.ensureLoaded();
    return this.cache!.agents;
  }

  public async saveAgents(agents: Agent[]) {
    this.ensureLoaded();
    this.cache!.agents = agents;
    await this.save();
  }

  public getTestimonials(): Testimonial[] {
    this.ensureLoaded();
    return this.cache!.testimonials;
  }

  public async saveTestimonials(testimonials: Testimonial[]) {
    this.ensureLoaded();
    this.cache!.testimonials = testimonials;
    await this.save();
  }

  public getBlogs(): Blog[] {
    this.ensureLoaded();
    return this.cache!.blogs;
  }

  public async saveBlogs(blogs: Blog[]) {
    this.ensureLoaded();
    this.cache!.blogs = blogs;
    await this.save();
  }

  public getFaqs(): FAQItem[] {
    this.ensureLoaded();
    return this.cache!.faqs;
  }

  public async saveFaqs(faqs: FAQItem[]) {
    this.ensureLoaded();
    this.cache!.faqs = faqs;
    await this.save();
  }

  public getLeads(): Lead[] {
    this.ensureLoaded();
    return this.cache!.leads;
  }

  public async saveLeads(leads: Lead[]) {
    this.ensureLoaded();
    this.cache!.leads = leads;
    await this.save();
  }

  // Auth/Users Operations
  public getUsers(): User[] {
    this.ensureLoaded();
    return this.cache!.users;
  }

  public async saveUsers(users: User[]) {
    this.ensureLoaded();
    this.cache!.users = users;
    await this.save();
  }

  // Booking Operations
  public getBookings(): Booking[] {
    this.ensureLoaded();
    return this.cache!.bookings;
  }

  public async saveBookings(bookings: Booking[]) {
    this.ensureLoaded();
    this.cache!.bookings = bookings;
    await this.save();
  }

  // Payments Operations
  public getPayments(): PaymentRecord[] {
    this.ensureLoaded();
    return this.cache!.payments;
  }

  public async savePayments(payments: PaymentRecord[]) {
    this.ensureLoaded();
    this.cache!.payments = payments;
    await this.save();
  }

  // Logs Operations
  public getActivityLogs(): ActivityLog[] {
    this.ensureLoaded();
    return this.cache!.activityLogs;
  }

  // Chat Messages Operations
  public getChatMessages(): ChatMessage[] {
    this.ensureLoaded();
    if (!this.cache!.chatMessages) {
      this.cache!.chatMessages = [];
    }
    return this.cache!.chatMessages;
  }

  public async saveChatMessages(messages: ChatMessage[]) {
    this.ensureLoaded();
    this.cache!.chatMessages = messages;
    await this.save();
  }
}
